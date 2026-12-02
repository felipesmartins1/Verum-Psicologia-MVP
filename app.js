'use strict';
const c=window.VERUM; const $=s=>document.querySelector(s);const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
for(const [k,v] of Object.entries(c.cores))document.documentElement.style.setProperty('--'+k,v);
document.querySelectorAll('[data-name]').forEach(n=>n.textContent=c.nome); document.querySelectorAll('.brand small').forEach(n=>n.textContent=c.profissao.toUpperCase());
$('#headline-a').textContent=c.headline[0];$('#headline-b').textContent=c.headline[1];$('#subtitulo').textContent=c.subtitulo;
$('#temas-intro').textContent=c.temasIntro;$('#faq-intro').textContent=c.faqIntro;$('#contact-copy').textContent=c.convite; c.primeiroEncontro.forEach(t=>$('#first-session').append(el('p',t))); for(const [key,selector] of [['principios','#principios'],['etapas','#etapas']]) c[key].forEach(([title,text],i)=>{const item=el('article',null,'editorial-item');item.append(el('span',String(i+1).padStart(2,'0'),'num'),el('h3',title),el('p',text));$(selector).append(item)}); $('#hero-photo').src=c.fotos.abertura;$('#hero-mobile').srcset=c.fotos.mobile||c.fotos.abertura;$('#about-photo').src=c.fotos.sobre;$('#office-photo').src=c.fotos.consultorio;
c.temas.forEach(([title,text],i)=>{const r=el('article',null,'topic');r.append(el('span',String(i+1).padStart(2,'0'),'num'));const b=el('div');b.append(el('h3',title),el('p',text));r.append(b);$('#topics-list').append(r)});
c.sobre.forEach(t=>$('#about-text').append(el('p',t)));c.formatos.forEach(([title,text])=>{const r=el('article',null,'format');r.append(el('h3',title),el('p',text));$('#formats').append(r)});
const faqs=[...c.faq];faqs.forEach(([q,a])=>{const d=el('details');d.append(el('summary',q),el('p',a));$('#faq-list').append(d)});
const menu=$('.menu'),nav=$('#navlinks'),drawer=$('#mobile-menu'),mobile=window.matchMedia('(max-width:700px)');
let drawerClosing=false,drawerTimer=0,drawerDestination=null,lockedY=0;
function openDrawer(){if(drawer.open||!mobile.matches)return;drawerClosing=false;drawerDestination=null;lockedY=window.scrollY;drawer.style.setProperty('--glass-top',`${Math.ceil($('.header').getBoundingClientRect().bottom)+10}px`);setWa(false,false);document.body.classList.add('drawer-locked');document.body.style.top=`-${lockedY}px`;menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu');drawer.showModal();requestAnimationFrame(()=>{if(drawer.open&&!drawerClosing)drawer.classList.add('drawer-open')});}
function finishDrawer(){if(!drawer.open)return;clearTimeout(drawerTimer);drawer.close();document.body.classList.remove('drawer-locked');document.body.style.removeProperty('top');const root=document.documentElement,old=root.style.scrollBehavior;root.style.scrollBehavior='auto';window.scrollTo(0,lockedY);root.style.scrollBehavior=old;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');drawerClosing=false;const dest=drawerDestination;drawerDestination=null;if(dest){const target=document.querySelector(dest);if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});try{history.replaceState(null,'',dest)}catch{location.hash=dest;}}}else if(mobile.matches){menu.focus({preventScroll:true});}}
function closeDrawer(dest=null,immediate=false){if(!drawer.open||drawerClosing&&!immediate)return;drawerDestination=dest;drawerClosing=true;drawer.classList.remove('drawer-open');if(immediate||window.matchMedia('(prefers-reduced-motion: reduce)').matches)finishDrawer();else drawerTimer=setTimeout(finishDrawer,350);}
menu.addEventListener('click',openDrawer);$('.drawer-close').addEventListener('click',()=>closeDrawer());drawer.addEventListener('cancel',e=>{e.preventDefault();closeDrawer()});drawer.addEventListener('click',e=>{if(e.target===drawer){closeDrawer();return}const link=e.target.closest('a[href^="#"]');if(link){e.preventDefault();closeDrawer(link.getAttribute('href'));}});mobile.addEventListener('change',e=>{if(!e.matches&&drawer.open)closeDrawer(null,true)});

if(!c.demonstracao&&c.crp&&c.whatsappVerificado&&/^\d{10,15}$/.test(c.whatsapp)){ $('#contact-title').textContent='Quer conversar sobre o primeiro encontro?';$('#contact-copy').textContent='Pelo WhatsApp, você pode perguntar sobre horários e formatos de atendimento.';const a=$('#contact-link');a.textContent='Conversar pelo WhatsApp ↗';a.href='https://wa.me/'+c.whatsapp+'?text='+encodeURIComponent('Olá, gostaria de saber sobre horários para uma primeira conversa.');a.target='_blank';a.rel='noopener noreferrer';$('#footer-note').textContent=c.nome+' · '+c.profissao+' · CRP '+c.crp;document.title=c.nome+' · '+c.profissao; }
if(c.contatoVerum&&/^https:\/\//.test(c.contatoVerum)){const a=el('a','Falar com a Verum sobre um site','text-link');a.href=c.contatoVerum;$('#footer-note').after(a)}

// Verum Motion: content remains visible when JS or observers are unavailable.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window&&!reduceMotion.matches){
 const reveals=document.querySelectorAll('.topics .section-grid > div:first-child,.topic,.editorial-item,.approach h2,.about-art,.about-copy,.session-grid > div,.format,.faq > div,#faq-list details,.contact-inner > *');
 const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target)}}},{threshold:0.10});
 reveals.forEach((n,i)=>{if(n.getBoundingClientRect().top>window.innerHeight){n.style.setProperty('--delay',`${(i%3)*65}ms`);n.classList.add('reveal-ready');observer.observe(n)}});
 window.addEventListener('beforeprint',()=>reveals.forEach(n=>n.classList.add('is-visible')));
}
let scrollQueued=false;function updateScroll(){const y=window.scrollY;const header=$('.header');header.classList.toggle('scrolled',y>15);const navSurface=$('.header .nav');const navRect=navSurface.getBoundingClientRect();const navCenter=navRect.top+navRect.height*.5;const overGreen=[...document.querySelectorAll('.topics,.contact')].some(section=>{const rect=section.getBoundingClientRect();return rect.top<=navCenter&&rect.bottom>=navCenter});header.classList.toggle('dark-nav',overGreen);const max=document.documentElement.scrollHeight-window.innerHeight;$('.reading-progress').style.transform=`scaleX(${max>0?Math.min(1,y/max):0})`;let current='';for(const id of ['temas','sobre','atendimento','duvidas']){if(document.getElementById(id).getBoundingClientRect().top<180)current=id}document.querySelectorAll('#navlinks a').forEach(a=>{const active=a.getAttribute('href')==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});scrollQueued=false}window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll)}},{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
const waToggle=$('.wa-toggle'),waPanel=$('#wa-panel'),waAction=$('#wa-action');$('#wa-name').textContent=c.nome;$('.wa-heading img').src=c.fotos.abertura;
if(c.demonstracao){$('#contact-link').href='#atendimento'; $('#contact-link').addEventListener('click',e=>{e.preventDefault();setWa(true,true)}); }
const realWhatsApp=!c.demonstracao&&Boolean(c.crp)&&c.whatsappVerificado&&/^\d{10,15}$/.test(c.whatsapp);
if(realWhatsApp){$('#wa-status').textContent='Contato profissional';$('#wa-info').textContent='Converse sobre horários e modalidades de atendimento.';waAction.textContent='Iniciar conversa no WhatsApp';waAction.href=$('#contact-link').href;waAction.target='_blank';waAction.rel='noopener noreferrer'}else if(c.demonstracao&&/^https:\/\/wa\.me\/\d{10,15}(?:\?|$)/.test(c.contatoVerum)){ $('#wa-name').textContent='Verum Digital Agency';$('.wa-heading img').hidden=true;$('#wa-status').textContent='Contato comercial da agência';$('#wa-info').textContent='Gostaria de um site como este? Converse com a Verum.';waAction.textContent='Falar com a Verum';waAction.href=c.contatoVerum;waAction.target='_blank';waAction.rel='noopener noreferrer'}
function setWa(open,focus=false){waPanel.hidden=!open;waToggle.setAttribute('aria-expanded',String(open));waToggle.setAttribute('aria-label',open?'Fechar contato pelo WhatsApp':'Abrir contato pelo WhatsApp');if(focus)(open?$('.wa-close'):waToggle).focus()}
waToggle.addEventListener('click',()=>setWa(waPanel.hidden,true));$('.wa-close').addEventListener('click',()=>setWa(false,true));waAction.addEventListener('click',()=>setWa(false,false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!waPanel.hidden)setWa(false,true)});document.addEventListener('pointerdown',e=>{if(!waPanel.hidden&&!e.target.closest('.wa-widget'))setWa(false,false)});

