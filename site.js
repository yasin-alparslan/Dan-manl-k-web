(function(){
 const q=s=>document.querySelector(s); const qa=s=>[...document.querySelectorAll(s)];
 const btn=q('.menu-btn'), nav=q('.navlinks');
 if(btn&&nav)btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open))});
 const dd=q('.nav-dropdown'), ddt=q('.nav-dropdown-toggle');
 if(dd&&ddt){ddt.addEventListener('click',e=>{e.stopPropagation();const open=dd.classList.toggle('open');ddt.setAttribute('aria-expanded',String(open))});document.addEventListener('click',e=>{if(!dd.contains(e.target)){dd.classList.remove('open');ddt.setAttribute('aria-expanded','false')}})}
 const path=location.pathname.replace(/\/$/,'')||'/'; qa('.navlinks a').forEach(a=>{if(a.getAttribute('href')===path)a.classList.add('active')});
 if(['/hizmetler','/medya-danismanligi','/idari-danismanlik','/hukuki-danismanlik'].includes(path))ddt?.classList.add('active');
 const cfg=window.YSS_CONFIG||{}; qa('[data-config]').forEach(el=>{const keys=el.dataset.config.split('.');let v=cfg;keys.forEach(k=>v=v?.[k]);if(v)el.textContent=v});
 const cookie=q('#cookieBanner'); if(cookie&&!localStorage.getItem('cookieChoice')) cookie.classList.add('show');
 qa('[data-cookie]').forEach(b=>b.addEventListener('click',()=>{localStorage.setItem('cookieChoice',b.dataset.cookie);cookie?.classList.remove('show')}));
 const form=q('#contactForm'); if(form)form.addEventListener('submit',async e=>{e.preventDefault();const status=q('#formStatus');status.className='status show';status.textContent='Gönderiliyor...';try{const r=await fetch('/api/applications',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});const d=await r.json();if(!r.ok)throw new Error(d.error||'Başvuru gönderilemedi');status.className='status show ok';status.textContent=`Başvurunuz alındı. Takip kodu: ${d.trackingCode}`;form.reset()}catch(err){status.className='status show err';status.textContent=err.message}});
})();
