const fs=require('node:fs')
const html=fs.readFileSync('index.html','utf8')
.replace(/<script src="(\w+\.js)"><\/script>/g,(_,f)=>'<script>'+fs.readFileSync(f,'utf8')+'</script>')
.replace('<link rel="stylesheet" href="menu.css">',()=>'<style>'+fs.readFileSync('menu.css','utf8').replace('office.png','data:image/png;base64,'+fs.readFileSync('office.png').toString('base64'))+'</style>')
.replace('<link rel="stylesheet" href="desk.css">',()=>'<style>'+fs.readFileSync('desk.css','utf8').replace(/(office|scenes|prologue|checkout|life|stage|archive|route)\.png/g,f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64'))+'</style>')
fs.writeFileSync('Mercury.html',html)

