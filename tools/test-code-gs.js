const fs=require('fs'),crypto=require('crypto'),vm=require('vm');
let rows={Codes:[['Code','Assigned To','Created','Note'],["'111111",'Old',new Date('2026-01-01'),'legacy']],Log:[['Time','Code','Assigned To','Type']]};
const props={ADMIN_CODE:'2546',TOKEN_SECRET:'s3cret'};
function mkSheet(n){const a=()=>rows[n];return{getDataRange:()=>({getValues:()=>a().map(r=>r.map(v=>typeof v==='string'&&v[0]==="'"?v.slice(1):v))}),getRange:(r,c,nr,nc)=>({getValue:()=>(a()[r-1]||[])[c-1]??'',setValue:v=>{while(a().length<r)a().push([]);const row=a()[r-1];while(row.length<c)row.push('');row[c-1]=v},getValues:()=>a().slice(r-1,r-1+nr).map(x=>x.slice()),setNumberFormat(){}}),appendRow:r=>a().push(r),getLastRow:()=>a().length,getLastColumn:()=>6,setFrozenRows(){},deleteRow:i=>a().splice(i-1,1)}}
const ctx={Utilities:{sleep(){},computeHmacSha256Signature:(m,k)=>[...crypto.createHmac('sha256',k).update(m).digest()],base64EncodeWebSafe:b=>Buffer.from(b).toString('base64url'),getUuid:()=>crypto.randomUUID()},
PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k],setProperty:(k,v)=>props[k]=v})},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:n=>rows[n]?mkSheet(n):null,insertSheet:n=>{rows[n]=[];return mkSheet(n)}})},
ContentService:{createTextOutput:s=>({s,setMimeType(){return this}}),MimeType:{JSON:1}},Date,Math,JSON,String,Number};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..','apps-script','Code.gs'),'utf8'),ctx);
const call=o=>JSON.parse(ctx.doPost({postData:{contents:JSON.stringify(o)}}).s);
const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b)){console.log('FAIL',m,a,b);process.exitCode=1}else console.log('ok',m)};
const adm=call({action:'login',code:'2546'}); const A={token:adm.token,exp:adm.exp};
let r=call({action:'addCode',code:'424242',assignedTo:'Bob',...A}); eq(r.ok,true,'add');
const t=call({action:'login',code:'424242'}); eq(t.ok,true,'tester login');
const chk=()=>call({action:'check',code:'424242',token:t.token,exp:t.exp,admin:false}).ok;
eq(chk(),true,'check ok before revoke');
eq(call({action:'revokeCode',code:'424242'}).ok,false,'non-admin revoke rejected');
r=call({action:'revokeCode',code:'424242',...A}); eq(r.codes.find(c=>c.code==='424242').revoked,true,'revoked flag listed');
eq(r.codes.find(c=>c.code==='111111').revoked,false,'legacy row untouched');
eq(chk(),false,'existing session killed');
eq(call({action:'login',code:'424242'}).error,'revoked','login blocked');
r=call({action:'revokeCode',code:'424242',revoked:false,...A}); eq(r.codes.find(c=>c.code==='424242').revoked,false,'unrevoked');
eq(chk(),false,'old session stays dead after unrevoke');
const w=Date.now();while(Date.now()-w<5);const t2=call({action:'login',code:'424242'}); eq(t2.ok,true,'login works after unrevoke');
eq(call({action:'check',code:'424242',token:t2.token,exp:t2.exp,admin:false}).ok,true,'new session valid');
eq(call({action:'revokeCode',code:'999999',...A}).error,'not_found','unknown code');
const old=call({action:'login',code:'111111'}); eq(call({action:'check',code:'111111',token:old.token,exp:old.exp}).ok,true,'legacy code session valid');
call({action:'revokeCode',code:'111111',...A}); eq(call({action:'check',code:'111111',token:old.token,exp:old.exp}).ok,false,'legacy revoke kills');
call({action:'removeCode',code:'424242',...A}); eq(chk(),false,'remove still kills');
eq(call({action:'check',admin:true,token:adm.token,exp:adm.exp}).ok,true,'admin check unaffected');
eq(rows.Codes[0],['Code','Assigned To','Created','Note','Revoked','Revoked At'],'headers');
console.log(rows.Log.map(x=>x[3]).join(','));
