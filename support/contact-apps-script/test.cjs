const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const crypto = require('node:crypto');
const source = fs.readFileSync(__dirname+'/Code.gs','utf8');
function setup({failMail=false,quota=100,lockOk=true}={}){
  const props = new Map(),sent=[];
  const env={Date,JSON,Number,Array,MailApp:{getRemainingDailyQuota:()=>quota,sendEmail:x=>{if(failMail)throw Error('mock failure');sent.push(x)}},
    LockService:{getScriptLock:()=>({tryLock:()=>lockOk,releaseLock(){}})},
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.get(k)||null,setProperty:(k,v)=>props.set(k,v)})},
    Utilities:{DigestAlgorithm:{SHA_256:'sha256'},Charset:{UTF_8:'utf8'},computeDigest:(_,x)=>[...crypto.createHash('sha256').update(x).digest()]},
    HtmlService:{createHtmlOutput:html=>({html,setTitle(title){this.title=title;return this}})}};
  vm.createContext(env);vm.runInContext(source,env);
  return {env,sent,props};
}
function event(overrides={}){
  const p={intent:'Project idea',sender:'Demo Visitor',reply:'visitor@example.com',note:'A simulated test message; do not send.',website:'',startedAt:String(Date.now()-2500),requestId:crypto.randomUUID(),...overrides};
  return {parameter:p,parameters:Object.fromEntries(Object.entries(p).map(([k,v])=>[k,[v]])),postData:{length:JSON.stringify(p).length}};
}
{
  const {env,sent}=setup();const e=event({to:'attacker@example.org'});
  assert.equal(env.doPost(e).title,'Message accepted');
  assert.equal(sent.length,1);assert.equal(sent[0].to,'hetvyas148@gmail.com');assert.equal(sent[0].replyTo,'visitor@example.com');
  assert.equal(env.doPost(e).title,'Message not sent');assert.equal(sent.length,1);
  assert.equal(env.doPost(event()).title,'Message accepted');assert.equal(env.doPost(event()).title,'Message not sent');
  assert.equal(sent.length,2);
}
for(const patch of [{website:'spam'},{intent:'Unknown'},{note:'x'.repeat(1201)},{reply:'hi@example.com\nBcc: malicious@example.com'},{sender:'x\nY'},{startedAt:String(Date.now())},{requestId:'invalid'}]){
 const {env,sent}=setup();assert.equal(env.doPost(event(patch)).title,'Message not sent');assert.equal(sent.length,0);
}
for(const options of [{failMail:true},{quota:0},{lockOk:false}]){
 const {env,sent}=setup(options);assert.equal(env.doPost(event()).title,'Message not sent');assert.equal(sent.length,0);
}
{
 const {env,sent}=setup();for(let i=0;i<8;i++)assert.equal(env.doPost(event({reply:`person${i}@example.com`})).title,'Message accepted');
 assert.equal(env.doPost(event({reply:'another@example.com'})).title,'Message not sent');assert.equal(sent.length,8);
}
console.log('Contact mock: fixed recipient, successful acceptance, validation, duplicate/rate caps, quota and send failures passed. No real mail sent.');
