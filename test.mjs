import assert from 'node:assert/strict'
import {pitch,score} from './pitch.mjs'
for(const rate of [44100,48000,96000]){
 for(let n=45;n<=81;n++){
 const f=440*2**((n-69)/12)
 const x=Float32Array.from({length:rate>60000?8192:4096},(_,i)=>{
 const t=2*Math.PI*i*f/rate
 return .3*Math.sin(t)+.16*Math.sin(2*t)+.08*Math.sin(3*t)
 })
 const actual=pitch(x,rate)
 assert(Math.abs(actual-n)<.08,n+' measured '+actual)
 }
}
assert.equal(pitch(new Float32Array(4096),48000),null)
const frames=Array.from({length:100},(_,i)=>[i/100,60+.1*Math.sin(i)])
assert.equal(score([60],frames,true).percent,100)
assert.equal(score([61],frames,false).percent,0)
assert.equal(score([60,62],frames,false).percent,50)
assert.equal(score([60],frames.map(([t])=>[t,t<.6?60:null]),true).percent,0)
console.log('111 pitch checks, silence and scoring passed')

import {courses} from './app.mjs'
import {existsSync} from 'node:fs'
assert.equal(courses.length,8)
let total=0
for(const [l,stage] of courses.entries()){
 assert.equal(stage.lessons.length,5)
 for(const unit of stage.lessons){
  assert(unit.tip && unit.title)
  for(const task of unit.tasks){
   total++
   const range=task.notes.concat(task.demo.flat(),0)
   const min=45-Math.min(...range), max=81-Math.max(...range)
   assert(max>=min)
   for(let base=min;base<=max;base++)for(const diff of range){
    const n=Math.round((base+diff)/3)*3
    assert(existsSync('piano/'+['C','Ds','Fs','A'][(n%12)/3]+(Math.floor(n/12)-1)+'.mp3'))
   }
   if(task.kind==='phrase'){
    assert.deepEqual(task.demo.slice(0,task.notes.length).map(a=>a[0]),task.notes)
    if(l>=5&&task.demo.length>task.notes.length){
     for(const row of task.demo.filter(r=>r.length)){
      assert.equal(row.length,l===7?3:2)
      assert.equal(row[0],l===5?Math.max(...row):Math.min(...row))
     }
    }
   }
   if(task.kind==='jump')assert.equal(Math.abs(task.notes[0]-task.demo[0][0])<=12,true)
   const clean=task.notes.flatMap((n,i)=>Array.from({length:24},(_,j)=>[i+j/24,n+60]))
   assert.equal(score(task.notes.map(n=>n+60),clean,unit.mode===1).percent,100)
  }
 }
}
assert.equal(total,200)
console.log('8 levels, 40 lessons, 200 exercises checked')

import {dailyPlan,adaptTask,correctiveTask,stableNote,voiceProfile} from './app.mjs'
function train(log,date,marks){
 for(const percent of marks){
  const p=dailyPlan(log,date)
  const slot=p.rows.length,item=p.tasks[slot]
  const result={daily:true,date,slot,item,unit:item[1],percent}
  log.unshift(result)
  if(slot===5)result.nextLevels=dailyPlan(log,date).nextLevels
 }
 return dailyPlan(log,date)
}
const log=[{date:'2026-01-01',daily:true,percent:100}]
assert.equal(dailyPlan(log,'2026-01-01').rows.length,0)
const partial=train(log,'2026-01-01',[100,0,80])
assert.equal(dailyPlan(JSON.parse(JSON.stringify(log)),'2026-01-01').rows.length,3)
const pending=train(log,'2026-01-01',[100,100])
assert.equal(pending.tasks[5][1],1)
const passed=train(log,'2026-01-01',[100])
assert.deepEqual(passed.nextLevels,[0,0,1,0])
assert.equal(passed.passed,5)
assert.deepEqual(passed.levels,[0,0,0,0])
log.unshift({daily:false,percent:0,date:'2026-01-01'})
const tomorrow=dailyPlan(log,'2026-01-02')
assert.deepEqual(tomorrow.levels,[0,0,1,0])
assert.equal(tomorrow.tasks[0][1],1)
const repeat=train(log,'2026-01-02',[0,0,100,100,100,100])
assert.deepEqual(repeat.nextLevels,[0,0,2,1])
assert.deepEqual(dailyPlan(log,'2026-01-04').levels,repeat.nextLevels)
for(let day=4;day<15;day++){
 const plan=train(log,'2026-01-'+String(day).padStart(2,'0'),Array(6).fill(100))
 assert(plan.nextLevels.every((n,k)=>n<=7&&n>=plan.levels[k]&&n<=plan.levels[k]+1))
}
console.log('Daily resume, progression, review, repeat and top difficulty passed')
assert.equal(dailyPlan(log,'2026-01-15').levels[2],7)
assert.deepEqual(dailyPlan([{date:'2026-01-01',daily:true,slot:5,nextStage:3,item:[2,4,1],percent:100,unit:4}],'2026-01-02').levels,[3,3,3,3])
const wrong={ok:false,error:68},ok={ok:true,error:0}
const pair=correctiveTask({kind:'phrase',notes:[0,2,4,2,0]},[ok,ok,ok,wrong,ok],[])
assert.deepEqual(pair.notes,[4,2])
assert.deepEqual(correctiveTask({kind:'jump',notes:[4],demo:[[0]]},[wrong],[]).notes,[0,2,4])
assert.equal(correctiveTask({kind:'hold',notes:[0],seconds:5},[ok],[[.15,60],[.85,59.5]]).seconds,3)
const attempt={daily:true,date:'2026-01-01',slot:0,item:[0,2,0],unit:2,percent:60,correction:pair}
assert.deepEqual(dailyPlan([attempt],attempt.date).pending,pair)
const fix={date:attempt.date,drillAfter:0}
assert.equal(dailyPlan([fix,attempt],attempt.date).pending,null)
assert.equal(dailyPlan([fix,{...fix,drillAfter:1},{...attempt,slot:2}],attempt.date).pending,null)
assert.equal(stableNote(Array(50).fill(null)),null)
assert.equal(stableNote(Array(50).fill(55.13)),55)
assert.equal(stableNote(Array.from({length:50},(_,i)=>50+i%6)),null)
assert.equal(voiceProfile([{daily:true,hits:[49,50,51]}],null).center,50)
for(const profile of [{low:39,center:41,high:43},{low:46,center:54,high:62},{low:74,center:78,high:81}]){
 for(const stage of courses)for(const unit of stage.lessons)for(const source of unit.tasks){
 const {task,base}=adaptTask(source,profile,profile.center)
 assert(task.notes.length>0&&task.notes.every(n=>base+n>=profile.low&&base+n<=profile.high))
 }
}
console.log('Migration, corrective drills, stable tone and 600 vocal range checks passed')
