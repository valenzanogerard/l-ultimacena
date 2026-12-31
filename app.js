const roles = [
  {name:"Sovrano dell’Ultima Ora",id:"sovrano",text:"Sei il capo segreto degli Araldi. Coordina le loro scelte e resta nascosto tra gli invitati."},
  {name:"Araldo",id:"araldi",text:"Servi il Sovrano e collabora con gli altri Araldi. Proteggi la sua identità e agisci senza farti scoprire."},
  {name:"Veggente",id:"veggenti",text:"Puoi interrogare il Narratore sull’appartenenza di un giocatore alla fazione degli Araldi. Il Sovrano appare buono, i Fanatici appaiono Araldi. Rivelare apertamente di essere un Veggente comporta la morte."},
  {name:"Punto Fisso nel Tempo",id:"punti",text:"Sei un’ancora della linea temporale. Conosci il nome di un solo altro Punto Fisso. Cerca di riconoscere gli alleati e coordinare le scelte senza esporti."},
  {name:"Difensore del Tempo / Caronte",id:"difensore",text:"Quando vieni eliminato puoi portare con te un altro personaggio. Comunica subito la scelta in privato al Narratore."},
  {name:"Agente del Tempo",id:"agenti",text:"Sei un operativo segreto della linea temporale. Quando vieni eliminato puoi indicare una persona da mandare al ballottaggio."},
  {name:"Giullare Cosmico",id:"giullare",text:"Vinci individualmente se vieni esiliato durante la votazione del gruppo. La partita continua per gli altri. Fatti sospettare senza rendere evidente il tuo obiettivo."},
  {name:"Fanatico della Fine",id:"fanatici",text:"Non temi la fine della linea temporale. La stai aspettando. Ai Veggenti appari come Araldo. Non conosci le identità di Sovrano e Araldi. Semina dubbi e confondi le indagini."},
  {name:"Cittadino del Tempo",id:"cittadini",text:"Sei uno degli invitati chiamati a difendere gli universi. Osserva, discuti, ricorda gesti e alleanze e vota con lucidità. Non hai un potere speciale permanente."}
];
const app = document.querySelector("#app");
const key = "multiverso-demo-v1";
const stored = JSON.parse(localStorage.getItem(key)||"{}");
let state = {announcement:stored.announcement||"",texts:stored.texts||{}};
let selectedRole = 0;
const save = () => {localStorage.setItem(key,JSON.stringify(state));};
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function home(){
  return `<section class="hero ceremony-hero">
    <div class="hero-content">
      <div class="eyebrow">31 dicembre · Edizione di Capodanno</div>
      <h1>Multiverso della Follia<em>L’Ultima Cena</em></h1>
      <p>Ventitré ospiti. Una tavola fuori dal tempo. Tra brindisi, alleanze e tradimenti, la linea temporale attende il suo verdetto.</p>
      <div class="actions"><a class="primary" href="#story">Scopri la storia <span>→</span></a><a class="outline" href="#rules">Regole base</a></div>
    </div>
    <figure class="banquet-frame"><img src="assets/copertina.webp" alt="Gli ospiti di ogni epoca riuniti alla tavola del Multiverso"><figcaption>✧ &nbsp; L’Ultima Cena · Tavola del Multiverso &nbsp; ✧</figcaption></figure>
  </section>
  <section class="section guide-section">
    <div class="section-head"><div><div class="eyebrow">Prima di sedersi a tavola</div><h2>La guida alla serata</h2></div></div>
    <div class="guide-grid">
      <a class="box guide-link" href="#story"><span class="guide-symbol">✧</span><div><h3>La storia</h3><p>Il Divoratore delle Ere e il destino della linea temporale.</p></div><span class="arrow">↗</span></a>
      <a class="box guide-link" href="#rules"><span class="guide-symbol">⚖</span><div><h3>Regole base</h3><p>Le indicazioni essenziali per partecipare.</p></div><span class="arrow">↗</span></a>
      <a class="box guide-link" href="#profile"><span class="guide-symbol">♜</span><div><h3>Ruoli</h3><p>Esplora la galleria dei personaggi.</p></div><span class="arrow">↗</span></a>
    </div>
  </section>`;
}
function story(){
  return `<section class="page reading"><a class="back" href="#home">← Home</a><div class="eyebrow">Ambientazione</div><h2>La storia</h2><p class="sub">Multiverso della Follia · L’Ultima Cena</p><img class="story-cover" src="assets/copertina.webp" alt="Gli ospiti alla tavola del Multiverso"><article class="box prose"><h3>Il Divoratore delle Ere</h3><p>Le linee temporali stanno collassando. Civiltà intere scompaiono, il passato si riscrive e il futuro smette di esistere. Un’entità ancestrale, il Divoratore delle Ere, si nutre del tempo e vuole consumare ogni universo.</p><p>Per completare la propria opera ha convocato a una cena straordinaria eroi, sovrani, condottieri, scienziati e creature leggendarie di ogni epoca.</p><p>Tra gli invitati si nascondono i suoi servitori, gli Araldi della Fine. Possono assumere volti, ricordi e identità altrui. Il loro compito è eliminare gli ospiti senza essere scoperti.</p><p>Gli invitati dovranno osservare, discutere e riconoscere chi minaccia la linea temporale. Il destino degli universi è nelle mani di chi siede a tavola.</p></article><div class="actions"><a class="primary" href="#rules">Leggi le regole base →</a></div></section>`;
}
function rulesPage(){
  return `<section class="page reading"><a class="back" href="#home">← Home</a><div class="eyebrow">Guida per i partecipanti</div><h2>Regole base</h2><p class="sub">Le informazioni essenziali per iniziare.</p><article class="box prose"><ol><li><strong>Conosci il tuo ruolo.</strong> Leggi la scheda personale e conserva per te le informazioni riservate.</li><li><strong>Osserva e confrontati.</strong> Gli Araldi cercano di eliminare gli invitati senza farsi scoprire. Gli altri devono smascherare il Sovrano e gli Araldi. Parlate e osservate durante la cena.</li><li><strong>Segui il Narratore.</strong> Segui le indicazioni dei Master durante la serata.</li><li><strong>Vota per l’esilio.</strong> Prima votano i vivi. Il Consiglio dell’Oltre esprime poi i propri voti. I 2–3 più votati vanno al ballottaggio finale, riservato ai vivi.</li><li><strong>Se vieni eliminato.</strong> Continui a partecipare come Consiglio dell’Oltre. Il Consiglio ha un voto di base, due dalla terza morte, tre dalla sesta e quattro dalla nona.</li></ol><p>Rispetta sempre i limiti e le preferenze degli altri partecipanti, soprattutto nelle interazioni fisiche.</p></article></section>`;
}
function profile(){
  return `<section class="page"><div class="eyebrow">L’Ultima Cena · Galleria</div><h2>Ruoli</h2><p class="sub">Seleziona un’illustrazione per leggere la descrizione del ruolo.</p>
  <div class="role-gallery full-role-gallery">${roles.map((r,i)=>`<button class="gallery-card" data-card="${i}" aria-label="Ingrandisci la carta di ${esc(r.name)}"><img src="assets/role-art-${r.id}.webp" alt="Carta di ${esc(r.name)}" loading="lazy"><span class="gallery-caption"><span><small>Scheda 0${i+1}</small><strong>${esc(r.name)}</strong></span><span class="arrow" aria-hidden="true">↗</span></span></button>`).join("")}</div></section>`;
}
function showRoleCard(i){
  selectedCard=i;
  const r=roles[i], dialog=document.querySelector("#role-dialog");
  document.querySelector("#role-dialog-title").textContent=r.name;
  const image=document.querySelector("#role-dialog-image");
  image.src="assets/role-art-"+r.id+".webp";
  image.alt="Illustrazione di "+r.name;
  document.querySelector("#role-dialog-text").textContent=state.texts[r.id]??r.text;
  if(!dialog.open)dialog.showModal();
}
let selectedCard=0;
function master(){
  return `<section class="page"><div class="eyebrow">Console Master · anteprima</div><h2>Gestione della serata</h2><p class="sub">Gestisci gli annunci e i testi delle schede.</p><div class="notice">Le modifiche di questa demo sono salvate solo in questo browser.</div>
  <div class="box"><h3>Annuncio pubblico</h3><form id="display-form"><div class="controls"><input id="announcement" aria-label="Annuncio pubblico" placeholder="Annuncio pubblico" value="${esc(state.announcement)}" style="width:min(100%,520px)"><button class="primary">Salva annuncio</button><a class="outline" href="#display">Apri schermo</a></div><p id="saved" role="status"></p></form></div>
  <div class="box"><h3>Testi dei ruoli</h3><form id="role-form"><div class="controls"><label for="edit-role">Ruolo</label><select id="edit-role">${roles.map((r,i)=>`<option value="${i}">${esc(r.name)}</option>`).join("")}</select></div><textarea id="role-text" aria-label="Descrizione del ruolo" rows="5">${esc(state.texts[roles[0].id]??roles[0].text)}</textarea><div class="controls"><button class="primary">Salva scheda</button><a class="outline" href="#profile">Galleria ruoli</a></div><p id="role-saved" role="status"></p></form></div></section>`;
}
function display(){
  return `<section class="page"><div class="section-head"><div><div class="eyebrow">Vista proiettore</div><h2>Schermo pubblico</h2></div><button class="outline" id="fullscreen">Schermo intero</button></div><div class="display-view"><div class="number">Multiverso della Follia</div><h3>L’Ultima Cena</h3><p>${esc(state.announcement||"In attesa di un annuncio del Narratore.")}</p></div></section>`;
}
function render(){
  const current=location.hash.slice(1)||"home";
  app.innerHTML=current==="story"?story():current==="rules"?rulesPage():current==="profile"?profile():current==="master"?master():current==="display"?display():home();
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===current));
  if(current==="master"){
    document.querySelector("#display-form").onsubmit=e=>{e.preventDefault();state.announcement=document.querySelector("#announcement").value;save();document.querySelector("#saved").textContent="Annuncio salvato.";};
    const select=document.querySelector("#edit-role"),text=document.querySelector("#role-text");
    select.onchange=()=>{const r=roles[Number(select.value)];text.value=state.texts[r.id]??r.text;};
    document.querySelector("#role-form").onsubmit=e=>{e.preventDefault();state.texts[roles[Number(select.value)].id]=text.value;save();document.querySelector("#role-saved").textContent="Scheda salvata.";};
  }
  if(current==="display")document.querySelector("#fullscreen").onclick=()=>document.documentElement.requestFullscreen?.();
}
document.addEventListener("click",e=>{
  const card=e.target.closest("[data-card]");if(card)showRoleCard(Number(card.dataset.card));
  const b=e.target.closest("[data-role]");if(b){selectedRole=Number(b.dataset.role);render();}
});
const roleDialog=document.querySelector("#role-dialog");
document.querySelector("#close-role").onclick=()=>roleDialog.close();
document.querySelector("#previous-role").onclick=()=>showRoleCard((selectedCard+roles.length-1)%roles.length);
document.querySelector("#next-role").onclick=()=>showRoleCard((selectedCard+1)%roles.length);
roleDialog.addEventListener("click",e=>{if(e.target===roleDialog){const r=roleDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)roleDialog.close();}});
window.addEventListener("hashchange",()=>{render();window.scrollTo(0,0);});
window.addEventListener("storage",e=>{if(e.key===key&&e.newValue){state={...state,...JSON.parse(e.newValue)};if(!location.hash.startsWith("#master"))render();}});
render();
