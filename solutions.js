;(()=>{
 const section=$('#solutions'), tasks=$('#tasks'), panel=$('#preview')
 const short=['Модернизация','Онлайн-продажи','Селлеры','Автоматизация','CRM и аналитика']
 const hints=[
  'Оптимизация продаж и расходов на содержание.',
  'Дополнительный канал продаж для вашего магазина.',
  'Собственная клиентская база и повторные продажи.',
  'Сократите расходы и освободите время сотрудников от рутинных задач.',
  'Финансы, клиенты и продажи в единой системе.'
 ]
 const anchors=ids.map(id=>'solutions-'+id)
 const cards=[...document.querySelectorAll('#directions .serviceCard')]
 cards.forEach((card,i)=>{
  const marker=document.createElement('span')
  marker.className='solution-anchor'
  marker.id=anchors[i]
  section.append(marker)
  const target=card.hash
  card.href='#'+marker.id
  const name=ids[i]==='automation'?'Автоматизация процессов':card.querySelector('h2').textContent.replace('аналитика бизнеса','аналитика')
  const button=document.createElement('button')
  button.dataset.task=i
  button.id='direction-'+i
  button.setAttribute('aria-controls','solution-'+i)
  button.innerHTML=symbol(i)+'<span><span class="long-name">'+name+'</span><span class="compact-name">'+short[i]+'</span><small>'+hints[i]+'</small></span>'+icon('arrow')
  tasks.append(button)

  // Only the diagram and benefits are shared. Keep the original headings and IDs in the overview.
  const view=document.createElement('div')
  view.className='solution-view'
  view.id='solution-'+i
  view.setAttribute('role','region')
  view.setAttribute('aria-labelledby',button.id)
  view.append(card.querySelector('.miniUI').cloneNode(true),card.querySelector('ul').cloneNode(true))
  if(ids[i]==='automation'){
   view.querySelector('.ops-map').insertAdjacentHTML('afterbegin',
    '<div class="ops-heading"><div><strong>Автоматизация бизнеса</strong><small>Единая система управления процессами</small></div><span>Контроль 24/7</span></div>')
   view.querySelector('ul').innerHTML=[
    'Анализ и оптимизация действующих бизнес-процессов.',
    'Снижение расходов на выполнение рутинных операций.',
    'Автоматический контроль выполнения задач.',
    'Интеграция с существующими системами бизнеса.',
    'Индивидуальная разработка ИИ-агентов.'
   ].map(point=>'<li>'+point+'</li>').join('')
  }
  view.insertAdjacentHTML('beforeend','<a href="'+target+'">Подробнее '+icon('arrow')+'</a>')
  panel.append(view)
  button.style.setProperty('--rgb',getComputedStyle(card).getPropertyValue('--rgb'))
  view.style.setProperty('--rgb',button.style.getPropertyValue('--rgb'))
 })

 const buttons=[...tasks.children]
 function show(index){
  buttons.forEach((button,i)=>{
   button.setAttribute('aria-pressed',i===index)
   panel.children[i].inert=i!==index
  })
  const button=buttons[index]
  if(tasks.scrollWidth>tasks.clientWidth){
   tasks.scrollLeft=button.offsetLeft-(tasks.clientWidth-button.offsetWidth)/2
  }
 }
 section.addEventListener('directionchange',e=>{
  if(buttons[e.detail].getAttribute('aria-pressed')==='true')return
  show(e.detail)
  if(location.hash!=='#'+anchors[current])history.replaceState(history.state,'','#'+anchors[current])
 })
 tasks.addEventListener('keydown',e=>{
  const i=buttons.indexOf(e.target)
  const next={ArrowDown:(i+1)%5,ArrowRight:(i+1)%5,ArrowUp:(i+4)%5,ArrowLeft:(i+4)%5,Home:0,End:4}[e.key]
  if(next===undefined)return
  e.preventDefault()
  buttons[next].focus({preventScroll:true})
  buttons[next].click()
 })
 function followHash(){
  const hash=location.hash.slice(1)
  const index=anchors.indexOf(hash)
  if(index>=0)selected=current=index
  else if(hash==='solutions')current=0
  else if(ids.includes(hash))current=ids.indexOf(hash)
  show(current)
 }
 window.addEventListener('hashchange',followHash)
 followHash()
})()
