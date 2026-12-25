let pending=null,busy=false
function safeText(s){
 const value=s.trim()
 return /^[=+@-]/.test(value)?'文字：'+value:value
}
function payloads(){
 const A={RID:state.id,VERSION:'V17',...timingData(),CBC_JSON:state.payload.CBC_JSON}
 const B={RID:state.id,PHONE:phoneValue()==='無'?'無':'TW_'+phoneValue(),EMAIL:safeText(answers[31].text)}
 if(!state.verified||!eligible()||!phoneOK()||state.log.length!==10)throw Error('Incomplete')
 function encode(i,k){
  const a=answers[i]
  A[k]=a.v.map(j=>j+1).sort((x,y)=>x-y).join('|')||'NONE'
  if([6,8,26,29].includes(i))A[k+'_OTHER']=a.v.some(j=>Q[i].o[j]==='其他')?safeText(a.text):''
 }
 ;['AGE','REGION','VISITED','RECENT','FREQUENCY','MEMBER','INCENTIVE','TRANSPORT','PURPOSE'].forEach((k,i)=>encode(i,k))
 ;['YES','TREE','DING','YOURS','IDEAL'].forEach((k,i)=>encode(i+10,'IMG_'+k))
 encode(25,'GENDER');encode(26,'ROLE');encode(27,'FAMILY');encode(29,'CHANNEL')
 for(const [i,group] of [[9,'FACTOR'],[28,'TRAIT']])
  answers[i].v.forEach((v,j)=>A[group+'_'+String(j+1).padStart(2,'0')]=v)
 function body(k,data){
  const params=new URLSearchParams()
  for(const [name,id] of Object.entries(forms[k].entries)){
   if(data[name]==null)throw Error(name)
   params.set(id,data[name])
  }
  return params
 }
 return {A:body('A',A),B:body('B',B)}
}
function receipt(){
 window.scrollTo(0,0)
 const done=state.phase==='sent'
 const title=busy?'正在傳送，請勿關閉網頁':done?'謝謝您完成填答！':'傳送狀態尚未確認'
 const note=busy?'請稍候…':done?'已發出問卷與聯絡資料的送出請求。請保留問卷編號，實際收件及禮券資格以學會核對結果為準。':'請保留問卷編號，供台灣行銷科學學會查核。'+(pending?'請確認連線後再重試。若先前資料已送達，可能產生重複紀錄。':'請勿重複填答。')
 app.innerHTML='<div class="box" role="status"><b>台灣行銷科學學會</b><h2>'+title+'</h2><p>'+note+'</p><p style="overflow-wrap:anywhere">問卷編號 <span id="rid"></span></p>'+(!busy&&pending?'<button class="go" onclick="transmit()">重試傳送</button>':'')+'</div>'
 $('rid').textContent=state.id
}
function submitSurvey(){
 if(state.phase||busy)return
 endClock()
 try{pending=payloads()}catch{
  $('err').textContent='作答紀錄不完整，尚未送出。請保留頁面並聯絡學會。'
  return
 }
 n=Q.length
 delete answers[30];delete answers[31]
 return transmit()
}
async function transmit(){
 if(busy||!pending)return
 busy=true
 try{
  for(const k of ['A','B']){
   if(!pending[k])continue
   state.phase=k
   save();receipt()
   const ctrl=new AbortController()
   const timer=setTimeout(()=>ctrl.abort(),25000)
   try{
    const r=await fetch(forms[k].url,{method:'POST',mode:'no-cors',referrerPolicy:'no-referrer',credentials:'omit',body:pending[k],signal:ctrl.signal,keepalive:true})
    if(r.type!=='opaque'&&!r.ok)throw Error(k)
    delete pending[k]
   }finally{clearTimeout(timer)}
  }
  pending=null
  state.phase='sent'
  save()
 }catch{
  // An interrupted request might have arrived. Never retry automatically.
 }finally{busy=false;receipt()}
}
