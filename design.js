function shuffle(a){
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
const ids=Array.from({length:16},(_,i)=>i+1)
function pairKey([a,b]){return Math.min(a,b)+'-'+Math.max(a,b)}
function design(){
 const deck=shuffle([...ids]),base=[]
 for(let i=0;i<16;i+=2)base.push(deck.slice(i,i+2))
 const used=new Set(base.map(pairKey)),four=shuffle([...ids]).slice(0,4)
 // Keep the four sampled cards even if the first matching is illegal.
 const j=shuffle([1,2,3]).find(i=>!used.has(pairKey([four[0],four[i]]))&&!used.has(pairKey(four.filter((_,k)=>k!==0&&k!==i))))
 const extra=[[four[0],four[j]],four.filter((_,k)=>k!==0&&k!==j)]
 return shuffle(base.concat(extra)).map(pair=>shuffle(pair))
}
