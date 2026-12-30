document.documentElement.classList.add('js');

/* PROJECTS: nayi site add karne ke liye aik block copy karein */
const projects=[
  {name:'Balla Cricket Sports',type:'Cricket Equipment & Arena Solutions',url:'https://ballacricketsports.com/',image:'balla.jpg',theme:'preview-one',
   brand:'BALLA CRICKET',menu:['Home','About Us','Services'],small:'CRICKET EQUIPMENT · ARENA SOLUTIONS',title:'Your Complete<br>Cricket Solutions',button:'Explore Our Services'},
  {name:'UDISE Guide',type:'WordPress Education Website',url:'https://udiseguide.com/',image:'udise.jpg',theme:'preview-two',
   brand:'udiseguide.com',menu:['Home','Updates','Blog'],small:'UDISE+ MADE EASIER',title:'Clear Guidance for<br>Better School Data.',button:'Student Portal'}
];
document.querySelector('.projects-grid').innerHTML=projects.map(p=>`
  <a class="project-card reveal" href="${p.url}" target="_blank" rel="noopener">
    <div class="project-preview ${p.theme}">
      <div class="preview-window">
        <div class="preview-nav"><b>${p.brand}</b><span>${p.menu.join('&emsp;')}</span></div>
        <div class="preview-body"><small>${p.small}</small><strong>${p.title}</strong><span class="preview-pill">${p.button}</span></div>
      </div>
      <img class="preview-shot" src="${p.image}" alt="${p.name} landing page" onerror="this.remove()">
    </div>
    <div class="project-info"><div><h3>${p.name}</h3><p>${p.type}</p></div>
    <span class="project-arrow"><i class="fa-solid fa-arrow-up-right-from-square"></i></span></div>
  </a>`).join('');

const nav=document.getElementById('nav'),btn=document.getElementById('menuToggle');
function menu(o){nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.innerHTML='<i class="fa-solid fa-'+(o?'xmark':'bars')+'"></i>'}
btn.onclick=()=>menu(!nav.classList.contains('open'));
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>menu(false));

const rv=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');o.unobserve(e.target)}}),{threshold:.1});
  rv.forEach(e=>o.observe(e));
}else rv.forEach(e=>e.classList.add('visible'));

function spy(){
  let id='home';
  document.querySelectorAll('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<200)id=s.id});
  if(innerHeight+scrollY>=document.body.scrollHeight-5)id='contact';
  nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash=='#'+id));
}
addEventListener('scroll',spy);
spy();
document.getElementById('year').textContent=new Date().getFullYear();