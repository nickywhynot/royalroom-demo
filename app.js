const dialog=document.querySelector('#booking');
let previous;
document.querySelectorAll('.price-row').forEach(row=>row.addEventListener('click',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||typeof dialog.showModal!=='function')return;
 e.preventDefault();
 previous=row;
 const title=row.querySelector('.service-name').textContent;
 document.querySelector('#booking-title').textContent=title;
 document.querySelector('#booking-meta').textContent=row.querySelector('.duration').textContent+' · '+row.querySelector('.price').textContent;
 document.querySelector('#booking-hint').textContent=title==='Доплата за френч'?'Доплата не бронируется отдельно. Выберите маникюр, затем найдите френч в дополнительных услугах.':'Услуга не переносится автоматически. В YCLIENTS выберите её по названию. Здесь запись не оформляется.';
 dialog.showModal();
}));
dialog?.addEventListener('close',()=>previous?.focus());
dialog?.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});