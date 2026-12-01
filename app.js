const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.primary-nav');
function closeMenu(){menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open menu')}
menuButton.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu')});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.classList.contains('open')){closeMenu();menuButton.focus()}});

const tabs=[...document.querySelectorAll('[role="tab"]')];
function selectTab(index,focus=false){tabs.forEach((tab,i)=>{const selected=i===index;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=!selected});if(focus)tabs[index].focus()}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectTab(index));tab.addEventListener('keydown',event=>{let next=index;if(event.key==='ArrowRight')next=(index+1)%tabs.length;else if(event.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else return;event.preventDefault();selectTab(next,true)})});

const editionCards=[...document.querySelectorAll('.edition-card')];
const viewEdition=document.getElementById('view-edition');
const editionStatus=document.getElementById('edition-status');
let selectedEdition=0;
function setEdition(index){selectedEdition=(index+editionCards.length)%editionCards.length;editionCards.forEach((card,i)=>card.classList.toggle('selected',i===selectedEdition));const name=selectedEdition===0?'paperback':'hardcover';viewEdition.href=editionCards[selectedEdition].href;viewEdition.innerHTML=`View ${name} <span aria-hidden="true">↗</span>`;editionStatus.textContent=`${name[0].toUpperCase()+name.slice(1)} selected`}
document.getElementById('edition-prev').addEventListener('click',()=>setEdition(selectedEdition-1));
document.getElementById('edition-next').addEventListener('click',()=>setEdition(selectedEdition+1));
editionCards.forEach((card,i)=>card.addEventListener('focus',()=>setEdition(i)));

const galleryTiles=[...document.querySelectorAll('.gallery-tile')];
const lightbox=document.getElementById('lightbox');
const lightboxImage=document.getElementById('lightbox-image');
const lightboxCaption=document.getElementById('lightbox-caption');
let activeImage=0,originTile=null;
function showImage(index){activeImage=(index+galleryTiles.length)%galleryTiles.length;const source=galleryTiles[activeImage].querySelector('img');lightboxImage.src=source.src;lightboxImage.alt=source.alt;lightboxCaption.textContent=source.alt}
galleryTiles.forEach((tile,i)=>tile.addEventListener('click',()=>{originTile=tile;showImage(i);lightbox.showModal();lightbox.querySelector('.lightbox-close').focus()}));
lightbox.querySelector('.lightbox-close').addEventListener('click',()=>lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click',()=>showImage(activeImage-1));
lightbox.querySelector('.lightbox-next').addEventListener('click',()=>showImage(activeImage+1));
lightbox.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();showImage(activeImage-1)}if(event.key==='ArrowRight'){event.preventDefault();showImage(activeImage+1)}});
lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close()});
lightbox.addEventListener('close',()=>originTile?.focus());

const reflectionForm=document.getElementById('reflection-form');
document.getElementById('reflection-open').addEventListener('click',()=>{reflectionForm.hidden=false;document.getElementById('reflection-text').focus()});
document.querySelectorAll('[data-reflection-prompt]').forEach(button=>button.addEventListener('click',()=>{reflectionForm.hidden=false;document.querySelectorAll('[data-reflection-prompt]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));const field=document.getElementById('reflection-text');field.placeholder=button.dataset.reflectionPrompt;field.focus()}));
document.getElementById('copy-reflection').addEventListener('click',async()=>{const value=document.getElementById('reflection-text').value;const status=document.getElementById('copy-status');if(!value.trim()){status.textContent='Write a reflection first.';return}try{await navigator.clipboard.writeText(value);status.textContent='Reflection copied to clipboard.'}catch{status.textContent='Copy is unavailable in this browser. Select the text to copy it.'}});

// Animate sections once when they enter the viewport; content stays visible without JavaScript.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

  document.querySelectorAll('main > section:not(.hero)').forEach(section => {
    section.classList.add('section-reveal');
    sectionObserver.observe(section);
  });
}
