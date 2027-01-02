(()=>{
 const pages=[...document.querySelectorAll('.sheet-link')].map(link=>{
 const card=link.closest('article'),img=link.querySelector('img')
 const file=img.src.replace('/fr/images/fiches/','/__cursor/assets/pdfs/petits-pas-').replace(/\.jpg$/,'.pdf')
 const key=file.replace('/__cursor/assets/pdfs/','/__cursor/assets/pdfs/corriges/').replace(/\.pdf$/,'-corrige.pdf')
 const title=card.querySelector('h2').textContent
 const open=document.createElement('button')
 open.type='button';open.className='peek';open.textContent='Agrandir';open.setAttribute('aria-label','Agrandir · '+title)
 const wrap=document.createElement('div')
 wrap.className='cover-wrap';link.before(wrap);wrap.append(link,open)
 const info={link,img,file,key,title,card}
 open.onclick=()=>show(info)
 return info
 })
 if(!pages.length)return
 const dialog=document.createElement('dialog')
 dialog.className='reader'
 dialog.innerHTML=`<div class="reader-nav"><button aria-label="Fiche précédente">←</button><strong></strong><button aria-label="Fiche suivante">→</button><button autofocus>Fermer</button></div><img alt=""><div class="reader-tools"><h2></h2><a target="_blank" rel="noopener">Ouvrir le PDF</a><a download>Corrigé</a><a>Personnaliser</a><a download>Économie d’encre</a></div>`
 document.body.append(dialog)
 const [prev,next,quit]=dialog.querySelectorAll('button')
 const [pdf,key,edit,eco]=dialog.querySelectorAll('a')
 let active
 const image=dialog.querySelector('img')
 function show(page){
 active=page;image.src=page.img.src;image.alt=page.title
 eco.href=page.file.replace('/__cursor/assets/pdfs/','/__cursor/assets/pdfs/eco/');eco.title='Économie d’encre · les couleurs utiles à l’exercice restent visibles';pdf.href=page.file;key.href=page.key;edit.href=page.link.href
 const visible=pages.filter(x=>!x.card.hidden&&x.card.getClientRects().length)
 dialog.querySelector('strong').textContent=(visible.indexOf(page)+1)+' / '+visible.length
 dialog.setAttribute('aria-label',page.title)
 dialog.querySelector('h2').textContent=page.title
 prev.disabled=next.disabled=visible.length<2
 prev.onclick=()=>show(visible[(visible.indexOf(active)+visible.length-1)%visible.length])
 next.onclick=()=>show(visible[(visible.indexOf(active)+1)%visible.length])
 if(!dialog.open)dialog.showModal()
 }
 quit.onclick=()=>dialog.close()
 dialog.onkeydown=e=>{if(!['ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();(e.key==='ArrowRight'?next:prev).click()}
 const box=document.querySelector('#local-search')
 if(box){
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 box.oninput=()=>{
 const terms=normalize(box.value).trim().split(/\s+/)
 let total=0
 for(const x of pages){
 x.card.hidden=!terms.every(term=>normalize(x.card.innerText).includes(term))
 if(!x.card.hidden)total++
 }
 document.querySelector('#local-count').textContent=total?total+(total===1?' fiche':' fiches'):'Aucun résultat. Essaie un autre mot.'
 }
 box.oninput()
 }
})()
