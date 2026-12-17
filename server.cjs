const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const server=http.createServer((req,res)=>{
 if(req.url==='/exit'){
  const host=req.headers.host
  if(req.method!=='POST'||!['127.0.0.1:47831','localhost:47831'].includes(host)||
     req.headers.origin!=='http://'+host||req.headers['x-pitchroom-action']!=='exit'){
   return res.writeHead(403).end()
  }
  server.close()
  res.once('finish',()=>server.closeAllConnections())
  return res.writeHead(204,{'Connection':'close','Cache-Control':'no-store'}).end()
 }
 const file=req.url==='/'?'index.html':req.url.slice(1)
 if(!/^(index\.html|style\.css|app\.mjs|pitch\.mjs|manifest\.webmanifest|icon-(180|192|512)\.png|piano\/[A-G]s?[2-5]\.mp3)$/.test(file))return res.writeHead(404).end()
 fs.readFile(path.join(__dirname,file),(err,data)=>{
 if(err)return res.writeHead(404).end()
 res.writeHead(200,{'Content-Type':{'.webmanifest':'application/manifest+json','.png':'image/png','.mp3':'audio/mpeg','.html':'text/html; charset=utf-8','.css':'text/css','.mjs':'text/javascript'}[path.extname(file)],'Cache-Control':'no-cache','X-Frame-Options':'DENY'})
 res.end(data)
 })
})
server.listen(47831,'127.0.0.1',()=>console.log('http://127.0.0.1:47831/'))
