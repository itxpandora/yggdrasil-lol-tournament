// Arma la página del player según ?p=<id> (ej: jugador.html?p=jorge). El theme (geng/kc) lo setea el <head>.
const TEAMS = { a: { name: 'YGG A', page: 'ygg-a.html' }, b: { name: 'YGG B', page: 'ygg-b.html' } };
const pid = new URLSearchParams(location.search).get('p');
const p = PLAYERS[pid];
const T = TEAMS[p ? p.team : 'a'];
document.getElementById('back').href = T.page;
document.getElementById('foot').textContent = `Torneo de servidores de Discord. ${T.name} representa a YGGDRASIL.`;
const app = document.getElementById('app');
if (!p) {
  app.innerHTML = `<main><h2>No encontramos a ese player</h2><a class="switch" href="${T.page}">Volver al roster</a></main>`;
} else {
  document.title = `${p.name} · ${T.name}`;
  const art = c => `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${c.id}_0.jpg`;
  const tags = c => (c.otp || c.note) ? `<div class="tags">${c.otp ? '<span class="otp" title="One trick pony">OTP</span>' : ''}${c.note ? `<span class="note">${c.note}</span>` : ''}</div>` : '';
  app.innerHTML = `
  <header class="hero player-hero">
    <div class="photo big" data-img="assets/players/${pid}" data-ph="${p.name[0]}" data-alt="${p.name}"></div>
    <div>
      <span class="role">${p.role}</span>
      <h1>${p.name}</h1>
      <p class="tag">${p.riot}#${p.tag || 'YGG'}</p>
      <a class="btn" href="${LOG(p)}" target="_blank" rel="noopener">Ver perfil en League of Graphs</a>
    </div>
  </header>
  <main>
    <h2>Campeones insignia</h2>
    <section class="champs">
      ${p.champs.map(c => `
      <article class="champ">
        ${tags(c)}
        <img src="${art(c)}" alt="" loading="lazy" onerror="this.remove()">
        <h3>${c.n}</h3>
      </article>`).join('')}
    </section>
  </main>`;
}
