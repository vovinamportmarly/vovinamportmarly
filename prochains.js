/* Affiche les événements de evenements.js (4 sur l’accueil sans filtres, tous avec filtres sur la page calendrier) */
(function(){
    var box=document.getElementById('prochains'), tous=window.EVENEMENTS||[];
    var d=new Date(), auj=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
    var ev=tous.filter(function(e){return e.fin>=auj;}).sort(function(a,b){return a.debut<b.debut?-1:1;});
    if(!ev.length) return;
    var NOMS={FFK:'FFK',Ligue:'Ligue IDF',Yvelines:'Yvelines',CHL:'CHL France'};
    var MOIS=['janv.','févr.','mars','avril','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
    var liste=box.querySelector('.pe-liste'), filtres=box.querySelector('.pe-filtres');
    var org='', TOUT=box.hasAttribute('data-tout'), MAX=TOUT?Infinity:4;
    function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n;}
    function dessiner(){
      var l=ev.filter(function(e){return !org||e.org===org;});
      liste.textContent='';
      l.slice(0,MAX).forEach(function(e){
        var li=el('li'), a=e.debut.split('-'), b=e.fin.split('-');
        var date=el('div','pe-date');
        date.appendChild(el('b','',e.debut===e.fin?String(+a[2]):(+a[2])+'–'+(+b[2])));
        var mois=el('span','',MOIS[+a[1]-1]); mois.appendChild(el('i','',' '+a[0])); date.appendChild(mois);
        var logo=el('img','pe-logo'); // Ligue et Yvelines : comités de la FFK
        logo.src=e.org==='CHL'?'logo-chl-france.webp':'logo-ffk-mini.webp';
        logo.alt=''; logo.loading='lazy';
        var c=el('div','pe-corps');
        c.appendChild(el('span','pe-org',NOMS[e.org]+' · '+e.type));
        c.appendChild(el('span','pe-titre',e.titre));
        var lieu=el('span','pe-lieu'), court=e.lieu.indexOf('Voir ')===0?'':e.lieu;
        lieu.appendChild(el('span','pe-org-m',NOMS[e.org]+(court?' · ':'')));
        lieu.appendChild(el('span',court?'':'pe-voir',e.lieu));
        c.appendChild(lieu);
        var lien=el('a','pe-lien','Voir'); var chv=el('i','chv chv-i'); lien.appendChild(chv); lien.href=e.lien; lien.target='_blank'; lien.rel='noopener';
        lien.setAttribute('aria-label','Voir la page officielle : '+e.titre);
        li.appendChild(date); li.appendChild(c); li.appendChild(logo); li.appendChild(lien); liste.appendChild(li);
      });
      [].forEach.call(filtres.children,function(x){x.setAttribute('aria-pressed',String(x.dataset.org===org));});
    }
    if(!TOUT) filtres.style.display='none';
    else [''].concat(Object.keys(NOMS)).forEach(function(k){
      var x=el('button','',k?NOMS[k]:'Tous'); x.type='button'; x.dataset.org=k;
      x.onclick=function(){org=k;dessiner();};
      filtres.appendChild(x);
    });
        var m=(window.EVENEMENTS_MAJ||'').split('-');
    if(m.length===3) box.querySelector('.pe-maj').textContent='Mis à jour le '+(+m[2])+' '+['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'][+m[1]-1]+' '+m[0]+'. Dates susceptibles d’évoluer : vérifiez la page officielle.';
    box.hidden=false; dessiner();
  })();
