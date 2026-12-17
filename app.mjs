import {pitch,score} from './pitch.mjs'
// Each row defines one stage. Melodies are movable scale degrees, 8 is the octave.
const stages=[
 ['找到主音','先听清一个音，再在 Do 到 Mi 之间往返。','轻声起唱','先默听琴音消失，再用「嗯」起音，转成「啊」。避免从下方滑上去。',
 '三秒直音','把三秒分成起、中、尾三段。音量不必加大，听尾音有没有下坠。',
 '相邻两音','12 21 121 212','先唱 Do–Re，再倒过来。两音相隔两个半音，回到 Do 时要落稳。',
 '三音回声','1232 1321 3121 12321231','用手势记住最高点。先分成两组，再一口气唱完整句。',[2,4,-2,-4]],
 ['扩展到五度','把全音与半音的距离唱清楚。','换音后定位','听完先在心里复现最后一个音，直接唱这个音，别从第一个音滑过去。',
 '四秒收尾','把最后一秒也当成练习的一部分。保持同一元音，观察尾端是否偏低。',
 '跨过 Mi–Fa','2343 3432 34543 54321','Mi–Fa 只隔半音，比 Re–Mi 窄。先把 3、4 两音交替唱一遍。',
 '五音回声','12345432 13543231 15432321 13243521','记住 Sol 出现的位置。下行时把 Fa–Mi 唱窄，别把每一级唱得一样宽。',[1,-1,5,7]],
 ['八度与大小调','在同一主音上对比大调和自然小调。','八度内定位','在内心唱一遍音阶，找到示范的落点。高音吃力时调低主音。',
 '五秒持音','唱前先想好要保持的音高。第三秒检查一次，尽量用听觉完成后半段。',
 '八度折返','12345678 87654321 5678765 8765432345678','大调 7 到高音 1 是半音。到顶时保留拍速，回程先唱稳 8–7。',
 '自然小调','1235321 3456543 87654321 13568731','小调的第 3、6、7 级比同主音大调低半音。重点听 2–3 和 5–6。',[3,4,-3,-4]],
 ['旋律记忆','听带和弦的版本，再听单旋律，最后独唱。','记住和弦根音','从和弦中找到最底下的声音。先听完整和弦，再把注意力集中在低音。',
 '延迟后起音','在倒数期间默唱同一个音。出声后不要追着曲线反复调整，先稳住中心。',
 '主和弦骨架','13531 15351 53135 1358531','先唱 Do、Mi、Sol 三个支点。跳进时在心里补上经过的级数。',
 '两遍记忆','12356531 13565421 15342351 13587651','第一遍记轮廓和转折，第二遍核对开头与结尾。合上提示再回唱。',[2,4,5,7]],
 ['扩大跳进','从固定主音向上构唱到大七度。','和弦中的三音','听根音和五音之间的声音。先分辨明亮的大三度，再听较低的小三度。',
 '六秒保持','默数三组两拍。比较第一组和第三组的中心音高，避免越唱越低。',
 '六度与七度','16151 17181 136531 15786531','先默唱到高音 Do。大七度的落点只比它低半音，大六度的落点低三个半音。',
 '和声小调','5678765 13578751 87653421 12356781','自然小调的第七级升高半音后，6–7 变成三个半音，7–8 只剩半音。',[2,4,5,7,9,11]],
 ['听出高声部','从两条同时进行的旋律里保留上方一条。','和弦中的五音','先听最低音，再把注意力移向最高音。唱最高音并保持，不要落回根音。',
 '无提示保持','试一次独立测验。先听清目标，在心里记住音色变化时不变的音高。',
 '旋律小调','12345678 87654321 5678765 3456787654321','练传统旋律小调，上行升高第六、七级，下行还原为自然小调。注意转向。',
 '双声部 · 高音','34565432 53658765 35468753 56786531','第一遍只听高声部的起伏，第二遍默唱高声部。下方声音只作为参照。',[1,2,3,4,5,7,8,9,10,11]],
 ['守住低声部','在高声部干扰下复现低声部，练上下行构唱。','低音定位','和弦出现时把注意力放在最下面。不要被响亮的高音带跑。',
 '七秒中心音','每两秒默听一次目标。若尾音一直偏低，先在基础训练里改练五秒。',
 '方向切换','15342 51432 263514 41526351','先说出下一跳的方向，再默唱距离。下行四度可借助高音 Do 到 Sol 定位。',
 '双声部 · 低音','12343251 15324321 13246531 32143251','留意两个声部运动方向不同的地方。在上方旋律上行时，仍跟住低音。',[1,2,3,4,5,7,8,9,10,11,-1,-2,-3,-4,-5,-7]],
 ['综合应用','变化起音、三全音和三声部低音回唱。','换和弦找同音','两次和弦里有一个共同音。听它在和弦中从根音换到其他位置，再独唱。',
 '八秒稳定性','起音后保持均匀，观察中段波动与收尾。若不舒服就停止，换更短时值。',
 '半音与解决','7878 4343 4787 7434','Fa 与 Ti 相隔六个半音。先默唱两端，再听 Ti 向上到 Do、Fa 向下到 Mi 的趋向。',
 '三声部 · 最低音','12354321 15643521 13568751 16425321','先找每个和弦的底音，第二遍把底音串成一条独立旋律。唱时保持原拍速。',
 [6,-6,12,-12,1,-1,2,-2,3,-3,4,-4,5,-5,7,-7,8,-8,9,-9,10,-10,11,-11]]
]
const intervals=['同度','小二度','大二度','小三度','大三度','纯四度','三全音','纯五度','小六度','大六度','小七度','大七度','纯八度']
const bridge=['','把距离缩到相邻琴键。','先想 Do–Re。','默唱 La–Do。','默唱 Do–Mi。','想 Do–Fa，跳过中间两级。','默唱 Fa–Ti，检查有没有多唱半音变成纯五度。','用 Do–Mi–Sol 的两端定位。','想 Mi 到高音 Do。','想 Do–La。','想 Re 到高音 Do。','比八度少一个半音。','保持唱名，换到相邻八度。']
const major=[0,2,4,5,7,9,11,12],minor=[0,2,3,5,7,8,10,12]
const lengths=[3,4,5,5,6,6,7,8]
function melody(str,level,memory){
 const degrees=[...str].map(Number)
 const notes=degrees.map((d,i)=>{
 if(!memory&&level===5)return (i>str.indexOf('8')?minor:[0,2,3,5,7,9,11,12])[d-1]
 if(memory&&level===2)return minor[d-1]
 if(memory&&level===4)return [0,2,3,5,7,8,11,12][d-1]
 return major[d-1]
 })
 const solo=notes.map(n=>[n])
 let demo=solo
 if(memory&&level>=3){
 const ensemble=notes.map((n,i)=>{
 if(level===3||level===4)return [n,...(i%2?[]:[-12,level===4?-9:-8,-5])]
 if(level===5)return [n,Math.min(n-3,[-5,0,-3,0,-5,-3,0,-5][i])]
 const upper=[12,11,12,16,14,16,19,16][i]
 return level===6?[n,Math.max(n+3,upper)]:[n,Math.max(n+3,upper),Math.max(n+7,upper+5)]
 })
 demo=[...ensemble,[],...(level<5?solo:ensemble)]
 }
 return {notes,demo,caption:degrees.join('  '),kind:'phrase'}
}
function chordTarget(level,n,i){
 const triad=[0,i%2?3:4,7]
 const offset=level===4?triad[1]:level===5?7:0
 const chord=triad.map(k=>k+n-offset)
 const demo=level<1?[[n]]:level<3?[[0],[n]]:level===7?[chord,[],[n-7,n-3,n]]:[chord]
 return {notes:[n],demo,caption:level===0?'听一个音':level<3?'唱最后一音':level===7?'唱共同音':level===4?'唱三音':level===5?'唱五音':'唱根音',kind:'single'}
}
export const courses=stages.map(([title,goal,a,b,c,d,e,f,g,h,j,k,steps],level)=>{
 const tones=level===0?[0,2,4,0]:[2,4,7,5]
 const singles=tones.map((n,i)=>chordTarget(level,level===2?[4,7,9,12][i]:n,i))
 const holds=tones.map(n=>({notes:[n],demo:[[n]],seconds:lengths[level],caption:lengths[level]+' 秒',kind:'hold'}))
 const jumps=steps.map((v,i)=>{
 const start=level===7?[0,2,-2,1][i%4]:0
 const label=(v>0?'向上':'向下')+intervals[Math.abs(v)]
 return {notes:[start+v],demo:[[start]],caption:label,kind:'jump',hint:bridge[Math.abs(v)]}
 })
 const phrases=f.split(' ').map(s=>melody(s,level,false))
 const echoes=j.split(' ').map(s=>melody(s,level,true))
 return {title,goal,lessons:[
 {mode:0,title:a,tip:b,tasks:singles},
 {mode:1,title:c,tip:d,tasks:holds},
 {mode:2,title:e,tip:g,tasks:phrases},
 {mode:3,title:level<3?'听辨与构唱':'指定音程构唱',tip:'钢琴只给参照音。默唱音程，倒数后只唱目标音。下行时把参照关系倒过来。',tasks:jumps},
 {mode:2,title:h,tip:k,tasks:echoes}
 ]}
})

