const icons={
 reply:'M10 5L3 12l7 7v-5q8-1 11 5 0-10-11-10z',
 send:'M3 3l19 9-19 9 3-9z M6 12h16',
 eye:'M2 12Q12 -3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 file:'M5 3h10l5 5v13H5z M14 3v6h6M9 13h7M9 17h5',
 video:'M3 6h12v12H3z M15 10l6-4v12l-6-4',
 coffee:'M3 9h14v6q0 5-5 5H8q-5 0-5-5z M17 10h2q5 3 0 6h-2M7 3v3M12 3v3',
 leaf:'M4 20L15 9M6 18Q-2 6 21 3Q21 24 6 18',
 heart:'M12 21L4 13C-2 5 7 1 12 7C17 1 26 5 20 13Z',
 moon:'M20 16A9 9 0 0 1 8 4A9 9 0 1 0 20 16Z',
 star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',
 screen:'M3 4h18v13H3z M12 17v4M8 21h8',
 phone:'M4 3h5l1 5-3 2q2 5 7 7l2-3 5 1v5q-2 4-11-1Q1 12 4 3Z',
 pause:'M8 4v16M16 4v16',
 balance:'M12 3v18M7 21h10M3 6h18M6 6l-4 9q4 4 8 0zM18 6l-4 9q4 4 8 0z',
 speed:'M3 18a10 10 0 1 1 18 0M12 16l5-7M5 12l2 1M12 6v2',
 next:'M4 12h16M13 5l7 7-7 7',
 play:'M6 3l15 9-15 9z',
 pin:'M12 22Q-3 6 12 2Q27 6 12 22ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 quality:'M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M8 12l3 3 5-6',
 team:'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2q0-5 8-5t8 5v2M18 5q6 3 0 6M20 14q3 1 3 6',
 home:'M2 11L12 3l10 8M5 9v12h5v-7h4v7h5V9',
 save:'M4 3h13l4 4v14H4z M8 3v6h8V3M8 21v-8h9v8',
 load:'M3 18V5h7l2 3h8v3M3 20l4-9h15l-4 9z',
 menu:'M4 6h16M4 12h16M4 18h16',
 expand:'M4 10V4h6M14 4h6v6M4 14v6h6M14 20h6v-6',
 shrink:'M10 4v6H4M20 10h-6V4M4 14h6v6M14 20v-6h6',
 close:'M5 5l14 14M19 5L5 19',
 flag:'M5 22V3h15l-4 5 4 5H5',
 money:'M3 6h18v13H3z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
 inbox:'M3 5h18v14H3z M3 6l9 7 9-7',
 chat:'M3 4h18v13H9l-6 4z M7 9h10M7 13h6',
 calendar:'M3 6h18v15H3z M3 11h18M8 3v5M16 3v5M8 15h2M14 15h2',
 report:'M4 20V4h16v16z M8 16v-4M12 16V8M16 16v-6',
 log:'M3 12a9 9 0 1 0 2-6L3 9M3 4v5h5M12 7v6l4 2'
}
function icon(k){return `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`}
function control(key,label,action,id=''){
 return `<button data-icon="${key}" aria-label="${label}" onclick="${action}" ${id?'id="'+id+'"':''}>${icon(key)}</button>`
}
function desk(a,place){
 game.dataset.place=place
 const chat=place!=='office'||a.who==='Quân'
 const type=s.id==='end'?'Báo cáo':chat?'Tin nhắn':'Hộp thư'
 const app=s.id==='end'?'report':chat?'chat':'inbox'
 el('channel').innerHTML=icon(app)+type+' · '+projectName()
 el('where').innerHTML=icon('pin')+locations[place]+' · '+s.time
 const stats=[
  ['clock','Tuần hiện tại',s.week+' / 3'],
  ['flag','Hạn dự án',s.d===15?'Hôm nay':(15-s.d)+' ngày làm'],
  ['report','Tiến độ',Math.floor(s.p)+'%'],
  ['quality','Chất lượng',Math.round(s.q)],
  ['team','Tinh thần đội',Math.round(s.m)],
  ['money','Ngân sách còn lại',s.b.toLocaleString('en-US')+' USD']
 ]
 const levels=[s.week*100/3,s.d*100/15,s.p,s.q,s.m,s.b*100/(contracts[s.project?.kind||'checkout'].amount)]
 el('hud').innerHTML=stats.map(([key,label,value],i)=>
  `<div tabindex="0" role="img" aria-label="${label} · ${value}"><b>${icon(key)}</b>${value}<progress aria-hidden="true" max="100" value="${levels[i]}"></progress></div>`
 ).join('')
 const full=el('full'), tools=el('tools')
 tools.innerHTML=[
  control('home','Trang chính (Esc)','home()'),
  control('calendar','Lịch hẹn','calendar()'),
  control('report','Tổng quan dự án',"panel('info')"),
  control('log','Nhật ký quyết định',"panel('log')"),
  control('save','Lưu','manual()'),
  control('load','Tải bản lưu','loadHand()','load'),
  control('menu','Menu (M)',"panel('menu')")
 ].join('')
 tools.append(full)
 el('load').hidden=!read('hand')
 el('story').classList.toggle('chat',chat)
 el('sender').innerHTML=a.who?`<span class="avatar">${icon(({Richard:"star",Emily:"file",Sarah:"quality",Michael:"screen",Sam:"heart",Mia:"moon"})[a.who]||"team")}</span><div><b>${a.who}</b><br>${roles[a.who]||'Đồng nghiệp cũ'}</div><time>${icon(s.feedback?"quality":app)}</time>`:''
}
function calendar(){
 const c=campaign(s)
 if(s.project?.step===-1){
  pop.innerHTML='<p>Lịch dự án sẽ hiện khi bạn chọn một hợp đồng.</p>'+control('close','Đóng','pop.close()')
  pop.showModal();return
 }
 const days=[['Thứ Sáu · Tuần 1',c?.demo||'Demo tại cửa hàng',s.history.some(h=>h.id==='demo')]]
 if(s.history.some(h=>h.id==='family'))days.push(['09:00 · Thứ Bảy tuần 3',(s.show?'Mia biểu diễn':'Cả nhà đi công viên')+(s.promise?' · Đã hứa':''),s.present!==undefined])
 days.push(['12:00 · Thứ Bảy tuần 3','Nghiệm thu với '+(c?.client||'Emily'),s.closed])
 if(c)days.splice(days.length-1,0,['08:54 · Thứ Bảy tuần 3',c.launch,s.present!==undefined])
 if(s.debt)days.push(['Chiều thứ Bảy tuần 3',s.broken?'Sarah phải ở lại trực':'Sarah nghỉ bù',s.closed])
 if(s.job)days.push(['Sau dự án','Phỏng vấn với nhóm cũ',false])
 pop.innerHTML='<div class="row"><h2>Lịch hẹn</h2>'+control('close','Đóng','pop.close()')+'</div>'+days.map(([date,title,done])=>`<p>${icon(done?"quality":"calendar")} <small>${date}</small><br>${title}${done?' · Đã qua':''}</p>`).join('')
 pop.showModal()
}