// Rodapé institucional: não direciona a perfis ou contatos fictícios.
const locationConfig=c.localizacao||{}, networks=c.redes||{};
$('#footer-crp').textContent=c.demonstracao?(c.crpIlustrativo||'CRP')+' · ilustrativo':(c.crp?'CRP '+c.crp:'');
const region=[locationConfig.regiao,locationConfig.cidade].filter(Boolean).join(' · ');
$('#footer-region').textContent=c.demonstracao?region:(locationConfig.enderecoVerificado||region);
$('#footer-reference').textContent=locationConfig.referencia||'';
const map=$('#footer-map');
if(c.demonstracao){map.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([locationConfig.regiao,locationConfig.cidade].filter(Boolean).join(' '));}
else if(/^https:\/\//.test(locationConfig.mapaVerificado||'')){map.href=locationConfig.mapaVerificado;map.firstChild.textContent='Ver no mapa ';}
else{map.hidden=true;}
if(!c.demonstracao){$('#footer-note').textContent=c.nome+' · '+c.profissao+(c.crp?' · CRP '+c.crp:'');}
document.querySelectorAll('[data-channel]').forEach(button=>button.addEventListener('click',()=>{
 const channel=button.dataset.channel, note=$('#footer-channel-note');
 if(channel==='whatsapp'){note.textContent='';setWa(true,true);return;}
 if(!c.demonstracao&&networks.verificados){
   if(channel==='instagram'&&/^https:\/\/((www\.)?instagram\.com)\//.test(networks.instagram||'')){window.open(networks.instagram,'_blank','noopener,noreferrer');return;}
   if(channel==='email'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(networks.email||'')){window.location.href='mailto:'+networks.email;return;}
 }
 note.textContent=c.demonstracao?'Canal ilustrativo. Disponível na versão de um profissional real.':'Canal ainda não configurado.';
}));

// Reuse the existing social channel handlers; no fabricated contacts.
for(const original of document.querySelectorAll('.footer-icons [data-channel]')){const button=original.cloneNode(true);$('.drawer-socials').append(button);button.addEventListener('click',()=>{if(button.dataset.channel==='whatsapp'){closeDrawer(null,true);setWa(true,true);}else{original.click();$('.drawer-note').textContent=$('#footer-channel-note').textContent;}});}
$('.drawer-cta').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();closeDrawer(null,true);setWa(true,true)});
// Smooth accordion transitions on mobile, preserving native details semantics.
for(const details of document.querySelectorAll('#faq-list details')){const summary=details.querySelector('summary');let animation;summary.addEventListener('click',e=>{if(!mobile.matches||reduceMotion.matches||!details.animate)return;e.preventDefault();const current=details.getBoundingClientRect().height;const opening=animation?details.dataset.intent==='close':!details.open;if(animation){animation.onfinish=null;animation.cancel();}details.dataset.intent=opening?'open':'close';details.open=true;const target=opening?details.scrollHeight:summary.getBoundingClientRect().height+2;details.style.overflow='hidden';animation=details.animate([{height:current+'px'},{height:target+'px'}],{duration:260,easing:'cubic-bezier(.22,1,.36,1)'});animation.onfinish=()=>{details.open=opening;details.style.overflow='';animation=null;delete details.dataset.intent;};});}