// Daily state is derived from scored attempts, so reloading never rerolls a session.
const skillFor=unit=>unit===4?2:unit
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
const median=arr=>arr.slice().sort((a,b)=>a-b)[Math.floor(arr.length/2)]
const skills=[0,1,2,3]
export function dailyPlan(history,date){
 const records=history.filter(h=>h.daily&&Number.isInteger(h.slot)&&h.date<=date)
 const prior=records.filter(h=>h.date<date)
 const previous=prior.find(h=>h.slot===5)
 const rows=records.filter(h=>h.date===date).sort((a,b)=>a.slot-b.slot)
 const levels=previous?.nextLevels??skills.map(()=>previous?.nextStage??0)
 const done=rows.length===6
 const weak=entries=>entries.reduce((a,b)=>!a||b.percent<a.percent?b:a,null)
 const valid=records.filter(h=>h.item&&!h.assisted)
 const nextLevels=levels.map((level,k)=>{
  const last=valid.filter(h=>skillFor(h.unit)===k&&h.item[0]===level).slice(0,3)
  const today=last.filter(h=>h.date===date)
  const advance=done&&today.length&&today.every(r=>r.percent>=80)&&last.filter(r=>r.percent>=80).length>=2
  return advance?Math.min(7,level+1):level
 })
 const repair=weak(prior.filter(h=>h.date===prior[0]?.date&&h.percent<80))
 const order=[0,1,2,3,4]
 if(repair)order.unshift(...order.splice(order.indexOf(repair.unit),1))
 const weakest=weak(rows.slice(0,5))
 // Use the sixth main question to verify a weak skill or collect a second sample.
 const probe=skills.slice().sort((a,b)=>valid.filter(h=>skillFor(h.unit)===a&&h.item[0]===levels[a]).length-valid.filter(h=>skillFor(h.unit)===b&&h.item[0]===levels[b]).length)[0]
 const extra=weakest?.percent<80?weakest.unit:probe
 const tasks=[...order,extra].map((unit,i)=>{
  if(rows[i])return rows[i].item
  const stage=levels[skillFor(unit)]
  const count=courses[stage].lessons[unit].tasks.length
  const times=records.filter(h=>h.item[0]===stage&&h.unit===unit).length
  return [stage,unit,times%count]
 })
 const drills=history.filter(h=>h.date===date&&Number.isInteger(h.drillAfter))
 const last=rows.at(-1)
 const pending=!done&&last?.correction&&drills.length<2&&!drills.some(d=>d.drillAfter===last.slot)?last.correction:null
 return {date,levels,nextLevels,rows,done,tasks,repair,focus:weak(rows),passed:rows.filter(h=>h.percent>=80).length,pending,drills}
}

export function stableNote(pitches){
 const voiced=pitches.filter(Number.isFinite)
 if(voiced.length<12||voiced.length<pitches.length*.55)return null
 const n=median(voiced)
 if(n<38.5||n>81.49||voiced.filter(v=>Math.abs(v-n)<.65).length<voiced.length*.7)return null
 return Math.round(n)
}
export function voiceProfile(history,calibration){
 if(calibration)return calibration
 const recent=history.filter(h=>h.daily&&h.hits?.length).slice(0,24)
 const hits=recent.flatMap(h=>h.hits)
 if(!hits.length)return null
 const center=recent.find(h=>h.manual)?.hits[0]??median(hits)
 const low=clamp(Math.min(...hits,center-6),39,69)
 return {low,high:Math.min(81,Math.max(...hits,low+12,center+6)),center,estimated:true}
}
export function adaptTask(source,profile,preferred){
 let task=source
 if(!profile)return {task,base:preferred}
 const {low,high,center}=profile
 const span=arr=>Math.max(...arr)-Math.min(...arr)
 if(span(source.notes)>high-low){
  // Keep a continuous, singable fragment when transposition alone is insufficient.
  let best=[]
  source.notes.forEach((_,i)=>{
   const seq=[]
   for(const n of source.notes.slice(i)){
    if(span([...seq,n])>high-low)break
    seq.push(n)
   }
   if(seq.length>best.length)best=seq
  })
  task={...source,notes:best,demo:best.map(n=>[n]),caption:'舒适音区短句',shortened:true}
 }
 const min=Math.min(...task.notes),max=Math.max(...task.notes)
 const desired=preferred??center-Math.round((min+max)/2)
 const base=clamp(desired,low-min,high-max)
 return {task,base}
}

