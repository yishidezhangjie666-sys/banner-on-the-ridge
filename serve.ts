import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('./game/',import.meta.url))
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html'}
const port=Number(process.argv[process.argv.indexOf('--port')+1])||8080
createServer(async(req,res)=>{
  try {
    const path=decodeURIComponent(new URL(req.url!,'http://localhost').pathname)
    const file=resolve(root,'.'+(path==='/'?'/index.html':path))
    if(!file.startsWith(root)) throw Error()
    const body=await readFile(file)
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(body)
  } catch {res.writeHead(404).end()}
}).listen(port,'127.0.0.1',()=>console.log('Serving game on '+port))
