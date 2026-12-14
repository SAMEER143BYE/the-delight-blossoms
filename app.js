const WA='919347051210';
const CATEGORIES=[
 {name:'Ribbon Rose Bouquets',folder:'bouquet',image:'bouquet/Blush Petals Bouquet.jpeg',kicker:'FLOWERS THAT LAST'},
 {name:'Pipe Cleaner Flowers',folder:'pipe cleaner',image:'pipe cleaner/Little tulip heaven.jpeg',kicker:'PLAYFUL PETALS'},
 {name:'Handmade Keychains',folder:'keychain',image:'keychain/Plumeria .jpeg',kicker:'LITTLE EVERYDAY JOYS'},
 {name:'Decorative Frames',folder:'frames',image:'frames/Pastel bloom wreath.jpeg',kicker:'KEEPSAKES TO DISPLAY'},
 {name:'Return Gifts',folder:'return gift',image:'return gift/Flower Card Holder.jpeg',kicker:'A THANK YOU TO KEEP'},
 {name:'Handmade Trees',folder:'trees',image:'trees/Christmas Tree with Gold Glitter.jpeg',kicker:'A LITTLE SEASONAL MAGIC'}
];
let products=[];
const $=s=>document.querySelector(s);
const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function imgSrc(path){return encodeURI(path).replaceAll("'",'%27')}
function card(p){return `<article class="product-card" data-product="${esc(p.id)}" tabindex="0"><div class="product-image">${p.image?`<img loading="lazy" src="${imgSrc(p.image)}" alt="${esc(p.name)}" onerror="this.closest('.product-image').innerHTML='<span class=\'image-fallback\'>Photo unavailable</span>'">`:'<span class="image-fallback">Photo unavailable</span>'}<span class="handmade-tag">MADE BY HAND</span></div><div class="product-copy"><div><h3>${esc(p.name)}</h3><p>${esc(p.category)}</p></div><span class="product-price">${money(p.price)}</span></div></article>`}
function renderHome(){
 $('#category-grid').innerHTML=CATEGORIES.map(c=>`<a class="category-card" href="#collections" data-category="${esc(c.name)}"><img loading="lazy" src="${imgSrc(c.image)}" alt="${esc(c.name)}"><div class="category-info"><small>${c.kicker}</small><h3>${esc(c.name)}</h3><span>Explore collection&nbsp; ↗</span></div></a>`).join('');
 const picks=['blushpetalsbouquet','lavendergracebouquet','littletulipheaven','plumeria'];
 const featured=picks.map(id=>products.find(p=>p.id===id)).filter(Boolean);
 $('#featured-grid').innerHTML=featured.map(card).join('');
}
function openCatalog(category){
 const modal=$('#catalog-modal');modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 const list=category?products.filter(p=>p.category===category):products;
 $('#modal-content').innerHTML=`<p class="eyebrow">THE HANDMADE COLLECTION</p><div class="modal-top"><div><h2 class="modal-title">${esc(category||'All the little delights')}</h2><p>${list.length} handmade pieces · Prices in INR</p></div><div class="filters"><select id="category-filter" aria-label="Filter category"><option value="">All categories</option>${CATEGORIES.map(c=>`<option ${c.name===category?'selected':''} value="${esc(c.name)}">${esc(c.name)}</option>`).join('')}</select><select id="sort-filter" aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="az">Name: A to Z</option></select></div></div><div class="modal-grid" id="catalog-products">${list.map(card).join('')||'<p class="no-results">No products listed in this collection yet.</p>'}</div>`;
 $('#category-filter').onchange=e=>openCatalog(e.target.value||'');$('#sort-filter').onchange=()=>sortCatalog();$('#sort-filter').value='featured';
}
function sortCatalog(){const val=$('#sort-filter').value;let list=($('#category-filter').value?products.filter(p=>p.category===$('#category-filter').value):products).slice();if(val==='low')list.sort((a,b)=>a.price-b.price);if(val==='high')list.sort((a,b)=>b.price-a.price);if(val==='az')list.sort((a,b)=>a.name.localeCompare(b.name));$('#catalog-products').innerHTML=list.map(card).join()||'<p class="no-results">No products listed in this collection yet.</p>'}
function detail(p){
 const related=products.filter(q=>q.id!==p.id&&(q.category===p.category||(['Ribbon Rose Bouquets','Pipe Cleaner Flowers'].includes(p.category)&&['Decorative Frames','Return Gifts'].includes(q.category))||(['Handmade Keychains','Return Gifts'].includes(p.category)&&['Ribbon Rose Bouquets','Handmade Keychains'].includes(q.category)))).slice(0,3);
 const message=`Hello The Delight Blossoms! I'd like to order or ask about: ${p.name} (${money(p.price)}).`;
 const wa=encodeURIComponent(message);
 $('#modal-content').innerHTML=`<div class="detail-view"><div class="detail-photo">${p.image?`<img src="${imgSrc(p.image)}" alt="${esc(p.name)}">`:'<span class="image-fallback">Photo unavailable</span>'}</div><div class="detail-info"><p class="eyebrow">HANDMADE WITH HEART</p><h2 class="modal-title">${esc(p.name)}</h2><p class="detail-price">${money(p.price)}</p><p class="detail-description">A thoughtful piece from our ${esc(p.category.toLowerCase())} collection, created by The Delight Blossoms. For colour or personalization options, message us and we’ll discuss what can be made for your order.</p><div class="detail-meta"><span>${esc(p.category)}</span><span>Made by hand</span><span>Ask about customization</span></div><p class="review-note">Customer reviews are not yet available.</p><button class="button button-dark" id="share-order" data-product="${esc(p.id)}">Share photo &amp; order <span>↗</span></button><p class="share-hint">On mobile, choose WhatsApp in the share menu and select The Delight Blossoms. On Mac, download the photo below, then attach it in WhatsApp.</p><div class="share-fallback" id="share-fallback"><a class="text-link" href="${imgSrc(p.image||'')}" download="${esc(p.name)}.jpg">Download product photo <span>↓</span></a><a class="text-link" href="https://wa.me/${WA}?text=${wa}" target="_blank" rel="noopener">Open WhatsApp with order details <span>↗</span></a></div>${related.length?`<h4>You may also like</h4><div class="related-grid">${related.map(q=>`<div class="related-item" data-product="${esc(q.id)}">${q.image?`<img loading="lazy" src="${imgSrc(q.image)}" alt="${esc(q.name)}">`:''}<span>${esc(q.name)}</span></div>`).join('')}</div>`:''}</div></div>`;
}
async function shareProduct(p){
 const note=$('#share-fallback');
 try{
  if(p.image&&navigator.share&&navigator.canShare){
   const response=await fetch(imgSrc(p.image));
   if(!response.ok)throw new Error('Photo could not be loaded');
   const blob=await response.blob();
   const ext=p.image.split('.').pop().toLowerCase();
   const file=new File([blob],`${p.name}.${ext}`,{type:blob.type||(ext==='png'?'image/png':'image/jpeg')});
   const payload={files:[file],title:p.name,text:`${p.name} · ${money(p.price)}\n${p.category}\nThe Delight Blossoms · +${WA}`};
   if(navigator.canShare({files:[file]})){await navigator.share(payload);return;}
  }
 }catch(error){if(error.name==='AbortError')return;}
 if(note)note.hidden=false;
}
function closeModal(){const m=$('#catalog-modal');m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.addEventListener('click',e=>{
 const share=e.target.closest('#share-order');if(share){const p=products.find(x=>x.id===share.dataset.product);if(p)shareProduct(p);return}
 const category=e.target.closest('[data-category]');if(category){e.preventDefault();openCatalog(category.dataset.category);return}
 const prod=e.target.closest('[data-product]');if(prod){const p=products.find(x=>x.id===prod.dataset.product);if(p){detail(p);$('#catalog-modal').classList.add('open');$('#catalog-modal').setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}return}
 if(e.target.closest('.modal-close'))closeModal();if(e.target===$('#catalog-modal'))closeModal();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();if((e.key==='Enter'||e.key===' ')&&e.target.matches('.product-card')){e.preventDefault();e.target.click()}});
$('.menu-toggle').addEventListener('click',()=>{const nav=$('.main-nav'),open=nav.classList.toggle('show');$('.menu-toggle').setAttribute('aria-expanded',String(open))});
$('.main-nav').addEventListener('click',e=>{if(e.target.closest('a'))$('.main-nav').classList.remove('show')});
fetch('products.json').then(r=>{if(!r.ok)throw new Error('Catalog unavailable');return r.json()}).then(data=>{products=data;renderHome()}).catch(()=>{$('#featured-grid').innerHTML='<p class="no-results">The product list could not be loaded. Please refresh the page.</p>'});
