// Retrato de quien habla, encima del panel
let bk=null;
function retrato(k,ex){bk=k&&k!='tolk'&&k!='mis'?{k,ex,t:performance.now()}:null;const b=$('busto');b.hidden=!bk;if(bk){coloca();pintaBusto(1)}}
function coloca(){const b=$('busto'),t=$('talk');if(!bk)return;const alto=innerHeight-t.offsetHeight-14-(innerHeight<700?64:120),h=Math.min(innerWidth<340?130:172,alto);b.hidden=h<78||t.hidden;t.classList.toggle('conbusto',!b.hidden);if(b.hidden)return;const z=h/78;b.style.width=72*z+'px';b.style.height=78*z+'px';const R=t.getBoundingClientRect();const px=(me.x-camX)*Z/dpr;b.style.left=(px<R.left+72*z+22&&px>0?R.right-72*z-10:R.left+10)+'px';b.style.top=R.top-78*z+3+'px'}
let ultB='';function pintaBusto(ya){if(!bk||$('busto').hidden)return;const t=performance.now(),boca=t<hablando?Math.floor(t/130)%2:0,ojos=!still&&(t-bk.t)%3400>3260?1:0,id=bk.k+bk.ex+boca+ojos;if(!ya&&id==ultB)return;ultB=id;const c=$('busto').getContext('2d');c.clearRect(0,0,72,78);c.drawImage(busto(bk.k,bk.ex,boca,ojos),0,0)}
addEventListener('resize',()=>setTimeout(coloca,50));
