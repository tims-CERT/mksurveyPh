const sections=['填答資格','到店與消費習慣','選擇藥局的考量','品牌形象','藥局方案比較','基本資料','個人特質','資訊來源','禮券聯絡方式']
const logos=new Map([['躍獅藥局','yes.webp'],['大樹藥局','tree.webp'],['佑全保健藥妝','yours.webp'],['丁丁藥局','ding.webp']])
const traitSymbols=new Map([
 ['藥師服務專業','M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2 M4 6h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z M12 10v7m-3.5-3.5h7'],
 ['品牌值得信任','M12 2 3.5 5.5v6c0 5 4.5 9 8.5 10.5 4-1.5 8.5-5.5 8.5-10.5v-6Z M8 12l3 3 5-6'],
 ['品牌知名度高','M12 2 15 8.5 22 9.5 17 14.5 18.2 21.5 12 18 5.8 21.5 7 14.5 2 9.5 9 8.5Z'],
 ['門市地點便利','M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'],
 ['商品種類齊全','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 ['優惠促銷活動多','M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4Z M9 15l6-6 M9 9h.3m5.4 6h.3'],
 ['環境乾淨整潔','M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Z M19 2v6m-3-3h6 M20 17v4m-2-2h4'],
 ['服務態度親切','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z M8 10v.7m8-.7v.7M8 15q4 5 8 0'],
 ['服務流程快速','M13 2 4 14h7l-1 8 10-13h-8Z'],
 ['重視社區健康照護','M12 22 3 13C-2 6 6 0 12 6c6-6 14 0 9 7Z M12 9v7m-3.5-3.5h7'],
])
const purposeSymbols=new Map([
 ['憑處方箋領藥','M5 2h10l4 4v16H5Z M14 2v5h5 M8 9h4m-2-2v4 M8 15h8m-8 3h6'],
 ['購買非處方藥品','M4 13 13 4a5 5 0 0 1 7 7l-9 9a5 5 0 0 1-7-7Z M8.5 8.5l7 7'],
 ['購買保健食品','M6 2h12v4H6Z M8 6v2l-3 3v9q0 2 2 2h10q2 0 2-2v-9l-3-3V6 M9 18q-1-6 7-6 0 7-7 6Zm0 0 3-3'],
 ['購買醫療照護耗材','M3 14 14 3q2-2 4 0l3 3q2 2 0 4L10 21q-2 2-4 0l-3-3q-2-2 0-4Z M7 10l7 7m-4-10 7 7 M6.5 15.5h.1m2 2h.1m6.8-11h.1m2 2h.1'],
 ['購買長照生活輔具','M12 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z M10 7l1 6h6l3 6 2-1 M11 9h5 M7 10a6 6 0 1 0 8 7'],
 ['購買婦幼及嬰幼兒用品','M8 7q0-2 2-2V3a2 2 0 0 1 4 0v2q2 0 2 2 M6 7h12v4H6Z M8 11l-2 3v6q0 2 2 2h8q2 0 2-2v-6l-2-3 M6 15h5m-5 3h3'],
 ['購買個人清潔及美容保養用品','M3 11h12v9q0 2-2 2H5q-2 0-2-2Z M6 11V7h6v4 M9 7V3m-4 0h10l2 2 M7 16h4 M20 9v6m-3-3h6'],
 ['進行用藥或健康諮詢','M7 4h10a5 5 0 0 1 5 5v4a5 5 0 0 1-5 5H9l-6 4 1-5q-2-1-2-4V9a5 5 0 0 1 5-5Z M12 8v6m-3-3h6'],
 ['進行健康檢測','M3 4h18a1 1 0 0 1 1 1v12H2V5a1 1 0 0 1 1-1Z M2 11h5l2-4 4 7 2-5 2 2h5 M12 17v4m-5 0h10'],
 ['其他','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z M7 12h.5m4.25 0h.5m4.25 0h.5']
])
function purposeVisuals(){
 const grid=app.querySelector('.opts')
 grid.classList.add('purposes')
 grid.querySelectorAll('.opt').forEach(button=>{
  const label=button.textContent, title=label.split('（')[0]
  const text=document.createElement('span')
  text.textContent=title
  if(label!==title){
   const examples=document.createElement('small')
   examples.textContent=label.slice(title.length)
   text.append(examples)
  }
  button.replaceChildren(text)
  addTraitIcon(button,purposeSymbols.get(title))
 })
}
function addTraitIcon(button,symbol){
 const path=typeof symbol==="string"?symbol:traitSymbols.get(button.textContent)
 if(path)button.insertAdjacentHTML('afterbegin','<span class="trait-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg></span>')
}
function brandVisuals(q){
 if(q.q==="您通常前往「藥局」的主要目的為何？")return purposeVisuals()
 if(q.s===3){
  const name=q.q.match(/「(.+?)」/)[1],ideal=name==='理想的藥局'
  const heading=app.querySelector('h2'),panel=document.createElement('div')
  panel.className='identity'+(ideal?' dream':'')
  const img=new Image()
  img.alt=ideal?'消費者走進心中理想的藥局':name+'標誌'
  img.src=ideal?'ideal-visit.webp':logos.get(name)
  heading.before(panel)
  panel.append(heading,img)
  app.querySelector('.opts').classList.add('traits')
  app.querySelectorAll(".traits .opt").forEach(addTraitIcon)
 }else if(q.o.some(v=>logos.has(v))){
  const grid=app.querySelector('.opts')
  grid.classList.add('brands')
  grid.querySelectorAll('.opt').forEach((button,j)=>{
   const name=q.o[j]
   if(!logos.has(name))return
   const img=new Image(),caption=document.createElement('span')
   img.alt=''
   img.src=logos.get(name)
   caption.textContent=name
   button.classList.add('brand')
   button.replaceChildren(img,caption)
  })
 }
}
const $=id=>document.getElementById(id),app=$('app'),zoom=$('zoom')
for(const section of [2,6]){
 const group=Q.filter(q=>q.s===section)
 Q.splice(Q.indexOf(group[0]),group.length,{s:section,rows:group.map(q=>q.q),o:group[0].o,q:section===2?'您在選擇「藥局」時的考量因素是什麼？':'請依您的個人特質，評估您對以下敘述的同意程度。'})
}
const c=Q.findIndex(q=>q.s===4),key='pharm.cbc.timed.v17'
let n=-1,limit='',current
function init(){return {id:crypto.randomUUID(),pairs:design(),locked:0,answers:{},at:-1,log:[],intro:false}}
let state=JSON.parse(sessionStorage.getItem(key)||'null')||init()
if(state.solo)state=init()
let answers=state.answers,sets=state.pairs
Q.forEach((q,i)=>{
 if(q.s===3 && answers[i]) answers[i].v=answers[i].v.filter(v=>v<q.o.length)
})
function save(){
 state.at=n
 const copy={...state,answers:{...answers}}
 Q.forEach((q,i)=>{if(q.field)delete copy.answers[i]})
 sessionStorage.setItem(key,JSON.stringify(copy))
}
const card=i=>String(sets[Q[n].cbc][i]).padStart(2,'0')+'.webp'
function resume(){if(state.phase)return receipt();show(state.at===31?30:state.at)}
function resetAll(){endClock();sessionStorage.removeItem(key);location.reload()}
function installGate(){
 const input=$('code'),msg=$('gateMsg'),ctx=$('codePic').getContext('2d')
 let target='',tries=0
 function refresh(){
  target=Array.from(crypto.getRandomValues(new Uint16Array(5)),v=>v%10).join('')
  input.value='';tries=0
  ctx.fillStyle='#e1f3eb';ctx.fillRect(0,0,320,108)
  ctx.strokeStyle='#abd5c5';ctx.lineWidth=2
  for(let i=-100;i<320;i+=22){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+100,108);ctx.stroke()}
  ctx.font='bold 68px monospace';ctx.textAlign='center';ctx.textBaseline='middle'
  Array.from(target).forEach((v,i)=>{
   ctx.save();ctx.translate(40+i*60,56+12*(Math.random()-.5));ctx.rotate((Math.random()-.5)*.34)
   ctx.fillStyle=i%2?'#005f54':'#143d4c';ctx.fillText(v,0,0);ctx.restore()
  })
 }
 refresh()
 $('newCode').onclick=()=>{refresh();msg.textContent='已更換識別碼。';input.focus()}
 const read=$('speakCode')
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)read.hidden=true
 else read.onclick=()=>{
  const voice=new SpeechSynthesisUtterance([...target].map(d=>'零一二三四五六七八九'[d]).join('，'))
  voice.lang='zh-TW';voice.rate=.85
  speechSynthesis.cancel();speechSynthesis.speak(voice)
 }
 $('gate').onsubmit=e=>{
  e.preventDefault()
  if(input.value.normalize('NFKC')!==target){
   if(++tries>=3){refresh();msg.textContent='已更換識別碼，請輸入新的一組數字。'}
   else msg.textContent='請確認圖中的 5 位數字，再試一次。'
   input.focus();input.select();return
  }
  state.verified=true;show(0)
 }
}
function eligible(){
 const age=answers[0]?.v[0],region=answers[1]?.v[0],visits=answers[2]?.v||[]
 return age>=2&&age<=5&&region>=0&&region<=3&&visits.length>=2&&!visits.includes(4)
}
function phoneValue(){return (answers[30]?.text||'').normalize('NFKC').trim().replace(/[ -]/g,'')}
function phoneOK(){return /^(09[0-9]{8}|無)$/.test(phoneValue())}
function intro(){
 app.innerHTML='<div class="box comparison-intro"><b>藥局方案比較　·　共 10 題</b><h2>如果讓你選，<wbr>你更喜歡哪一種藥局？</h2><img class="choice-scene" src="choice-scene.png" alt="一位消費者站在兩間藥局前，考慮要選哪一家。"><p>請想像您正在為自己或家人挑選藥局。每題會並排顯示兩家藥局，即使兩家都喜歡或都不太合適，也請選擇相對偏好的一家。</p><p>點圖可以放大，左右切換查看。按「選擇 A」或「選擇 B」後，確認前都能改選。<strong>確認後就無法回到該題。</strong></p><nav><button onclick="back()">← 返回</button><button class="go" onclick="begin()">開始比較 →</button></nav></div>'
}
function begin(){state.intro=true;show(c)}
function matrix(q,a){
 $('options').innerHTML='<div class="matrix"><div class="line labels"><strong id="count"></strong>'+q.o.map(x=>'<span>'+x+'</span>').join('')+'</div>'+q.rows.map((t,r)=>'<div class="line" role="group" aria-label="'+t+'"><div>'+(r+1)+'. '+t+'</div>'+q.o.map((v,j)=>'<button aria-label="'+(r+1)+' '+v+'" aria-pressed="'+(a.v[r]===j+1)+'" onclick="rate(this,'+r+','+(j+1)+')"><span>'+v+'</span></button>').join('')+'</div>').join('')+'</div>'
}
function rate(btn,r,v){
 answers[n].v[r]=v
 for(const el of btn.parentElement.querySelectorAll('button'))el.setAttribute('aria-pressed',el===btn)
 update()
}
function show(i){
 endClock()
 if(i>=c&&i<c+10)i=c+state.locked
 if(i<c&&state.locked>0)i=c+state.locked
 n=i;limit='';window.scrollTo(0,0);save()
 if(i===c&&!state.intro){intro();startClock('CBC_INTRO_SEC');return}
 if(i<0){app.innerHTML=$('home').innerHTML;installGate();startClock('T_HOME_SEC');return}
 if(i===Q.length)return receipt()
 let q=Q[i],a=answers[i]??={v:[],text:''},cbc=q.s===4
 let hint=q.allowEmpty?'可複選。若沒有符合的項目，可直接按「確認，下一題」。':q.rows?'每一列請選一項，全部完成後再確認。':cbc?'點圖可放大。請選擇較喜歡的一家，確認後無法回改。':q.field==='tel'?'手機號碼用於核對及寄送電子禮券。若不想獲得禮券回饋，請填寫「無」即可。聯絡資料與問卷分表保存，以問卷編號核對。':q.field==='email'?(phoneValue()==='無'?'您已選擇不領取禮券，可直接確認送出。若要領取，請回上一題填入手機號碼。':'電子信箱供禮券相關聯繫使用，您也可以直接確認送出。'):q.scale?'請選擇您的同意程度。':q.m===1?'單選':q.m<q.o.length?'複選，最多選擇 '+q.m+' 項':'可複選'
 let pos=i+1,total=Q.length
 app.innerHTML='<div class="box '+(cbc?'wide':q.rows?'sheet':'')+'"><div class="row"><b>'+sections[q.s]+(cbc?'　'+(q.cbc+1)+' / 10':'')+'</b><small>'+('第 '+pos+' / '+total+' 題')+'</small></div><div class="bar"><div style="width:'+pos/total*100+'%"></div></div>'+
 (q.scale?'<small>'+(q.s===2?'選擇藥局時，我在意以下條件':'以下敘述符合您的個人特質嗎？')+'</small>':'')+
 '<h2 tabindex="-1">'+q.q+'</h2><small>'+hint+'</small><div id="options"></div><div id="extra"></div><div id="err" role="status" class="err"></div><nav><button onclick="back()">←　'+(i===0?'首頁':'上一題')+'</button><button class="go" id="next" onclick="nextQ()">'+(i===Q.length-1?'確認送出':'確認，下一題　→')+'</button></nav></div>'
 if(cbc||i===c+10&&state.locked)$('next').previousElementSibling.replaceWith(document.createElement('span'))
 if(q.rows)matrix(q,a)
 else if(cbc)$('options').innerHTML='<div class="cards">'+[0,1].map(j=>'<div><button class="pic" onclick="enlarge('+j+')"><img alt="放大方案 '+ 'AB'[j]+'" src="'+card(j)+'"><span>放大方案 '+ 'AB'[j]+'　＋</span></button><button class="choose opt" onclick="choose('+j+')">選擇 '+ 'AB'[j]+'</button></div>').join('')+'</div>'
 else if(!q.field)$('options').innerHTML='<div class="opts '+(q.m>1?'multi ':'')+(q.scale?'scale':n===1?'places':q.o.length<=3||q.o.some(t=>t.length>20)?'single':'')+'">'+q.o.map((v,j)=>'<button class="opt" onclick="choose('+j+')">'+v+'</button>').join('')+'</div>'
 brandVisuals(q)
 update()
 if(cbc)waitCards(i)
 else if(i>=3)startClock(timeKeys[i<c?i-2:i-1])
}
function back(){if(state.intro&&n>=c&&n<=c+10)return;show(n-1)}
function choose(j){
 let q=Q[n],a=answers[n],ex=q.ex||[]
 limit=''
 if(q.m===1)a.v=[j]
 else if(a.v.includes(j))a.v=a.v.filter(k=>k!==j)
 else if(ex.includes(j))a.v=[j]
 else if(a.v.length>=q.m)limit='最多可選擇 '+q.m+' 項，請先取消一個選項。'
 else a.v=[...a.v.filter(k=>!ex.includes(k)),j]
 update()
}
function update(){
 let q=Q[n],a=answers[n]
 save()
 if(q.rows){
  let count=a.v.filter(Boolean).length
  $('count').textContent='已填 '+count+' / '+q.rows.length
  $('next').disabled=count!==q.rows.length
  return
 }
 document.querySelectorAll('.opt').forEach((el,j)=>{let on=a.v.includes(j);el.classList.toggle('on',on);el.setAttribute('aria-pressed',on)})
 let other=a.v.some(j=>q.o[j]==='其他'),want=q.field||other
 if(want&&!$('field')){
 $('extra').innerHTML='<input id="field" autocomplete="off" maxlength="150" aria-label="填答內容" type="'+(q.field||'text')+'" placeholder="'+(other?'請說明其他項目':q.field==='tel'?'09xxxxxxxx 或「無」':'example@example.com')+'">'
 if(q.field==='tel'){
   $('field').type='text';$('field').required=true;$('field').setAttribute('aria-label','手機號碼或無')
 }else if(q.field==='email')$('field').setAttribute('aria-label','電子信箱（選填）')
 $('field').value=a.text;$('field').oninput=e=>{a.text=e.target.value;update()}
 }else if(!want)$('extra').innerHTML=''
 let error=other&&!a.text.trim()?'請補充說明。':''
 if(n===30&&a.text&&!phoneOK())error='請輸入 09 開頭的 10 碼手機號碼，或填寫「無」。'
 if(n===31&&a.text.trim()&&!$('field').validity.valid)error='請確認電子信箱格式，或清除內容後送出。'
 $('err').textContent=limit||error
 $('next').disabled=!!error||(n===30&&!phoneOK())||(!q.field&&!q.allowEmpty&&!a.v.length)
}
function enlarge(j){
 current=j
 zoom.innerHTML='<div class="row"><b>方案 '+ 'AB'[j]+'　·　第 '+(Q[n].cbc+1)+' 組</b><button onclick="magnify(this)">再放大 ＋</button><button onclick="zoom.close()">關閉 ×</button></div><div class="viewer"><img src="'+card(j)+'" alt="方案 '+ 'AB'[j]+' 詳細資訊"></div><div class="row"><button onclick="enlarge(1-current)">←</button><button class="go" onclick="choose(current);zoom.close()">選擇方案 '+ 'AB'[j]+'</button><button onclick="enlarge(1-current)">→</button></div>'
 if(!zoom.open)zoom.showModal()
}
function nextQ(){
 if(state.phase||$('next').disabled)return
 if(Q[n].s===4 && activeKey!==timeKeys[n-1])return
 let v=answers[n].v
 if(n===2&&!eligible())return finish()
 if(Q[n].s===4){
  if(n!==c+state.locked||![0,1].includes(v[0]))return
  const [left,right]=sets[state.locked]
  state.log.push([left,right,v[0]===0?left:right])
  state.locked++
  if(state.locked===10){
   const record={id:state.id,tasks:state.log}
   state.payload={CBC_JSON:JSON.stringify(record)}

  }
 }
 if(n===31)return submitSurvey()
 show(n+1)
}
function finish(){
 endClock()
 window.scrollTo(0,0)
 app.innerHTML='<div class="box"><b>台灣行銷科學學會</b><h2>謝謝您的參與！</h2><p>您目前不在本次調查的邀請範圍內，問卷到此結束。</p><nav><button onclick="show(n)">← 上一題</button><button class="go" onclick="resetAll()">返回首頁</button></nav></div>'
}

resume()

function magnify(btn){
 const viewer=zoom.querySelector('.viewer')
 const big=viewer.classList.toggle('big')
 btn.textContent=big?'還原 －':'再放大 ＋'
 viewer.scrollTo(0,0)
}
function toggleScene(button){
 const paused=button.closest('.art').classList.toggle('paused')
 button.textContent=paused?'▶':'Ⅱ'
 button.setAttribute('aria-label',paused?'播放動畫':'暫停動畫')
}
