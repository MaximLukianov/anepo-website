;(()=>{
 // Set the actual mm:ss duration once the MP4, poster and subtitles are in assets/video/.
 const duration=''
 if(!duration)return
 const film=document.querySelector('#founder .meet-film')
 const poster=film.querySelector('img')
 const badge=film.querySelector('.meet-time')
 const play=document.createElement('button')
 play.type='button'
 play.setAttribute('aria-label','Воспроизвести обращение Максима Лукьянова')
 play.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9Z"/></svg>'
 const video=document.createElement('video')
 video.controls=true
 video.playsInline=true
 video.muted=true
 video.preload='none'
 video.setAttribute('aria-label','Обращение Максима Лукьянова')
 video.innerHTML='<track kind="captions" label="Русский" srclang="ru" src="assets/video/founder-ru.vtt" default>'
 poster.alt=''
 poster.onerror=()=>{poster.onerror=null;poster.src='assets/video/studio.webp'}
 poster.src='assets/video/founder-poster.webp'
 badge.textContent=duration
 film.append(play)
 function fallback(){
  video.remove()
  film.classList.remove('is-playing')
  badge.textContent='Видео временно недоступно'
  play.remove()
 }
 video.addEventListener('error',fallback)
 play.addEventListener('click',()=>{
  video.poster=poster.src
  video.src='assets/video/founder.mp4'
  film.append(video)
  film.classList.add('is-playing')
  video.focus({preventScroll:true})
  video.play().catch(fallback)
 },{once:true})
})()
