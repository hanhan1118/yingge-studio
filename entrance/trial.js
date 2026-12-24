'use strict'
const opt = {"release":"488da50daef210819509ed23","rounds":600000,"entry":"/assets/index-DrceBHmG.js","styles":"/assets/index-Cdh453vT.css","keys":{"84e70ed81e5e3a3df392faebaa2717dd6569e6f391a053fa4aca7ec82714c50c":{"iv":"Tqu3HlP40bcKxgqo","salt":"ScUBN7T2M/dbzNG1JurRavNe","ct":"SCVOYaYqVE/sVg7xMDmvpeo1xW8gABLzM2f2yipzsFLw3P/owe+9KyUHCMOowGt4"},"51d56d092e787a04a742e4d086aaed797ad942df1833bab2f7fa09810578c71f":{"iv":"dp0N5/8rFhvZZ519","salt":"ll81OSx/eod5yN2NWIQ9/9YD","ct":"wlN9bIQgVSCi+t6MidQI/bhpdpV8GNPQqNPJhzr5XktHpNA2DMlEZ3ngs3pY/H1b"},"af48dbbb69b20c3c88cbec9ece14844bcbebde1e90242d650b33ab77751ff309":{"iv":"AxBHQwFssY7Yzs0W","salt":"IMPY98A4HuJqEXLJXIyQvPlx","ct":"Q/D03s5iTI09KHx+Zrf8rrsB/60i9RBjefZngR8fADGhf9hUYkLuTd2sBMyAi/Hs"},"d10e9e8808e2cebf3608b15fd2b0d1107266aa9f00ef295c8d9d7f85888d4e48":{"iv":"Yw7/yPrvyo9TxVS/","salt":"ru/54JFvHKQnYD1336DJWCrl","ct":"I9yuJIMpBjwmjJ+7GDlpB4d282rTpgZPhwznC647zxhOMfLEkMvR5rU1co11RK7p"},"2a619440feba7f817b946843893f75e27b38d79dac40bb208571396add913d49":{"iv":"7bKA3KaNVBJ3L3o3","salt":"oEChXKxM9/YxcGsbpJjWcWwC","ct":"7dntxQt5xpvTbCstmBsJj3eNCA2Gehl5+l8cYxUbs6EivmQgSo6/ID7/Tq7GzRkS"},"3faf36df3cd4c07c62d57a783a21e5d7175dd37833229a15b524b0bc5d5d1f6b":{"iv":"0yjWih0yTsrG0jt/","salt":"nVDolgVP/LLOHaqpnXLEyNGd","ct":"hLgy/4RzTdoM/q+GXACnZdeWw2ebUJVIlS0dIrPikRJhneKnbAUBFuR1dUyAtgdR"},"5c91e2ecee863efabe09b66b2347ebe148f5884575a261236d702ab5c8993979":{"iv":"pDHI6KCbZAhlykhH","salt":"wEl3pHBZRu6RF52gEz4WubW2","ct":"jbnrqQ4dzemrpyeS6NUZETIcsRk+S9MZX+yN8ms8lDeKgVOguqf+P+67H7EXt9PM"},"f0e075da498e2babcc92c2b7acc5305fd3b2ca99cab8cbd6110e3851818f8585":{"iv":"B8AiWt1/k3yFrWHP","salt":"knPhkLkT+kO9PbbAR+aHRPDh","ct":"MdCrZIaAe+J6r6CvcU3nmRXHEI9go6i4P0QFAoBYBgB7+kev1V7JKewHwzRaeBOV"},"70995d6725ec1270334ba29dc822d34c9e62f7a982ff7a7585e7d7bfb17087d2":{"iv":"vndvQJ+DPsVa0rwY","salt":"QSmTNoFomu/97TJSModGgVOO","ct":"EN6CxhI82Rqj4hcCmq1wjC4w9W0DovOGuQ+HPotQ4utlR49XK/7GXiitHAjkx/0J"},"68a313dabd85ab74f70b6dd8a2dd236b9323cdb96962462f41555c0176bfffad":{"iv":"yk/QgEd6N/+B5ANA","salt":"srugZMUiobKJegkM1IzM8uU4","ct":"zO+7TiQERHAoD7A28azCVtF7k0ygjXu0nGKmFtbRcEtHVg99wMe3FI6JiPoGHtku"},"c41e6856987eb9ff11a377ed896695af39df9c99a75daea5618489516ee5561f":{"iv":"WS9cIXxzmia5UtyC","salt":"jQzjGohsJKvodk3OpSSCmj+3","ct":"uYbRAPKkI0G5TVmmrxrJXcXDVIvDCqkZlIQomuU4w/Knl03HJvtQbL8DAQQC3Jiw"}},"dummy":{"iv":"sVXymBCQPn3r/HIN","salt":"gBwReRKmIlRUnwJrNxcc0z8W","ct":"SyYKkVc0zn18I1ezp71Cgwi6hh4lZpk7xGWMb+YghDDixkBEXyZdhMJtFPs8hJGc"}}
opt.entry='/yingge-studio'+opt.entry;opt.styles='/yingge-studio'+opt.styles
const $=s=>document.querySelector(s)
const form=$('#access'),account=$('#account'),pass=$('#password'),button=$('.enter'),notice=$('.notice')
const normalize=s=>s.toUpperCase().replace(/[\s-]/g,'')
const from64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const encode=t=>new TextEncoder().encode(t)
let loaded=false,pending=false
function error(msg){notice.textContent=msg;notice.classList.add('bad')}
function status(msg){notice.textContent=msg;notice.classList.remove('bad')}
const limit=async(work,ms=20000)=>{
 let timer
 try{return await Promise.race([work,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),ms)})])}
 finally{clearTimeout(timer)}
}
async function derive(a,p){
 const id=normalize(a),value=normalize(p)
 if(!/^YG\d{2}$/.test(id)||!/^[A-Z2-9]{20}$/.test(value))return null
 const hash=await crypto.subtle.digest('SHA-256',encode(opt.release+'|'+id))
 const slot=Array.from(new Uint8Array(hash),c=>c.toString(16).padStart(2,'0')).join('')
 const wrap=opt.keys[slot]||opt.dummy
 const secret=await crypto.subtle.importKey('raw',encode(id+'|'+value),'PBKDF2',false,['deriveKey'])
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:from64(wrap.salt),iterations:opt.rounds,hash:'SHA-256'},secret,{name:'AES-GCM',length:256},false,['unwrapKey'])
 try{
  return await crypto.subtle.unwrapKey('raw',from64(wrap.ct),key,{name:'AES-GCM',iv:from64(wrap.iv),additionalData:encode(opt.release+'|'+id)},'AES-GCM',false,['decrypt'])
 }catch{return null}
}
function dispatch(key){
 return new Promise((resolve,reject)=>{
  const pipe=new MessageChannel()
  pipe.port1.onmessage=e=>{pipe.port1.close();e.data==='ready'?resolve():reject(new Error(e.data))}
  navigator.serviceWorker.controller.postMessage({type:'start-trial',release:opt.release,key},[pipe.port2])
 })
}
async function attach(){
 const sw=navigator.serviceWorker
 if(!window.isSecureContext||!sw||!crypto.subtle||!window.indexedDB||!window.DecompressionStream)throw Error('browser')
 await sw.register('/yingge-studio/lesson-worker.js',{scope:'/yingge-studio/',updateViaCache:'none'})
 await sw.ready
 if(!sw.controller)await new Promise(resolve=>{const done=()=>{if(sw.controller){sw.removeEventListener('controllerchange',done);resolve()}};sw.addEventListener('controllerchange',done);done()})
}
async function openStudio(){
 if(loaded)return
 status('正在加载跟练室，请稍候…')
 button.disabled=true;button.textContent='加载课程中…'
 const res=await fetch('/yingge-studio/_trial/status',{cache:'no-store'})
 if(!res.ok||!(await res.json()).remaining)throw Error('storage')
 const css=document.createElement('link')
 css.rel='stylesheet';css.href=opt.styles;css.media='print'
 const cssReady=new Promise((ok,fail)=>{css.onload=ok;css.onerror=()=>fail(Error('network'))})
 document.head.appendChild(css)
 const preload=document.createElement('link')
 preload.rel='modulepreload';preload.href=opt.entry
 document.head.appendChild(preload)
 await limit(cssReady,42000)
 pass.value='';account.value=''
 if(!/^#(practice(\/(base|swing|join|weight|touch|flow))?|lessons|history|heritage(\/[01678])?)$/.test(location.hash))history.replaceState(null,'','/yingge-studio/#practice/swing')
 const root=document.createElement('div')
 root.id='root'
 const launch=document.createElement('div')
 launch.style.cssText='padding:20vh 24px;text-align:center'
 launch.textContent='正在准备练习…'
 root.appendChild(launch)
 document.body.replaceChildren(root)
 $('#trial-style')?.remove()
 css.media='all';document.body.style.cssText='margin:0;background:#faf8f3'
 loaded=true
 try{await import(opt.entry)}catch{
  launch.textContent='加载中断，请检查网络后重试。'
  const retry=document.createElement('button');retry.textContent='重新加载';retry.style.cssText='display:block;margin:24px auto;padding:12px 24px;background:#ac301d;color:white;border-radius:12px'
  retry.onclick=()=>location.reload();launch.appendChild(retry)
 }
}
$('.eye').addEventListener('click',function(){
 const show=pass.type==='password'
 pass.type=show?'text':'password';this.setAttribute('aria-pressed',String(show));this.setAttribute('aria-label',show?'隐藏密码':'显示密码')
})
window.addEventListener('pagehide',()=>{pass.value=''})
window.addEventListener('pageshow',e=>{if(e.persisted&&!loaded)location.reload()})
const unsupported='请在新版 Chrome、Edge 或 Safari 中独立打开，允许网站存储。'
const connect=()=>limit(attach(),18000)
let ready=connect().then(()=>true,()=>false)
ready.then(async ok=>{
 if(!ok){if(!pending)error(unsupported);return}
 try{
  const r=await fetch('/yingge-studio/_trial/status',{cache:'no-store'})
  if(!pending&&r.ok&&(await r.json()).remaining)await openStudio()
 }catch{if(!pending&&!loaded)error('恢复试用时网络中断，请重新登录。')}
})
form.addEventListener('input',()=>{if(!pending)status('')})
form.addEventListener('submit',async e=>{
 e.preventDefault()
 if(pending||loaded)return
 pending=true;button.disabled=true;button.textContent='正在验证…';status('')
 try{
  if(!(await ready)){ready=connect().then(()=>true,()=>false);if(!await ready)throw Error('browser')}
  const key=await derive(account.value,pass.value)
  pass.value=''
  if(!key){error('账号或密码有误，请核对试用卡后重试。');pass.focus();return}
  await limit(dispatch(key))
  if('BroadcastChannel'in window){const ch=new BroadcastChannel('yg-studio-access');ch.postMessage('lock');ch.close()}
  await openStudio()
 }catch(err){
  pass.value=''
  if(err.message==='browser'||err.message==='storage')error(unsupported)
  else if(err.message==='update')error('课程刚刚更新，请刷新页面后重新登录。')
  else error('课程加载中断，请检查网络并刷新页面。')
 }finally{
  if(!loaded){pending=false;button.disabled=false;button.textContent='登录并开始试用'}
 }
})
button.disabled=false
