const opening=[
 ['06:38','Bếp nhà bạn','Cây bút đỏ','Mia',
 '“Bố ơi, bố cho con mượn cái này lâu chưa?”',
 'Mia đặt cây bút đỏ cạnh đĩa bánh mì của bạn. Trên thân bút vẫn còn dòng chữ bạn viết hồi con mới tập đọc. “Mượn bố. Nhớ trả.”'],
 ['06:41','Bếp nhà bạn','Một ngày rất quan trọng','Mia',
 '“Cô bảo con khoanh ngày quan trọng nhất tháng. Con khoanh hai ngày có bị sai không bố?”',
 'Trên tờ lịch, con đã khoanh vào một sáng thứ Bảy gần ba tuần nữa. Đầu bút giờ đang chạm vào ô hôm nay.'],
 ['06:45','Bếp nhà bạn','Ngày đầu tiên','Sam',
 '“Em kể với con hôm nay anh được giao chọn dự án đầu tiên. Thế là nó dậy trước cả chuông báo thức.”',
 'Sam đẩy cốc cà phê về phía bạn. “Này, anh ăn nốt đi. Từ lúc Richard gọi tối qua, anh cứ cầm cái bánh đấy mãi.”'],
 ['08:12','Văn phòng','Chiếc ghế cạnh cửa sổ','Michael',
 '“Chỗ của em đấy. Anh chuyển cái ghế từ bàn cũ sang rồi. Cái ở đây cứ ngồi được mười phút là tụt xuống.”',
 'Trên bàn có một chùm chìa khóa và tấm thẻ mới. Dưới tên bạn, dòng chữ “Trưởng nhóm” đã được thay bằng “Quản lý dự án”.'],
 ['08:25','Văn phòng','Bốn lá thư','Richard',
 '“Anh vừa chuyển cho em bốn lời mời. Michael với Sarah đều trống lịch ba tuần tới. Cả nhóm chỉ nhận được một việc thôi.”',
 'Richard đi được vài bước thì quay lại. “À, cả bốn bên đều muốn bàn giao vào sáng thứ Bảy cuối đợt. Em xem lịch nhà mình trước khi ký nhé.”']
]
function illustration(i){
 const descriptions=['Mia đưa bố cây bút đỏ bên bàn ăn sáng','Tay Mia khoanh một ngày trên lịch','Sam đưa cà phê cho bố trong lúc Mia vẽ lên lịch','Michael kéo ghế cạnh bàn làm việc mới','Richard nói chuyện với bạn bên laptop','Bốn phong thư trên màn hình laptop']
 return `<div class="story-art" role="img" aria-label="${descriptions[i]}" style="background-position:${i%2*100}% ${Math.floor(i/2)*50}%"></div>`
}
function showOpening(){
 const i=s.intro,[time,place,title,who,line,description]=opening[i]
 const text=i===2?(s.circle?'Mia khoanh hôm nay thật đậm. Vòng tròn đỏ lấn sang cả ô bên cạnh. ':'Mia vẽ một ngôi sao nhỏ bên cạnh hôm nay, rồi tô kín từng cánh. ')+description:description
 const root=el('opening')
 root.hidden=false
 root.dataset.room=i<3?'home':'office'
 root.innerHTML=`<div class="intro-bar"><button aria-label="Trang chính" onclick="home()">${icon('home')}</button><small>Mở đầu · ${i+1} / ${opening.length}</small><button onclick="finishOpening()">Bỏ qua ${icon('next')}</button></div>
 <div class="opening-scene">${illustration(i)}<div class="intro-card" aria-live="polite">
 <small>${icon('clock')} ${time}　·　${place}</small>
 <h1>${title}</h1>
 <p>${text}</p>
 <div class="line"><b>${who}</b> ${line}</div>
 <div class="intro-buttons">${i===1?`<button onclick="advanceOpening(true)">Khoanh cả hôm nay đi con.</button><button onclick="advanceOpening(false)">Hay mình vẽ ngôi sao cho hôm nay?</button>`:
 `<button onclick="advanceOpening()">${['Ngồi xuống cạnh Mia','','Đến văn phòng','Mở máy tính','Đọc thư của Richard'][i]} ${icon(i===4?'inbox':'next')}</button>`}</div></div></div>`
 root.scrollTop=0
}
function advanceOpening(circle){
 if(s?.intro==null)return
 if(s.intro===1)s.circle=circle
 if(s.intro===opening.length-1)return finishOpening()
 s.intro++
 save();render()
}
function finishOpening(){
 delete s.intro
 save();render()
}
