const names=['藥局品牌','經營特色','營業時間','商品種類','交通距離','代言人','選購模式','會員折扣']
const values=[['丁丁','大樹','躍獅','佑全'],['優惠促銷','社區照護'],['9–21 時','24 小時'],['中／多元','高／少量'],['1 分','10 分','20 分'],['醫師','吉祥物','藝人'],['專人','自助'],['7.5 折','8.5 折','9.5 折']]
const profiles=['00000002','10001001','01102011','20012110','10012212','21111002','31010001','00111200','01011111','11100102','20100211','30001110','31001212','30112001','21010200','11110010']
function valid(x){
 if(!x||typeof x.id!=='string'||!x.id.trim()||!Array.isArray(x.tasks)||x.tasks.length!==10)return false
 const freq=Array(17).fill(0),pairs=new Set()
 for(const t of x.tasks){
 if(!Array.isArray(t)||t.length!==3)return false
 let [l,r,w]=t
 if(!ids.includes(l)||!ids.includes(r)||l===r||w!==l&&w!==r)return false
 freq[l]++;freq[r]++;pairs.add(pairKey(t))
 }
 return pairs.size===10&&freq.filter(i=>i===2).length===4&&freq.filter(i=>i===1).length===12
}
function simulate(n){report(Array.from({length:n},(_,i)=>({id:String(i),tasks:design().map(p=>[...p,p[0]])})),'模擬分布（非實際回收）')}
function read(){report(document.getElementById('raw').value.trim().split(/\r?\n/).filter(v=>v&&v!=='CBC_JSON').map(s=>{try{return JSON.parse(s)}catch{return null}}),'貼上資料')}
function report(data,title){
 const seen=new Set(),left=Array(17).fill(0),right=[...left],pairs={},levels=names.map(()=>({}))
 let bad=0,dup=0
 function count(l,r,v){
  let key=pairKey([l,r]);pairs[key]=(pairs[key]||0)+v
  levels.forEach((o,i)=>{
   let [a,b]=[profiles[l-1][i],profiles[r-1][i]].sort()
   let label=values[i][a]+' ／ '+values[i][b]
   let cell=o[label]??={base:0,n:0}
   if(v)cell.n++;else cell.base++
  })
 }
 for(let l of ids)for(let r of ids)if(l<r)count(l,r,0)
 for(let x of data){
 if(!valid(x)){bad++;continue}
 if(seen.has(x.id)){dup++;continue}
 seen.add(x.id)
 for(let [l,r] of x.tasks){left[l]++;right[r]++;count(l,r,1)}
 }
 const n=seen.size,d=n/12,table=(h,rows)=>'<table><tr>'+h.map(v=>'<th>'+v+'</th>').join('')+'</tr>'+rows.join('')+'</table>'
 const row=(a,w)=>'<tr class="'+(w?'warn':'')+'">'+a.map(v=>'<td>'+v+'</td>').join('')+'</tr>'
 const flag=(a,b)=>b>=20&&Math.abs(a-b)>b*.25
 const target=document.getElementById('result')
 target.innerHTML='<b>'+title+'</b><h2>'+n+' 份有效結構　·　'+n*10+' 次比較</h2><p>格式異常 '+bad+' 份，重複編號 '+dup+' 份。以 120 種配對等機率計算期望次數。期望達 20 次且偏離超過 25% 時以橘色提示，僅供檢查。</p>'+
 table(['圖卡','左','右','總計','預期總計'],ids.map(i=>row([i,left[i],right[i],left[i]+right[i],(n*1.25).toFixed(1)],flag(left[i]+right[i],n*1.25)||flag(left[i],n*.625)||flag(right[i],n*.625))))+
 '<details open><summary>8 項屬性的水準比較（含相同水準）</summary>'+table(['屬性','水準組合','次數','期望'],levels.flatMap((o,i)=>Object.entries(o).map(([key,v])=>row([names[i],key,v.n,(v.base*d).toFixed(1)],flag(v.n,v.base*d)))))+'</details>'+
 '<details><summary>120 種不分左右的配對</summary>'+table(['配對','次數','期望'],Object.entries(pairs).sort((a,b)=>a[1]-b[1]).map(([k,v])=>row([k,v,d.toFixed(1)],flag(v,d))))+'</details>'
}
local()