export function correctiveTask(task,per,frames){
 const bad=per.findIndex(v=>!v.ok)
 const error=per[bad]?.error
 const direction=error==null?'没唱清':Math.abs(error)<20?'不稳':error>0?'偏高':'偏低'
 const n=task.notes[Math.max(0,bad)]
 const target=(notes,reason,seconds)=>({kind:seconds?'hold':'phrase',notes,demo:notes.map(v=>[v]),caption:'纠错',reason,seconds})
 if(task.kind==='hold'){
  const edges=[.1,.75].map(start=>frames.filter(([t,v])=>v!=null&&t>=start&&t<start+.2).map(f=>f[1]))
  const drift=edges.every(a=>a.length)?Math.round(100*(median(edges[1])-median(edges[0]))):0
  if(bad<0&&Math.abs(drift)<35)return null
  const seconds=Math.max(2,Math.min(3,task.seconds-1))
  return target([n],(Math.abs(drift)>=35?'尾音'+(drift<0?'下降':'上扬')+Math.abs(drift)+' 音分':'长音'+direction)+'，先稳住 '+seconds+' 秒。',seconds)
 }
 if(bad<0)return null
 if(Math.abs(error)>1050&&Math.abs(error)<1350)return target([n],'相差约一个八度。确认舒适音区，再单独找音。',2)
 if(task.kind==='jump'){
  const start=task.demo[0][0],dist=n-start
  const middle=Math.abs(dist)>2?[start+Math.sign(dist)*Math.round(Math.abs(dist)/2)]:[]
  return target([start,...middle,n],'音程落点'+direction+'。'+(middle.length?'加入中间音，再唱到目标。':'慢唱参照音和目标音。'))
 }
 if(bad===0)return target([n],'起音'+direction+'，听清后轻声唱两秒。',2)
 return target([task.notes[bad-1],n],'第 '+(bad+1)+' 音'+direction+'，放慢练这两个音。')
}

export function validateBackup(data){
 const int=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max
 const check=ok=>{if(!ok)throw Error('备份格式不正确')}
 check(data?.format==='pitchroom-1'&&Array.isArray(data.history))
 const {range,base,volume,lesson}=data
 check(!range||(int(range.low,39,81)&&int(range.high,range.low+4,81)&&int(range.center,range.low+1,range.high-1)))
 check(int(base,45,81)&&Number.isFinite(volume)&&volume>=0&&volume<=1)
 check(typeof lesson==='string'&&/^([0-7]-[0-4]-\d{1,2})?$/.test(lesson))
 const slots=new Map()
 for(const r of [...data.history].reverse()){
  check(typeof r.date==='string'&&/^\d{4}-\d\d-\d\d$/.test(r.date)&&int(r.mode,0,3)&&int(r.percent,0,100))
  if(r.slot!=null){
   check(r.daily===true&&int(r.slot,0,5)&&Array.isArray(r.item)&&r.item.length===3)
   const [l,u,q]=r.item
   check(int(l,0,7)&&int(u,0,4)&&u===r.unit&&int(q,0,courses[l].lessons[u].tasks.length-1))
   const expected=slots.get(r.date)??0
   check(r.slot===expected)
   slots.set(r.date,expected+1)
  }
  if(r.nextStage!=null)check(int(r.nextStage,0,7))
  if(r.nextLevels!=null)check(Array.isArray(r.nextLevels)&&r.nextLevels.length===4&&r.nextLevels.every(v=>int(v,0,7)))
  if(r.hits)check(Array.isArray(r.hits)&&r.hits.length<=32&&r.hits.every(n=>int(n,39,81)))
  if(r.base!=null)check(int(r.base,20,100))
  if(r.correction){
   const t=r.correction
   check(['hold','phrase'].includes(t.kind)&&Array.isArray(t.notes)&&int(t.notes.length,1,3)&&t.notes.every(n=>int(n,-24,24)))
   check(!t.seconds||int(t.seconds,1,8))
   t.demo=t.notes.map(n=>[n])
  }
 }
 return data
}

