const timeKeys=["T_HOME_SEC", "T_RECENT_SEC", "T_FREQUENCY_SEC", "T_MEMBER_SEC", "T_INCENTIVE_SEC", "T_TRANSPORT_SEC", "T_PURPOSE_SEC", "T_FACTOR_SEC", "T_IMG_YES_SEC", "T_IMG_TREE_SEC", "T_IMG_DING_SEC", "T_IMG_YOURS_SEC", "T_IMG_IDEAL_SEC", "CBC_INTRO_SEC", "CBC_01_SEC", "CBC_02_SEC", "CBC_03_SEC", "CBC_04_SEC", "CBC_05_SEC", "CBC_06_SEC", "CBC_07_SEC", "CBC_08_SEC", "CBC_09_SEC", "CBC_10_SEC", "T_GENDER_SEC", "T_ROLE_SEC", "T_FAMILY_SEC", "T_TRAIT_SEC", "T_CHANNEL_SEC", "T_PHONE_SEC", "T_EMAIL_SEC"]
// Script loaded before app.js. Save only accumulated milliseconds, never performance.now() origins.
let activeKey=null, since=null, epoch=0, suspended=false
function startClock(k){
 activeKey=k
 state.elapsed??={}
 state.elapsed[k]??=0
 since=document.hidden||suspended?null:performance.now()
}
function checkpoint(pause){
 if(activeKey&&since!==null){
  const now=performance.now()
  state.elapsed[activeKey]+=Math.max(0,now-since)
  since=pause?null:now
  save()
 }
}
function endClock(){
 epoch++
 checkpoint(true)
 activeKey=null
 since=null
}
function syncClock(){
 if(document.hidden||suspended)checkpoint(true)
 else if(activeKey&&since===null)since=performance.now()
}
document.addEventListener('visibilitychange',syncClock)
window.addEventListener('pagehide',()=>{suspended=true;syncClock()})
window.addEventListener('pageshow',()=>{suspended=false;syncClock()})
setInterval(()=>checkpoint(false),2000)
async function waitCards(i){
 const token=epoch,box=$('options'),next=$('next')
 const imgs=[...box.querySelectorAll('.cards img')]
 box.inert=true
 next.disabled=true
 $('err').textContent='圖卡載入中…'
 try{
  if(imgs.length!==2)throw Error()
  await Promise.all(imgs.map(img=>img.decode?img.decode():new Promise((ok,no)=>{
    if(img.complete)return img.naturalWidth?ok():no()
    img.onload=ok;img.onerror=no
  })))
  if(token!==epoch)return
  startClock(timeKeys[i-1])
  box.inert=false
  update()
 }catch(e){
  if(token===epoch)$('err').innerHTML='圖卡無法載入，尚未計時。<button onclick="location.reload()">重新載入</button>'
 }
}
function timingData(){
 const out={}
 for(const key of timeKeys)out[key]=state.elapsed?.[key]==null?null:Math.round(state.elapsed[key])/1000
 const seconds=Object.values(out)
 out.TOTAL_SEC=seconds.includes(null)?null:Math.round(seconds.reduce((a,b)=>a+b,0)*1000)/1000
 out.CBC_TIME_SEC=JSON.stringify(timeKeys.slice(14,24).map(k=>out[k]))
 return out
}
