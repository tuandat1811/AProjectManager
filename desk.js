const icons={
 inbox:'M3 5h18v14H3z M3 6l9 7 9-7',
 chat:'M3 4h18v13H9l-6 4z M7 9h10M7 13h6',
 calendar:'M3 6h18v15H3z M3 11h18M8 3v5M16 3v5M8 15h2M14 15h2',
 report:'M4 20V4h16v16z M8 16v-4M12 16V8M16 16v-6',
 log:'M3 12a9 9 0 1 0 2-6L3 9M3 4v5h5M12 7v6l4 2'
}
function icon(k){return `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`}
function desk(a,place){
 game.dataset.place=place
 const chat=['home','park','hall'].includes(place)
 const type=s.id==='end'?'Báo cáo':chat?'Tin nhắn':'Hộp thư'
 el('channel').innerHTML=icon(chat?'chat':'inbox')+type
 el('where').textContent=locations[place]+'   /   '+s.time
 el('apps').innerHTML=`<strong>Mercury</strong>
 <div class="active">${icon(chat?'chat':'inbox')}${type}</div>
 <button onclick="calendar()">${icon('calendar')}Lịch hẹn</button>
 <button onclick="panel('info')">${icon('report')}Dự án</button>
 <button onclick="panel('log')">${icon('log')}Nhật ký</button>
 <div class="meters">Tuần ${s.week} / 3
 <progress value="${s.p}" max="100"></progress>Tiến độ ${Math.floor(s.p)}%
 <progress value="${s.b}" max="10000"></progress>Quỹ ${s.b.toLocaleString('en-US')} USD</div>`
 el('story').classList.toggle('chat',chat)
 el('sender').innerHTML=a.who?`<span class="avatar">${a.who[0]}</span><div><b>${a.who}</b><br>${roles[a.who]||'Cơ hội nghề nghiệp'}</div><time>${s.feedback?'Đã trả lời':chat?'Tin mới':'Đến tôi'}</time>`:''
}
function calendar(){
 const days=[['Thứ Sáu · Tuần 1','Demo tại cửa hàng',s.history.some(h=>h.id==='demo')]]
 if(s.history.some(h=>h.id==='family'))days.push(['09:00 · Thứ Bảy tuần 3',(s.show?'Mia biểu diễn':'Cả nhà đi công viên')+(s.promise?' · Đã hứa':''),s.present!==undefined])
 days.push(['12:00 · Thứ Bảy tuần 3','Nghiệm thu với Emily',s.closed])
 if(s.debt)days.push(['Chiều thứ Bảy tuần 3','Nghỉ bù cho Sarah',s.closed])
 if(s.job)days.push(['Sau Mercury','Phỏng vấn với nhóm cũ',false])
 pop.innerHTML='<div class="row"><h2>Lịch hẹn</h2><button onclick="pop.close()">Đóng ×</button></div>'+days.map(([date,title,done])=>`<p><small>${date}</small><br>${title}${done?' · Đã qua':''}</p>`).join('')
 pop.showModal()
}
