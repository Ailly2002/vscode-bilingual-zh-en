require('fs').mkdirSync('pack/extension',{recursive:true})
for(const f of ['extension.vsixmanifest','[Content_Types].xml'])require('fs').copyFileSync(f,'pack/'+f)
const fs=require('fs'),read=f=>JSON.parse(fs.readFileSync(f,'utf8')),write=(f,v)=>fs.writeFileSync(f,JSON.stringify(v))
const src=process.argv[2]+'/',app=process.argv[3]+'/',dst='pack/extension/'
const loc=read(src+'package.json').contributes.localizations[0]
Object.assign(loc,{languageId:'zh-x-en',languageName:'Chinese with English',localizedLanguageName:'中文（英文原文）'})
const en=read(app+'out/nls.messages.json'),map=new Map()
let i=0,n=0,m=0
for(const [file,keys] of read(app+'out/nls.keys.json'))for(const k of keys)map.set(file+'|'+(k.key||k),en[i++])
if(i!==en.length)throw Error(i)
for(const t of loc.translations){
const data=read(src+t.path),core=t.id==='vscode'
let dict={}
try{dict=read(app+'extensions/'+t.id.replace(/^vscode\./,'')+'/package.nls.json')}catch{}
for(const [file,items] of Object.entries(data.contents))for(const [k,z] of Object.entries(items)){
let e=core?map.get(file+'|'+k):file==='package'?dict[k]:null
if(typeof e!=='string'||typeof z!=='string'||!/\p{Script=Han}/u.test(z)||!/[a-z]/i.test(e)||e.length>90||/[{}\n\r<>]|command:|\$\(|\]\(/.test(e+z))continue
let a=z.replace(/[（(]&&[a-z][)）]/ig,'')
if(a.includes('&&'))e=e.replaceAll('&&','')
items[k]=a+'（'+e+'）'
if(/^(文件|编辑|查看|终端)（&&/.test(items[k]))console.log(items[k])
core?n++:m++
}
fs.mkdirSync(require('path').dirname(dst+t.path),{recursive:true});write(dst+t.path,data)
}
console.log(i,n,m)
for(const f of ['LICENSE.md','ThirdPartyNotices.txt'])fs.copyFileSync(src+f,dst+f)
write(dst+'package.json',{name:'bilingual-zh-en',publisher:'local',version:'1.0.0',displayName:'中文（英文原文）',engines:{vscode:'^1.151.0'},categories:['Language Packs'],contributes:{localizations:[loc]}})


