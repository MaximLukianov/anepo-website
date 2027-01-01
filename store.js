// Four connected chapters for an existing online store.
;(()=>{
const root=$('#store')
root.className='commerce'
const chapters=[
 ['Каталог','Нужная пара за пару кликов','Покупатель выбирает размер в каталоге и видит только доступные модели. В карточке уже есть цена, остаток и дата доставки. Менеджеру не нужно сверяться со складом.'],
 ['Оплата','Оплата без ожидания','Если цену и наличие подтверждает менеджер, вечером заказ может зависнуть до утра. Сравните два пути покупки одного товара.'],
 ['Сервисы','Один заказ связывает все сервисы','Учётная система передаёт цены и остатки в магазин. После оплаты склад обновляется, служба доставки получает заказ, а менеджер видит сделку в CRM.'],
 ['Демо','Пройдите весь путь заказа','Сначала вы покупатель. Выберите товар и оплатите его в демо. Затем посмотрите глазами владельца, что произошло со складом, доставкой и клиентской базой.']
]
root.innerHTML='<div class="rail">'+chapters.map(([name],i)=>`<a href="#shop${i}">0${i+1} <span>${name}</span></a>`).join('')+'</div>'+chapters.map(([name,title,copy],i)=>`
<section class="chapter" id="shop${i}"><div class="brief"><small>Интернет-магазин　/　0${i+1} из 04</small><h2>${title}</h2><p>${copy}</p>
${i===3?'<button class="primary" data-contact="0">Обсудить свой магазин ↗</button><small class="note">Разбор и индивидуальное демо бесплатно</small>':'<a class="advance" href="#shop'+(i+1)+'">'+['Как проходит оплата','Как связаны сервисы','Попробовать весь процесс'][i]+' ↓</a>'}</div>
<div class="board"></div></section>`).join('')
const boards=root.querySelectorAll('.board')
const products=[
 ['Forma 01',12490,0,[4,2,3,1,2]],
 ['Forma 02',13990,108,[0,3,1,0,2]],
 ['Forma 03',11790,205,[2,0,2,2,0]]
]
let model=0,eu=41,opened=false,direct=false,method=0,sourceName=0,phase=0,qty=0,stage=0,receipt=null,timer
const money=v=>v.toLocaleString('ru-RU')+' ₽'
const stock=(m=model,s=eu)=>products[m][3][s-39]
const price=()=>money(products[model][1])
const pic=i=>`<img src="shoe.png" style="filter:hue-rotate(${products[i][2]}deg)" alt="${products[i][0]}">`
const btn=(key,text,cl='do')=>`<button data-shop="${key}" class="${cl}">${text}</button>`
const toggle=(key,values,v)=>'<div class="opts">'+values.map((t,j)=>`<button data-shop="${key}:${j}" aria-pressed="${v===j}">${t}</button>`).join('')+'</div>'
const head=(l,r)=>'<div class="between"><b>'+l+'</b><small>'+r+'</small></div>'
const panel=s=>'<div class="sheet">'+s+'</div>'
const item=()=>'<div class="item">'+pic(model)+'<b>'+products[model][0]+' · EU '+eu+'</b><span>'+price()+'</span></div>'
const payments=['Карта','СБП','Яндекс Пэй']
const systems=['1С','МойСклад','YML']
const sizes=()=>toggle('eu',[39,40,41,42,43],eu-39)
function catalog(){
 const available=products.map((p,i)=>stock(i)?btn('model:'+i,pic(i)+'<b>'+p[0]+'</b>'+money(p[1]),'model'):'').join('')
 boards[0].innerHTML=panel(head('FORMA / Обувь',opened?'Карточка товара':'Выберите размер')+sizes()+(opened?
 item()+row('В наличии',stock()+' шт.')+row('Доставка',eu===42?'Через 3 дня':'Завтра')+'<a class="do" href="#shop1">Перейти к оплате →</a>'+btn('list','← Все модели','textlink'):
 '<div class="models">'+available+'</div><small>Откройте модель, чтобы проверить наличие и доставку.</small>'))
}
function checkout(){
 boards[1].innerHTML=panel(head('Оформление','Демо · 22:40')+item()+toggle('mode',['Через менеджера','Напрямую'],+direct)+(direct?
 '<div class="track good">Размер в наличии　→　Доставка рассчитана</div>'+toggle('method',payments,method)+row('К оплате',price())+btn('simulate','Показать оплату →')+'<div class="simResult" role="status"></div>':
 '<div class="track">22:40　 Заявка оставлена<br>09:00　 Менеджер проверит наличие<br>09:15　 Покупатель получит ссылку</div>'+btn('mode:1','Убрать ожидание →')))
}
function map(){
 const left=phase>=3?qty-1:qty
 boards[2].classList.toggle('running',phase>0&&phase<5)
 const node=(t,n,v)=>`<div class="node ${phase>=n?'lit':''}"><b>${t}</b><span>${v}</span></div>`
 boards[2].innerHTML=panel(head('Синхронизация','Пример обмена данными')+toggle('system',systems,sourceName)+
 '<div class="net">'+node(systems[sourceName],0,price()+' · '+left+' шт.')+'<div class="wire"></div>'+node('Интернет-магазин',1,phase>=1?(phase>=2?'Заказ оплачен':price()+' · '+qty+' шт.'):'Загрузка каталога')+
 '<div class="wires"></div><div class="targets">'+node('Склад',3,phase>=3?left+' шт.':'Остаток')+node('СДЭК',4,phase>=4?'К отправке':'Доставка')+node('CRM',5,phase>=5?'Новая сделка':'Клиенты')+'</div></div>'+
 btn('sync',phase===5?'Повторить обмен ↻':phase?'Шаг '+phase+' из 5 · '+['','Каталог обновлён','Получена оплата','Списан товар','Передан заказ'][phase]:'Запустить обмен →'))
 boards[2].querySelector('.do').disabled=phase>0&&phase<5
}
function resetMap(){
 clearInterval(timer);phase=0;qty=stock();map()
}
function journey(){
 let view=''
 if(stage===0)view=head('01 / Выберите пару','Демо')+'<div class="models">'+products.map(([name,cost],i)=>btn('pick:'+i,pic(i)+'<b>'+name+'</b>'+money(cost),'model')).join('')+'</div><small>Нажмите на товар, чтобы подобрать размер.</small>'
 if(stage===1)view=head('02 / Размер и доставка','Демо')+item()+sizes()+row('Остаток',stock()+' шт.')+(stock()?row('Доставка СДЭК',eu===42?'Через 3 дня':'Завтра')+btn('stage:2','К оплате →'):'<small>Размер закончился. Выберите другой.</small>')+btn('stage:0','← Каталог','textlink')
 if(stage===2)view=head('03 / Оплата','Без списания денег')+item()+toggle('method',payments,method)+row('Доставка','Бесплатно')+btn('paid','Оплатить '+price()+' в демо')+btn('stage:1','← Изменить размер','textlink')
 if(stage===3)view=head('04 / Кабинет владельца','Заказ № '+receipt.id)+status('Оплачено · '+receipt.pay+' · '+receipt.sum)+row('Покупка',receipt.product)+row('На складе',receipt.before+' → '+(receipt.before-1)+' шт.')+row('СДЭК','Заявка на отправку')+row('Клиент № 031','Заказ в истории')+btn('crm','Открыть сделку в CRM →')+btn('stage:0','Пройти заново ↻','textlink')
 boards[3].innerHTML=panel(view)
}
function refresh(){catalog();checkout();resetMap();journey()}
refresh()
root.addEventListener('click',e=>{
 const button=e.target.closest('[data-shop]')
 if(!button)return
 const scope=button.closest('.board')
 const [k,v]=button.dataset.shop.split(':')
 const j=Number(v)
 switch(k){
 case 'eu':
  if(scope===boards[3]&&!stock(model,j+39)){
   const note=scope.querySelector('.sizeWarning')||document.createElement('small')
   note.className='sizeWarning';note.textContent='EU '+(j+39)+' закончился. Выбран EU '+eu+'.';button.parentNode.after(note);return
  }
  eu=j+39
  if(scope===boards[0]&&!stock())model=products.findIndex((_,i)=>stock(i))
  if(scope===boards[0]&&stage!==3)stage=0
  
  refresh();break
 case 'list':opened=false;catalog();break
 case 'model':model=j;opened=true;if(stage!==3)stage=0;refresh();break
 case 'mode':direct=!!j;checkout();break
 case 'method':method=j;checkout();journey();break
 case 'simulate':button.outerHTML=status('Оплачено в демо · '+payments[method]+' · 22:41');break
 case 'system':sourceName=j;resetMap();break
 case 'sync':
  phase=1;map()
  timer=setInterval(()=>{phase++;map();if(phase===5)clearInterval(timer)},700)
  break
 case 'pick':model=j;if(!stock())eu=39+products[j][3].findIndex(x=>x>0);stage=1;refresh();break
 case 'stage':stage=j;journey();break
 case 'paid':
  if(stage!==2||!stock())return
  receipt={id:20001+leads.filter(l=>l.order).length,pay:payments[method],product:products[model][0]+' · EU '+eu,before:stock(),sum:price()}
  leads.unshift({id:receipt.id,title:'Заказ FORMA',owner:'Анна',src:'Магазин',status:'К отправке',order:receipt.product+' · '+receipt.sum})
  document.dispatchEvent(new CustomEvent('shop-payment',{detail:products[model][1]}))
  stage=3;journey();detail(4);if(current===4)preview();break
 case 'crm':focusDeal=receipt.id;steps[4]=2;filter=0;detail(4);location.hash='analytics';return
 }
 const next=scope.querySelector('[data-shop="'+button.dataset.shop+'"]')||scope.querySelector('.do,.model,.textlink')
 next?.focus({preventScroll:true})
})
function highlight(){
 const active=Array.from(root.querySelectorAll('.chapter')).findIndex(s=>s.getBoundingClientRect().bottom>innerHeight*.43)
 root.querySelectorAll('.rail a').forEach((a,i)=>a.classList.toggle('here',i===active))
}
addEventListener('scroll',highlight,{passive:true})
highlight()
})()
