(()=>{'use strict';
const header=document.getElementById('yo-site-header');if(!header)return;
const festivalLink=header.querySelector('a[href="/festival/"]');
if(festivalLink){
  const name=festivalLink.querySelector('strong');const note=festivalLink.querySelector('small');
  if(name)name.textContent='幻藏祭・第三彈';
  if(note)note.textContent='緋刃追獵、星芎武器、獎池與保底兌換';
  if(!header.querySelector('a[href="/festival/season-2/"]')){
    const archive=document.createElement('a');archive.href='/festival/season-2/';
    const title=document.createElement('strong');title.textContent='幻藏祭・第二彈';
    const desc=document.createElement('small');desc.textContent='神兵降臨、獎池與保底兌換';
    archive.append(title,desc);festivalLink.after(archive);
  }
}

if(festivalLink&&!header.querySelector('a[href="/events/christmas/"]')){const christmasLink=document.createElement('a');christmasLink.href='/events/christmas/';const name=document.createElement('strong');name.textContent='聖誕活動・雪境獻禮';const note=document.createElement('small');note.textContent='175 等副本、聖誕禮盒獎池與工匠合成';christmasLink.append(name,note);festivalLink.before(christmasLink);}

const groups=[...header.querySelectorAll('.yo-nav-group')];
groups.forEach(group=>group.addEventListener('toggle',()=>{if(group.open)groups.forEach(other=>{if(other!==group)other.open=false;});}));
const toggle=header.querySelector('.yo-menu-toggle');
toggle.addEventListener('click',()=>{const open=header.classList.toggle('yo-menu-open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'關閉導覽選單':'開啟導覽選單');});
document.addEventListener('click',event=>{if(!header.contains(event.target))groups.forEach(g=>g.open=false);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){const opened=groups.find(g=>g.open);if(opened){opened.open=false;opened.querySelector('summary').focus();}else if(header.classList.contains('yo-menu-open')){header.classList.remove('yo-menu-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','開啟導覽選單');toggle.focus();}}});
})();


