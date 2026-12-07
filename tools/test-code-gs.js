const fs=require('fs'),crypto=require('crypto'),vm=require('vm');
let rows={Codes:[['Code','Assigned To','Created','Note'],["'111111",'Old',new Date('2026-01-01'),'legacy']],Log:[['Time','Code','Assigned To','Type']]};
const props={ADMIN_CODE:'2546',TOKEN_SECRET:'s3cret'};
function mkSheet(n){const a=()=>rows[n];return{getDataRange:()=>({getValues:()=>a().map(r=>r.map(v=>typeof v==='string'&&v[0]==="'"?v.slice(1):v))}),getRange:(r,c,nr,nc)=>({getValue:()=>(a()[r-1]||[])[c-1]??'',setValue:v=>{while(a().length<r)a().push([]);const row=a()[r-1];while(row.length<c)row.push('');row[c-1]=v},getValues:()=>a().slice(r-1,r-1+(nr||1)).map(x=>x.slice()),setNumberFormat(){}}),appendRow:r=>a().push(r),getLastRow:()=>a().length,getLastColumn:()=>Math.max(7,...a().map(r=>r.length)),setFrozenRows(){},deleteRow:i=>a().splice(i-1,1)}}
const ctx={Utilities:{sleep(){},computeHmacSha256Signature:(m,k)=>[...crypto.createHmac('sha256',k).update(m).digest()],base64EncodeWebSafe:b=>Buffer.from(b).toString('base64url'),getUuid:()=>crypto.randomUUID()},
PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k],setProperty:(k,v)=>props[k]=v})},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:n=>rows[n]?mkSheet(n):null,insertSheet:n=>{rows[n]=[];return mkSheet(n)}})},
ContentService:{createTextOutput:s=>({s,setMimeType(){return this}}),MimeType:{JSON:1}},Date,Math,JSON,String,Number};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..','apps-script','Code.gs'),'utf8'),ctx);
const call=o=>JSON.parse(ctx.doPost({postData:{contents:JSON.stringify(o)}}).s);
const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b)){console.log('FAIL',m,a,b);process.exitCode=1}else console.log('ok',m)};
const tick=()=>{const w=Date.now();while(Date.now()-w<5);};

const adm=call({action:'login',code:'2546'}); const A={token:adm.token,exp:adm.exp};
eq(adm.ok,true,'owner login ok');
eq(!!adm.admin,true,'owner is admin');
eq(!!adm.owner,true,'owner flag on login');
eq(call({action:'check',admin:true,token:adm.token,exp:adm.exp}).owner,true,'owner check returns owner');

let r=call({action:'addCode',code:'424242',assignedTo:'Bob',...A}); eq(r.ok,true,'add');
r=call({action:'addCode',code:'555555',assignedTo:'Pat',...A}); eq(r.ok,true,'add second tester');
const t=call({action:'login',code:'424242'}); eq(t.ok,true,'tester login');
eq(!!t.admin,false,'tester not admin');
eq(!!t.owner,false,'tester not owner');
const chk=()=>call({action:'check',code:'424242',token:t.token,exp:t.exp,admin:false}).ok;
eq(chk(),true,'check ok before revoke');
eq(call({action:'revokeCode',code:'424242'}).ok,false,'non-admin revoke rejected');
r=call({action:'revokeCode',code:'424242',...A}); eq(r.codes.find(c=>c.code==='424242').revoked,true,'revoked flag listed');
eq(r.codes.find(c=>c.code==='111111').revoked,false,'legacy row untouched');
eq(chk(),false,'existing session killed');
eq(call({action:'login',code:'424242'}).error,'revoked','login blocked');
eq(call({action:'setAdmin',code:'424242',admin:true,...A}).error,'revoked','cannot promote revoked code');
r=call({action:'revokeCode',code:'424242',revoked:false,...A}); eq(r.codes.find(c=>c.code==='424242').revoked,false,'unrevoked');
eq(chk(),false,'old session stays dead after unrevoke');
tick();
const t2=call({action:'login',code:'424242'}); eq(t2.ok,true,'login works after unrevoke');
eq(call({action:'check',code:'424242',token:t2.token,exp:t2.exp,admin:false}).ok,true,'new session valid');
eq(call({action:'revokeCode',code:'999999',...A}).error,'not_found','unknown code');
const old=call({action:'login',code:'111111'}); eq(call({action:'check',code:'111111',token:old.token,exp:old.exp}).ok,true,'legacy code session valid');
call({action:'revokeCode',code:'111111',...A}); eq(call({action:'check',code:'111111',token:old.token,exp:old.exp}).ok,false,'legacy revoke kills');
call({action:'revokeCode',code:'111111',revoked:false,...A});
tick();
eq(call({action:'login',code:'111111'}).ok,true,'legacy unrevoked can log in');

