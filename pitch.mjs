// Normalized autocorrelation on fixed-length, downsampled windows.
export function pitch(x,rate){
 const step=Math.max(1,Math.floor(rate/12000)),sr=rate/step
 const max=Math.ceil(sr/70),n=Math.floor(x.length/step)-max
 let energy=0
 for(let i=0;i<n*step;i+=step)energy+=x[i]*x[i]
 if(energy/n<0.000009)return null
 let a=-1,b=-1
 for(let lag=Math.floor(sr/1100);lag<=max;lag++){
  let cross=0,e=0
  for(let j=0,k=lag*step;j<n*step;j+=step,k+=step){cross+=x[j]*x[k];e+=x[k]*x[k]}
  const c=2*cross/(energy+e)
  if(b>.80 && b>=a && b>c && a!==-1){
   const period=lag-1+.5*(a-c)/(a-2*b+c)
   return 69+12*Math.log2(sr/period/440)
  }
  a=b;b=c
 }
 return null
}
export function score(notes,frames,long){
 const per=notes.map((note,i)=>{
  const window=frames.filter(([t])=>t>=i+.15 && t<i+.92)
  const values=window.filter(f=>f[1]!=null).map(f=>(f[1]-note)*100).sort((a,b)=>a-b)
  const coverage=values.length/Math.max(1,window.length)
  if(!values.length)return {ok:false,error:null,coverage}
  const error=Math.round(values[Math.floor(values.length/2)])
  const spread=Math.round((values.reduce((s,v)=>s+(v-error)**2,0)/values.length)**.5)
  const accurate=values.filter(v=>Math.abs(v)<=50).length/values.length
  return {ok:coverage>=(long?.85:.55)&&accurate>=.7&&(!long||spread<=35),error,spread,coverage}
 })
 return {per,percent:Math.round(100*per.filter(v=>v.ok).length/notes.length)}
}
