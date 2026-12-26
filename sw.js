/* Guarda o app para abrir sem internet e busca a versão nova sempre que houver rede.
   Os caches começam com "estudos-" porque outros apps dividem o mesmo endereço (yurisb-lab.github.io). */
const CACHE='estudos-app-1',FONTES='estudos-fontes-1',LIVROS='estudos-bibliotecas-1',LEIS='estudos-leis-1';
const FSRS='https://cdn.jsdelivr.net/npm/ts-fsrs@6.0.1/dist/index.umd.js';
const PDFJS='https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/';
const CASCA=['./','manifest.json','edital.json','leis/indice.json','leis/conteudo.json','leis/quadro.json','leis/redacao.json','icones/icone-192.png','icones/icone-512.png'];
const RAIZ=new URL('./',self.location).href;

self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(CASCA.map(u=>new Request(u,{cache:'reload'})));
  /* sem a biblioteca o app abre do mesmo jeito; ela entra no cache quando der */
  await caches.open(LIVROS).then(async l=>await l.match(FSRS)||await l.add(new Request(FSRS,{mode:'cors',credentials:'omit'}))).catch(()=>{});
  await self.skipWaiting();
})()));

self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('estudos-')&&k!==CACHE&&k!==FONTES&&k!==LIVROS&&k!==LEIS)await caches.delete(k);
  await self.clients.claim();
})()));

/* baixa a página, compara com a guardada e diz se mudou */
async function buscaPagina(){
  const r=await fetch(RAIZ,{cache:'no-cache'});
  if(!r.ok)throw new Error('resposta '+r.status);
  const c=await caches.open(CACHE),velha=await c.match(RAIZ),nova=await r.clone().text();
  const mudou=!velha||await velha.text()!==nova;
  if(mudou)await c.put(RAIZ,r.clone());
  return{r,mudou};
}
async function avisa(id){
  for(const cl of await self.clients.matchAll({type:'window'}))if(!id||cl.id===id)cl.postMessage('versao-nova');
}

self.addEventListener('message',e=>{
  if(e.data==='verificar')e.waitUntil(buscaPagina().then(x=>x.mudou&&avisa()).catch(()=>{}));
});

self.addEventListener('fetch',e=>{
  const req=e.request,u=new URL(req.url);
  if(req.method!=='GET')return;
  if(req.mode==='navigate'&&(u.origin+u.pathname===RAIZ||u.href.split(/[?#]/)[0]===RAIZ+'index.html')){
    e.respondWith((async()=>{
      const guardada=await caches.match(RAIZ,{cacheName:CACHE});
      const rede=buscaPagina();let usouGuardada=false;
      e.waitUntil(rede.then(x=>x.mudou&&usouGuardada&&avisa(e.resultingClientId)).catch(()=>{}));
      if(!guardada)return(await rede).r;
      /* internet lenta: depois de 2,5 s abre a versão guardada e troca quando a nova chegar */
      const r=await Promise.race([rede.then(x=>x.r).catch(()=>null),new Promise(ok=>setTimeout(ok,2500,null))]);
      if(r)return r;
      usouGuardada=true;return guardada;
    })());
    return;
  }
  /* texto de lei: o endereço traz a versão (?v=), então a cópia guardada nunca fica velha */
  if(u.href.startsWith(RAIZ+'leis/')&&u.searchParams.has('v')){
    e.respondWith((async()=>{
      const c=await caches.open(LEIS),g=await c.match(u.href);if(g)return g;
      try{const r=await fetch(req);
        if(r.ok){await c.put(u.href,r.clone());for(const k of await c.keys())if(k.url!==u.href&&new URL(k.url).pathname===u.pathname)await c.delete(k)}
        return r}
      catch(err){const v=await c.match(u.href,{ignoreSearch:true});if(v)return v;throw err}
    })());
    return;
  }
  if(u.href.startsWith(RAIZ)){
    e.respondWith((async()=>{
      const c=await caches.open(CACHE);
      try{const r=await fetch(req);if(r.ok&&CASCA.some(p=>new URL(p,RAIZ).href===u.href))await c.put(u.href,r.clone());return r}
      catch(err){const g=await c.match(u.href);if(g)return g;throw err}
    })());
    return;
  }
  if(u.href===FSRS||u.href.startsWith(PDFJS)){
    e.respondWith((async()=>{
      const c=await caches.open(LIVROS),g=await c.match(u.href);if(g)return g;
      const r=await fetch(req);if(r.ok)await c.put(u.href,r.clone());return r;
    })());
    return;
  }
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith((async()=>{
      const c=await caches.open(FONTES),g=await c.match(req);if(g)return g;
      const r=await fetch(req);if(r.ok||r.type==='opaque')await c.put(req,r.clone());return r;
    })());
  }
});
