(()=>{
const root=document.querySelector('#album-jeu')
const names=['PS','MS','GS']
const scenes=[
 {art:'verger',title:'Une pomme pour la route',text:'Ce matin, Noisette tend une pomme à Plume. « Vite, dans ton panier ! Un petit ami nous attend sur le lac. »',
 things:[['Noisette',34,35],['Plume',70,42],['la pomme offerte',51,51],['le panier de Plume',69,77],['les poires',22,76]],
 tasks:[[1,'Montre Plume, le lapin.','Cherche les longues oreilles.'],[2,'Touche le fruit que Noisette offre à Plume.','Regarde entre les deux amis.'],[3,'Où Plume doit-elle ranger son cadeau ?','Regarde ce que Plume porte au bras.']]},
 {art:'lac',title:'Un passager tout jaune',text:'Sur le lac, le vent se lève. Un caneton tremble dans les bras de Noisette. « Donnons le signal ensemble pour que sa famille nous entende ! » dit Plume.',
 things:[['le caneton',45,53],['Noisette',33,32],['Plume',62,47],['le phare',94,36],['les oiseaux en vol',86,10]],
 tasks:[[0,'Montre le petit canard.','Cherche son bec orange.'],[3,'Trouve la tour au loin qui guide les bateaux.','Regarde au bord de l’eau, à droite.'],[1,'Qui réchauffe le petit passager ?','Qui le tient dans ses bras ?']]},
 {art:'musique',title:'Le concert du retour',text:'Sur la rive, boum, boum ! Noisette joue du tambour et Plume bat des mains. Du haut du pommier, un oiseau bleu répond au signal. Au loin, on entend « coin, coin » !',
 things:[['le tambour',38,82],['l’oiseau bleu',68,16],['les mains de Plume',68,60],['Noisette',27,32],['Plume',82,40]],
 tasks:[[0,'Montre le tambour.','Il est rouge, en bas.'],[1,'Qui chante au-dessus de Plume ?','Regarde sur la branche.'],[2,'Sans instrument, comment Plume fait-elle de la musique ? Montre-le.','Quel geste peux-tu imiter ?']]}
]
let level=Math.max(0,names.indexOf(location.hash.slice(1))),page=0,solved=false,audio=false,order=[],hint=false
const q=s=>root.querySelector(s)
const img=i=>`<img src="../images/fiche-${scenes[i].art}.webp" alt="${scenes[i].title}" draggable="false">`
const speak=s=>{if(!audio||!window.speechSynthesis)return;speechSynthesis.cancel();const v=new SpeechSynthesisUtterance(s);v.lang='fr-FR';v.rate=.88;speechSynthesis.speak(v)}
const speech=()=>page===3?'Remets les images dans l’ordre de l’histoire.':page===4?'Bravo ! À toi de raconter cette aventure.':scenes[page].text+' '+scenes[page].tasks[level][1]
function display(focus){
 const s=scenes[page],task=s?.tasks[level]
 root.innerHTML=`<div class="book-top"><div>${names.map((l,i)=>`<button data-l="${i}" aria-pressed="${i===level}">${l}</button>`).join('')}</div>
 ${window.speechSynthesis?'<button data-act="sound">Écouter</button>':''}</div>
 ${page<3?`<div class="book-spread">
 <div class="picture">${img(page)}${s.things.map(([label,x,y],i)=>`<button style="left:${x}%;top:${y}%" data-place="${i}" aria-label="${label}"></button>`).join('')}</div>
 <div class="story-copy"><small>CHAPITRE ${page+1} / 3</small><h2>${s.title}</h2>
 <p>${s.text}</p><strong>${task[1]}</strong>
 <div role="status"></div><button data-act="hint">Un indice</button><button data-act="next" hidden>${page===2?'Raconter':'Tourner la page'} →</button></div></div>`:
 page===3?`<h2>Que s’est-il passé en premier ?</h2><p>Touche les images dans l’ordre de l’histoire.</p>
 <div class="story-order">${[2,0,1].map(i=>`<button data-order="${i}">${img(i)}<span>${scenes[i].title}</span></button>`).join('')}</div>
 <div role="status"></div><div class="book-top"><button data-act="undo">Annuler</button><button data-act="verify">Vérifier</button></div>`:
 `<h2>À toi de raconter !</h2><div class="story-order">${['D’abord','Ensuite','Enfin'].map((w,i)=>`<div>${img(i)}<strong>${w}…</strong></div>`).join('')}</div><p>${['Imite le son du petit canard.','Raconte ce que font les deux amis à chaque étape.','Qui a entendu le signal ? Invente les retrouvailles du caneton.'][level]}</p><button data-act="again">Relire l’histoire</button>`}
 <details><summary>Avec un adulte · Imprimer</summary><p>${['Nommez les personnages. L’enfant peut les montrer du doigt.','Faites décrire les positions et reprenez ensemble la chronologie.','Demandez à l’enfant quel indice lui a permis de répondre, puis inventez une fin.'][level]}</p>
 <a href="../histoire.pdf">Les trois cartes à découper et la fiche récit</a></details>`
 if(focus){
  const target=q(focus);
  if(target){
   if(target.matches('h2'))target.tabIndex=-1;
   target.focus({preventScroll:true});
  }
 }
 if(page===3)paintOrder()
 speak(speech())
}
function paintOrder(){
 root.querySelectorAll('[data-order]').forEach(b=>{
 const i=+b.dataset.order,n=order.indexOf(i)
 b.setAttribute('aria-pressed',String(n>=0))
 b.querySelector('span').textContent=(n>=0?(n+1)+' · ':'')+scenes[i].title
 })
 q('[data-act=undo]').disabled=!order.length
 q('[role=status]').textContent=order.length+' / 3'
}
function respond(text){q('[role=status]').textContent=text;speak(text)}
root.onclick=e=>{
 const b=e.target.closest('button'),d=b?.dataset||{}
 if('l'in d||d.act==='again'){level=Number(d.l??level);history.replaceState(null,'','#'+names[level]);page=0;order=[];hint=solved=false;display('l'in d?'[data-l="'+level+'"]':'h2');return}
 if(d.act==='sound'){audio=true;speak(speech());return}
 if(d.act==='next'&&solved){page++;hint=solved=false;display('h2');root.scrollIntoView({block:'start'});return}
 if(page===3){
 if('order'in d){const i=+d.order;order=order.includes(i)?order.filter(x=>x!==i):order.concat(i);paintOrder()}
 if(d.act==='undo'){order.pop();paintOrder()}
 if(d.act==='verify'){
 if(order.length<3)return respond('Il manque une image.')
 if(order.join('')!=='012')return respond(order[0]!==0?'Au début, Noisette offre un fruit.':'Quand le caneton arrive-t-il ?')
 page++;display('h2')
 }
 return
 }
 if(page>2||solved)return
 const scene=scenes[page],[goal,,help]=scene.tasks[level]
 const picture=q('.picture')
 if(d.act==='hint'||picture.contains(e.target)){
 let hit=Number(d.place)
 if(picture.contains(e.target)&&e.detail){
 const rect=picture.getBoundingClientRect()
 const x=100*(e.clientX-rect.left)/rect.width,y=100*(e.clientY-rect.top)/rect.height
 const [,cx,cy]=scene.things[goal]
 if(Math.hypot((x-cx)*1.5,y-cy)<18)hit=goal
 }
 if(hit===goal){
 solved=true
 const target=q('[data-place="'+goal+'"]');target.classList.add('found')
 q('[data-act=hint]').hidden=true;q('[data-act=next]').hidden=false;
 if(document.activeElement===b)q('[data-act=next]').focus({preventScroll:true});
 respond('Bravo ! Tu as trouvé '+scene.things[goal][0]+'.')
 }else{
 if(hint)q('[data-place="'+goal+'"]').classList.add('guide')
 hint=true;respond(help)
 }
 }
}
display()
})()
