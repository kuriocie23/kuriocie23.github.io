/* The browser/printer PDF path is not reliable for every colouring worksheet.
 * Export the visible SVG as a high-resolution, self-contained A4 PDF instead.
 * Other worksheet types keep their existing exporters. No external dependencies. */
(function () {
  'use strict';
  var busy = false;
  var IMAGE_W = 1588, IMAGE_H = 2246;
  function root() { return document.getElementById('worksheet-generator-root'); }
  function type() { var e = document.getElementById('gen-type'); return (e && e.value) || (root() && root().dataset.type) || ''; }
  function status(text) { var e = document.getElementById('pdf-status'); if (e) e.textContent = text; }
  function activeStep() { return document.querySelector('[data-series-btn][aria-pressed=true]'); }
  function filename() {
    var s = document.getElementById('gen-section');
    var section = ((s && s.value) || (root() && root().dataset.section) || 'MS').toLowerCase();
    var label = document.querySelector('#ws-svg-container svg');
    var slug = (root() && root().dataset.slug) || (label && label.getAttribute('aria-label')) || 'coloriage-code';
    return 'petits-pas-' + section + '-' + slug.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  }
  function asDataURL(blob) { return new Promise(function (resolve,reject) { var reader = new FileReader(); reader.onload = function(){resolve(reader.result);}; reader.onerror=reject; reader.readAsDataURL(blob); }); }
  async function inlineImages(svg) {
    for (var image of Array.from(svg.querySelectorAll('image'))) {
      var href = image.getAttribute('href') || image.getAttributeNS('http://www.w3.org/1999/xlink','href');
      if (!href || href.indexOf('data:') === 0) continue;
      var url = new URL(href,location.href);
      if (url.origin !== location.origin) throw Error('Image non locale');
      var response=await fetch(url.href); if(!response.ok) throw Error('Image indisponible');
      var data=await asDataURL(await response.blob());
      image.setAttribute('href',data);
      if(image.hasAttributeNS('http://www.w3.org/1999/xlink','href'))image.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',data);
    }
  }
  async function raster(svg) {
    if (!svg) throw Error('Fiche absente');
    // Clone the exact visible worksheet; keep its labels, outlines, correction and palette.
    var clone = svg.cloneNode(true);
    clone.setAttribute('width','794'); clone.setAttribute('height','1123');
    await inlineImages(clone);
    var blob=new Blob([new XMLSerializer().serializeToString(clone)],{type:'image/svg+xml;charset=utf-8'});
    var url=URL.createObjectURL(blob);
    try {
      var img=await new Promise(function(resolve,reject){var image=new Image();image.onload=function(){resolve(image);};image.onerror=reject;image.src=url;});
      var canvas=document.createElement('canvas');canvas.width=IMAGE_W;canvas.height=IMAGE_H;
      var ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,IMAGE_W,IMAGE_H);ctx.drawImage(img,0,0,IMAGE_W,IMAGE_H);
      return canvas.toDataURL('image/jpeg',.94);
    } finally { URL.revokeObjectURL(url); }
  }
  function pdf(images) {
    var encoder=new TextEncoder(), chunks=[], offsets=[0], length=0;
    function bytes(b){chunks.push(b); length+=b.length;}
    function add(s){bytes(encoder.encode(s));}
    function mark(){offsets.push(length);}
    add('%PDF-1.4\n'); mark();add('1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n');
    var pages=images.map(function(_,i){return (3+3*i)+' 0 R';});
    mark();add('2 0 obj << /Type /Pages /Kids ['+pages.join(' ')+'] /Count '+images.length+' >> endobj\n');
    images.forEach(function(data,i){
      var n=3+3*i, raw=atob(data.split(',')[1]), jpg=new Uint8Array(raw.length);
      for(var j=0;j<raw.length;j++)jpg[j]=raw.charCodeAt(j);
      mark();add(n+' 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >> endobj\n');
      mark();add((n+1)+' 0 obj << /Type /XObject /Subtype /Image /Width '+IMAGE_W+' /Height '+IMAGE_H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >> stream\n');bytes(jpg);add('\nendstream endobj\n');
      var content='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q\n';
      mark();add((n+2)+' 0 obj << /Length '+content.length+' >> stream\n'+content+'endstream endobj\n');
    });
    var xref=length,count=offsets.length;
    add('xref\n0 '+count+'\n0000000000 65535 f \n');
    for(var i=1;i<count;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n');
    add('trailer << /Size '+count+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF');
    return new Blob(chunks,{type:'application/pdf'});
  }
  function save(blob,name){var a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},2000);}
  async function settle(){await new Promise(function(r){setTimeout(r,140);});if(window.PPMEnhance)window.PPMEnhance.enhanceAll(false);}
  async function exportPDF(series){
    if(busy)return;
    busy=true;
    var active=activeStep(),step=active&&active.getAttribute('data-series-btn'),images=[],name=filename(),error=false;
    status('Préparation du PDF A4…');
    try {
      if(series){
        var buttons=Array.from(document.querySelectorAll('[data-series-btn]'));
        if(buttons.length!==4)throw Error('Série incomplète');
        for(var button of buttons){button.click();await settle();images.push(await raster(document.querySelector('#ws-svg-container svg')));}
        name+='-serie-4-fiches.pdf';
      } else {
        images.push(await raster(document.querySelector('#ws-svg-container svg')));
        var answerToggle=document.getElementById('chk-answer-key');
        if(answerToggle&&answerToggle.checked)images.push(await raster(document.querySelector('#ws-answer-svg svg')));
        name+=(step?'-fiche-'+step:'')+'.pdf';
      }
      save(pdf(images),name);
    } catch(e){error=true;console.error('Export PDF coloriage :', e);}
    finally {if(series&&active){active.click();await settle();}busy=false;status(error?'Le PDF n’a pas pu être créé. Réessayez.':'PDF téléchargé ! Ouvrez-le pour l’imprimer.');}
  }
  // Capture before the original handler, only for the affected exercise family.
  document.addEventListener('click',function(e){
    var btn=e.target.closest&&e.target.closest('#btn-download-pdf,#btn-download-pack');
    if(!btn||type()!=='t11-coloriage-code')return;
    e.preventDefault();e.stopImmediatePropagation();exportPDF(btn.id==='btn-download-pack');
  },true);
})();
