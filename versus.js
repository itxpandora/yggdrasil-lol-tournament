// Arma los 5 enfrentamientos por línea: GENG (YGG A) a la izquierda, KC (YGG B) a la derecha.
const ROLES = ['TOP', 'JG', 'MID', 'ADC', 'SUPP'];

// Íconos de línea oficiales del cliente de LoL (CommunityDragon). Si uno no carga, queda solo el texto de la línea.
const POS = 'https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-clash/global/default/assets/images/position-selector/positions/';
const POS_FILE = { TOP: 'top', JG: 'jungle', MID: 'middle', ADC: 'bottom', SUPP: 'utility' };

// Badges de rango oficiales: los "mini crests" del cliente de LoL (CommunityDragon espeja los archivos del juego).
const CDN = 'https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-mini-crests/';
// [texto que escribís en `rank` (español o inglés, sin espacios ni tildes), nombre del archivo]
const TIERS = [['granmaestro', 'grandmaster'], ['grandmaster', 'grandmaster'], ['granmaster', 'grandmaster'],
  ['maestro', 'master'], ['master', 'master'], ['aspirante', 'challenger'], ['retador', 'challenger'], ['challenger', 'challenger'],
  ['diamante', 'diamond'], ['diamond', 'diamond'], ['esmeralda', 'emerald'], ['emerald', 'emerald'],
  ['platino', 'platinum'], ['platinum', 'platinum'], ['oro', 'gold'], ['gold', 'gold'],
  ['plata', 'silver'], ['silver', 'silver'], ['bronce', 'bronze'], ['bronze', 'bronze'], ['hierro', 'iron'], ['iron', 'iron']];

const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '');

function badge(rank) {
  const r = norm(rank || '');
  const t = TIERS.find(([k]) => r.startsWith(k));
  return `<div class="bd">${t ? `<img src="${CDN}${t[1]}.svg" alt="${rank}" onerror="this.remove()">` : ''}</div>`;
}

const find = (team, role) => {
  const [id, p] = Object.entries(PLAYERS).find(([, p]) => p.team === team && p.role === role);
  return { id, p };
};
const pic = (x, s) => `<a class="photo-link p${s}" href="jugador.html?p=${x.id}" title="Ver campeones de ${x.p.name}" aria-label="Ver campeones de ${x.p.name}">
  <div class="pic" data-img="assets/players/${x.id}" data-ph="${x.p.name[0]}" data-alt="${x.p.name}"></div></a>`;
const side = (x, s) => `<div class="side ${s}">${badge(x.p.rank)}
  <div class="txt"><b>${x.p.name}</b><span>${x.p.rank || 'Sin rango'}</span></div>${pic(x, s)}</div>`;

document.getElementById('lines').innerHTML = ROLES.map(role => `
  <div class="line">${side(find('a', role), 'a')}
    <div class="role-cell"><div class="ri"><img src="${POS}icon-position-${POS_FILE[role]}.png" alt="${role}" onerror="this.remove()"><span>${role}</span></div></div>
    ${side(find('b', role), 'b')}
  </div>`).join('');
