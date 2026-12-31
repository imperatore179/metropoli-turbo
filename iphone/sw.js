/* Tiene sul telefono la pagina dell'app. Il gioco (gioco.html) lo salva index.html dopo averne controllato la firma: qui si legge soltanto. */
const G='gioco',P='pagina-1',FILE=['./','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(P).then(c=>c.addAll(FILE)))});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('pagina-')&&k!==P)await caches.delete(k);await clients.claim()})()));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),base=new URL('./',location).href;if(r.method!=='GET'||!u.href.startsWith(base))return;
  const n=u.href.slice(base.length).split(/[?#]/)[0];
  if(n==='gioco.html'){e.respondWith(caches.open(G).then(c=>c.match('gioco.html')).then(x=>x||new Response('Gioco non ancora scaricato',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})));return}
  /* prima la rete, così l'app resta aggiornata; senza rete, o se ci mette più di 4 secondi, la copia salvata */
  const k=n===''||n==='index.html'?'./':n;if(!FILE.includes(k))return;
  e.respondWith((async()=>{const c=await caches.open(P),rete=fetch(r).then(x=>{if(x.ok)c.put(k,x.clone());return x}),v=await c.match(k);if(!v)return rete;
    rete.catch(()=>{});return Promise.race([rete.catch(()=>v),new Promise(f=>setTimeout(()=>f(v),4000))])})())});
