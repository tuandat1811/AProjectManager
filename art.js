function picture(place){
 const night=place==='home', shop=place==='store', hall=place==='hall'
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const color=night?'#394968':shop?'#e4ad7a':'#72b2c1'
 return `<svg viewBox="0 0 540 680" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${color}"/><stop offset=".65" stop-color="${night?'#ef9775':'#ffe6bd'}"/></linearGradient>
 <linearGradient id="wood" x2="0" y2="1"><stop stop-color="#ecac70"/><stop offset="1" stop-color="#8b4836"/></linearGradient>
 <pattern id="win" width="15" height="21" patternUnits="userSpaceOnUse"><path fill="${night?'#ffd297':'#c7e0d8'}" d="M2 4h8v12H2z"/></pattern>
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" stitchTiles="stitch"/></filter></defs>
 <path fill="url(#sky)" d="M0 0H540V680H0z"/>
 <circle cx="352" cy="170" r="76" fill="#fff1bc" opacity=".26"/><circle cx="352" cy="170" r="50" fill="#fff4ce"/>
 <path d="M0 148q60 -14 84 -10t80 -8l120 15 -284 8M270 225l130 -16 54 5 86 -18v19z" fill="#fff6dd" opacity=".67"/>
 ${repeat(3,j=>repeat(11,i=>{const y=209+j*76+(i*127+j*73)%112,x=i*56-15;return `<g transform="translate(${x} ${y})"><path fill="${['#90b4b1','#638e97','#375d71'][j]}" d="M0 0h57v280H0zM8 0v-9h22v9M23 -9v-23h2v23"/><path fill="url(#win)" opacity=".48" d="M4 4h49v230H4z"/><path fill="#172f43" opacity=".35" d="M39 0h18v230H39z"/></g>`}))}
 <path fill="#233e48" d="M0 0h540v20H0zM66 0h15v510H66zM437 0h17v510h-17zM0 88h540v10H0zM0 425h540v26H0zM0 450h540v110H0z"/>
 <path fill="#ffdf95" opacity=".21" d="M410 20h88L95 470H0z"/>
 ${hall?`<path fill="#a44731" d="M0 0h540v100Q360 141 270 42Q145 150 0 128zM0 0h160Q152 302 35 365L125 510H0zM540 0H380q40 310 140 360l-90 150h110z"/>${repeat(5,i=>`<g transform="translate(${144+65*i} ${120+55*(i%2)})"><path stroke="#ffd996" d="M0 -200V0"/><path fill="#ffd996" d="M0 -20L6 -5L22 -4L10 6L14 22L0 13L-14 22L-10 6L-22 -4L-6 -5Z"/></g>`)}`:`<path stroke="#243848" stroke-width="4" d="M138 0V140"/><ellipse cx="138" cy="184" rx="78" ry="10" fill="#fff2bd"/><path d="M59 183Q65 137 125 131V116H151V131Q210 136 217 183Z" fill="#243c45"/><path d="M61 175H215" stroke="#c48452" stroke-width="4"/>`}
 <path fill="url(#wood)" d="M0 468H540V680H0z"/><path fill="#ffdb8c" opacity=".52" d="M126 468h201L78 620H0v-68zM473 468h52L210 661H138z"/>
 <g transform="translate(490 448)">${repeat(13,i=>`<g transform="rotate(${i*12-80})"><path d="M0 0Q-5 -130 15 -${150+i%4*40}" stroke="#203f40" stroke-width="4" fill="none"/><path d="M0 -80Q-58 -150 15 -${150+i%4*40}Q42 -135 0 -80" fill="${['#32635b','#244849','#508073'][i%3]}"/></g>`)}<path fill="#c76640" d="M-57 -26H57L42 46H-42Z"/></g>
 <ellipse cx="247" cy="539" rx="215" ry="28" fill="#592e2b" opacity=".4"/>
 ${place==='park'?'<path fill="#577a52" d="M0 450Q200 360 540 450V590H0Z"/><path fill="#d8b582" d="M90 590Q350 470 230 410Q440 470 300 590Z"/>':night||hall?`<path d="M135 389v126q118 51 231 0V389" fill="#b6432d" stroke="#542e2a" stroke-width="6"/><path d="M140 400l31 123 35 -107 40 121 45 -121 35 107 37 -119" fill="none" stroke="#ffc66d" stroke-width="7"/><ellipse cx="250" cy="386" rx="119" ry="39" fill="#ffe4b6" stroke="#66382c" stroke-width="8"/><path d="M208 370L354 270M305 371L175 282" stroke="#954727" stroke-width="12" stroke-linecap="round"/>`:shop?`<path fill="#223641" d="M100 377L159 320H316L356 412V510H100Z"/><rect x="117" y="402" width="218" height="83" rx="8" fill="#405968"/><path d="M145 390h160" stroke="#101f29" stroke-width="12"/><path d="M160 390Q145 270 205 252L316 252Q275 306 288 390Z" fill="#fff8df"/>${repeat(8,i=>`<path d="M188 ${274+i*12}h${i%2?76:58}" stroke="#ae9680" stroke-width="4"/>`)}`:`<path fill="#233441" d="M47 341Q46 327 60 327H293Q306 327 309 342L343 503L420 526L410 534H98Z"/><path fill="#426073" d="M54 341Q53 334 65 334H289Q302 334 302 341L335 502H91Z"/><path fill="#98b0b6" d="M91 502H335L420 526H110Z"/><circle cx="191" cy="419" r="16" fill="#e3d6ba"/><path fill="#426073" d="M173 430l36 -25v25z"/>`}
 <g transform="translate(390 550)"><ellipse cy="6" rx="64" ry="12" fill="#66362d"/><path d="M32 -73q51 -11 38 23q-9 23 -36 22" stroke="#f8e4bb" stroke-width="10" fill="none"/><path fill="#ffebc4" d="M-45 -85H45L35 0Q0 15 -35 0Z"/><ellipse cy="-85" rx="45" ry="10" fill="#62392e" stroke="#fff0ca" stroke-width="5"/><path d="M0 -109q-20 -27 0 -44t0 -36" stroke="#ffefd5" stroke-width="5" fill="none" opacity=".65"/></g>
 <path fill="#202e39" d="M0 584L540 568V680H0z"/><path fill="#b36942" d="M0 584L540 568v12L0 598Z"/>
 <path filter="url(#grain)" opacity=".075" d="M0 0H540V680H0z"/></svg>`
}

