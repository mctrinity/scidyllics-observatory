const projects=[
['DataDuck','Data engineering','How do you keep track of what a dataset contains? I’m building a Python project that stores dataset records and their metadata in PostgreSQL.'],
['LuckyDuck','Probability & combinatorics','An offline lottery number generator for nine Philippine games. It keeps your chosen numbers and samples the rest according to each game’s rules. It makes no predictions.'],
['MarketDuck','Financial mathematics','Beyond the Random Walk asks whether a model can tell real Philippine index returns from shuffled ones. The pilot uses synthetic data while I look for a verified PSEi series.'],
['A little secret','Duck sighting 01','Three projects, one flock. This duck has a question for you. Can a hundred coin flips bring you right back to the start?']]
projects.slice(0,3).forEach(([n,k],j)=>list.innerHTML+='<button class="row" data-id="'+j+'"><strong>'+n+'</strong><span>'+k+'</span><b>↗</b></button>')
duck.dataset.id=3
document.querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>{
let j=+el.dataset.id,[n,k,d]=projects[j];titleText.textContent=n;kind.textContent=k;desc.textContent=d
action.href=j===2?'https://github.com/mctrinity/marketduck/tree/develop':j===3?'#walk':'#notes'
action.textContent=['Read field notes ↓','Read the coin flip note ↓','View research on GitHub ↗','Try the random walk ↓'][j];action.onclick=()=>info.close();info.showModal()})

// Draw the spiral arms once, then animate the canvas.
const R=Math.random,T=2*Math.PI,ctx=galaxy.getContext('2d')
galaxy.width=galaxy.height=1500;ctx.translate(750,750)
function glow(c,x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
ctx.rotate(-.52);ctx.scale(1,.68);ctx.globalCompositeOperation='lighter'
glow(ctx,0,0,680,'#3348ac55')
for(let j=0;j<4;j++){ctx.beginPath();ctx.ellipse(0,0,380+j*94,270+j*66,j*.13,0,T);ctx.strokeStyle='#a6caff50';ctx.lineWidth=1.4;ctx.stroke()}
for(let j=0;j<48000;j++){
let f=R(),r=640*f,a=j%3*T/3+f*5.4+(R()+R()+R()-1.5)*.64,s=(R()+R()-1)*110,x=r*Math.cos(a)+s,y=r*Math.sin(a)+(R()-R())*96
// Reduce additive buildup where stars overlap near the nucleus.
const radius = Math.hypot(x, y)
const fade = Math.min(1, radius / 180)
const color = f < .15 ? '#ffdaaa' : j%3===1 ? '#52e3ee' : j%3===2 ? '#9982ff' : '#b1c7ff'
const opacity = (1-f*f)*R()*.84
if (j%12 === 0) {
  ctx.globalAlpha = opacity * (.055 + .69*fade*fade)
  glow(ctx, x, y, 48, color+'11')
}
ctx.globalAlpha = opacity * (.38 + .62*fade)
const w = R()**5*3 + .8
ctx.fillStyle = color
ctx.fillRect(x, y, w, w)
}

// Blend the warm core normally so its highlights retain color.
ctx.globalCompositeOperation = 'source-over'
ctx.globalAlpha = 1
glow(ctx, 0, 0, 125, '#f4b57952')
glow(ctx, 0, 0, 48, '#ffd39a98')
glow(ctx, 0, 0, 18, '#ffebc8ca')

// Keep the original night sky intact and cache each canvas after rendering.
const night = document.createElement('canvas')
night.width = night.height = galaxy.width
night.getContext('2d').drawImage(galaxy, 0, 0)
let daylight

function paintDaylight() {
  const layer = document.createElement('canvas')
  layer.width = layer.height = galaxy.width
  const c = layer.getContext('2d')
  c.translate(750, 750)
  c.rotate(-.52)
  c.scale(1, .68)
  glow(c, 0, 0, 710, '#a6abff94')
  const pigments = ['#7654c9', '#089f9e', '#506dc7']
  for (let arm = 0; arm < 3; arm++) {
    for (let n = 0; n < 6600; n++) {
      const f = Math.sqrt(R())
      const a = arm*T/3 + f*5.4 + (R()+R()+R()-1.5)*.58
      const x = 640*f*Math.cos(a) + (R()-R())*80
      const y = 640*f*Math.sin(a) + (R()-R())*80
      c.globalAlpha = 1 - f*f
      if (n % 7 === 0) glow(c, x, y, 50+R()*80, pigments[arm]+'10')
      c.globalAlpha *= .25 + R()*.65
      c.fillStyle = n%3 ? pigments[arm] : '#ffffff'
      c.beginPath()
      c.arc(x, y, .8+R()**5*3, 0, T)
      c.fill()
    }
  }
  c.globalAlpha = 1
  for (let i=0; i<4; i++) {
    c.beginPath()
    c.ellipse(0, 0, 380+i*94, 270+i*66, i*.13, 0, T)
    c.strokeStyle = '#52439760'
    c.lineWidth = 1.7
    c.stroke()
  }
  glow(c, 0, 0, 270, '#fff0ceff')
  glow(c, 0, 0, 155, '#ffffffff')
  glow(c, 0, 0, 87, '#ffffffff')
  return layer
}

function showGalaxy(day) {
  if (day && !daylight) daylight = paintDaylight()
  ctx.save()
  ctx.resetTransform()
  ctx.globalCompositeOperation = 'copy'
  ctx.drawImage(day ? daylight : night, 0, 0)
  ctx.restore()
}

let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const spin=galaxy.animate([{rotate:'0deg'},{rotate:'360deg'}],{duration:360000,iterations:Infinity})
function motion(){paused?spin.pause():spin.play();pause.textContent=paused?'▷':'Ⅱ';pause.ariaLabel=paused?'Rotate galaxy':'Pause galaxy';if(paused)galaxy.style.translate=''}
motion();pause.onclick=()=>{paused=!paused;motion()}
home.onpointermove=e=>{if(!paused)galaxy.style.translate=(e.clientX/innerWidth-.5)*16+'px '+(e.clientY/innerHeight-.5)*12+'px'}

// Keep the same walk when resizing or switching themes.
let path=[]
function draw(){
let c=chart.getContext('2d'),w=chart.width=chart.clientWidth*2;chart.height=470
let m=Math.max(10,...path.map(Math.abs));c.strokeStyle='#878faa99';c.setLineDash([10,10]);c.beginPath();c.moveTo(0,235);c.lineTo(w,235);c.stroke();c.beginPath();c.setLineDash([]);c.strokeStyle=getComputedStyle(document.body).getPropertyValue('--a');c.lineWidth=4;path.forEach((v,k)=>c.lineTo(k*w/100,235-200*v/m));c.stroke()
sky.width=sky.clientWidth*2;sky.height=sky.clientHeight*2;let b=sky.getContext('2d');for(let j=0;j<1200;j++){b.fillStyle=document.body.classList.contains('day')?'#314d87':'#ffffff';b.globalAlpha=R()*.7;let z=R()**4*3+.8;b.fillRect(R()*sky.width,R()*sky.height,z,z)}}
run.onclick=()=>{path=[0];while(path.length<=100)path.push(path.at(-1)+(R()<.5?1:-1));let v=path[100];document.getElementById("status").textContent=(100+v)/2+' heads · '+(100-v)/2+' tails · End '+(v>0?'+':'')+v;draw()}
theme.onclick = () => {
  const day = document.body.classList.toggle('day')
  theme.textContent = day ? '☾' : '☼'
  showGalaxy(day)
  draw()
}
onresize=draw;run.click()
