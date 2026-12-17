const button=document.getElementById('exit')
const dialog=document.querySelector('dialog')
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone
let promptEvent,offline='正在准备离线资源…'
function render(){
 button.textContent=standalone()?'应用':'安装'
 button.title='安装与离线状态'
}
render()
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 promptEvent=event
 render()
})
window.addEventListener('appinstalled',()=>{promptEvent=null;render()})
button.onclick=async()=>{
 if(promptEvent&&!standalone()){
  const event=promptEvent
  promptEvent=null
  await event.prompt()
  return
 }
 const detail=document.getElementById('detail')
 detail.innerHTML='<h2>Pitchroom</h2>'
 for(const line of [offline,standalone()?'正在独立窗口运行。':'在 Chrome 或 Edge 浏览器菜单中选择安装应用。iPhone 或 iPad 请在 Safari 中点分享，再选“添加到主屏幕”。','训练记录仅保存在本设备。可在“练习记录”中导出或导入备份。']){
  const p=document.createElement('p')
  p.textContent=line
  detail.append(p)
 }
 dialog.showModal()
}
async function prepare(){
 try{
  const registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
  if(registration.installing)registration.installing.addEventListener('statechange',event=>{
   if(event.target.state==='redundant'&&!registration.active)offline='离线资源下载失败，请联网刷新。'
  })
  await navigator.serviceWorker.ready
  offline='离线练习已就绪，钢琴采样已缓存。'
 }catch{offline='此浏览器未能启用离线缓存，请联网使用。'}
}
prepare()

// A transaction commits the practice log before the user moves to the next question.
export async function openLog(){
 const db=await new Promise((resolve,reject)=>{
  const req=indexedDB.open('pitchroom-practice-singing',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('practice')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 function transaction(update){
  return new Promise((resolve,reject)=>{
   const tx=db.transaction('practice',update?'readwrite':'readonly')
   const store=tx.objectStore('practice')
   const result=store.get('history')
   let rows
   result.onsuccess=()=>{
    rows=result.result??[]
    if(update){rows=update(rows);store.put(rows,'history')}
   }
   tx.oncomplete=()=>resolve(rows)
   tx.onabort=()=>reject(tx.error)
  })
 }
 return {read:()=>transaction(),save:rows=>transaction(()=>rows)}
}
