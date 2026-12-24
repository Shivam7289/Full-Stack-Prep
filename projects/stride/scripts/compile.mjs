import {readFileSync as read,writeFileSync} from 'node:fs'
import {mkdirSync} from "node:fs"
mkdirSync("worker",{recursive:true})
const src=p=>read('src/'+p,'utf8')
const plan=src('plan.json')
const page=src('layout.html').replace('/*STYLE*/',()=>src('style.css')+'\n'+src('practice.css')).replace('/*APP*/',()=>'const plan='+plan+';\n'+src('challenges.js')+src('judge.js').split('async function judge')[0]+src('editor.js')+src('practice.js')+src('client.js'))
writeFileSync('worker/index.js','const plan='+plan+';\nconst page='+JSON.stringify(page)+';\n'+src('challenges.js')+src('judge.js')+src('feedback.js')+src('coach.js')+src('server.js'))
