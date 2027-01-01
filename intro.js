;(()=>{
const hero=document.querySelector('#overview')
const services=[
 ['Модернизация интернет-магазина','Оптимизация конверсии.','Снижение расходов на содержание сайта.','Управление без разработчика.'],
 ['Вывод бизнеса в онлайн','Новый канал продаж.','Онлайн-оплата и доставка.','Синхронизация товарных остатков.'],
 ['Собственный магазин для селлеров','Снижение зависимости от маркетплейсов.','Собственная клиентская база.','Повторные продажи.'],
 ['Автоматизация бизнес-процессов','Сокращение ручной работы.','Ускорение обработки заказов.','Снижение количества ошибок.'],
 ['Индивидуальная CRM и аналитика','Единая аналитика бизнеса.','Контроль клиентов и сделок.','Настройка под процессы компании.']
]
const ink='#eef2ff',muted='#a3afc6',tone='currentColor',base='#141927'
const box=(x,y,w,h,r=6,color=base,border='#ffffff24')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke="${border}"/>`
const dot=(x,y,r,c=tone)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const txt=(x,y,t,c=ink,z=11,a='start')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="${a}" font-weight="650">${t}</text>`
const line=(d,c=tone,w=1.5)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
const group=(cl,s)=>`<g class="${cl}">${s}</g>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const bar=(x,y,w,h=3,c='#535f78')=>box(x,y,w,h,2,c,'none')
const arrow=(x,y,w)=>line(`M${x} ${y}h${w}m-5 -5 5 5-5 5`)
const tick=(x,y,c=tone)=>line(`M${x} ${y}l3 3 6-7`,c,2)
const cardShadow=s=>group('lift',s)
const chrome=(x,y,w)=>repeat(3,j=>dot(x+9+j*6,y+9,1.5,muted))+bar(x+32,y+7,w-42,4,'#343c52')
const icons=[
 'M5 7h14l1 14H4ZM9 10V6a3 3 0 0 1 6 0v4',
 'M2 5h20v14H2zM2 10h20M6 15h4',
 'M2 21V8L12 3l10 5v13M6 21V11h12v10M6 15h12M6 19h12',
 'M2 18V5h13v13H9m-5 0H2m13-9h4l3 5v4h-2M6.5 16a2.5 2.5 0 1 0 .01 0M17.5 16a2.5 2.5 0 1 0 .01 0',
 'M4 3h16v18H4zM8 3v18M12 9h4M12 13h4'
]
const glyph=(i,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${line(icons[i],tone,1.7)}</g>`
const ui=(label,content,wide=false)=>`<svg role="img" aria-label="Демо. ${label}" viewBox="0 0 ${wide?494:340} 126">${content}</svg>`
function redesign(){
 const old=box(6,23,111,82,7,'#121622')+chrome(6,23,111)+bar(13,40,96,6)+repeat(6,i=>bar(14,52+i*8,18-i%3*3,3))+repeat(6,i=>{
 const x=40+i%3*23,y=51+Math.floor(i/3)*24
 return box(x,y,19,13,2,'#303749')+bar(x,y+16,16,2)
 })
 const modern=box(161,9,147,106,9,'#1a2036','#a2adff77')+chrome(161,9,147)+txt(171,43,'Каталог',ink,13)+repeat(3,i=>{
 const x=171+i*43
 return box(x,50,38,32,4,['#3d4167','#52547b','#373b60'][i])+line(`M${x+8} 71l7-9 5 6 4-4 6 7`,'#b4baff')+dot(x+23,58,2)+bar(x,88,30)+bar(x,96,22)
 })
 return ui('Из перегруженного каталога к оформлению в один шаг',group('legacy',old)+group('transfer',arrow(125,64,26))+cardShadow(modern)+group('checkout',box(216,65,119,51,8,'#252947','#aaafff')+txt(225,82,'Заказ',ink,10)+txt(327,82,'1 товар',muted,10,'end')+box(224,89,103,20,5,tone,'none')+txt(275,103,'Оформить','#11152e',11,'middle')+tick(311,99,'#161937')))
}
function inventory(){
 const warehouse=box(6,17,127,93,9)+glyph(2,16,25,.66)+txt(38,38,'Склад',ink,12)+txt(119,38,'шт.',muted,10,'end')+repeat(3,i=>{
 const y=55+i*20
 return box(13,y-10,112,18,4,i===1?'#143d43':'#191f2e','none')+txt(19,y+3,['SKU 01','SKU 02','SKU 03'][i],i===1?tone:muted,10)+txt(118,y+3,['16','','24'][i],ink,11,'end')
 })+group('beforeSync',txt(118,78,'8',tone,12,'end'))+group('afterSync',txt(118,78,'8 → 7',tone,11,'end'))
 const shop=box(204,11,127,95,9,'#152633','#63d7e766')+txt(216,32,'Онлайн-витрина',ink,12)+repeat(2,i=>box(215+i*53,41,48,29,5,'#213e4b')+bar(222+i*53,48,30,4,'#598996')+bar(222+i*53,57,20,4,'#95c9d2'))+bar(216,77,77)
 return ui('Заказ с сайта уменьшает остаток на складе',warehouse+arrow(145,55,46)+line('M191 72H145l5-5m-5 5 5 5')+group('signal',dot(150,55,3))+group('backSignal',dot(185,72,3))+shop+group('orderNote',box(186,86,139,30,8,'#113943','#57cbd8')+tick(197,102)+txt(214,105,'Заказ · SKU 02',tone,11)))
}
function sellers(){
 const channels=box(6,14,140,43,8)+txt(16,31,'Маркетплейс',ink,11)+repeat(4,i=>box(16+i*30,37,25,12,3,['#3d335a','#41354d','#2d354c','#3d335a'][i],'none'))+
 box(6,68,140,44,8,'#2c1e39','#c690e492')+txt(16,85,'Свой магазин',ink,11)+txt(16,102,'Прямой заказ',tone,10)+glyph(0,116,79,.78)
 const clients=box(195,13,135,97,9)+txt(206,33,'База клиентов',ink,12)+repeat(2,i=>dot(211,48+i*19,5,['#d7acf8','#9da7f5'][i])+bar(223,46+i*19,45,4)+bar(284,46+i*19,31,4,'#5e5374'))
 return ui('Маркетплейс остаётся, свой магазин сохраняет клиента для повторной покупки',channels+clients+line('M146 90H163Q173 90 173 80V62Q173 52 183 52H194m-5-5 5 5-5 5')+group('clientNote',box(182,80,155,33,8,'#38234a','#d7a4fd')+line('M195 98a6 6 0 1 0 2-6m0-4v5h5')+txt(214,101,'Повторный заказ',ink,11)))
}
function process(){
 return ui('Заказ автоматически проходит пять этапов', ['Заказ','Оплата','Склад','Доставка','CRM'].map((name,i)=>{
 const x=5+i*102
 return (i===4?'':line(`M${x+76} 58h26`,'#385754')+group('pulse p'+i,dot(x+76,58,3)))+
 group('task t'+i,box(x,21,76,80,12,'#122424','#40806b')+glyph(i,x+26,35)+txt(x+38,81,name,ink,13,'middle')+group('mark',dot(x+66,25,9,'#63e1b5')+tick(x+62,26,'#11231f')))
 }).join(''),true)
}
function pipeline(){
 const lanes=['Заявка','В работе','Сделка']
 const chip=(x,y,who,c)=>box(x,y,142,30,6,'#212534')+dot(x+14,y+15,6,c)+txt(x+26,y+19,who,muted,13)+bar(x+114,y+13,18,4)
 const board=lanes.map((l,i)=>{const x=5+i*164
 return box(x,9,155,108,9,'#121622')+dot(x+14,26,4,[muted,'#929dff',tone][i])+txt(x+25,30,l,ink,14)+(i===2?chip(x+6,76,'Студия 04','#8e96b0'):chip(x+6,39,i?'Бутик 02':'Ателье 01',i?'#8998de':'#89b4c5'))
 }).join('')
 return ui('Карточка клиента переходит из работы в подтверждённую сделку',board+group('dealMove',box(339,39,142,30,6,'#3b3023','#ecc077')+txt(351,58,'Клиент 03',ink,13)+group('won',tick(460,55))+group('waiting',dot(464,54,3))),true)
}
const art=[redesign,inventory,sellers,process,pipeline]
hero.innerHTML=`<div class="introHead"><div>Ваш технологический партнёр</div>
<h1 id="intro-title">Развиваем онлайн-продажи<br>и автоматизируем бизнес</h1>
<p>От создания интернет-магазина до индивидуальной CRM-системы.</p></div>
<div id="directions">${services.map(([name,...points],i)=>`<a class="glow serviceCard" href="#${ids[i]}" data-channel="${i}"><div class="miniUI">${art[i]()}</div><h2>${name}</h2><ul>${points.map(t=>'<li>'+t+'</li>').join('')}</ul><span>Подробнее ${icon('arrow')}</span></a>`).join('')}</div>`
const cards=[...hero.querySelectorAll('a')]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let index=-1, timer
const visible=new Set()
function play(next){
 clearTimeout(timer)
 cards.forEach(c=>c.classList.remove('playing'))
 if(motion.matches||document.hidden||!visible.size)return
 index=next??(index+1)%cards.length
 while(!visible.has(cards[index]))index=(index+1)%cards.length
 cards[index].classList.add('playing')
 timer=setTimeout(()=>play(),3500)
}
const observer=new IntersectionObserver(entries=>{
 for(const item of entries)item.isIntersecting?visible.add(item.target):visible.delete(item.target)
 if(!visible.has(cards[index]))play()
})
cards.forEach((card,i)=>{
 observer.observe(card)
 card.addEventListener('pointerenter',()=>play(i))
 card.addEventListener('focus',()=>play(i))
 card.addEventListener('click',()=>selected=i)
})
motion.addEventListener('change',()=>play())
document.addEventListener('visibilitychange',()=>play())
})()
