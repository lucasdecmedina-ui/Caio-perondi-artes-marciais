document.documentElement.classList.add('js');
const waBase='https://wa.me/5513997662757?text=';
function setWhatsapp(link,message){link.href=waBase+encodeURIComponent(message);link.target='_blank';link.rel='noopener noreferrer';}
document.querySelectorAll('[data-wa]').forEach(link=>setWhatsapp(link,link.dataset.wa));
const menuButton=document.querySelector('.menu-toggle');
const menu=document.getElementById('menu');
function closeMenu(){menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menu');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menu.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeMenu();}});
document.addEventListener('click',event=>{if(!event.target.closest('.site-header'))closeMenu();});
const header=document.querySelector('.site-header');
const progress=document.querySelector('.scroll-progress');
let scheduled=false;
function updateScroll(){const y=window.scrollY;header.classList.toggle('scrolled',y>65);const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?y/max*100:0)+'%';scheduled=false;}
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll);}},{passive:true});updateScroll();
const revealElements=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:.08});revealElements.forEach(el=>observer.observe(el));}else{revealElements.forEach(el=>el.classList.add('visible'));}
const schedules={
 '2':{name:'2 anos',rows:[['Terça-feira','11h'],['Sexta-feira','15h30'],['Sábado','11h']]},
 '2.5':{name:'2 anos e 6 meses',rows:[['Sexta-feira','15h30'],['Segunda e quarta-feira','9h'],['Sábado','9h']]},
 '3':{name:'3 anos',rows:[['Terça e quinta-feira','9h'],['Segunda e quarta-feira','9h'],['Segunda e quarta-feira','10h'],['Segunda e sexta-feira','15h30'],['Sábado','10h'],['Terça, quinta e sexta-feira','10h'],['Segunda-feira','15h30']]},
 '4':{name:'4 anos',rows:[['Segunda e quarta-feira','9h'],['Segunda e quarta-feira','10h'],['Segunda e sexta-feira (iniciantes)','15h30'],['Terça e quinta-feira','9h'],['Segunda e quarta-feira','18h30'],['Sábado','9h'],['Terça, quinta e sexta-feira','10h'],['Quarta-feira','10h']]},
 '5':{name:'5 anos',rows:[['Sexta-feira','8h30'],['Segunda e quarta-feira','10h'],['Terça e quinta-feira','9h'],['Terça-feira','16h30'],['Segunda, quarta e sexta-feira','18h30'],['Sábado','9h'],['Terça, quinta e sexta-feira','10h']]},
 '6':{name:'6 anos',rows:[['Terça e quinta-feira','9h'],['Segunda, quarta e sexta-feira','18h30'],['Quarta-feira','15h30'],['Sábado','10h']]},
 '7':{name:'7 anos',rows:[['Terça e quinta-feira','9h'],['Segunda, quarta e sexta-feira','18h30'],['Sábado','10h'],['Terça e quinta-feira','10h']]},
 '8':{name:'8 e 9 anos',rows:[['Segunda e quarta-feira','10h'],['Terça e quinta-feira','10h'],['Sexta-feira','10h'],['Terça, quinta e sexta-feira','16h30']]},
 '10':{name:'10 e 11 anos',rows:[['Terça, quinta e sexta-feira','10h'],['Segunda-feira','15h30'],['Terça, quinta e sexta-feira','16h30'],['Quarta-feira','15h30'],['Sexta-feira','10h'],['Sábado','11h']]},
 '12':{name:'a partir de 12 anos',rows:[['Segunda e quarta-feira','19h30'],['Quarta e sexta-feira','15h30']]},
 'adultos':{name:'adultos',rows:[['Terça-feira','20h'],['Quinta-feira','6h']]}
};
const ageSelect=document.getElementById('age-select');
function renderSchedule(value){const group=schedules[value];if(!group)return;document.getElementById('schedule-name').textContent='Judô — '+group.name;const body=document.getElementById('schedule-body');body.replaceChildren(...group.rows.map(row=>{const tr=document.createElement('tr');row.forEach(cell=>{const td=document.createElement('td');td.textContent=cell;tr.append(td);});return tr;}));setWhatsapp(document.getElementById('schedule-cta'),'Olá! Vim pelo site e quero saber sobre a turma de judô para '+group.name+'. Podem confirmar os horários, valores e vagas?');}
ageSelect.addEventListener('change',()=>renderSchedule(ageSelect.value));
document.querySelectorAll('[data-age]').forEach(link=>link.addEventListener('click',()=>{ageSelect.value=link.dataset.age;renderSchedule(ageSelect.value);}));
renderSchedule(ageSelect.value);
document.getElementById('year').textContent=new Date().getFullYear();
