const $ = s => document.querySelector(s)
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const graph = '<svg class="graph" aria-hidden="true"><use href="#chart"/></svg>'
const data = [
 ['store','Интернет-магазин','Обновить интернет-магазин','Ваш магазин может больше.','Сравните две версии карточки товара. В новой версии видны доступные размеры, цена и ближайшая доставка. Покупателю проще выбрать и оформить заказ.','FORMA','Редизайн магазина обуви','Размеры приходилось уточнять у менеджера. В концепте карточка получает остатки со склада и показывает дату доставки до оформления заказа.','shoe'],
 ['retail','Офлайн-магазин','Выйти в онлайн','Ещё одна витрина. Теперь онлайн.','Свяжем сайт с учётом в магазине. Покупатель увидит, что есть в наличии, и сможет забрать заказ по пути домой. Попробуйте зарезервировать товар.','NORD','Онлайн-витрина бутика','Остатки менялись в течение дня. При бронировании товара на сайте последняя единица сразу исчезает из доступных для заказа.','shop'],
 ['brand','Маркетплейсы','Запустить свой магазин','У вашего бренда появится свой адрес.','Дополните продажи на площадках собственным магазином. Покажите характер бренда и дайте покупателю возможность повторить любимый заказ.','VELA','Собственный магазин парфюмерии','В каталоге площадки вся линейка выглядела одинаково. Для собственного сайта мы придумали подбор ароматов по нотам и повтор заказа из личного кабинета.','scent'],
 ['automation','Автоматизация','Автоматизировать процессы','Рутина, которая выполняется сама.','Проверьте на примере сервисной компании. Когда приходит обращение, система создаёт сделку, назначает ответственного и ставит задачу связаться с клиентом.','MOTION','Обработка заявок на сервис','Обращения поступали в разные чаты. В концепте у каждой заявки появляются номер, ответственный и время для ответа. Менеджер видит её в CRM.'],
 ['analytics','CRM и аналитика','Настроить CRM','От общей картины до одной сделки.','Объединим данные о продажах и работе команды. Переключите период, посмотрите выручку и откройте сделку, чтобы узнать, кто за неё отвечает.','ATLAS','Кабинет руководителя','Сводку по продажам собирали вручную. В кабинете руководитель видит динамику выручки и может проверить статус заказа без отдельного отчёта.']
]
const nodes = '<div class="nodes">'+['person','bolt','ok'].map(x=>'<i>'+icon(x)+'</i>').join('')+'</div>'
$('#examples').innerHTML=data.map(([id,label,task,t,d,name,subtitle],i)=>`<button data-case="${i}"><span class="thumb ${id}">${i<3?'<img src="'+data[i][8]+'.png" alt="">':icon(i===3?'bolt':'chart')}</span><b>${name}</b><span>${subtitle}</span>${icon('arrow')}</button>`).join('')
const modal=$('dialog')
const choices=['Написать в мессенджер','Оставить заявку','Записаться на созвон'].map((s,i)=>`<button data-way="${i}">${s} ${icon('arrow')}</button>`).join('')
$('#choices').innerHTML=choices
let selected=''
function openPanel(title,body,back=false){
 $('#content').innerHTML=(back?'<button data-contact>← Способы связи</button>':'')+'<h2 id="modalTitle">'+title+'</h2>'+body
 if(!modal.open) modal.showModal()
 modal.scrollTop=0
 $('.close').focus()
}
function contact(){
 openPanel('Давайте познакомимся', '<p>Созвон и демо бесплатны. Сейчас доступен предварительный просмотр без отправки данных.</p><div class="options">'+choices+'</div>')
}
function way(n){
 if(!n){
  openPanel('Написать в Anepo','<p>Контакты пока не подключены. Подготовьте сообщение для выбранного мессенджера.</p><div class="switch channels">'+['Telegram','WhatsApp','MAX'].map((name,i)=>'<button class="'+(i?'':'active')+'">'+name+'</button>').join('')+'</div><textarea aria-label="Текст сообщения">Здравствуйте! Хочу обсудить задачу'+(selected!==''?' «'+data[selected][2]+'»':'')+' и узнать про бесплатное демо.</textarea><button class="primary" id="copy">Скопировать для Telegram</button>',true)
  document.querySelectorAll('.channels button').forEach(button=>button.onclick=()=>{
   $('.channels .active').classList.remove('active')
   button.classList.add('active')
   $('#copy').textContent='Скопировать для '+button.textContent
  })
  $('#copy').onclick=async e=>{
   const btn=e.target
   try {await navigator.clipboard.writeText($('textarea').value);btn.textContent='Скопировано'}catch{$('textarea').select();btn.textContent='Нажмите Ctrl+C'}
  }
  return
 }
 const call=n===2
 openPanel(call?'Бесплатный созвон':'Ваша задача',`<p>Демо формы. Данные не отправляются${call?', время не бронируется':''}.</p>
 <form><label>Ваше имя<input required maxlength="70" pattern=".*\\S.*" placeholder="Имя"></label><label>Телефон или Telegram<input required minlength="4" placeholder="@username" pattern=".*\\S.*"></label><label>Направление<select id="topic"><option value="">Другое</option>${data.map((d,i)=>'<option value="'+i+'" '+(i===selected?'selected':'')+'>'+d[1]+'</option>').join('')}</select></label>
 ${call?'<label id="booking">Удобное время и часовой пояс<input required placeholder="Вторник после 15, МСК"></label>':'<label>Ссылка на сайт<input type="url" placeholder="https://"></label>'}
 <label>Расскажите о задаче<textarea maxlength="800"></textarea></label><button class="primary">Проверить заявку</button></form>`,true)
 $('form').onsubmit=e=>{e.preventDefault();openPanel('Форма заполнена','<p>Это предварительный просмотр. Заявка не отправлена, встреча не назначена.</p><button class="dark" data-dismiss>Понятно</button>')}
}
document.addEventListener('click',e=>{
 const target=e.target.closest('button,a')
 if(e.target===modal) modal.close()
 if(!target)return
 const d=target.dataset
 if(target.id==='menu'){
  $('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('visible'))
  return
 }
 $('nav').classList.remove('visible')
 $('#menu').setAttribute('aria-expanded','false')
 if(target.matches('.close,[data-dismiss]'))modal.close()
 if(target.matches('.tile'))selected=data.findIndex(x=>'#'+x[0]===target.hash)

 if('contact'in d){if(d.contact!=='')selected=+d.contact;contact()}
 if('way'in d)way(+d.way)
 if('case'in d){
  const [id,label,task,t,desc,name,subtitle,story,img]=data[d.case]
  openPanel(name,'<small>Концепт · '+subtitle+'</small>'+(img?'<img class="caseArt" src="'+img+'.png" alt="">':id==='automation'?nodes:graph)+'<p>'+story+'</p><a class="primary" href="#'+id+'" data-dismiss>Посмотреть демо →</a>')
 }
})

