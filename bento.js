// Anepo demo dashboard, inspired by @themeocean's Interactive Tech Stack Bento Grid.
;(()=>{
const overview=$('[data-demo-dashboard]')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const money=n=>n.toLocaleString('ru-RU')+' ₽'
const target=['Улучшить магазин','Выйти в онлайн','Создать свой бренд','Автоматизировать','Настроить CRM']
const angle=['#a2a3ff','#fbc569','#f493dc','#5de3bc','#56d7fc']
const labels=['Сайт','Маркетплейсы','Розница']
const sources=[343200,149200,75600]
const history=[18,21,19,32,28,39,43,32,28,37,33,48,53,47,51,63,59,46,57,62,70,65,68,82,72,76,83,79,90,94].map(n=>n*400)
const counts=[4,6,3,7,5,9,10,7,6,12,9,14,10,9,7,10,15,12,10,13,16,12,14,11]
let orderCount=193,completed=177,packed=152,shipped=136,active=false
const log=[['→','Заказ № 40193','new'],['✓','Оплата получена','ok'],['✓','Остатки обновлены','ok'],['↳','СДЭК · создана накладная','info'],['✓','Сделка в CRM','ok']]
// Keep the full dashboard available for a future section.
if(!overview){
 revenues[0]=history.reduce((a,b)=>a+b,0)
 revenues[1]=history.slice(-7).reduce((a,b)=>a+b,0)
 detail(4)
 document.addEventListener('shop-payment',({detail:amount})=>{
  revenues[0]+=amount
  revenues[1]+=amount
 })
}else{
overview.innerHTML=`
 <div class="heading"><div><div class="eyebrow">ANEPO　/　ТЕХНОЛОГИИ ДЛЯ БИЗНЕСА</div>
 <h1>От витрины до аналитики</h1>
 <p>Создаём интернет-магазины, связываем продажи, склад и CRM.<br class="wide"> Запустите заказ и проследите его путь в системе.</p></div>
 <button class="launch"><svg viewBox="0 0 24 24"><path d="M6 4v16l14-8Z"/></svg><span>Запустить демозаказ</span></button></div>
 <div class="dashboard">
 <article class="glow sales"><div class="boxtitle">Выручка за 30 дней <span class="live">Демо</span></div>
 <div class="value"><strong id="revenue"></strong><span id="growth"></span></div>
 <div class="plot" tabindex="0" role="slider" aria-label="Продажи по дням" aria-valuemin="1" aria-valuemax="30" aria-valuenow="30">
 <svg viewBox="0 0 580 180" preserveAspectRatio="none"><defs><linearGradient id="tint" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#8086ff" stop-opacity=".43"/><stop offset="1" stop-color="#818cf8" stop-opacity=".01"/></linearGradient></defs>
 <path class="area" fill="url(#tint)"/><path class="curve"/></svg><span class="spot"></span><output></output></div>
 <div class="ticks"><span>30 дней назад</span><span>20 дней</span><span>10 дней</span><span>Сегодня</span></div>
 <div class="breakdown"></div></article>
 <article class="glow console"><div class="boxtitle">Путь заказа <div class="lights"><i></i><i></i><i></i></div></div>
 <div class="terminal"><div class="records" aria-live="polite"></div><div class="prompt">› <span>Готово</span> <b></b></div></div></article>
 <article class="glow ratios"><div class="boxtitle">Выполнение заказов</div><div class="rings"></div></article>
 <article class="glow volume"><div class="boxtitle">Заказы за сутки <span class="live">Демо</span></div><div class="value"><strong id="daily"></strong><span>за 24 часа</span></div><div class="bars"></div></article>
 </div>
 <div id="directions" class="glow"><div class="boxtitle">Что хотите изменить в бизнесе?</div><div class="quick">${target.map((t,i)=>`<a href="#${ids[i]}" style="--hue:${angle[i]}" data-channel="${i}">${symbol(i)}<span>${t}</span>${icon('arrow')}</a>`).join('')}</div></div>`
const sum=a=>a.reduce((x,y)=>x+y,0)
// Keep the channel totals and series consistent.
sources[0]=sum(history)-sources[1]-sources[2]
const plot=$('.plot')
let cursor=29
function point(i){
 cursor=Math.max(0,Math.min(29,i))
 const x=cursor/29*100,y=95-history[cursor]/Math.max(...history)*85
 plot.style.setProperty('--xx',x+'%')
 plot.style.setProperty('--yy',y+'%')
 const label=(cursor===29?'Сегодня':'День '+(cursor+1))+' · '+money(history[cursor])
 plot.querySelector('output').textContent=label
 plot.setAttribute('aria-valuenow',cursor+1)
 plot.setAttribute('aria-valuetext',label)
}
function sales(){
 const total=sum(history)
 revenues[0]=total;revenues[1]=sum(history.slice(-7))
 $('#revenue').textContent=money(total)
 $('#growth').textContent='↗ '+Math.round((total/510000-1)*100)+'% за месяц'
 const high=Math.max(...history)
 let path=''
 history.forEach((v,i)=>{
  const x=i*20,y=171-v/high*153
  path+=i?' C '+(x-10)+' '+(171-history[i-1]/high*153)+' '+(x-10)+' '+y+' '+x+' '+y:'M0 '+y
 })
 $('.curve').setAttribute('d',path)
 $('.area').setAttribute('d',path+' L580 180H0Z')
 $('.breakdown').innerHTML=labels.map((t,i)=>`<div style="--dot:${['#9698ff','#46dfb2','#50cfee'][i]}">${t}<b>${money(sources[i])}</b></div>`).join('')
 point(29)
}
function stats(){
 const n=sum(counts)
 $('#daily').textContent=n
 $('.bars').innerHTML=counts.map((v,i)=>`<i style="height:${v/Math.max(...counts)*100}%" title="${23-i} ч назад · ${v} заказов"></i>`).join('')
 $('.rings').innerHTML=[completed,packed,shipped].map((x,i)=>{
 const pct=Math.round(x/n*100)
 return `<div title="${x} из ${n}"><span style="--pct:${pct}%">${pct}%</span>${['Оплата','Сборка','Отправка'][i]}</div>`
 }).join('')
}
function line([mark,text,type]){
 const entry=document.createElement('div')
 entry.className=type
 entry.innerHTML='<b>'+mark+'</b><span>'+text+'</span>'
 $('.records').append(entry)
}
sales();stats();log.forEach(line)
detail(4)
document.addEventListener('shop-payment',e=>{
 const amount=e.detail
 history[29]+=amount
 sources[0]+=amount
 counts[23]++
 completed++
 sales();stats()
})
plot.onpointermove=e=>point(Math.round((e.clientX-plot.getBoundingClientRect().left)/plot.clientWidth*29))
plot.onpointerleave=()=>point(29)
plot.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();point(cursor+(e.key==='ArrowLeft'?-1:1))}
}
const launch=$('.launch')
launch.onclick=async()=>{
 if(active)return
 active=true
 launch.disabled=true
 launch.querySelector('span').textContent='Заказ обрабатывается'
 $('.prompt span').textContent='В работе'
 $('.records').replaceChildren()
 const amount=12490
 orderCount++
 counts[23]++
 stats()
 for(let i=0;i<log.length;i++){
  if(i)await new Promise(r=>setTimeout(r,reduced.matches?180:760))
  const item=[...log[i]]
  if(!i)item[1]='Заказ № '+(40000+orderCount)
  if(i===1){
   history[29]+=amount;sources[0]+=amount;completed++
   item[1]='Оплата +'+money(amount)
   sales();stats()
  }
  if(i===2){packed++;stats()}
  if(i===3){shipped++;stats()}
  if(i===4){
   const id=40000+orderCount
   leads.unshift({id,title:'Forma 01',owner:'Анна',src:'Интернет-магазин',status:'К отправке',order:'Forma 01 · '+money(amount)})
   item[1]='<a href="#analytics" data-open-order="'+id+'">Сделка в CRM ↗</a>'
   detail(4);if(current===4)preview()
  }
  line(item)
 }
 $('.prompt span').textContent='Готово'
 launch.querySelector('span').textContent='Повторить демозаказ'
 launch.disabled=active=false
}
overview.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a)return
 if(a.dataset.channel)selected=Number(a.dataset.channel)
 if(a.dataset.openOrder){focusDeal=Number(a.dataset.openOrder);steps[4]=2;detail(4)}
})
}
const cards='.glow,.sim,.board,#examples button,.steps article'
document.addEventListener('pointermove',e=>{
 const card=e.target.closest(cards)
 if(!card||reduced.matches)return
 const bounds=card.getBoundingClientRect()
 card.style.setProperty('--mx',e.clientX-bounds.left+'px')
 card.style.setProperty('--my',e.clientY-bounds.top+'px')
},{passive:true})
})()
