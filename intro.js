;(()=>{
const hero=document.querySelector('#overview')
const services=[
 ['Модернизация интернет-магазина','Оптимизация конверсии.','Оформление заказов без участия менеджера.','Управление магазином без разработчика.','Снижение расходов на обслуживание.','Перенос действующего функционала и интеграций.'],
 ['Онлайн-продажи для розничного бизнеса','Дополнительный канал продаж.','Круглосуточный приём заказов.','Онлайн-оплата и доставка.','Единый учёт товаров и остатков.'],
 ['Собственный магазин для селлеров','Независимый канал продаж.','Снижение зависимости от комиссий маркетплейсов.','Собственная клиентская база.','Повторные продажи.','Развитие собственного бренда.'],
 ['Автоматизация бизнес-процессов','Снижение операционных расходов.','Сокращение ручной работы сотрудников.','Минимизация ошибок и пропущенных задач.','Интеграция сервисов и внедрение ИИ-агентов.'],
 ['Индивидуальная CRM и аналитика бизнеса','Все клиенты и заказы в единой системе.','Контроль выручки, расходов и прибыли.','Автоматизация email-маркетинга и коммуникаций.','Персональный ИИ-аналитик бизнеса.','Разработка под ваши бизнес-процессы.']
]
const paths={
 outreach:'M3 9h6l11-5v16L9 15H3ZM9 9v6M5 15l2 6h4l-2-6',
 parcel:'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M8 5l9 5',
 wallet:'M21 9V7H5a2 2 0 0 1 0-4h13v4M3 5v14q0 2 2 2h16v-5M22 11h-5a2.5 2.5 0 0 0 0 5h5Z',
 people:'M15 20v-2q0-4-6-4t-6 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4q6 3 0 6M18 14q4 1 3 6',
 chip:'M7 5h10q2 0 2 2v10q0 2-2 2H7q-2 0-2-2V7q0-2 2-2ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
 decrease:'M2 6l7 7 4-4 9 9m-7 0h7v-7',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 ok:'M5 12l5 5 9-10',cart:'M2 4h3l3 12h11l3-9H6M10 20h.1M18 20h.1',
 edit:'M3 6h9m4 0h5M3 12h4m4 0h10M3 18h11m4 0h3M12 4v4M7 10v4M16 16v4',
 link:'M8 8H5V3h5v5ZM16 8V3h5v5ZM10 21v-5h5v5ZM7 8v4h11V8m-6 4v4',
 shop:'M4 10v11h16V10M2 9l2-6h16l2 6q-2 5-5 1-2 4-5 0-2 4-5 0-3 4-5-1ZM9 21v-6h6v6',
 web:'M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 db:'M3 6a9 4 0 1 1 18 0 9 4 0 1 1-18 0M3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 repeat:'M3 10a9 9 0 1 1 2 8M3 4v6h6',right:'M3 12h18m-7-7 7 7-7 7',
 down:'M12 2v19m-7-7 7 7 7-7',shield:'M12 2l9 4v6q-1 7-9 10-8-3-9-10V6ZM8 12l3 3 5-6',
 ai:'M12 1C13.5 9 15 10.5 23 12 15 13.5 13.5 15 12 23 10.5 15 9 13.5 1 12 9 10.5 10.5 9 12 1Z',
 send:'M2 10l20-8-5 20-7-7 7-8-10 6Z',phone:'M6 2l4 5-3 3q2 5 7 7l3-3 5 4-2 4Q4 20 2 4Z',
 mail:'M2 5h20v14H2ZM2 5l10 8L22 5',chart:'M5 19v-7m7 7V4m7 15V8',
 doc:'M5 2h10l4 4v16H5ZM8 10h8m-8 4h8m-8 4h5',inbox:'M2 14l4-10h12l4 10v6H2ZM2 14h6l1 3h6l1-3h6'
}
const ico=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
const check='<i class="confirmed">'+ico('ok')+'</i>'
const label=(a,b)=>'<div><strong>'+a+'</strong><small>'+b+'</small></div>'
const wire=(path,y=10)=>`<svg class="trace" aria-hidden="true" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="${path}"/><ellipse cx="50" cy="${y}" rx=".85" ry="2.7"/></svg>`
const fork=wire('M50 0V20M25 20V15Q25 10 28 10H72Q75 10 75 15V20')
const four=wire('M50 0V10M12.5 20V14Q12.5 10 14 10H86Q87.5 10 87.5 14V20M37.5 10V20M62.5 10V20')
const upgrade=`<div class="upgrade">
 <div class="surface shopWin"><div class="windowTop"><i></i><i></i><i></i><b></b></div><strong>Ваш магазин</strong><div class="products"><i></i><i></i><i></i></div></div>
 <div class="splitWire"><i></i></div>
 <div class="features">${[['cart','Продажи','Оплата без менеджера'],['edit','Управление','Настройки без разработчика'],['link','Перенос функционала','CRM, склад и интеграции']].map(([k,a,b])=>`<div class="surface">${ico(k)}${label(a,b)}${check}</div>`).join('')}</div></div>`
const retail=`<div class="channels"><div class="surface">
 <div class="topline"><b>Каналы продаж</b><span class="online">2 активных</span></div>
 ${[['shop','Розничный магазин','Физическая точка продаж'],['web','Интернет-магазин','Онлайн-продажи 24/7']].map(([k,a,b])=>`<div class="channel">${ico(k)}${label(a,b)}<span class="online">Активен</span></div>`).join('')}</div>
 ${wire('M25 0V6Q25 10 28 10H72Q75 10 75 6V0M50 10V20')}
 <div class="surface accounting">${ico('db')}${label('Единая система учёта','Товары · Остатки · Заказы')}${check}</div></div>`
const seller=`<div class="channels"><div class="surface brandHub">${ico('layers')} Ваш бренд</div>${fork}
 <div class="channelPair"><div class="surface"><strong>Маркетплейсы</strong>
 <div class="marks"><img src="assets/markets/wb.jpeg" alt="Wildberries"><img src="assets/markets/ozon.jpeg" alt="Ozon"><img src="assets/markets/ym.jpeg" alt="Яндекс Маркет"></div></div>
 <div class="surface own"><strong>Свой магазин</strong><div>${ico('web')} yourbrand.ru</div><div>${ico('ok')} Прямые заказы</div></div></div>
 ${wire('M75 0V5Q75 10 72 10H53Q50 10 50 15V20')}
 <div class="surface loyalty">${ico('db')}<b>Клиентская база</b>${ico('right')}${ico('repeat')}<b>Повторные продажи</b></div></div>`
const processes=[
 ['cart','Продажи'],['outreach','Маркетинг'],['doc','Документы'],
 ['parcel','Склад и логистика'],['wallet','Финансы'],['people','Сотрудники']
]
const integrations=[
 ['demo/services/1c.png','1С'],['demo/services/moysklad.svg','МойСклад'],
 ['bitrix24.svg','Битрикс24'],['social/telegram.png','Telegram'],['social/max.svg','MAX'],
 ['demo/services/cdek.svg','СДЭК'],['markets/ozon.jpeg','Ozon']
]
const modules=items=>items.map(([k,t])=>'<div>'+ico(k)+'<span>'+t+'</span></div>').join('')
const route=`<svg class="ops-route" aria-hidden="true" viewBox="0 0 300 24" preserveAspectRatio="none">
 <path d="M50 0V6Q50 11 54 11H246Q250 11 250 6V0M150 0V24"/>
 <path class="ops-dots" d="M50 1h0M150 1h0M250 1h0M150 11h0"/>
 </svg>`
const automation=`<div class="ops-map">
 <div class="ops-title">Бизнес-процессы</div>
 <div class="ops-grid">${modules(processes)}</div>
 ${route}
 <div class="ops-core">
  <strong>${ico('chip')}Единая автоматизация</strong>
  <div>${modules([['link','Интеграции'],['edit','Алгоритмы'],['ai','ИИ-агенты']])}</div>
 </div>
 <svg class="ops-next" aria-hidden="true" viewBox="0 0 20 20"><path d="M10 0v17m-4-4 4 4 4-4"/></svg>
 <div class="ops-logos">${integrations.map(([src,name])=>'<img src="assets/'+src+'" alt="'+name+'">').join('')}<span aria-hidden="true">+</span></div>
 <div class="ops-caption">Интеграция с вашими действующими сервисами</div>
 <div class="ops-branch">${route}</div>
 <div class="ops-results">${modules([['decrease','Снижение расходов'],['clock','Экономия времени'],['shield','Контроль выполнения']])}</div>
</div>`
const crm=`<div class="report">
 <div class="feeds">${['Сайт','Telegram','Телефония','E-mail'].map((t,i)=>'<div class="surface">'+ico(['web','send','phone','mail'][i])+t+'</div>').join('')}</div>
 <div class="merge">${four}</div>
 <div class="surface summary">
 <div class="topline"><b>${ico('chart')} Обзор бизнеса</b><small>Демо · Последние 30 дней</small></div>
 <div class="finance">${[['Выручка','2 840 000'],['Расходы','1 960 000'],['Прибыль','880 000']].map(([a,b])=>'<div><small>'+a+'</small><b>'+b+' ₽</b></div>').join('')}</div>
 <div class="insights"><div class="trend"><b>Финансовая динамика</b><small> <i></i> Выручка　<i></i> Прибыль</small>
 <svg viewBox="0 0 260 48" preserveAspectRatio="none" aria-label="Демонстрационная динамика выручки и прибыли" role="img">
 <path d="M1 38L17 32 31 35 46 23 61 26 77 17 95 22 114 13 130 17 147 8 163 16 180 12 196 17 214 4 229 9 246 3 258 5"/>
 <path d="M1 45L17 41 31 44 46 37 61 39 77 32 95 38 114 30 130 33 147 23 163 31 180 23 196 27 214 16 229 21 246 13 258 14"/></svg></div>
 <div class="statuses"><b>Статусы заказов</b>${['Новые','В обработке','Доставка','Выполнены'].map((s,i)=>'<div><i></i>'+s+'<b>'+[12,26,34,148][i]+'</b></div>').join('')}</div></div>
 <div class="mailStats"><div class="topline"><b>${ico('mail')} Email-маркетинг</b><span>Открываемость 39,98%</span></div><div>${['Входящие','Отправлено','Доставлено','Открыто'].map((s,i)=>'<div><small>'+s+'</small><b>'+['86','1 240','1 218','487'][i]+'</b></div>').join('')}</div></div>
 <div class="advisor">${ico('ai')}${label('ИИ-аналитик','Выявлены 12 необработанных заявок. Рекомендации по обработке подготовлены.')}</div></div></div>`
const diagrams=[upgrade,retail,seller,automation,crm]
hero.innerHTML=`<div class="introHead"><div>Ваш технологический партнёр</div>
<h1 id="intro-title">Развиваем онлайн-продажи<br>и автоматизируем бизнес</h1>
<p>От создания интернет-магазина до индивидуальной CRM-системы.</p></div>
<div id="directions">${services.map(([name,...points],i)=>`<a class="serviceCard" href="#${ids[i]}" data-channel="${i}" aria-labelledby="heading-${i}"><div class="miniUI">${diagrams[i]}</div><h2 id="heading-${i}">${name}</h2><ul>${points.map(t=>'<li>'+t+'</li>').join('')}</ul><span>Подробнее ${icon('arrow')}</span></a>`).join('')}</div>`
hero.addEventListener('click',e=>{
 const card=e.target.closest('[data-channel]')
 if(card)selected=Number(card.dataset.channel)
})
})()