// --- setAdmin ---
eq(call({action:'setAdmin',code:'424242',admin:true,token:t2.token,exp:t2.exp,sessionCode:'424242'}).ok,false,'tester cannot setAdmin');
eq(!!call({action:'setAdmin',code:'424242',admin:true}).ok,false,'unauth setAdmin rejected');
eq(call({action:'setAdmin',code:'999999',admin:true,...A}).error,'not_found','setAdmin missing code');
eq(call({action:'setAdmin',code:'2546',admin:true,...A}).error,'reserved','cannot promote owner code');
r=call({action:'setAdmin',code:'424242',admin:true,...A});
eq(r.ok,true,'owner promotes Bob');
eq(r.codes.find(c=>c.code==='424242').admin,true,'admin flag listed');
eq(r.codes.find(c=>c.code==='555555').admin,false,'other code not admin');
eq(r.codes.find(c=>c.code==='111111').admin,false,'legacy not admin');
eq(rows.Log.some(x=>x[3]==='made admin'&&String(x[1]).replace(/^'/,'')==='424242'),true,'logged made admin');

const al=call({action:'login',code:'424242'});
eq(al.ok,true,'promoted login ok');
eq(!!al.admin,true,'promoted is admin');
eq(!!al.owner,false,'promoted is not owner');
const PA={token:al.token,exp:al.exp,sessionCode:'424242'};
eq(call({action:'check',...PA,admin:true}).ok,true,'promoted admin check ok');
eq(!!call({action:'check',...PA,admin:true}).owner,false,'promoted check not owner');
eq(call({action:'listCodes',...PA}).ok,true,'promoted can listCodes');
eq(call({action:'getLog',...PA}).ok,true,'promoted can getLog');
eq(call({action:'addCode',...PA,code:'666666',assignedTo:'Sam'}).ok,true,'promoted can addCode');
eq(call({action:'setAdmin',...PA,code:'555555',admin:true}).error,'not_owner','promoted cannot setAdmin');
eq(call({action:'revokeCode',code:'424242',...PA}).error,'not_owner','promoted cannot revoke an admin code');
eq(call({action:'removeCode',code:'424242',...PA}).error,'not_owner','promoted cannot remove an admin code');
eq(call({action:'revokeCode',...PA,code:'555555'}).ok,true,'promoted can revoke a tester');
call({action:'revokeCode',...PA,code:'555555',revoked:false});
eq(call({action:'removeCode',...PA,code:'666666'}).ok,true,'promoted can remove a tester');

r=call({action:'setAdmin',code:'424242',admin:false,...A});
eq(r.codes.find(c=>c.code==='424242').admin,false,'demoted');
eq(rows.Log.some(x=>x[3]==='admin removed'&&String(x[1]).replace(/^'/,'')==='424242'),true,'logged admin removed');
eq(call({action:'check',...PA,admin:true}).ok,false,'demote kills admin session');
eq(call({action:'listCodes',...PA}).error,'not_admin','demoted token cannot call admin');
tick();
const after=call({action:'login',code:'424242'});
eq(!!after.admin,false,'demoted login is tester');
eq(after.ok,true,'demoted can log in as tester');

// re-promote, then revoke/remove by owner kills session
r=call({action:'setAdmin',code:'424242',admin:true,...A});
tick();
const al2=call({action:'login',code:'424242'});
const PA2={token:al2.token,exp:al2.exp,sessionCode:'424242',admin:true};
eq(call({action:'check',...PA2}).ok,true,'re-promoted session ok');
call({action:'revokeCode',code:'424242',...A});
eq(call({action:'check',...PA2}).ok,false,'owner revoke of admin code kills session');
call({action:'revokeCode',code:'424242',revoked:false,...A});
tick();
const al3=call({action:'login',code:'424242'});
eq(!!al3.admin,true,'unrevoked admin still admin');
const PA3={token:al3.token,exp:al3.exp,sessionCode:'424242',admin:true};
call({action:'removeCode',code:'424242',...A});
eq(call({action:'check',...PA3}).ok,false,'owner remove of admin code kills session');

eq(call({action:'check',admin:true,token:adm.token,exp:adm.exp}).ok,true,'owner check unaffected');
eq(rows.Codes[0],['Code','Assigned To','Created','Note','Revoked','Revoked At','Admin'],'headers include Admin');
console.log('log types:',rows.Log.map(x=>x[3]).join(','));
if(process.exitCode)console.log('FAILED');else console.log('ALL PASS');