if(typeof document!=='undefined'){
const $=id=>document.getElementById(id)
const types=['单音音准','长音稳定性','音阶上下行','音程']
const hints=['听准并唱出一个音','保持音高不漂移','练习级进与转向','感受两音间的距离']
const icons=['M10 23h10V13h10 M15 23v6','M6 20q4-9 7 0t7 0 7 0 7 0','M6 27h6m-1-7h6m-1-7h7m-1 7h6m-1 7h6','M7 26h9m8-13h9M12 22l14-6']
const scale=[0,2,4,5,7,9,11,12]
const patterns=[
 [['听音模唱',[0]]],
 [3,5,8].map(s=>[s+' 秒',[0],s]),
 [2,3,5,8].flatMap(n=>{
 const up=scale.slice(0,n),down=up.toReversed()
 return [[' 音往返',up.concat(down.slice(1))],[' 音上行',up],[' 音下行',down]].map(([s,a])=>[n+s,a])
 }),
 ['小二度','大二度','小三度','大三度','纯四度','增四度','纯五度','小六度','大六度','小七度','大七度','纯八度'].flatMap((s,i)=>[[s+' ↑',[0,i+1]],[s+' ↓',[i+1,0]]])
]
const name=m=>['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'][m%12]+(Math.floor(m/12)-1)
const options=(el,items)=>el.replaceChildren(...items.map(([txt,v])=>new Option(txt,v)))
const root=$('root'),pattern=$('pattern'),tempo=$('tempo'),canvas=document.querySelector('canvas'),g=canvas.getContext('2d')
const msg=t=>$('message').textContent=t
const day=()=>new Date().toLocaleDateString('sv-SE')
const localServer=!window.location||['127.0.0.1:47831','localhost:47831'].includes(window.location.host)
let logDB
if(!localServer){
 const pwa=await import('./pwa.mjs')
 try{logDB=await pwa.openLog()}catch{console.warn('IndexedDB 不可用，改用浏览器本地存储')}
}
let history=JSON.parse(localStorage.pitchHistory||'[]'),volume=Number(localStorage.pianoVolume||.7)
if(logDB){
 const stored=await logDB.read()
 if(!stored.length&&history.length)await logDB.save(history)
 else history=stored
}
let mode=2,daily=false,base=Number(localStorage.pitchBase||60),notes=[],frames=[],pos=-1,phase='',token=0
let context,stream,analyser,buffer,sources=[],raf,beat
const cache=new Map()
options(tempo,[50,60,75,90,105,120].map(n=>[n+' BPM',n]))
tempo.value=75
const buttons=types.map((t,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<svg viewBox="0 0 40 40"><path stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" d="'+icons[i]+'"/></svg><div>'+t+'<small>'+hints[i]+'</small></div>'
 b.onclick=()=>select(i)
 $('list').append(b);return b
})
let course=false,level=0,lesson=0,question=0,reveal=false,normalTempo=null
const task=()=>daily?adapted:courses[level].lessons[lesson].tasks[question]
const keyAt=(l=level,s=lesson,q=question)=>[l,s,q].join('-')
const cleared=new Set(history.filter(h=>h.course&&h.exam&&h.percent>=80).map(h=>h.course))
const count=(l,s)=>courses[l].lessons[s].tasks.filter((_,q)=>cleared.has(keyAt(l,s,q))).length
const allTasks=courses.flatMap((stage,l)=>stage.lessons.flatMap((unit,s)=>unit.tasks.map((_,q)=>[l,s,q])))
const blind=()=>course&&!daily&&$('exam').checked&&!reveal
options($('level'),courses.map((c,i)=>['L'+(i+1)+' '+c.title,i]))
function navigation(active){
 if(normalTempo!==null){
 tempo.value=normalTempo
 normalTempo=null
 }
 course=active
 $('course').classList.toggle('on',active&&!daily)
 $('plan').hidden=!daily
 $('session').classList.remove('complete')
 $('recap').hidden=true
 $('controls').hidden=$('listen').hidden=false
 for(const id of ['syllabus','guide','examLabel','cueBar','questions'])$(id).hidden=!active
 if(daily)for(const id of ['syllabus','questions','examLabel'])$(id).hidden=true
 $('list').hidden=active
 $('rootText').textContent=active?'基准音':'起音'
}
function renderProgress(){
 const stage=courses[level],unit=stage.lessons[lesson]
 $('intro').textContent='8 级 · 40 课 · '+allTasks.length+' 题　已独立达标 '+cleared.size+' 题'
 $('progress').textContent='第 '+(question+1)+' / '+unit.tasks.length+' 题'
 options($('lessonPicker'),stage.lessons.map((u,i)=>[u.title+' '+count(level,i)+'/'+u.tasks.length,i]))
 $('lessonPicker').value=lesson
 options($('taskPicker'),unit.tasks.map((_,i)=>['第 '+(i+1)+' 题'+(cleared.has(keyAt(level,lesson,i))?' ✓':''),i]))
 $('taskPicker').value=question
 $('questions').classList.toggle('many',unit.tasks.length>6)
 $('lessons').replaceChildren(...stage.lessons.map((u,i)=>{
 const b=document.createElement('button')
 b.classList.toggle('on',i===lesson)
 b.innerHTML='<div>0'+(i+1)+'　'+u.title+'</div><small>'+count(level,i)+'/'+u.tasks.length+'</small>'
 b.onclick=()=>openLesson(level,i,0)
 return b
 }))
 $('tasks').replaceChildren(...unit.tasks.map((t,i)=>{
 const b=document.createElement('button')
 const done=cleared.has(keyAt(level,lesson,i))
 b.textContent=(i+1)+(done?' ✓':'')
 b.classList.toggle('on',i===question)
 b.classList.toggle('passed',done)
 b.onclick=()=>openLesson(level,lesson,i)
 return b
 }))
}
function openLesson(l,s,q,isDaily=false){
 stop()
 level=l;lesson=s;question=q
 daily=isDaily
 if(!daily)localStorage.pitchLesson=keyAt()
 navigation(true)
 const stage=courses[l],unit=stage.lessons[s]
 mode=isDaily&&drill?(drill.seconds?1:2):unit.mode
 if(isDaily&&drill&&mode===2){
 normalTempo=tempo.value
 tempo.value=Number(normalTempo)<=60?50:60
 }
 $('level').value=l
 $('heading').textContent='课程库'
 $('daily').classList.toggle('on',daily);$('free').classList.remove('on')
 $('goal').textContent=stage.goal
 $('title').textContent='L'+(l+1)+' · '+unit.title
 $('tip').textContent=unit.tip
 $('typeLabel').style.display='none'
 tempo.parentNode.style.display=mode===2?'':'none'
 if(!daily)renderProgress()
 reset()
}
$('course').onclick=()=>openLesson(...(allTasks.find(a=>keyAt(...a)===localStorage.pitchLesson)||[0,0,0]))
$('level').onchange=()=>openLesson(Number($('level').value),0,0)
$('lessonPicker').onchange=()=>openLesson(level,Number($('lessonPicker').value),0)
$('taskPicker').onchange=()=>openLesson(level,lesson,Number($('taskPicker').value))
$('exam').onchange=reset
$('resume').onclick=()=>{
 const next=allTasks.find(a=>!cleared.has(keyAt(...a)))
 if(!next){msg('全部题目已达标，可以任选一课复习。');return}
 $('exam').checked=true
 openLesson(...next)
}
$('catalog').onclick=()=>{
 const list=document.createElement('section')
 list.id='catalogRows'
 courses.forEach((stage,i)=>{
 const b=document.createElement('button')
 const done=stage.lessons.reduce((sum,_,j)=>sum+count(i,j),0)
 b.innerHTML='L'+(i+1)+'　'+stage.title+'　·　'+done+' / '+stage.lessons.flatMap(u=>u.tasks).length+'<small>'+stage.lessons.map(u=>u.title).join(' · ')+'</small>'
 b.onclick=()=>{dialog.close();openLesson(i,0,0)}
 list.append(b)
 })
 $('detail').innerHTML='<h2>课程目录</h2>每级包含定位、持音、音阶、音程和综合回唱。'
 $('detail').append(list);dialog.showModal()
}
$('source').onclick=()=>{
 $('detail').innerHTML='<h2>课程依据与评分</h2><p>参照 <a target="_blank" href="https://www.abrsm.org/sites/default/files/2023-09/sfmt-practical-grades-syllabus.pdf">ABRSM 音乐剧演唱考纲</a> 各级 Aural Tests 的听唱目标。1–3 级逐步扩展回唱音域，4–5 级记忆旋律并构唱音程，6–8 级从多个声部中提取旋律。</p><p>本应用使用原创等时值练习。长音、级别划分、题序和评分均为自编，不代表官方考试或认证。数字 1–7 为音级，8 为高音 1。基准音为旋律主音或构题参考，可自行调节。</p><p>先跟图练习，再选独立测验。每题命中至少 80% 的音就标记 ✓。每音分析中间时段，至少 70% 的有效音高在目标上下 50 音分内。长音另要求有效人声覆盖至少 85%，音高波动不超过 35 音分。100 音分等于一个半音。</p>'
 dialog.showModal()
}
function courseCue(){
 $('answer').hidden=blind()
 const t=task()
 const label=t.kind==='phrase'&&blind()?'听完后唱 '+notes.length+' 个音':t.caption
 $('cue').textContent=label+(t.kind==='jump'?' · 参照音 '+name(t.demo[0][0]+Number(root.value))+(blind()?'':' · '+t.hint):'')+(blind()?'　|　唱完揭晓':'　|　目标 '+notes.map(name).join(' → '))
}
function feedbackFor(per,percent){
 const first=per.findIndex(v=>!v.ok)
 const bad=per[first]
 let text=percent>=80?(course&&!daily&&!$('exam').checked?'跟图已达标，勾选独立测验再唱一次。':'已达标。可以换个基准音复习。'):''
 if(bad){
 if(bad.coverage<.55)text+=' 第 '+(first+1)+' 音人声不足，跟着游标唱满这一拍。'
 else if(Math.abs(bad.error)>1100)text+=' 检查是否唱到了另一个八度，可调整基准音。'
 else if(mode===1&&bad.coverage<.85)text+=' 先缩短时值，把声音保持到结尾。'
 else if(mode===1&&bad.spread>35)text+=' 音高波动较大，先用同一个元音轻唱三秒。'
 else text+=' '+(first?'单练 '+name(notes[first-1])+' → '+name(notes[first])+'。':'再听起音。')+(Math.abs(bad.error)<20?'保持音高中心。':bad.error>0?'落点稍放低。':'落点稍抬高。')
 if(course&&task().kind==='jump')text+=' '+task().hint
 }
 if(mode===1){
 const mean=group=>group.reduce((s,v)=>s+v[1],0)/group.length
 const start=frames.filter(([t,v])=>t>.08&&t<.3&&v!=null),end=frames.filter(([t,v])=>t>.75&&t<.97&&v!=null)
 if(start.length&&end.length){
 const delta=Math.round(100*(mean(end)-mean(start)))
 text+=' 尾音比起音'+(delta>=0?'高':'低')+Math.abs(delta)+' 音分。'
 }
 }
 $('review').textContent=text
 $('review').hidden=!text
}

const categories=['单音定位','长音稳定','音阶上下行','音程构唱','旋律回唱']
const today=()=>dailyPlan(history,day()).rows.length
let plan,idx=0,extraPractice=false,drill=null,adapted=null,autoBase=null,manual=false
let calibration=JSON.parse(localStorage.pitchRange||'null')
function outcome(){
 if(!plan.done)return '四项独立进阶 · 每天最多插入两道短纠错。'
 const ups=types.filter((_,k)=>plan.nextLevels[k]>plan.levels[k])
 return ups.length?'下次提高'+ups.join('、')+'难度。':'下次继续巩固，换新题验证。'
}
function showPlan(){
 const n=plan.rows.length
 $('stageName').textContent='今日安排'
 $('heading').textContent='每日训练'
 $('intro').textContent=plan.done?'今日完成 · '+plan.passed+' 题达标　'+outcome():'6 道主练 · 已达标 '+plan.passed+' 题　'+(plan.pending?'下一步 · 针对性纠错':plan.repair?'优先练习'+categories[plan.repair.unit]:'根据演唱表现调整')
 $('planCount').textContent=n+' / 6'
 $('dayBar').value=n
 $('decision').textContent=outcome()
 $('route').replaceChildren(...plan.tasks.map((item,i)=>{
 const li=document.createElement('li'),result=plan.rows[i]
 const title=i===5&&n<5?'动态验证':categories[item[1]]+' · L'+(item[0]+1)
 li.innerHTML='<span>0'+(i+1)+'</span><div>'+title+'</div><small>'+(result?(result.percent>=80?'✓ 达标':'待巩固'):i===n?(plan.pending?'纠错中':'进行中'):'')+'</small>'
 if(result)li.className=result.percent>=80?'hit':'miss'
 else if(i===n)li.className='current'
 return li
 }))
 const profile=voiceProfile(history,calibration)
 $('range').textContent=profile?(profile.estimated?'估计 ':'音域 ')+name(profile.low)+'–'+name(profile.high):'校准音域'
}
function openDaily(practice=false){
 if(!logDB)history=JSON.parse(localStorage.pitchHistory||'[]')
 plan=dailyPlan(history,day())
 idx=plan.rows.length
 extraPractice=plan.done&&practice
 drill=plan.pending
 const parent=drill?plan.rows.at(-1):extraPractice?plan.focus:null
 const item=parent?.item??plan.tasks[Math.min(idx,5)]
 const source=drill||courses[item[0]].lessons[item[1]].tasks[item[2]]
 const profile=voiceProfile(history,calibration)
 const anchor=profile?profile.center-Math.round((Math.min(...source.notes)+Math.max(...source.notes))/2)+[0,1,-1,0][item[2]%4]:null
 const fitted=adaptTask(source,profile,parent?.base??anchor)
 adapted=fitted.task
 autoBase=fitted.base??base
 manual=false
 openLesson(...item,true)
 showPlan()
 $('title').textContent=drill?'即时纠错 · '+categories[lesson]:(extraPractice?'加练 · ':idx===0&&plan.repair?'复习 · ':'')+courses[level].lessons[lesson].title
 if(drill)$('tip').textContent=drill.reason
 if(adapted.shortened)$('tip').textContent='原句超过舒适音区，先唱其中一段。本题不用于进阶。'
 $('progress').textContent=plan.done?'今日完成 · '+plan.passed+' / 6 达标':drill?'纠错 '+(plan.drills.length+1)+' / 2':'今日第 '+(idx+1)+' / 6 题'
 if(plan.done&&!extraPractice){
  $('title').textContent='今日训练完成'
  $('tip').textContent=outcome()
  $('controls').hidden=$('cueBar').hidden=$('listen').hidden=true
  $('start').textContent='加练'+categories[plan.focus.unit]
  $('next').textContent='查看总结'
  $('start').disabled=$('next').disabled=false
  $('review').hidden=true
  $('live').textContent=''
  msg('加练不改变今天的进阶结果。')
  $('session').classList.add('complete')
  $('recap').hidden=false
  $('recap').replaceChildren(...skills.map(k=>{
   const line=document.createElement('div')
   const marks=plan.rows.filter(r=>skillFor(r.unit)===k)
   const pct=Math.round(marks.reduce((s,r)=>s+r.percent,0)/marks.length)
   line.innerHTML='<span>'+types[k]+'</span><progress max="100" value="'+pct+'"></progress><span>'+pct+'%</span><span>L'+(plan.levels[k]+1)+(plan.nextLevels[k]>plan.levels[k]?' → L'+(plan.nextLevels[k]+1):' 保持')+'</span>'
   return line
  }))
 }
}
function showSummary(){
 const box=$('detail')
 box.innerHTML='<h2>今日训练</h2><p>'+plan.passed+' 题达标 · 已完成 '+plan.rows.length+' / 6 · 纠错 '+plan.drills.length+' 次</p><p>'+outcome()+'</p>'
 for(const k of skills){
 const p=document.createElement('div')
 p.textContent=types[k]+'　L'+(plan.levels[k]+1)+(plan.nextLevels[k]>plan.levels[k]?' → L'+(plan.nextLevels[k]+1):'')
 box.append(p)
 }
 for(const r of plan.rows){
 const p=document.createElement('p')
 p.textContent=(r.slot+1)+'　'+r.label+' · '+r.percent+'%　'+r.feedback
 box.append(p)
 }
 const p=document.createElement('p')
 p.textContent='命中 80% 的音即达标。完成六题后，每项在当前难度最近三次有效主练中至少两次达标，且今天该项有效主练全部达标，下次升一级。回唱计入音阶。纠错、提示后作答、缩短的旋律和加练不计入进阶。'
 box.append(p)
 dialog.showModal()
}

const rangeDialog=$('rangeDialog')
let measuring=false,rangeToken=0,rangeStream,rangeFrame,rangeValues=[]
const prompts=['用舒服的声音哼一个自然音','唱一个舒服的较低音','唱一个舒服的较高音']
function cancelRange(){
 rangeToken++
 cancelAnimationFrame(rangeFrame)
 rangeStream?.getTracks().forEach(t=>t.stop())
 rangeStream=null
 measuring=false
 $('sample').disabled=false
}
function promptRange(){
 $('sample').textContent='采集第 '+(rangeValues.length+1)+' 个音'
 $('rangePrompt').textContent=prompts[rangeValues.length]+'，保持约 2 秒。'
}
$('range').onclick=()=>{
 if(phase)return
 rangeValues=[]
 promptRange()
 $('rangeRead').textContent=calibration?'当前音域 '+name(calibration.low)+' – '+name(calibration.high):'未校准时，根据练习中唱准的音自动估计。'
 rangeDialog.showModal()
}
rangeDialog.onclose=cancelRange
$('rangeClose').onclick=()=>rangeDialog.close()
$('rangeReset').onclick=()=>{
 cancelRange()
 calibration=null
 localStorage.removeItem('pitchRange')
 rangeDialog.close()
 openDaily()
}
$('sample').onclick=async()=>{
 if(measuring)return
 const id=++rangeToken
 measuring=true
 $('sample').disabled=true
 try{
 context??=new AudioContext()
 await context.resume()
 if(id!==rangeToken)return
 const input=await navigator.mediaDevices.getUserMedia({audio:true})
 if(id!==rangeToken){input.getTracks().forEach(t=>t.stop());return}
 rangeStream=input
 const a=context.createAnalyser()
 a.fftSize=context.sampleRate>60000?8192:4096
 const buf=new Float32Array(a.fftSize)
 context.createMediaStreamSource(input).connect(a)
 const start=performance.now(),pitches=[]
 let last=-100
 function capture(now){
 if(id!==rangeToken)return
 if(now-last>=30){
 last=now
 a.getFloatTimeDomainData(buf)
 const v=pitch(buf,context.sampleRate)
 if(now-start>500)pitches.push(v)
 $('rangeRead').textContent=(v==null?'请发声':name(Math.round(v)))+'　剩余 '+Math.max(0,(2600-now+start)/1000).toFixed(1)+' 秒'
 }
 if(now-start<2600){rangeFrame=requestAnimationFrame(capture);return}
 cancelRange()
 const n=stableNote(pitches)
 const i=rangeValues.length
 if(n==null||(i===1&&n>=rangeValues[0])||(i===2&&(n<=rangeValues[0]||n-rangeValues[1]<4))){
 $('rangeRead').textContent=n==null?'没听到稳定音高，请重新采集。':i===1?'请唱得比自然音再低一点。':'高音需要高于自然音，且与低音至少相隔四个半音。'
 return
 }
 rangeValues.push(n)
 $('rangeRead').textContent='已采集 '+rangeValues.map(name).join(' · ')
 if(rangeValues.length<3){promptRange();return}
 const [center,low,high]=rangeValues
 calibration={low,center,high}
 localStorage.pitchRange=JSON.stringify(calibration)
 rangeDialog.close()
 openDaily()
 }
 rangeFrame=requestAnimationFrame(capture)
 }catch{
 if(id===rangeToken){cancelRange();$('rangeRead').textContent='无法使用麦克风，请检查授权和输入设备。'}
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&rangeDialog.open)rangeDialog.close()})

