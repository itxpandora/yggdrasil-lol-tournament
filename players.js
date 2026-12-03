// Datos de los dos teams. `team`: 'a' | 'b'. `tag`: tag de la cuenta (por defecto YGG).
// rank: 'Esmeralda II · 45 LP' (tier + división; español o inglés). Vacío = badge gris con "?".
// Champs: `n` = nombre visible, `id` = nombre del champ en Data Dragon (Riot), `otp` = tag OTP, `note` = tag extra.
const LOG = p => `https://www.leagueofgraphs.com/summoner/las/${p.riot}-${p.tag || 'YGG'}`;
const PLAYERS = {
  // ---- YGG A ----
  jorge: { team: 'a', name: 'Jorge', role: 'TOP', rank: 'Esmeralda', riot: 'GeorgeMyte', champs: [
    { n: 'Aatrox', id: 'Aatrox', otp: true }, { n: 'Ornn', id: 'Ornn' }, { n: 'Zac', id: 'Zac' } ] },
  benja: { team: 'a', name: 'Benja', role: 'JG', rank: 'Challenger', riot: 'GetRektSai', champs: [
    { n: "Rek'Sai", id: 'RekSai', otp: true }, { n: 'Wukong', id: 'MonkeyKing' }, { n: "Bel'Veth", id: 'Belveth' } ] },
  soria: { team: 'a', name: 'Soria', role: 'MID', rank: 'Diamante', riot: 'Shirox', champs: [
    { n: 'Katarina', id: 'Katarina', otp: true }, { n: 'Ryze', id: 'Ryze' }, { n: 'Ahri', id: 'Ahri' } ] },
  mato: { team: 'a', name: 'Mato', role: 'ADC', rank: 'Grandmaster', riot: 'Mato', champs: [
    { n: 'Twitch', id: 'Twitch' }, { n: 'Sivir', id: 'Sivir' }, { n: 'Jinx', id: 'Jinx' } ] },
  manu: { team: 'a', name: 'Manu', role: 'SUPP', rank: 'Oro', riot: 'Pandora', champs: [
    { n: 'Milio', id: 'Milio' }, { n: 'Lulu', id: 'Lulu' }, { n: 'Yuumi', id: 'Yuumi' } ] },
  // ---- YGG B ----
  juan: { team: 'b', name: 'Juan', role: 'TOP', rank: 'Master', riot: 'ElJoan', tag: 'LAS', champs: [
    { n: 'Riven', id: 'Riven' }, { n: 'Vayne', id: 'Vayne' }, { n: 'Gangplank', id: 'Gangplank' } ] },
  mateo: { team: 'b', name: 'Mateo', role: 'JG', rank: 'Esmeralda', riot: 'papadepchero', champs: [
    { n: 'Pantheon', id: 'Pantheon' }, { n: 'Sion', id: 'Sion' }, { n: 'Maokai', id: 'Maokai' } ] },
  martin: { team: 'b', name: 'Martin', role: 'MID', rank: 'Esmeralda', riot: '4444', champs: [
    { n: 'Jhin', id: 'Jhin', otp: true, note: 'Off-lane' }, { n: 'Ahri', id: 'Ahri' },
    { n: 'Anivia', id: 'Anivia' }, { n: 'Xerath', id: 'Xerath' } ] },
  joaco: { team: 'b', name: 'Joaco', role: 'ADC', rank: 'Oro', riot: 'Kaiv', champs: [
    { n: 'Samira', id: 'Samira', otp: true }, { n: 'Yunara', id: 'Yunara' }, { n: 'Caitlyn', id: 'Caitlyn' } ] },
  alex: { team: 'b', name: 'Alex', role: 'SUPP', rank: 'Master', riot: 'AleSze', champs: [
    { n: 'Pyke', id: 'Pyke' }, { n: 'Leona', id: 'Leona' }, { n: 'Janna', id: 'Janna' } ] },
};
