const fs=require('node:fs')
const text=f=>fs.readFileSync(f,'utf8')
const data=f=>fs.readFileSync(f).toString('base64')
// Browsers drop custom properties above about 2 MB, so shared art becomes short blob URLs at load time.
const shared={}
const desk=text('desk.css')
.replace(/(--[\w-]+):url\((\w+\.png)\)/g,(_,name,f)=>{shared[name]=data(f);return name+':none'})
.replace(/url\((\w+\.png)\)/g,(_,f)=>'url(data:image/png;base64,'+data(f)+')')
const art=`<script data-art>for(const [name,data] of Object.entries(${JSON.stringify(shared)}))
document.documentElement.style.setProperty(name,'url('+URL.createObjectURL(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],{type:'image/png'}))+')')</script>`
const html=text('index.html')
.replace(/<script src="(\w+\.js)"><\/script>/g,(_,f)=>'<script>'+text(f)+'</script>')
.replace('<link rel="stylesheet" href="menu.css">',()=>'<style>'+text('menu.css')+'</style>')
.replace('<link rel="stylesheet" href="desk.css">',()=>'<style>'+desk+'</style>'+art)
fs.writeFileSync('Mercury.html',html)
