const garden=document.querySelector('#prairie')
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const group=(x,y,k,body)=>`<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const dot=(x,y,r,c)=>oval(x,y,r,r,c)
const ink='#24354b',white='#fffef6',honey='#ffbf36'
const eye=(x,y)=>dot(x,y,9,white)+dot(x+2,y,6,ink)+dot(x,y-2,2,white)
const blossom=i=>repeat([6,9,5][i],j=>`<g transform="rotate(${j*360/[6,9,5][i]})">${oval(0,-29,[17,11,19][i],23,['#f57289',white,'#9979d7'][i])}</g>`)+dot(0,0,20,'#df8a18')+dot(0,-3,17,honey)+dot(-5,-9,4,'#ffe79d')+ [dot(0,0,6,'#74401c'),'<path d="M-9 0H9M0 -9V9" stroke="#74401c" stroke-width="5"/>','<path d="M0 -9L10 8H-10Z" fill="#74401c"/>'][i]
const fish=i=>`<path fill="${['#dc5c24','#1874ae','#b14774'][i]}" d="M-23 0Q-75 -51 -60 0Q-75 51 -23 0M-22 -15Q-22 -55 14 -21"/>${oval(0,0,44,31,['#ff923f','#469ed4','#ed7190'][i])}<path d="M-22 -23Q-42 0 -22 23M-4 -28Q-23 0 -4 28" stroke="#fff1d2" fill="none" stroke-width="8"/>${eye(18,-6)}<path d="M23 10q5 8 13 0" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`
const bee=oval(-9,-22,13,20,'#dcf6ff')+oval(10,-22,13,20,white)+oval(0,0,35,23,ink)+oval(-2,0,30,22,honey)+`<path d="M-16 -20Q-27 0 -16 20M0 -21Q-9 0 0 21" stroke="${ink}" fill="none" stroke-width="9"/>`+dot(24,-2,18,ink)+eye(28,-6)
const lady=`<path d="M-20 -100Q-20 -142 -52 -144M20 -100Q20 -142 52 -144M-85 -44L-124 -66M85 -44L124 -66M-90 17H-135M90 17H135M-80 68L-112 92M80 68L112 92" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>`+dot(-52,-144,9,ink)+dot(52,-144,9,ink)+oval(0,-86,64,52,ink)+group(-23,-108,1.35,eye(0,0))+group(23,-108,1.35,eye(0,0))+oval(0,21,111,113,ink)+oval(-54,17,53,107,'#e8483d')+oval(54,17,53,107,'#f95848')+`<path d="M0 -90V132M-10 -97Q0 -86 10 -97" stroke="${ink}" stroke-width="6"/><path d="M-10 -93Q0 -83 10 -93" fill="none" stroke="white" stroke-width="3"/>`
const titles=['La pêche de Malo','Les pois de Lili','Le jardin de Zélie']
const levels=['PS','MS','GS']
const palette=['#c9efef','#def1cf','#fff1c8']
function scene(t,content){
 const water=t===0
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 400" style="display:block;width:100%;border-radius:24px"><rect width="660" height="400" rx="24" fill="${palette[t]}"/>${water?repeat(15,i=>`<path d="M${20+(i*137)%595} ${29+i*24}q13 8 26 0t26 0" fill="none" stroke="white" opacity=".8" stroke-linecap="round" stroke-width="5"/>`):repeat(32,i=>dot(19+(i*147)%620,20+i*11,i%4+2,'#ffffffaa'))}
 <path d="M0 310Q55 380 175 377T450 370Q600 355 660 315V376Q660 400 636 400H24Q0 400 0 376" fill="${water?'#78cecc':'#acce81'}"/>
 ${[0,660].map((x,i)=>`<g transform="translate(${x} 393) scale(${i?-1:1} 1)"><path d="M20 0Q5 -180 24 -230Q52 -158 31 -55Q54 -143 89 -147L42 -38Q116 -102 142 -73Q63 -40 44 0" fill="#42977b"/><path d="M42 0Q61 -110 82 -114L60 -39Q115 -63 151 -28Q101 -42 80 0" fill="#7fb756"/>${water?oval(91,-14,68,17,'#528f63')+group(95,-41,.53,blossom(0)):t===2?'':group(66,-51,.64,blossom(i))}</g>`).join('')}
 ${content}</svg>`
}
const nums=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix']
const spots=[[-46,-35],[-65,23],[-44,79]]
const gsSpots=[[-47,-51],[-72,-8],[-36,22],[-71,59],[-40,89],[-87,23]]
const gsRounds=[[5,2],[6,4],[7,3],[8,3]]
const fruits=['rose avec un point','blanche avec une croix','violette avec un triangle']
function model(t,l,r,seed=0){
 const n=[[1,2,3,2],[3,4,5,4],[4,6,7,5]][l][r]
 const count=[4,6,8][l], cols=l+2
 const advanced=l===2
 const [total,left]=advanced?gsRounds[r]:[0,[[1,2,1,3],[2,3,1,2]][l][r]]
 const needed=advanced?total-left:left
 const motif=[[0,1],[0,0,1],[0,2,1]][l].map(x=>(x+r+seed)%3)
 const sequence=Array.from({length:8},(_,i)=>motif[i%motif.length])
 const gap=[1,2,2][l]
 const prompt=[`Touche ${nums[n]} poisson${n>1?'s':''} dans la mare.`,l===2?`Ajoute des pois pour en avoir ${nums[total]} en tout.`:'Mets autant de pois sur l’aile vide que sur l’autre.', 'Touche les fleurs pour continuer la suite.'][t]
 return {round:r,n,count,cols,left,needed,total,advanced,sequence,gap,prompt}
}
function draw(t,m,picks,paper=false){
 let {count,cols,left,sequence,gap}=m
 if(!t)return scene(t,repeat(count,i=>{
 const x=108+(i%cols)*444/(cols-1),y=100+Math.floor(i/cols)*143+((i*37+m.round*17)%43)
 const art=group(6,0,1.06,fish((i+m.round)%3))+(picks.includes(i)?group(-39,-30,1,dot(0,0,22,'#15584e')+`<text y="10" text-anchor="middle" fill="white" font-size="29" font-weight="bold">${picks.indexOf(i)+1}</text>`):'')
 return group(x,y,1,(picks.includes(i)?dot(0,0,61,'#fff9c9')+`<circle r="60" fill="none" stroke="#146457" stroke-width="6" stroke-dasharray="10 5"/>`:'')+art)
 }))
 if(t===1){
 const coords=m.advanced?gsSpots:spots
 const radius=m.advanced?13:20
 const lhs=repeat(left,i=>dot(...coords[i],radius,ink))
 const rhs=repeat(coords.length,i=>{
 const [x,y]=coords[i]
 if(picks.includes(i))return dot(-x,y,radius,ink)
 return paper||m.advanced?'':`<circle cx="${-x}" cy="${y}" r="21" fill="none" stroke="white" stroke-width="3" stroke-dasharray="4 5"/>`
 })
 return scene(t,group(330,206,1.26,lady+lhs+rhs))
 }
 return scene(t,`<path d="M80 154Q90 62 256 73T567 90Q660 187 546 250" fill="none" stroke="#a58044" stroke-width="4" stroke-dasharray="6 12"/>`+group(87,92,1.05,bee)+repeat(8,i=>{
 const code=i<8-gap?sequence[i]:picks[i-8+gap]
 return group(52+79*i,183+i%2*60,.73,`<path d="M0 0Q-17 74 0 142M-6 101Q-56 104 -48 60Q-10 73 -6 101M-6 119Q19 68 45 89Q41 120 -6 119" stroke="#478459" stroke-width="7" fill="#79b85b"/>`+(code===undefined?`<circle r="49" fill="white" stroke="#8e734d" stroke-width="3" stroke-dasharray="6 7"/>`:blossom(code)))
 }))
}
function paper(t,l,r,key=false){
 const m=model(t,l,r)
 const prompt=r?[`Cette fois, entoure ${m.n} poissons. Puis compte ceux qui restent.`,l===2?`Complète cette coccinelle pour obtenir ${m.total} pois en tout.`:'À toi de compléter la seconde aile. Vérifie les deux côtés.', 'Continue la suite dans les cercles en pointillés.'][t]:[`Entoure ${m.n} poisson${m.n>1?'s':''} dans la mare.`,l===2?`Dessine les pois manquants pour en avoir ${m.total} en tout.`:'Dessine autant de pois sur l’aile vide que sur l’autre.', 'Dessine le signe qui manque dans chaque cercle vide.'][t]
 return `<article><b>${r===0?'1':'2'}</b> ${prompt}${draw(t,m,key?(t===2?m.sequence.slice(-m.gap):Array.from({length:t===0?m.n:m.needed},(_,i)=>i)):[],true)}</article>`
}
if(garden){
 let level=Math.max(0,levels.indexOf(location.hash.slice(1).split('-')[0])),t=Number(location.hash.slice(1).split('-')[1])||0
 if(![0,1,2].includes(t))t=0
 let r=0,picks=[],done=false,seed=0,spoken=false
 const q=s=>garden.querySelector(s)
 function say(msg){if(window.speechSynthesis){speechSynthesis.cancel();const v=new SpeechSynthesisUtterance(msg);v.lang='fr-FR';v.rate=.88;speechSynthesis.speak(v)}}
 function start(){
 garden.innerHTML=`<div class="meadow-tabs">${levels.map((x,i)=>`<button data-l="${i}" aria-pressed="${level===i}">${x}</button>`).join('')}</div>
 <div class="meadow-tabs">${['Poissons','Coccinelle','Fleurs'].map((x,i)=>`<button data-t="${i}" aria-pressed="${t===i}">${x}</button>`).join('')}</div>
 <section class=" meadow-game"><div class="meadow-caption"><strong>${titles[t]}</strong><span>${r+1} / 4</span></div>
 <div class="steps" aria-hidden="true">${repeat(4,i=>`<i class="${i<r?'passed':i===r?'now':''}"></i>`)}</div>
 <p class="task"></p><div class="field"></div><div class="tools"></div><p role="status"></p><div class="meadow-tabs"><button data-a="hear">Écouter</button><button data-a="undo">Annuler</button><button data-a="check">Vérifier</button></div><button data-a="help">Un indice</button></section>
 <details class="adult-tools"><summary>Espace adulte · imprimer le carnet</summary><div class="meadow-tabs"><a href="../carnet-${levels[level]}.pdf#page=${t+1}">Carnet ${levels[level]} · couleur</a><a href="../carnet-${levels[level]}-eco.pdf#page=${t+1}">Noir et blanc</a><a href="../carnet-${levels[level]}-reponses.pdf#page=${t+1}">Corrigé</a></div></details>`
 q('.task').textContent=model(t,level,r,seed).prompt
 if(!window.speechSynthesis)q('[data-a=hear]').hidden=true
 paint()
 if(spoken)say(q('.task').textContent)
 }
 function paint(){
 const m=model(t,level,r,seed)
 const hit=(i,x,y,label)=>`<button class="hit" style="left:${x/6.6}%;top:${y/4}%" data-i="${i}" aria-label="${label} ${i+1}" aria-pressed="${picks.includes(i)}"></button>`
 q('.field').innerHTML=draw(t,m,picks)+(done?'':t===0?repeat(m.count,i=>hit(i,108+(i%m.cols)*444/(m.cols-1),100+Math.floor(i/m.cols)*143+((i*37+m.round*17)%43),'Poisson')):t===1&&!m.advanced?repeat(3,i=>hit(i,330-spots[i][0]*1.26,206+spots[i][1]*1.26,'Pois')):'')
 q('.tools').innerHTML=t===2&&!done?repeat(3,i=>`<button data-i="${i}" aria-label="Fleur ${fruits[i]}"><svg viewBox="-54 -54 108 108" width="50" height="50">${blossom(i)}</svg></button>`):t===1&&m.advanced&&!done?'<button data-a="add">Ajouter un pois</button>':''
 q('[data-a=undo]').disabled=!picks.length||done
 q('[role=status]').textContent=t===2?'':(t===0?'Poissons entourés · ':'Pois ajoutés · ')+picks.length
 }
 garden.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if('l'in d||'t'in d){level=Number(d.l??level);t=Number(d.t??t);history.replaceState(null,'','#'+levels[level]+'-'+t);r=0;done=false;picks=[];start();return}
 const m=model(t,level,r,seed)
 const status=msg=>{q('[role=status]').textContent=msg;if(spoken)say(msg)}
 if(d.a==='help'){status(t===0?'Compte chaque poisson une seule fois.':t===1?(level===2?`Prends ${nums[m.total]} jetons. Mets de côté un jeton pour chaque pois déjà dessiné. Compte ceux qui restent.`:'Un pois à droite pour chaque pois à gauche.'):'Répète ces signes. '+m.sequence.slice(0,level===0?2:3).map(i=>['point','croix','triangle'][i]).join(', ')+'.');return}
 if(d.a==='hear'){spoken=true;say(done?q('[role=status]').textContent:q('.task').textContent);return}
 if(done){if(++r===4){r=0;seed++;t=(t+1)%3;history.replaceState(null,'','#'+levels[level]+'-'+t)}picks=[];done=false;start();q('[data-a=hear]').focus({preventScroll:true});return}
 if(d.a==='undo'){picks.pop();paint();if(q('[data-a=undo]').disabled)q('[data-a=add]')?.focus();return}
 if(d.a==='add'){
 if(picks.length===gsSpots.length)return status('L’aile est pleine. Utilise Annuler pour retirer un pois.')
 picks.push(picks.length);paint();q('[data-a=add]').focus({preventScroll:true});return
 }
 if('i'in d){
 const i=+d.i
 if(t===2&&picks.length===m.gap)return status('Utilise Annuler pour changer la dernière fleur.')
 if(t!==2&&picks.includes(i))picks.splice(picks.indexOf(i),1);else picks.push(i)
 paint();q('[data-i="'+i+'"]')?.focus({preventScroll:true});return
 }
 const n=t===0?m.n:t===1?m.needed:m.gap
 if(picks.length!==n)return status(picks.length>n?(t===1&&m.advanced?'Il y en a trop. Utilise Annuler pour retirer un pois.':'Il y en a trop. Touche un élément pour le retirer.'):t===2?'Il reste des fleurs à placer.':t===1&&level===2?'Compte les deux ailes. Il en manque encore.':'Il en manque encore. Compte doucement.')
 if(t===2&&picks.some((v,i)=>v!==m.sequence[8-n+i]))return status('Écoute le début. '+m.sequence.slice(0,level===0?2:3).map(i=>fruits[i]).join(', ')+'. Reprends le même ordre.')
 done=true;paint();q('[data-a=help]').hidden=true;q('.steps .now').className='passed';q('[data-a=check]').textContent=r===3?'Changer de jeu':'Continuer'
 status((r===3?'Quatre défis réussis ! ':'Bravo ! ')+[`Tu as trouvé ${nums[n]} poisson${n>1?'s':''}.`,`${m.left} et ${n}, ça fait ${n+m.left}.`,'La suite est complète.'][t])
 }
 start()
}
