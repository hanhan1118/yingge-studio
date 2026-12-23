'use strict'
const opt = {"release":"d9fc65ac4c1fbf13fa1df45d","rounds":600000,"entry":"/assets/index-jNserjf2.js","styles":"/assets/index-BG2lHSfx.css","keys":{"01dd97203a915a13eaab3b0cef451928ec18473f185327c5c0370715a3991d9f":{"iv":"N87i+H2tincK1HYy","salt":"z4kCzxcXihBTyXBRV8uYNWpu","ct":"hPouVOhDSPRQ8L7Vm2bdW1BI9sb0WE+dcIqGPq9fkidfXjM/ZGJQPGi0kAuLA/m3"},"e0e39bf1f444ad9b5267025ce98b261bb7c031129ac2fc1ec86b6ac918fc1da2":{"iv":"Fe/5I2YTksu/6+7T","salt":"08rtmgNNUWEQQCUn/9TQmsR3","ct":"NsO6Y/M29D24pE4yRN2OrN8fL2aZqtNQ4djSxb0u8jjgFO6mQ05KPdad8qHnpXZB"},"d12694e88bf0e86c41b8d9f846b783475d2ae897900edb0b96dd577ee593cbf9":{"iv":"GrSvlcXXLmNmfwpA","salt":"vlfHMTTIy6sbBjZA1VPkI7WN","ct":"Z+KkvmzaIzN8L1z+Wj0Q/PDbrS94F+SEBg5RCVKLzcX6RGtNz6VsG1UxNnB4D4iu"},"b2e52cdfe24a1e7873f5ea760a6f6d10b1c5e52d10ea6e338c4881a868e9f61d":{"iv":"izv9ZKEuSBC0rg/K","salt":"Zott30mWklBjgThY4JdzgMjB","ct":"x8GC9yFZXgip2bY1sQSGGAzz9/ZpPRKsKQi8kHRD91uWRObTrXuW9b+aSFz5FixC"},"ad54961210fa637c7971e0c06483055b358a8728f8ec50ea788f303d85cd2fa2":{"iv":"mebDQolVIbIr7Ik4","salt":"5JlP2mt4aH44ZbkMf3tpAEPL","ct":"/ERdzgMRGYcPRQxkNO2iFujSPBDJRurDq9djWgFmcFbhmZkijIbXWEdB0pjvRCZB"},"bc53e3d550773c29a5971ef8b65c8aa0e031fa352e0588ee3cbafe0fd6405ca6":{"iv":"EKDrMf8qyoewqejI","salt":"7IXuecbqt/PDeuHAawRykkt0","ct":"ZIgVfI7LSn/8VRA8/h6412V66qD3bPDpjcr+18KpVSHkI5VX+aVfPaIktAbBsOaN"},"449fbad8140ab5836700fa52ce06efa6f80086db275f72825b1f684734918f06":{"iv":"klT7mrEG9PXQCOsB","salt":"FIgdvaHXBqMR7prR43tQ1+KA","ct":"NBsf6WeHtD413ex9QHb9w96d6vG/yAvQj4IAJKe94f/Vb/IUFPcl9gqo2CGlhWdo"},"1171b55d32211b5ad150992c35bf38a282fcc21ca91be0c96947a151620f729c":{"iv":"jo0j9vYXdhRtRUCa","salt":"DxOtXgkWo49KIMnfU+KO/onZ","ct":"FmW5SKiIDM2LCmyouBN+NxEbnku++njTKcRtYfQ7rC3OLDAsF28TMCDaLzHSofEK"},"5792fc41e99ea7cfd79d7dc7a212fe6276e980b9d07e19ba7aa48db51203b51e":{"iv":"YKaLl9VxNZqWTnxF","salt":"hP0Slu/weQb6KvFWEzipmjVU","ct":"wfjL+7Qs8wsSS3NPWnFXe8NXtt/GX2zBtrnn7vdSclmYOVT8Ucb9elerFagKlVUA"},"a670bc2ec4292ba3470e88bef480ad57532d4ef0b8786259f91156ff684a1b1b":{"iv":"P9/hRqOFzAPrCCjf","salt":"92WKvtc27bumR7zTcFAkRukt","ct":"2YQuYIivn4NN7eDnuuTml7Cv2HuQ/SVCOVEGg/Jsh5T0JSEvQBnQc3YdW/mdP6At"},"777650a2a9b3267f443fa93adc4ecc5efbf76ebd913b970fccf0cb7957ca91b3":{"iv":"cYtEJVB0SJSGLCv8","salt":"YjDWCU3t6xXDy+mdMYNRWN5J","ct":"kfXzPt+IvRcmOU1qyzGf4v91QrwuPjSNk8btbVqJgUGvt0l/MnfCHBLLNRS4yhji"}},"dummy":{"iv":"vQ3HxLfWndBTPwC/","salt":"K0lO306Z8pXqXAshqzq+SACs","ct":"dUA6DU2Ewcx281H1gZsicXj4XMQevgZFVvcsGBs4JwNBROlUkUe+XJFGWWXwcqSF"}}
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
