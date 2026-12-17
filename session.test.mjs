// Run the browser event handlers offline with a synthetic microphone and clock.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const noop=()=>{}
const canvas=new Proxy({},{get:()=>noop})
class Element {
 classList={toggle:noop,add:noop,remove:noop}
 parentNode={style:{}}
 style={}
 append(){}
 replaceChildren(...nodes){this.options=nodes;this.lastElementChild=nodes.at(-1)}
 getContext(){return canvas}
 showModal(){this.open=true}
 close(){this.open=false;this.onclose?.()}
}
const els=Object.fromEntries([...readFileSync('index.html','utf8').matchAll(/id="([^"]+)"/g)].map(m=>[m[1],new Element()]))
let clock=0,frame=null,tone=60
Object.assign(globalThis,{
 document:{getElementById:id=>els[id],createElement:()=>new Element(),querySelector:()=>new Element(),addEventListener:noop},
 window:{matchMedia:()=>({addEventListener:noop})},devicePixelRatio:1,
 localStorage:{},sessionStorage:{},ResizeObserver:class{observe(){}},
 Option:class{constructor(text,value){Object.assign(this,{text,value})}},
 requestAnimationFrame:cb=>{frame=cb},cancelAnimationFrame:()=>{frame=null},
 fetch:async()=>({ok:true,arrayBuffer:noop}),
 AudioContext:class{
  sampleRate=48000
  get currentTime(){return clock}
  resume(){}
  decodeAudioData(){return {}}
  createMediaStreamSource(){return {connect:noop}}
  createBufferSource(){return {playbackRate:{},stop:noop,start:noop,connect:g=>g}}
  createGain(){return {connect:noop,gain:{setValueAtTime:noop,exponentialRampToValueAtTime:noop}}}
  createAnalyser(){return {getFloatTimeDomainData(x){
   const f=440*2**((tone-69)/12)
   for(let i=0;i<x.length;i++)x[i]=.3*Math.sin(2*Math.PI*i*f/48000)
  }}}
 }
})
Object.defineProperty(globalThis,'navigator',{value:{mediaDevices:{getUserMedia:async()=>({getTracks:()=>[]})}},configurable:true})
const {validateBackup}=await import('./app.mjs')
els.range.onclick()
for(tone of [54,46,62]){
 await els.sample.onclick()
 const start=performance.now()
 for(let i=0;i<80&&frame;i++)frame(start+i*40)
}
assert.deepEqual(JSON.parse(localStorage.pitchRange),{low:46,center:54,high:62})
assert.equal(Number(els.root.value),54)
tone=57
for(let i=0;i<8;i++){
 assert(!els.start.disabled)
 els.start.onclick()
 await new Promise(resolve=>setImmediate(resolve))
 assert(frame,els.message.textContent)
 for(let j=0;frame&&j<1500;j++){clock+=.04;frame()}
 assert(!els.next.disabled,els.message.textContent)
 els.next.onclick()
 if(i===0)assert.match(els.title.textContent,/即时纠错/)
 if(i===1)assert.match(els.progress.textContent,/第 2 /)
}
assert.equal(els.title.textContent,'今日训练完成')
const log=JSON.parse(localStorage.pitchHistory)
assert.equal(log.filter(r=>r.daily).length,6)
assert.equal(log.filter(r=>Number.isInteger(r.drillAfter)).length,2)
assert.equal(log[0].nextLevels.length,4)
const backup={format:'pitchroom-1',history:log,range:JSON.parse(localStorage.pitchRange),base:60,volume:.7,lesson:''}
assert.deepEqual(validateBackup(JSON.parse(JSON.stringify(backup))),backup)
assert.throws(()=>validateBackup({...backup,history:[log[0]]}))
els.start.onclick()
assert.match(els.title.textContent,/加练/)
console.log('Synthetic microphone calibration, six main tasks, two corrections and recap passed')
