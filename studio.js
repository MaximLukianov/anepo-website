const paths=[
 'M3 5h18v14H3z M3 9h18M6 7h1',
 'M4 10v11h16V10M2 10l2-7h16l2 7q-2 4-5 0-2 4-5 0-2 4-5 0-3 4-5 0M9 21v-6h6v6',
 'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10M8 5l9 5',
 'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4H5v4M12 12h7v4',
 'M3 3v18h18M8 17v-6m5 6V5m5 12V9'
]
const symbol=i=>'<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'
const stories=[
 ['Обновить интернет-магазин','Покупатель сам выбирает размер и оформляет заказ','От выбора товара до оплаты',
 ['Найти лишние шаги','Чтобы узнать размер и срок доставки, покупателю приходится звонить. Менеджер проверяет склад вручную.'],
 ['Показать наличие','Свяжем карточку товара со складом. Выберите размер и посмотрите, как меняется срок доставки.'],
 ['Упростить оформление','Цена и срок уже известны. Остаётся подтвердить заказ, а менеджер получает все детали сразу.']],
 ['Вывести офлайн-магазин в онлайн','Принимать заказы после закрытия и вести базу клиентов','Магазин закрыт. Продажи продолжаются.',
 ['Открыть каталог 24/7','Даже вечером клиент может выбрать товар из дома. Доставка расширяет продажи за пределы района.'],
 ['Связать сайт и склад','Выберите способ получения. При заказе система резервирует товар, а продавец видит обновлённый остаток.'],
 ['Собрать базу клиентов','Заказ и предпочтения сохраняются в карточке покупателя. При повторном обращении менеджер видит историю, а рассылки доступны только с согласия.']],
 ['Продавать за пределами маркетплейса','Развивать свой бренд и получать повторные заказы','От карточки на площадке к своему бренду',
 ['Сравнить каналы','На площадке покупатель сравнивает похожие товары по цене. Собственный магазин даёт место для истории бренда и подбора по вкусу.'],
 ['Подобрать аромат','На своей витрине можно подсказать, какой аромат подойдёт, и показать всю коллекцию. Выберите любимую ноту.'],
 ['Вернуть покупателя','В личном кабинете сохранён предыдущий выбор. Покупатель может повторить заказ без нового поиска.']],
 ['Автоматизировать работу команды','Распределять заявки и следить за сроками ответа','Каждая заявка находит ответственного',
 ['Собрать обращения','Заявки из разных каналов попадают в одну очередь. Выберите источник и тип обращения, чтобы проверить маршрут.'],
 ['Назначить сотрудника','Продажи и поддержка получают разные задачи. Если срок ответа прошёл, система подключает руководителя.'],
 ['Проверить результат','Откройте CRM и проверьте, кто получил заявку, из какого канала она пришла и что делать дальше.']],
 ['Настроить CRM и аналитику','Видеть выручку, сделки и просроченные заявки','Где команда теряет заявки?',
 ['Оценить продажи','Выберите период. Сводка показывает сумму оплаченных заказов и количество обращений, которые требуют внимания.'],
 ['Найти задержки','Отфильтруйте обращения по сроку ответа. Откройте нужную строку, чтобы увидеть детали.'],
 ['Принять решение','Назначьте следующий шаг прямо из карточки. Изменения появятся в списке и сводке.']]
]
const ids=data.map(d=>d[0])
const steps=[0,0,0,0,0]
let current=0,size=41,shipping=0,flavor=0,source=0,branch=0,late=false,period=0,filter=0,focusDeal=0
let booked=false,ordered=false,repeat=false,serial=10485
const flavors=['Ирис','Роза','Цитрус']
const sources=['Сайт','Telegram','Телефон']
const leads=[
 {id:10484,title:'Подбор товара',owner:'Анна',src:'Сайт',status:'Просрочено'},
 {id:10483,title:'Ремонт',owner:'Илья',src:'Телефон',status:'В работе'},
 {id:10482,title:'Консультация',owner:'Анна',src:'Telegram',status:'Просрочено',older:true}
]
const act=(key,text,cl='do')=>`<button class="${cl}" data-op="${key}">${text}</button>`
const options=(key,values,v)=>'<div class="opts">'+values.map((t,j)=>`<button data-op="${key}:${j}" aria-pressed="${v===j}">${t}</button>`).join('')+'</div>'
const row=(a,b)=>'<div class="metric"><span>'+a+'</span><b>'+b+'</b></div>'
const card=body=>'<div class="window">'+body+'</div>'
const photo=(i,label)=>`<div class="photoline"><img src="${data[i][8]}.png" alt=""><b>${label}</b></div>`
const status=t=>'<div class="success">✓　'+t+'</div>'
const when=()=>size===42?'Через 3 дня':'Завтра'
function storeView(n){
 if(!n)return card(photo(0,'Кроссовки Forma 01')+row('Размеры','Уточнить по телефону')+row('Доставка','После звонка')+row('Оформление','Через менеджера')+act('next','Показать улучшения →'))
 if(n===1)return `<div class="poster"><img src="shoe.png" alt="Кроссовки Forma 01"><span class="bubble">${icon('bag')} В наличии</span><div class="buy"><div class="between"><b>Forma 01</b><strong>12 490 ₽</strong></div>${options('size',[39,40,41,42,43],size-39)}<div class="between"><span>Доставка · ${when().toLowerCase()}</span>${act('next','Оформить →')}</div></div></div>`
 return card(photo(0,'Forma 01 · EU '+size)+row('Доставка',when())+row('Итого','12 490 ₽')+(ordered?status('Заказ собран и передан менеджеру')+act('restart','Выбрать другой размер','textlink'):act('order','Подтвердить демозаказ →')))
}
function retailView(n){
 if(!n)return card('<div class="front"><img src="shop.png" alt="Витрина NORD"></div>'+row('22:40 · Бутик','Закрыт')+row('Онлайн-каталог','Открыт')+act('next','Выбрать товар онлайн →'))
 if(n===1)return card('<h3>NORD / Пальто Sand</h3>'+row('Размер M','3 шт. в магазине')+options('ship',['Самовывоз','Доставка'],shipping)+row('Получение',shipping?'Через 2 дня':'Завтра с 10:00')+row('Стоимость доставки',shipping?'350 ₽':'Бесплатно')+act('book','Зарезервировать →'))
 return card('<h3>Карточка покупателя</h3>'+row('Клиент № 031','Первый заказ')+row('Пальто Sand · M',shipping?'Доставка':'Самовывоз')+row('Доступно на складе',booked?'3 → 2 шт.':'3 шт.')+row('Рассылки','Нет согласия')+(booked?status('Резерв виден продавцу'):act('back','Перейти к резерву →'))+act('reset','Начать заново','textlink'))
}
function brandView(n){
 if(!n)return card('<b>Результаты поиска · Парфюм</b><div class="catalog">'+['2 900','2 680','3 100'].map(t=>'<div><img src="scent.png" alt="">'+t+' ₽</div>').join('')+'</div>'+act('next','Открыть магазин бренда →'))
 if(n===1)return card('<div class="vela"><img style="filter:hue-rotate('+[0,70,200][flavor]+'deg)" src="scent.png" alt="Флакон"><h3>VELA</h3>'+['Ирис и сандал','Роза и амбра','Лайм и бергамот'][flavor]+'</div>'+options('flavor',flavors,flavor)+act('next','Заказать и открыть профиль →'))
 return card('<h3>Мои покупки</h3>'+photo(2,'VELA · '+flavors[flavor])+row('Последний заказ','50 мл · 2 900 ₽')+(repeat?status('Добавлено в корзину · 1 шт.'):act('repeat','Повторить заказ →'))+act('reset','Вернуться к сравнению','textlink'))
}
const owner=()=>late?'Руководитель':branch?'Илья':'Анна'
function flowView(n){
 if(!n)return card('<h3>Входящие заявки</h3>'+options('src',sources,source)+row('Канал',sources[source])+row('Запрос',branch?'Поддержка':'Продажи')+options('branch',['Продажи','Поддержка'],branch)+act('next','Построить маршрут →'))
 if(n===2){
 const lead=leads.find(l=>l.id===serial)
 return card('<h3>Результат маршрутизации</h3>'+(lead?row('Сделка','№ '+serial)+row('Источник',lead.src)+row('Сотрудник',lead.owner)+row('Статус',lead.status)+act('inspect','Показать в CRM →'):act('back','Запустить маршрут →'))+act('reset','Сменить сценарий','textlink'))
 }
 return card('<div class="flow">'+options('src',sources,source)+'<div class="hub">Заявка · '+sources[source]+'</div><div class="branches">'+['Продажи','Поддержка'].map((t,j)=>`<button data-op="branch:${j}" aria-pressed="${branch===j}">${t}<small>${j?'Илья · 30 мин':'Анна · 15 мин'}</small></button>`).join('')+'</div><div class="hub">Ответ в срок?</div>'+options('late',['Да · в работу','Нет · эскалация'],+late)+'<b>Ответственный · '+owner()+'</b></div>'+act(n?'run':'next',n?'Создать сделку →':'Проверить маршрут →'))
}
const revenues=[638000,0]
function crmView(n){
 const list=leads.filter(l=>!period||!l.older)
 const delayed=list.filter(l=>l.status==='Просрочено')
 if(!n)return card('<div class="between"><b>Выручка</b>'+options('period',['30 дней','7 дней'],period)+'</div><h3>'+revenues[period].toLocaleString('ru-RU')+' ₽</h3>'+(period?'<svg class="graph" viewBox="0 0 300 94"><path d="M1 80 50 42 100 50 150 17 200 29 250 11 299 4" stroke="#345af6" stroke-width="3" fill="none"/></svg>':graph)+row('Открытые заявки',list.length)+row('Без ответа в срок',delayed.length)+act('next','Разобрать заявки →'))
 if(n===1)return card(options('filter',['Все · '+list.length,'Просрочено · '+delayed.length],filter)+'<div class="leadlist">'+((filter?delayed:list).map(l=>act('deal:'+l.id,'№ '+l.id+' · '+l.title+'<small>'+l.owner+' · '+l.status+' ↗</small>','deal')).join('')||'Все заявки обработаны')+'</div>'+act('back','← Сводка','textlink'))
 const l=list.find(l=>l.id===focusDeal)||list[0]
 return card('<h3>Сделка № '+l.id+'</h3>'+row('Запрос',l.title)+row('Канал',l.src)+(l.order?row('Заказ',l.order):'')+row('Ответственный',l.owner)+row('Статус',l.status)+(l.status==='Назначен звонок'?status('Перезвонить через 10 минут'):act('call:'+l.id,'Назначить звонок через 10 мин'))+act('back','← Все заявки','textlink'))
}
const views=[storeView,retailView,brandView,flowView,crmView]
const device=(i,n)=>'<div class="sim '+ids[i]+'" data-lab="'+i+'"><div class="simbar"><span>Демо　/　'+data[i][1]+'</span><span>0'+(n+1)+'　/　03</span></div><div class="scene">'+views[i](n)+'</div></div>'
function preview(){
 document.getElementById('preview').dataset.caption=stories[current][1]
 $('#tasks').innerHTML=stories.map(([title,desc],i)=>`<button data-task="${i}" aria-pressed="${current===i}">${symbol(i)}<span><span class="fulltask">${title}</span><span class="shorttask">${["Улучшить сайт","Выйти в онлайн","Свой бренд","Автоматизация","CRM и аналитика"][i]}</span><small>${desc}</small></span>${icon('arrow')}</button>`).join('')
 $('#preview').innerHTML=device(current,heroStage)+'<a href="#'+ids[current]+'">Как это работает по шагам ↓</a>'
}
let heroStage=1
function detail(i){
 if(i===0)return
 const n=steps[i],s=stories[i]
 $('#'+ids[i]).innerHTML=`<div><small>0${i+1}　/　${data[i][1]}</small><h2>${s[2]}</h2><div class="timeline">${s.slice(3).map(([title,desc],j)=>`<button data-step="${i}:${j}" aria-expanded="${n===j}"><b>0${j+1}</b><span>${title}${n===j?'<small>'+desc+'</small>':''}</span></button>`).join('')}</div><button class="primary" data-contact="${i}">Обсудить задачу ↗</button><small class="note">Созвон и индивидуальное демо бесплатно</small></div>${device(i,n)}`
}
$('#services').innerHTML=ids.map(id=>'<section class="block story" id="'+id+'"></section>').join('')
ids.forEach((_,i)=>detail(i))
preview()
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 const d=b.dataset
 if(b.closest('#preview')&&b.matches('a'))selected=current
 if('task'in d){
  ordered=booked=repeat=false
  selected=current=+d.task
  heroStage=current===0?1:0
  preview()
  $('#tasks button[aria-pressed=true]').focus({preventScroll:true})
  if(matchMedia('(max-width:760px)').matches)$('#preview').scrollIntoView({block:'nearest'})
  return
 }
 if('step'in d){
  const [i,n]=d.step.split(':').map(Number)
  steps[i]=n;detail(i)
  document.querySelector('[data-step="'+d.step+'"]').focus({preventScroll:true})
  if(matchMedia('(max-width:760px)').matches)$('#'+ids[i]+' .sim').scrollIntoView({block:'nearest'})
  return
 }
 if(!d.op)return
 const hero=!!b.closest('#preview'),i=+b.closest('.sim').dataset.lab
 let n=hero?heroStage:steps[i]
 const [key,val]=d.op.split(':'),v=+val
 switch(key){
  case 'size':size=v+39;ordered=false;break
  case 'order':ordered=true;break
  case 'restart':ordered=false;n=1;break
  case 'ship':shipping=v;booked=false;break
  case 'book':booked=true;n=2;break
  case 'flavor':flavor=v;repeat=false;break
  case 'repeat':repeat=true;break
  case 'src':source=v;break
  case 'branch':branch=v;break
  case 'late':late=!!v;break
  case 'run':
   serial++
   leads.unshift({id:serial,owner:owner(),src:sources[source],title:branch?'Поддержка':'Продажи',status:late?'Просрочено':'В работе'})
   n=2;detail(4);break
  case 'inspect':
   focusDeal=serial;steps[4]=2;filter=0;detail(4)
   if(hero){selected=current=4;heroStage=2;preview()}else location.hash='analytics'
   return
  case 'period':period=v;break
  case 'filter':filter=v;break
  case 'deal':focusDeal=v;n=2;break
  case 'call':leads.find(l=>l.id===v).status='Назначен звонок';break
  case 'reset':n=0;repeat=booked=false;break
  case 'back':n--;filter=0;break
  case 'next':n++;break
 }
 if(hero)heroStage=n
 else steps[i]=n
 detail(i)
 if(hero||current===i||i===3&&current===4)preview()
 const scope=hero?$('#preview'):$('#'+ids[i])
 const next=scope.querySelector('[data-op="'+d.op+'"]')||scope.querySelector('.do,.textlink')
 next?.focus({preventScroll:true})
})



