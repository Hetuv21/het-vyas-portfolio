// Deploy as owner, web app access Anyone. Never put API credentials into the static site.
// Limits are deliberately conservative; this is a small portfolio, not a mailing system.
const OWNER = 'hetvyas148@gmail.com';
const STATE_KEY = 'studio_contact_rate_v1';
const INTENTS = ['Project idea','Learning or career','Just saying hello'];
const TEN_MIN = 10 * 60 * 1000;
const ONE_DAY = 24 * 60 * 60 * 1000;
function doGet() {
  return page_('Contact delivery','This endpoint accepts the portfolio contact form. Open the portfolio to prepare a message.',false);
}
function doPost(e) {
  try {
    const checked = validate_(e);
    if (!checked.ok) return page_('Message not sent',checked.error,false);
    const data = checked.data;
    const reserved = reserve_(data);
    if (!reserved.ok) return page_('Message not sent',reserved.error,false);
    try {
      const body = 'Hi Het,\n\n' + data.note + '\n\n' +
        (data.sender ? 'Name: ' + data.sender + '\n' : '') +
        (data.reply ? 'Reply email: ' + data.reply + '\n' : 'Reply email not provided.\n') +
        '\nSent from the portfolio contact form.';
      const mail = {to: OWNER, subject: 'Portfolio contact — ' + data.intent,
                    body: body, name: 'Het Vyas Portfolio'};
      if (data.reply) mail.replyTo = data.reply;
      MailApp.sendEmail(mail);
      return page_('Message accepted','Your message was accepted by the mail service for sending to Het. You can close this tab.',true);
    } catch (err) {
      // Reserved attempts still count to prevent abuse. No message content is logged.
      return page_('Message not sent','Delivery could not be confirmed. Please return to the portfolio and use the email draft option.',false);
    }
  } catch (err) {
    return page_('Message not sent','The contact service is temporarily unavailable. Please use the email draft option.',false);
  }
}
function validate_(e) {
  const fail = error => ({ok:false,error});
  if (!e || !e.parameter) return fail('No form data was received.');
  if (e.postData && Number(e.postData.length) > 12000) return fail('The message is too large.');
  const p = e.parameter;
  // Multiple values for an expected parameter are ambiguous and rejected.
  const names = ['intent','sender','reply','note','website','startedAt','requestId'];
  if (e.parameters && names.some(k => e.parameters[k] && e.parameters[k].length!==1))
    return fail('Invalid form data.');
  const get = k => typeof p[k] === 'string' ? p[k].trim() : '';
  const intent=get('intent'),sender=get('sender'),reply=get('reply'),note=get('note'),
    website=get('website'),requestId=get('requestId'),startedAt=Number(get('startedAt'));
  if (website) return fail('The submission could not be accepted.');
  const elapsed=Date.now()-startedAt;
  if (!Number.isFinite(elapsed)||elapsed<1200||elapsed>ONE_DAY) return fail('Please open the contact form again and review your message.');
  if (!INTENTS.includes(intent)||!note||note.length>1200||sender.length>70||reply.length>150)
    return fail('Check the topic, name, and message length.');
  if (/[\r\n\x00-\x1f\x7f]/.test(sender)) return fail('Invalid name.');
  if (reply && !/^[A-Za-z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]{0,125}[A-Za-z0-9])?\.[A-Za-z]{2,24}$/.test(reply))
    return fail('Enter a valid reply email or leave it blank.');
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestId))
    return fail('Please reopen the contact form.');
  return {ok:true,data:{intent,sender,reply,note,requestId:requestId.toLowerCase()}};
}
function reserve_(data) {
  const lock=LockService.getScriptLock();
  if (!lock.tryLock(3000)) return {ok:false,error:'The service is busy. Try again later.'};
  try {
    const now=Date.now(),props=PropertiesService.getScriptProperties();
    const raw=props.getProperty(STATE_KEY);
    const parsed=raw?JSON.parse(raw):[];
    if (!Array.isArray(parsed)) throw new Error('Invalid state');
    const entries=parsed.filter(x=>x&&typeof x.t==='number'&&now-x.t>=0&&now-x.t<ONE_DAY);
    const key=data.reply ? Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,data.reply.toLowerCase(),Utilities.Charset.UTF_8).map(x=>(x&255).toString(16).padStart(2,'0')).join('') : 'anonymous';
    if (entries.some(x=>x.id===data.requestId)) return {ok:false,error:'This delivery attempt was already processed. Check the earlier result before retrying.'};
    if (entries.length>=40||entries.filter(x=>now-x.t<TEN_MIN).length>=8||
        entries.filter(x=>x.k===key).length>=4||entries.filter(x=>x.k===key&&now-x.t<TEN_MIN).length>=2)
      return {ok:false,error:'The contact service has reached its temporary message limit. Please try later or use an email draft.'};
    if (MailApp.getRemainingDailyQuota()<1) return {ok:false,error:'The mail service has reached its daily limit. Please use an email draft.'};
    entries.push({t:now,k:key,id:data.requestId});
    props.setProperty(STATE_KEY,JSON.stringify(entries));
    return {ok:true};
  } finally {lock.releaseLock()}
}
function page_(title,message,ok) {
  // Only hardcoded messages are passed in; never reflect visitor text in HTML.
  return HtmlService.createHtmlOutput('<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>body{font:16px/1.55 system-ui,sans-serif;background:#171716;color:#f0ece5;margin:0;padding:34px}main{max-width:540px;margin:12vh auto}small{color:#b8b1a6}h1{font-size:32px;line-height:1.15;color:'+(ok?'#b3d0b9':'#e3b4a1')+'}</style></head><body><main><small>HET VYAS · CONTACT</small><h1>'+title+'</h1><p>'+message+'</p></main></body></html>').setTitle(title);
}
