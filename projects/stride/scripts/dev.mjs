import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync,existsSync} from 'node:fs'
import app from '../worker/index.js'
const newdb=!existsSync('dev.sqlite')
const db=new DatabaseSync('dev.sqlite')
if(newdb)db.exec(readFileSync('drizzle/0000_journal.sql','utf8'))
const DB={prepare:q=>({bind:(...args)=>{const st=db.prepare(q);return{first:()=>st.get(...args),all:()=>({results:st.all(...args)}),run:()=>({meta:st.run(...args)})}}}),batch:qs=>qs.map(q=>q.run())}
createServer(async(req,res)=>{
 try{const data=[];for await(const part of req)data.push(part)
 const r=await app.fetch(new Request('http://localhost'+req.url,{method:req.method,headers:{...req.headers,'oai-authenticated-user-id':'dev'},body:req.method==='POST'?Buffer.concat(data):undefined}),{DB})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(await r.text())}catch(e){res.writeHead(500);res.end(e.message)}
}).listen(4173,"127.0.0.1")
