// Small helper utilities
const $ = s => document.querySelector(s)
const $$ = s => Array.from(document.querySelectorAll(s))

// Typing animation
function typeIntro(){
  const el = document.querySelector('.typing')
  const text = el.dataset.text || ''
  let i=0
  el.textContent=''
  const t = setInterval(()=>{
    el.textContent += text[i++] || ''
    if(i>=text.length) clearInterval(t)
  },40)
}

// Floating hearts generator
function spawnHearts(){
  const bg = document.getElementById('hearts-bg')
  const colors = ['#ffd1dc','#ffb6c1','#ff9fb3','#ffdfe6']
  for(let i=0;i<12;i++){
    const h = document.createElement('div')
    h.className='heart'
    const size = 12+Math.random()*28
    h.style.width = h.style.height = size+'px'
    h.style.left = Math.random()*100+'%'
    h.style.top = Math.random()*100+'%'
    h.style.opacity = (0.3+Math.random()*0.7).toFixed(2)
    h.style.transform = `rotate(${Math.random()*60}deg)`
    h.style.background = colors[Math.floor(Math.random()*colors.length)]
    bg.appendChild(h)
    // float animation
    const dur = 8+Math.random()*10
    h.animate([{transform:`translateY(0) rotate(${Math.random()*60}deg)`},{transform:`translateY(-120vh) rotate(${Math.random()*360}deg)`}],{duration:dur*1000,iterations:Infinity,delay:Math.random()*-dur*1000})
  }
}

// Small floating sparkles in the background
function spawnSparkles(){
  const wrap = document.getElementById('sparkles')
  if(!wrap) return
  const colors = ['#fff8f8','#fff0f6','#fffaf0']
  for(let i=0;i<18;i++){
    const s = document.createElement('div')
    s.className = 'sparkle'
    s.style.left = Math.random()*100+'%'
    s.style.top = Math.random()*100+'%'
    s.style.width = (4+Math.random()*8)+'px'
    s.style.height = s.style.width
    s.style.opacity = (0.5+Math.random()*0.6)
    wrap.appendChild(s)
    s.animate([{transform:'translateY(0) scale(0.8)',opacity: s.style.opacity},{transform:`translateY(-40px) scale(1.1)`,opacity:0}],{duration:3000+Math.random()*4000,iterations:Infinity,delay:Math.random()*2000})
  }
}

// Reveal timeline items on scroll
// reveal using IntersectionObserver for smooth scroll-triggered animation
function setupTimelineReveal(){
  const items = $$('.timeline .item')
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        en.target.classList.add('visible')
        obs.unobserve(en.target)
      }
    })
  },{threshold:0.18})
  items.forEach(i=>obs.observe(i))
}

// Cards behavior with heart bursts
function setupCards(){
  $$('.card').forEach(card => {
    card.addEventListener('click', ()=>{
      card.classList.toggle('flipped')
      // small heart burst (multiple floating hearts)
      for(let i=0;i<6;i++){
        const hb = document.createElement('div')
        hb.className='burst'
        hb.textContent = ['💖','💗','❣️'][Math.floor(Math.random()*3)]
        hb.style.left = (30 + Math.random()*40) + '%'
        hb.style.top = (10 + Math.random()*20) + '%'
        hb.style.fontSize = (12+Math.random()*14)+'px'
        card.appendChild(hb)
        setTimeout(()=>hb.remove(),900+Math.random()*400)
      }
    })
  })
}

// Question logic
function setupQuestion(){
  const prompt = $('#promptText')
  const yes = $('#yesBtn')
  const no = $('#noBtn')
  const boy = $('#boy')
  let noCount = 0

  no.addEventListener('click', ()=>{
    noCount++
    if(noCount===1){
      prompt.textContent = 'Please be my Valentine 🥺'
      boy.classList.add('sad')
      // add a tear element for emphasis
      const t = document.createElement('div')
      t.className = 'tears'
      boy.appendChild(t)
    } else if(noCount===2){
      prompt.textContent = 'Pleaseeeeeeeee 😭'
      boy.classList.add('sad')
      // add another tear so it looks like crying
      const t2 = document.createElement('div')
      t2.className = 'tears'
      boy.appendChild(t2)
    } else {
      // keep pleading
      prompt.textContent = 'I really mean it… 😢'
    }
  })

  yes.addEventListener('click', ()=>{
    showFinalScene()
  })
}

// Final scene
function showFinalScene(){
  $('#final').classList.remove('hidden')
  // play music if available
  const audio = document.getElementById('bgMusic')
  try{audio.play().catch(()=>{})}catch(e){}
  // build heart confetti
  const conf = $('#confetti')
  for(let i=0;i<60;i++){
    const el = document.createElement('div')
    el.className='heartConf'
    el.style.position='absolute'
    el.style.left = Math.random()*100+'%'
    el.style.top = '-10%'
    el.style.fontSize = (12+Math.random()*28)+'px'
    el.textContent = ['💖','💗','❣️'][Math.floor(Math.random()*3)]
    conf.appendChild(el)
    el.animate([{transform:'translateY(0) rotate(0)'},{transform:`translateY(${120+Math.random()*160}vh) rotate(${Math.random()*360}deg)`}],{duration:3000+Math.random()*3000,iterations:1,easing:'cubic-bezier(.2,.8,.2,1)'});
    setTimeout(()=>el.remove(),7000)
  }
  // show hug animation and hide question section
  document.getElementById('question').classList.add('hidden')
  // add gentle pop to boy/girl in final scene
  document.getElementById('boyFinal').classList.add('pop')
  document.getElementById('girlFinal').classList.add('pop')
  // trigger hug movement after a short delay
  setTimeout(()=>{
    document.querySelector('.hug').classList.add('hugging')
  },500)
  // reveal final text
  document.getElementById('finalText').scrollIntoView({behavior:'smooth'})
}

// Show photos
function setupPhotosBtn(){
  $('#showPhotos').addEventListener('click', ()=>{
    $('#photos').classList.remove('hidden')
    $('#final').classList.add('hidden')
    document.getElementById('photos').scrollIntoView({behavior:'smooth'})
  })
}

// Music toggle button
function setupMusicToggle(){
  const btn = document.getElementById('musicToggle')
  const audio = document.getElementById('bgMusic')
  if(!btn || !audio) return
  btn.addEventListener('click', ()=>{
    if(audio.paused){
      audio.play().catch(()=>{})
      btn.textContent = '⏸'
      btn.setAttribute('aria-label','Pause music')
    } else {
      audio.pause()
      btn.textContent = '▶'
      btn.setAttribute('aria-label','Play music')
    }
  })
}

// Start button
function setupStart(){
  $('#startBtn').addEventListener('click', ()=>{
    document.getElementById('story').scrollIntoView({behavior:'smooth'})
    revealTimeline()
  })
}

// Init
document.addEventListener('DOMContentLoaded', ()=>{
  typeIntro()
  spawnHearts()
  spawnSparkles()
  setupStart()
  setupCards()
  setupQuestion()
  setupPhotosBtn()
  setupTimelineReveal()
  setupMusicToggle()
  // small delay before revealing timeline if user scrolls
  setTimeout(()=>{ /* prewarm */ },700)
})
