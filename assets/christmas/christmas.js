(()=>{'use strict';
const input=document.getElementById('box-count'),result=document.getElementById('calc-result');
function calculate(){const raw=Number(input.value);if(input.value===''||!Number.isInteger(raw)||raw<1||raw>9999){result.textContent='請輸入 1–9,999 的整數。';return;}result.textContent=`紅襪 ${(raw*50).toLocaleString('zh-TW')} 雙 · 白襪 ${raw.toLocaleString('zh-TW')} 雙 · 遊戲幣 ${(raw*500).toLocaleString('zh-TW')} 萬`;}
input.addEventListener('input',calculate);
const dialog=document.getElementById('image-dialog');
document.querySelectorAll('[data-enlarge]').forEach(button=>button.addEventListener('click',()=>{const image=document.getElementById('dialog-image');image.src=button.dataset.enlarge;image.alt=button.dataset.caption;document.getElementById('dialog-caption').textContent=button.dataset.caption;dialog.showModal();}));
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
const video=document.querySelector('video');document.querySelectorAll('[data-video-time]').forEach(button=>button.addEventListener('click',()=>{video.currentTime=Number(button.dataset.videoTime);video.play().catch(()=>{});}));
const links=[...document.querySelectorAll('.section-nav a')];if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.hash==='#'+entry.target.id));}}),{rootMargin:'-15% 0px -65% 0px'});document.querySelectorAll('section[id]').forEach(section=>observer.observe(section));}
})();
