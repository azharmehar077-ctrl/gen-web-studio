document.documentElement.classList.add('js');
const n=document.getElementById('nav');document.getElementById('mb').onclick=()=>n.classList.toggle('open');
n.onclick=()=>n.classList.remove('open');
const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('v');o.unobserve(x.target)}}),{threshold:.08});
document.querySelectorAll('.r').forEach(e=>o.observe(e));
document.getElementById('y').textContent=new Date().getFullYear();

/* Email: computer par Gmail browser mein, mobile par email app */
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const mailLink=(body='')=>mobile
  ?'mailto:genwebstudio.offical@gmail.com?subject=Project%20enquiry&body='+encodeURIComponent(body)
  :'https://mail.google.com/mail/?view=cm&fs=1&to=genwebstudio.offical@gmail.com&su=Project%20enquiry&body='+encodeURIComponent(body);
document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.href=mailLink();if(!mobile){a.target='_blank';a.rel='noopener'}});

const cf=document.getElementById('cf');
if(cf)cf.addEventListener('submit',async e=>{
  e.preventDefault();
  const v=Object.fromEntries(new FormData(cf)),st=document.getElementById('st');
  const text=`Name: ${v.name}\nEmail: ${v.email}\nPhone: ${v.phone}\nService: ${v.service}\nDetails: ${v.message}`;
  if(e.submitter&&e.submitter.value==='wa'){
    window.open('https://wa.me/923476109789?text='+encodeURIComponent(text),'_blank');
    st.textContent='WhatsApp is opening. Press Send there to deliver your message.';
    return;
  }
  if(location.protocol==='file:'){
    window.open(mailLink(text),mobile?'_self':'_blank');
    st.textContent='Your email is opening. Press Send there to deliver your message.';
    return;
  }
  const btns=cf.querySelectorAll('button');btns.forEach(b=>b.disabled=true);st.textContent='Sending…';
  try{
    const r=await fetch('https://formsubmit.co/ajax/genwebstudio.offical@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...v,_subject:'New project enquiry'})});
    const j=await r.json();
    if(!r.ok||String(j.success)!=='true')throw new Error();
    st.textContent='Thank you! Your message has been sent.';cf.reset();
  }catch(x){
    st.innerHTML='Could not send automatically. <a target="_blank" rel="noopener" href="'+mailLink(text).replace(/'/g,'%27')+'"><u>Send it with Gmail instead</u></a>.';
  }
  btns.forEach(b=>b.disabled=false);
});