$('summary').onclick=showSummary
$('daily').onclick=()=>openDaily()
$('free').onclick=()=>select(mode)
function select(m){
 stop()
 daily=false
 navigation(false)
 mode=m
 $('heading').textContent='基础训练'
 $('intro').textContent='选择一项练习，听完钢琴示范后跟唱。'
 $('daily').classList.remove('on');$('free').classList.add('on')
 buttons.forEach((b,i)=>b.classList.toggle('on',i===m))
 $('title').textContent=types[m]
 options(pattern,patterns[m].map(([n],i)=>[n,i]))
 pattern.value=[0,0,3,2][m]
 $('typeLabel').style.display=m?'':'none'
 tempo.parentNode.style.display=m>=2?'':'none'
 reset()
}
function reset(){
 stop()
 $('start').disabled=false
 $('next').textContent='下一题　→'
 reveal=false
 $('review').hidden=true
 const [,arr,seconds]=course?[null,task().notes,task().seconds]:patterns[mode][pattern.value]
 const range=course?arr.concat(task().demo.flat(),0):arr
 const max=daily?81-Math.max(...arr):81-Math.max(...range)
 const min=daily?39-Math.min(...arr):45-Math.min(...range)
 options(root,Array.from({length:max-min+1},(_,i)=>[name(i+min),i+min]))
 root.value=clamp(daily?autoBase:base,min,max)
 notes=arr.map(n=>n+Number(root.value))
 beat=seconds||(mode===0?2:60/tempo.value*(mode===3?1.5:1))
 if(course&&mode===3)beat=2
 frames=[];pos=-1;draw()
 if(course){
 courseCue()
 $('next').textContent=keyAt()===keyAt(...allTasks.at(-1))?'课程目录':question+1===courses[level].lessons[lesson].tasks.length?'下一课 →':'下一题 →'
 }
 $('live').textContent=''
 if(daily){
 $('next').textContent=extraPractice?'返回总结':!drill&&idx===5?'查看总结':'下一题 →'
 $('next').disabled=!extraPractice
 }
 if(!course)$('progress').textContent='今天已练 '+history.filter(h=>h.date===day()&&h.mode===mode).length+' 次'
 msg('听示范，等倒数结束后唱 '+(beat*notes.length).toFixed(1)+' 秒')
}
root.onchange=()=>{
 if(daily){autoBase=Number(root.value);manual=true}
 else {base=Number(root.value);localStorage.pitchBase=base}
 reset()
}
pattern.onchange=tempo.onchange=reset
$('next').onclick=()=>{
 if(daily){
 if(plan.done&&!extraPractice&&idx===6)showSummary()
 else openDaily()
 return
 }
 if(course){
 const index=allTasks.findIndex(a=>keyAt(...a)===keyAt())
 if(index===allTasks.length-1){$('catalog').click();return}
 openLesson(...allTasks[index+1]);return
 }
 base=base>=Number(root.lastElementChild.value)?45:base+1
 reset()
}
const systemDark=window.matchMedia('(prefers-color-scheme: dark)')
systemDark.addEventListener('change',draw)
function draw(){
 const dark=systemDark.matches
 const accent=dark?'#c2aeff':'#674acb'
 const w=canvas.clientWidth,h=canvas.clientHeight,r=devicePixelRatio
 if(canvas.width!==Math.round(w*r)||canvas.height!==Math.round(h*r)){canvas.width=w*r;canvas.height=h*r}
 g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h)
 if(blind()){
 g.textAlign='center';g.fillStyle=accent;g.font='16px Microsoft YaHei'
 g.fillText('独立测验 · 唱完查看音高',w/2,h/2-12)
 g.fillStyle=dark?'#3a3452':'#e4def7';g.fillRect(30,h/2+20,w-60,6)
 g.fillStyle=accent;g.fillRect(30,h/2+20,(w-60)*Math.max(0,pos)/notes.length,6)
 return
 }
 const lo=Math.min(...notes),hi=Math.max(...notes),pad=Math.max(1.5,(6-hi+lo)/2)
 const x=t=>48+(w-60)*t/notes.length,y=n=>15+(hi+pad-n)*(h-30)/(hi-lo+2*pad)
 g.font='12px Segoe UI';g.textAlign='center';g.textBaseline='middle'
 let lastLabel=Infinity
 for(let n=Math.ceil(lo-pad);n<=hi+pad;n++){
 g.fillStyle=dark?'#323448':'#e8e7f1';g.fillRect(44,y(n),w-54,1)
 if((notes.includes(n)||hi-lo<6)&&lastLabel-y(n)>=12){
 lastLabel=y(n)
 g.fillStyle=notes.includes(n)?(dark?'#dfd4ff':'#514286'):(dark?'#a9acc4':'#9594aa')
 g.fillText(name(n),23,lastLabel)
 }
 }
 for(let i=0;i<=notes.length;i++){g.fillStyle=dark?'#292b3b':'#eeedf6';g.fillRect(x(i),10,1,h-20)}
 const size=Math.min(30,Math.max(10,y(0)-y(1)-2))
 notes.forEach((n,i)=>{
 const active=pos>=i&&pos<i+1
 g.fillStyle=dark?(active?'#d8caff':'#ae94ff'):(active?'#5430bf':'#967de5')
 g.beginPath();g.roundRect(x(i)+2,y(n)-size/2,x(1)-x(0)-4,size,6);g.fill()
 if(x(1)-x(0)>30&&size>=16){g.fillStyle=dark?'#191331':'white';g.fillText(name(n),x(i+.5),y(n))}
 })
 g.lineWidth=3;g.strokeStyle=dark?'#51e6c3':'#008b79';g.beginPath()
 let pen=false
 for(const [t,v] of frames){
 if(v==null){pen=false;continue}
 const py=Math.max(4,Math.min(h-4,y(v)))
 if(pen)g.lineTo(x(t),py);else g.moveTo(x(t),py)
 pen=true
 }
 g.stroke()
 if(pos>=0){g.fillStyle=dark?'#fff5dc':'#352858';g.fillRect(x(pos),7,2,h-14)}
}
new ResizeObserver(draw).observe(canvas)
function stop(){
 $('range').disabled=$('answer').disabled=$('exam').disabled=false
 token++;cancelAnimationFrame(raf)
 sources.forEach(s=>s.stop());sources=[]
 stream?.getTracks().forEach(t=>t.stop());stream=null
 phase='';pos=-1
 $('mic').textContent='●　麦克风未开启'
 $('start').textContent='开始练习'
 $('listen').disabled=root.disabled=tempo.disabled=false
 pattern.disabled=daily
 $('next').disabled=daily&&!extraPractice
}
const sampleKey=n=>clamp(Math.round(n/3)*3,45,81)
async function load(n){
 const key=sampleKey(n)
 if(!cache.has(key)){
 const resp=await fetch('./piano/'+name(key).replace('♯','s')+'.mp3')
 if(!resp.ok)throw Error('sample')
 cache.set(key,await context.decodeAudioData(await resp.arrayBuffer()))
 }
}
function play(n,t,d,levelGain=1){
 const key=sampleKey(n),s=context.createBufferSource(),gain=context.createGain()
 s.buffer=cache.get(key);s.playbackRate.value=2**((n-key)/12)
 const off=t+d*(mode>=2?.82:.93),tail=mode>=2?.18:.38
 gain.gain.setValueAtTime(volume*levelGain,off)
 gain.gain.exponentialRampToValueAtTime(.0001,off+tail)
 s.connect(gain).connect(context.destination);s.start(t);s.stop(off+tail)
 sources.push(s)
}
async function run(sing,answer=false){
 if(answer)stop()
 else reset()
 const id=token
 $('range').disabled=$('answer').disabled=$('exam').disabled=true
 phase='load';$('start').textContent='停止'
 $('listen').disabled=root.disabled=pattern.disabled=tempo.disabled=$('next').disabled=true
 try{
 context??=new AudioContext()
 await context.resume()
 const demo=course&&!answer?task().demo.map(row=>row.map(n=>n+Number(root.value))):notes.map(n=>[n])
 const duration=course&&mode!==2?1.4:beat
 await Promise.all([...new Set(demo.flat().map(sampleKey))].map(load))
 if(id!==token)return
 if(sing){
 msg('请允许使用麦克风，声音只在本机处理')
 const input=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})
 if(id!==token){input.getTracks().forEach(t=>t.stop());return}
 stream=input;analyser=context.createAnalyser()
 analyser.fftSize=context.sampleRate>60000?8192:4096
 buffer=new Float32Array(analyser.fftSize)
 context.createMediaStreamSource(stream).connect(analyser)
 $('mic').textContent='🟢　麦克风已开启'
 }
 phase='demo'
 const start=context.currentTime+.1,end=start+duration*demo.length,go=end+(course&&level===3&&mode===1?4:2)
 demo.forEach((row,i)=>row.forEach((n,j)=>play(n,start+i*duration,duration,row.length===1?1:(j===0?.52:.38)/Math.sqrt(row.length/2))))
 msg(answer?'正在单独播放目标音':'正在播放钢琴示范')
 let last=-1
 function tick(){
 if(id!==token)return
 const now=context.currentTime
 if(now<end){
 const step=(now-start)/duration
 pos=course&&mode!==2?-1:step%(notes.length+1)
 if(pos>=notes.length)pos=-1
 if(demo.length>notes.length&&mode===2)msg(step<notes.length?'第一遍 · 听整体':step<notes.length+1?'准备第二遍':'第二遍 · 记住目标声部')
 }
 else if(!sing){stop();draw();msg('试听结束，可以开始练习了');return}
 else if(now<go){pos=-1;msg('准备回唱　'+Math.ceil(go-now))}
 else if(now<go+beat*notes.length){
 pos=(now-go)/beat
 if(now-last>.026){
 last=now;analyser.getFloatTimeDomainData(buffer)
 const v=pitch(buffer,context.sampleRate)
 frames.push([pos,v])
 const err=Math.round((v-notes[Math.floor(pos)])*100)
 $('live').textContent=blind()?'':v==null?'等待人声':name(Math.round(v))+'　'+(err>0?'+':'')+err+' 音分'
 msg('请唱　'+(blind()?'第 '+(Math.floor(pos)+1)+' 音':name(notes[Math.floor(pos)]))+'　·　剩余 '+Math.ceil(go+beat*notes.length-now)+' 秒')
 }
 }else{stop();draw();finish();return}
 draw();raf=requestAnimationFrame(tick)
 }
 tick()
 }catch(e){
 if(id!==token)return
 stop();msg(e.name==='NotAllowedError'?'麦克风未获授权，请在浏览器站点设置中允许。':e.name==='NotFoundError'?'找不到麦克风，请连接后重试。':'无法开始，请检查音频设备与本地采样。'+e.message)
 }
}
$('start').onclick=()=>{
 if(phase)return reset()
 if(daily&&plan.date!==day())return openDaily()
 if(daily&&idx===6&&!extraPractice)return openDaily(true)
 run(true)
}
$('listen').onclick=()=>run(false)
$('answer').onclick=()=>{
 if(daily&&!drill&&!extraPractice&&(task().kind==='jump'||task().demo.some(row=>row.length>1)))sessionStorage.hintedTask=day()+'-'+idx
 run(false,true)
}
async function finish(){
 const {per,percent}=score(notes,frames,mode===1)
 $('live').textContent=''
 if(!per.some(v=>v.coverage>.25)){msg('没有检测到足够的人声，请靠近麦克风重试。本次不计分。');return}
 if(daily&&!manual&&!calibration&&!drill&&!extraPractice&&per.every(v=>v.error!=null&&Math.abs(Math.abs(v.error)-1200)<100&&Math.sign(v.error)===Math.sign(per[0].error))){
 const shifted=Number(root.value)+12*Math.sign(per[0].error)
 if(shifted>=Number(root.options[0].value)&&shifted<=Number(root.lastElementChild.value)){
 autoBase=shifted
 reset()
 msg('听到相差一个八度，已自动换到你的音区，请重唱。本次不计分。')
 return
 }
 }
 if(course){reveal=true;courseCue();draw()}
 feedbackFor(per,percent)
 const i=Math.max(0,per.findIndex(v=>!v.ok)),v=per[i]
 const feedback=v.error==null?'未检测到':(v.error>0?'偏高 ':v.error<0?'偏低 ':'偏差 ')+Math.abs(v.error)+' 音分'
 $('live').textContent=notes.length===1?(percent?'达标':'再试一次'):'命中 '+per.filter(x=>x.ok).length+' / '+notes.length
 msg((notes.length>1&&percent===100?'全部命中！':('第 '+(i+1)+' 音 '+name(notes[i])+' '+feedback))+(mode===1?' · 波动 '+v.spread+' 音分 · 持续率 '+Math.round(v.coverage*100)+'%':''))
 const exam=course&&!daily&&$('exam').checked
 const label=course?'L'+(level+1)+' '+courses[level].lessons[lesson].title+' 第'+(question+1)+'题 '+(exam?'测验':'练习'):name(notes[0])+' '+pattern.selectedOptions[0].text
 const attempt=token
 if(logDB){
  history=await logDB.read()
  if(attempt!==token)return
 }else history=JSON.parse(localStorage.pitchHistory||'[]')
 const scored=daily&&!extraPractice&&!drill
 if(daily&&!extraPractice&&(day()!==plan.date||today()!==idx||Boolean(drill)!==Boolean(dailyPlan(history,day()).pending))){
 openDaily()
 return
 }
 const result={date:day(),mode,percent,daily:scored,course:course?keyAt():null,exam,label:daily?(scored?'每日 · ':'加练 · ')+courses[level].lessons[lesson].title:label,feedback:$('message').textContent}
 if(daily&&!extraPractice){
 Object.assign(result,{unit:lesson,item:[level,lesson,question],base:Number(root.value),manual,
 deviations:per.map(v=>v.error),hits:notes.filter((_,i)=>per[i].ok)})
 if(drill){
 result.drillAfter=idx-1
 result.label='纠错 · '+categories[lesson]
 }else{
 result.slot=idx
 result.assisted=!!adapted.shortened||sessionStorage.hintedTask===day()+'-'+idx
 if(idx<5&&plan.drills.length<2)result.correction=correctiveTask(adapted,per,frames)
 }
 }
 history.unshift(result)
 if(daily&&!extraPractice){
 plan=dailyPlan(history,day())
 if(plan.done)result.nextLevels=plan.nextLevels
 }
 if(exam&&percent>=80)cleared.add(keyAt())
 try{
  if(logDB){
   await logDB.save(history)
   if(attempt!==token)return
  }else localStorage.pitchHistory=JSON.stringify(history)
 }catch{msg('无法保存本次成绩，请先导出备份并检查设备空间。');return}
 if(daily){
 if(extraPractice)return
 showPlan()
 $('next').disabled=false
 $('answer').disabled=$('listen').disabled=root.disabled=tempo.disabled=$('start').disabled=true
 $('progress').textContent='已完成 '+plan.rows.length+' / 6 题'
 if(plan.pending){
 $('next').textContent='开始纠错 →'
 $('review').hidden=false
 $('review').textContent=plan.pending.reason
 }else if(result.assisted){
 $('review').hidden=false
 $('review').textContent='本题为辅助练习，不计入进阶。'
 }
 if(plan.done){
 $('review').hidden=false
 $('review').textContent=outcome()
 }
 return
 }
 if(course){renderProgress();return}
  $('progress').textContent='今天已练 '+history.filter(h=>h.date===day()&&h.mode===mode).length+' 次'
}
const dialog=document.querySelector('dialog')
$('more').onclick=()=>{
 const detail=$('detail')
 detail.replaceChildren()
 for(const id of ['heading','intro',...(daily?['decision','tip']:course?['goal','tip']:[]),'mic']){
 const p=document.createElement(id==='heading'?'h2':'p')
 p.textContent=$(id).textContent
 detail.append(p)
 }
 for(const id of [...(daily?['summary','range']:course?['resume','source']:[]),'history','credits']){
 const button=document.createElement('button')
 button.textContent=$(id).textContent
 button.onclick=()=>{dialog.close();$(id).click()}
 detail.append(button)
 }
 dialog.showModal()
}
$('close').onclick=()=>dialog.close()
$('history').onclick=()=>{
 $('detail').innerHTML='<h2>练习记录</h2><p>今日完成 '+today()+' 道每日训练</p>'
 const download=document.createElement('button'),restore=document.createElement('button'),file=document.createElement('input')
 download.textContent='导出备份'
 restore.textContent='导入备份'
 download.onclick=()=>{
  const data={format:'pitchroom-1',history,range:calibration,base,volume,lesson:localStorage.pitchLesson||''}
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
  link.download='Pitchroom-'+day()+'.json'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 file.type='file'
 file.accept='.json,application/json'
 restore.onclick=()=>file.click()
 file.onchange=async()=>{
  const selected=file.files[0]
  if(!selected)return
  try{
   const data=validateBackup(JSON.parse(await selected.text()))
   if(!confirm('备份包含 '+data.history.length+' 条记录。导入将替换本机当前的 '+history.length+' 条记录和音域设置，建议先导出备份。确定导入？'))return
   stop()
   if(logDB)await logDB.save(data.history)
   else localStorage.pitchHistory=JSON.stringify(data.history)
   localStorage.pitchRange=JSON.stringify(data.range??null)
   localStorage.pitchBase=data.base
   localStorage.pianoVolume=data.volume
   localStorage.pitchLesson=data.lesson
   sessionStorage.removeItem('hintedTask')
   location.reload()
  }catch{alert('导入失败，请检查备份文件和浏览器存储空间。')}
  finally{file.value=''}
 }
 $('detail').append(download,restore)
 for(const h of history.slice(0,30)){
 const p=document.createElement('p')
 p.textContent=h.date+' · '+types[h.mode]+' '+h.label+' · '+h.percent+'%　'+h.feedback
 $('detail').append(p)
 }
 dialog.showModal()
}
$('credits').onclick=()=>{
 $('detail').innerHTML='<h2>钢琴音源</h2><p>Salamander Grand Piano V3 · Alexander Holm<br><a href="https://github.com/Tonejs/audio/tree/master/salamander" target="_blank">Tone.js MP3 采样</a> · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank">CC BY 3.0</a></p>本机播放时按相邻琴键移调，调整增益及松键衰减。<p>示范音量 <input id="volume" type="range" min=".05" max="1" step=".05"></p>音程起音选择器指定低音，下行从高音开始。'
 $('volume').value=volume
 $('volume').oninput=e=>{volume=Number(e.target.value);localStorage.pianoVolume=volume}
 dialog.showModal()
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&phase){reset();msg('已暂停并关闭麦克风，请重新开始。')}
})
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&daily&&day()!==plan.date)openDaily()
})
if(localServer){
let exited=false
function endSession(){
 if(exited)return
 exited=true
 stop()
 cancelRange()
 context?.close().catch(()=>{})
 document.title='Pitchroom · 已退出'
 document.body.innerHTML='<section class="exited"><h1>已退出练习室</h1><p>本地服务已关闭，可以关闭此标签页。</p><p>下次双击「启动音准练习.cmd」即可重新打开。</p></section>'
}
window.addEventListener?.('storage',event=>{
 if(event.key==='pitchroomExit'&&event.newValue)endSession()
})
$('exit').onclick=async()=>{
 $('exit').disabled=true
 try{
  const response=await fetch('/exit',{method:'POST',headers:{'X-Pitchroom-Action':'exit'},signal:AbortSignal.timeout(5000)})
  if(response.status!==204)throw Error()
 }catch{
  $('exit').disabled=false
  msg('未能确认服务已关闭，请检查本地服务后重试。')
  return
 }
 endSession()
 localStorage.pitchroomExit=String(Date.now())
}
}
openDaily()
}
