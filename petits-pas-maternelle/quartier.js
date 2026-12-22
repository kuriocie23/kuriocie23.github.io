(()=>{
const data=[
['À la boulangerie','Montre les croissants.',28,57,76,23,11,'Regarde sous le doigt de la petite fille.','Que porte la boulangère ?','Des baguettes','Des pommes','Pourquoi la petite fille tend-elle le doigt ?','Pour choisir un gâteau ou un croissant','Pour toucher le plafond','Elle regarde la boulangère et montre les croissants. Comment ferait-elle pour en demander un poliment ?'],
['Plouf !','Montre les bottes.',37,57,71,11,14,'Cherche ce qui protège les pieds.','De quelle couleur est le parapluie ?','Jaune','Bleu','Pourquoi l’eau éclabousse-t-elle le trottoir ?','Le garçon saute dans une flaque','Le garçon arrose les fleurs','On voit ses bottes en l’air et des gouttes qui jaillissent. Que se passerait-il en chaussettes ?'],
['À quatre mains','Montre les fraises.',10,20,90,13,10,'Elles sont dans un petit bol à gauche.','Que tient la petite fille ?','Une cuillère','Un couteau','Que viennent-ils de casser ?','Des œufs','Une assiette','Les coquilles sont encore sur la table. À ton avis, que vont-ils préparer avec cette pâte ?'],
['Le grand chantier','Montre le camion rouge.',37,73,53,24,16,'Cherche les roues à droite.','Combien d’enfants regardent le chantier ?','Deux','Trois','Que va-t-il se passer si la pelle continue ?','La benne va se remplir','La benne va se vider','La terre tombe dans le camion. Où pourrait-il l’emporter ensuite ?'],
['Une histoire à deux','Montre le livre ouvert.',26,41,52,17,14,'Les deux enfants le regardent.','Qui porte des lunettes ?','La fille','Le garçon','Pourquoi le garçon se penche-t-il ?','Pour voir les images','Pour ramasser son ballon','Son regard va vers le livre. Quelle histoire inventerais-tu pour le renard ?'],
['Le départ','Montre la valise.',19,72,83,10,14,'Cherche les petites roues en bas.','De quelle couleur est le manteau du garçon ?','Rouge','Vert','Que vont-ils probablement faire ?','Monter dans le train','Prendre un bain','Ils marchent avec une valise vers la porte ouverte. Imagine leur arrivée. Qui les attend ?']
];
const root=document.querySelector('#ville'),levels=['PS','MS','GS'];
let l=Math.max(0,levels.indexOf(location.hash.slice(1))),i=-1,hidden=false,won=false,voice=false;
const img=k=>'../images/fiche-ville'+k+'.webp';
function speak(s){if(!voice||!window.speechSynthesis)return; speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s);u.lang='fr-FR';u.rate=.88;speechSynthesis.speak(u)}
function show(){
 const a=data[i],q=i<0?'Choisis une image.':l===1&&!hidden&&!won?'Regarde bien chaque détail.':a[[1,8,11][l]];
 const yes=l===1?9:12,options=[yes,yes+1].sort(()=>Math.random()-.5);
 const message=won?['Bien vu ! '+['Voici les croissants.','Ce sont les bottes rouges.','Voici les fraises.','C’est le camion rouge.','C’est le livre ouvert.','Voici la valise jaune.'][i],a[9]+' ! Regarde à nouveau pour vérifier.',a[14]][l]:'';
 root.innerHTML=`<div class="vbar">${i>=0?'<button data-home>‹ Images</button>':''}${levels.map((x,j)=>`<button data-l="${j}" aria-pressed="${l===j}">${x}</button>`).join('')}</div>
 ${i<0?`<h2>${['Montre le détail','Le jeu de mémoire','Mène l’enquête'][l]}</h2><p>${['Écoute, puis touche le bon endroit dans l’image.','Observe la scène. Cache-la et réponds de mémoire.','Choisis une explication et montre un indice pour la défendre.'][l]}</p><div class="vcards">${data.map(([name],j)=>`<button data-i="${j}"><img alt="" src="${img(j)}">${name}</button>`).join('')}</div>`:
 `<div class="vbar"><strong>${i+1}/6 · ${a[0]}</strong><button data-read>Écouter</button></div><h2 tabindex="-1">${q}</h2>
 ${hidden?'<button data-hide>Revoir la scène</button>':`<div class="vpic"><img src="${img(i)}" alt="${a[0]}">${!l?`<button data-zone aria-label="${a[1]}" style="left:${a[3]-a[5]}%;top:${a[4]-a[6]}%;width:${2*a[5]}%;height:${2*a[6]}%" aria-pressed="${won}"></button>`:''}</div>`}
 ${won?`<p role="status">${message}</p><button data-next>${i===5?'Retour aux images':'Image suivante →'}</button>`:
 l===1&&!hidden?'<button data-hide>Cacher l’image</button>':`<div class="vchoices">${l?options.map((k,j)=>`<button data-answer="${k===yes}">${j+1} · ${a[k]}</button>`).join(''):'<button data-hint>Un indice</button>'}</div><p role="status"></p>`}`}
 <a href="../quartier.pdf">Imprimer les six scènes et les questions</a>`;
 const read=()=>speak(won?message:q+(i>=0&&l&&(l===2||hidden)?' Un. '+a[options[0]]+'. Deux. '+a[options[1]]:''));
 if(i>=0){root.querySelector('h2').focus({preventScroll:true});read()}
 function hint(){let s=l===1?'Revois la scène, puis cache-la à nouveau.':l===2?'Quel détail te fait penser cela ? Regarde encore.':a[7];root.querySelector('[role=status]').textContent=s;speak(s)}
 root.onclick=e=>{
 const b=e.target.closest('button');
 if(!b){if(!won&&!l&&e.target.closest('.vpic'))hint();return}
 const d=b.dataset;
 if('read'in d){voice=true;read();return}
 if('hint'in d||d.answer==='false'){hint();return}
 if('zone'in d||d.answer==='true'){if(won)return;won=true;hidden=false}
 else if('hide'in d)hidden=!hidden;
 else{won=hidden=false;if('l'in d)l=+d.l;else if('i'in d){i=+d.i;voice=true}else i='next'in d&&i<5?i+1:-1}
 show();root.scrollIntoView({block:'start'})
 }
}
show()
})()
