/* gerado por scripts/build-web.sh — não editar */
(function () {
/* demo-gas.js — simulador mínimo do Apps Script no navegador, para o modo demonstração.
 * O build junta este arquivo + o código real do servidor (src/shared, src/app) + demo-seed.js em demo.js.
 * Tudo fica na memória do aparelho: nada é enviado para o servidor de verdade. */

/* ---------- SHA-256 (o Apps Script tem; o navegador só tem assíncrono) */
function sha256Bytes_(str) {
  const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  const bytes = Array.from(new TextEncoder().encode(str));
  const l = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
  let h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const r = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < bytes.length; o += 64) {
    const w = [];
    for (let i = 0; i < 16; i++) w[i] = (bytes[o + i * 4] << 24) | (bytes[o + i * 4 + 1] << 16) | (bytes[o + i * 4 + 2] << 8) | bytes[o + i * 4 + 3];
    for (let i = 16; i < 64; i++) {
      const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (hh + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h = [h[0] + a, h[1] + b, h[2] + c, h[3] + d, h[4] + e, h[5] + f, h[6] + g, h[7] + hh].map(x => x | 0);
  }
  const out = [];
  h.forEach(x => { for (let i = 3; i >= 0; i--) { const v = (x >>> (i * 8)) & 255; out.push(v > 127 ? v - 256 : v); } });
  return out;
}

/* ---------- planilha em memória */
const DEMO_EMAIL_ = 'ana@demo.app';
const encadeavel_ = () => { const p = new Proxy(function () { }, { get: (t, k) => (k === 'build' ? () => ({}) : () => p) }); return p; };

function criarAba_(nome) {
  const vals = [];
  const garante = (r, c) => { while (vals.length < r) vals.push([]); for (let i = 0; i < r; i++) while (vals[i].length < c) vals[i].push(''); };
  const ultima = () => { for (let i = vals.length - 1; i >= 0; i--) if (vals[i].some(v => v !== '' && v != null)) return i + 1; return 0; };
  const faixa = (r, c, nr, nc) => ({
    getValues: () => { garante(r + nr - 1, c + nc - 1); return vals.slice(r - 1, r - 1 + nr).map(l => l.slice(c - 1, c - 1 + nc)); },
    setValues(m) { garante(r + nr - 1, c + nc - 1); m.forEach((l, i) => l.forEach((v, j) => { vals[r - 1 + i][c - 1 + j] = v; })); return this; },
    getValue: () => { garante(r, c); return vals[r - 1][c - 1]; },
    setValue(v) { garante(r, c); vals[r - 1][c - 1] = v; return this; },
    clearContent() { garante(r + nr - 1, c + nc - 1); for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) vals[r - 1 + i][c - 1 + j] = ''; return this; },
    setFontWeight() { return this; }, setBackground() { return this; }, setFontColor() { return this; }, insertCheckboxes() { return this; }
  });
  const a1 = () => new Proxy({}, { get: (t, k) => () => a1() });
  return {
    getName: () => nome, getLastRow: ultima, getLastColumn: () => Math.max(0, ...vals.map(l => l.length)),
    getRange: (r, c, nr, nc) => (typeof r === 'string' ? a1() : faixa(r, c, nr || 1, nc || 1)),
    getDataRange: () => ({ getValues: () => vals.map(l => l.slice()) }),
    appendRow(row) { faixa(ultima() + 1, 1, 1, row.length).setValues([row]); },
    deleteRow(r) { vals.splice(r - 1, 1); },
    hideSheet() { }, setFrozenRows() { }, setColumnWidth() { }, setConditionalFormatRules() { }
  };
}

const PLANILHA_DEMO_ = (() => {
  const abas = [];
  const ss = {
    getId: () => 'demo', getUrl: () => '#planilha-de-demonstracao',
    getSheets: () => abas.slice(), getSheetByName: n => abas.find(a => a.getName() === n) || null,
    insertSheet(n) { const s = criarAba_(n); abas.push(s); return s; }, deleteSheet(s) { abas.splice(abas.indexOf(s), 1); },
    setActiveSheet() { }, moveActiveSheet() { }, setSpreadsheetTimeZone() { }, setSpreadsheetLocale() { }, addEditor() { }
  };
  return ss;
})();

const PROPS_DEMO_ = {}, CACHE_DEMO_ = {};
const SpreadsheetApp = {
  create: () => PLANILHA_DEMO_, openById: () => PLANILHA_DEMO_, flush() { },
  newDataValidation: encadeavel_, newConditionalFormatRule: encadeavel_
};
const Session = { getActiveUser: () => ({ getEmail: () => '' }), getEffectiveUser: () => ({ getEmail: () => DEMO_EMAIL_ }) };
const PropertiesService = {
  getScriptProperties: () => ({
    getProperty: k => (k in PROPS_DEMO_ ? PROPS_DEMO_[k] : null), setProperty: (k, v) => { PROPS_DEMO_[k] = String(v); },
    deleteProperty: k => { delete PROPS_DEMO_[k]; }, setProperties: o => Object.assign(PROPS_DEMO_, o), getProperties: () => PROPS_DEMO_
  })
};
const CacheService = {
  getScriptCache: () => ({ get: k => (k in CACHE_DEMO_ ? CACHE_DEMO_[k] : null), put: (k, v) => { CACHE_DEMO_[k] = String(v); }, remove: k => { delete CACHE_DEMO_[k]; } })
};
const LockService = { getScriptLock: () => ({ waitLock() { }, releaseLock() { } }) };
const Utilities = {
  formatDate: (d, tz, f) => f.replace('yyyy', d.getFullYear()).replace('MM', ('0' + (d.getMonth() + 1)).slice(-2)).replace('dd', ('0' + d.getDate()).slice(-2)),
  getUuid: () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36)),
  DigestAlgorithm: { SHA_256: 'sha256' },
  computeDigest: (alg, txt) => sha256Bytes_(String(txt)),
  base64Encode: b => btoa(String.fromCharCode.apply(null, b.map(x => x & 255)))
};
const ScriptApp = {
  getProjectTriggers: () => [], deleteTrigger() { }, newTrigger: encadeavel_,
  getScriptId: () => 'demo', getOAuthToken: () => '', getService: () => ({ getUrl: () => '' })
};
const MailApp = { sendEmail() { } };
const UrlFetchApp = { fetch() { throw new Error('Indisponível na demonstração.'); } };
const Logger = { log() { } };
const HtmlService = {};
const ContentService = { MimeType: { JSON: 'json' }, createTextOutput: t => ({ texto: t, setMimeType() { return this; } }) };

// ---- src/shared/Categorias.js
/**
 * Categorias.js — categorias padrão e regras para adivinhar categoria pelo nome.
 * Usado pelo setup(), pela importação da planilha antiga e pelo bot ("gastei 50 mercado").
 */

// Categoria | Tipo | Ícone | Cor | Limite mensal
const CATEGORIAS_PADRAO = [
  ['Salário', 'Receita', '💰', '#16a34a', ''],
  ['Renda extra', 'Receita', '✨', '#65a30d', ''],
  ['Casa', 'Despesa', '🏠', '#2563eb', ''],
  ['Contas', 'Despesa', '💡', '#0891b2', ''],
  ['Mercado', 'Despesa', '🛒', '#f59e0b', ''],
  ['Pet', 'Despesa', '🐶', '#eab308', ''],
  ['Cartão de crédito', 'Despesa', '💳', '#7c3aed', ''],
  ['Transporte', 'Despesa', '🚗', '#475569', ''],
  ['Saúde e esporte', 'Despesa', '🏐', '#059669', ''],
  ['Lazer', 'Despesa', '🎉', '#db2777', ''],
  ['Família', 'Despesa', '👪', '#ea580c', ''],
  ['Dia a dia', 'Despesa', '☕', '#a16207', ''],
  ['Compras', 'Despesa', '🛍️', '#9333ea', ''],
  ['Outros', 'Despesa', '📦', '#94a3b8', '']
];

// Caixinha | Ícone | Meta | Saldo inicial
const CAIXINHAS_PADRAO = [
  ['Reserva de segurança', '🛟', '', 0],
  ['Investimentos', '📈', '', 0],
  ['Viagem', '✈️', '', 0]
];

// a ordem importa: a primeira regra que casar vence (texto já normalizado: minúsculo, sem acento)
const REGRAS_CATEGORIA = [
  [/\bpet\b|racao|veterin/, 'Pet'],
  [/salario|\bplr\b|pro ?labore|\b13\b|ferias/, 'Salário'],
  [/vale refeicao|\bvr\b|reembolso|freela|extra|bonus|comiss|renda/, 'Renda extra'],
  [/cartao|visa|master|nubank|picpay|fatura/, 'Cartão de crédito'],
  [/condominio|habitacao|aluguel|casa praia|\baide\b|diarista|iptu|financiamento/, 'Casa'],
  [/\bluz\b|energia|\bgas\b|vivo|internet|\bagua\b|telefone|claro|\btim\b/, 'Contas'],
  [/mercado|supermerc|feira|padaria|acougue|hortifruti|carrefour|assai|atacad|pao de acucar|extra hiper|dia %|oba/, 'Mercado'],
  [/carro|seguro|combustivel|gasolina|posto|shell|ipiranga|uber|99 ?app|99pop|estacion|ipva|pedagio|sem parar|veloe/, 'Transporte'],
  [/volei|academia|personal|smartfit|convenio|farmacia|drogaria|droga ?raia|drogasil|pague menos|remedio|medic|dentista|plano de saude/, 'Saúde e esporte'],
  [/lazer|saida|viagem|\bbar\b|restaurante|lanchonete|ifood|rappi|mcdonald|burger|outback|starbucks|cinema|cinemark|amorcao|netflix|spotify|streaming|show/, 'Lazer'],
  [/\bmae\b|\bpai\b|familia/, 'Família'],
  [/uso diario|dia a dia/, 'Dia a dia'],
  [/iphone|panetone|brinde|presente|compra|roupa/, 'Compras']
];

/** Linhas que na verdade são "guardar dinheiro" (vão para uma caixinha). */
const REGRAS_CAIXINHA = [
  [/reserva/, 'Reserva de segurança'],
  [/investimento|\bcdb\b|tesouro|western|\bfif\b|poupanca/, 'Investimentos'],
  [/viagem/, null] // viagem é despesa de lazer, a menos que seja caixinha explícita
];

/** Nome livre -> categoria padrão (ou '' se nada casar). */
function categoriaPara_(nome, tipo) {
  const n = norm_(nome);
  // regras que a pessoa ensinou ("sempre que for Auto Posto, Combustível") vêm antes das padrão
  if (typeof regrasUsuario_ === 'function') {
    const r = regrasUsuario_().filter(x => x.texto && n.indexOf(x.texto) >= 0).sort((a, b) => b.texto.length - a.texto.length)[0];
    if (r && (!tipo || (tipo === 'Receita') === (r.tipo === 'Receita'))) return r.cat;
  }
  for (let i = 0; i < REGRAS_CATEGORIA.length; i++) {
    if (REGRAS_CATEGORIA[i][0].test(n)) {
      const cat = REGRAS_CATEGORIA[i][1];
      const ehRec = cat === 'Salário' || cat === 'Renda extra';
      if (!tipo || (tipo === 'Receita') === ehRec) return cat;
    }
  }
  return tipo === 'Receita' ? 'Renda extra' : 'Outros';
}

/** Nome livre -> caixinha (ou null se for despesa comum). */
function caixinhaPara_(nome) {
  const n = norm_(nome);
  for (let i = 0; i < REGRAS_CAIXINHA.length; i++) {
    if (REGRAS_CAIXINHA[i][0].test(n)) return REGRAS_CAIXINHA[i][1];
  }
  return null;
}

// ---- src/shared/Comprovante.js
/**
 * Comprovante.js — transforma o texto lido (OCR, no aparelho) de um comprovante de Pix/transferência
 * em um lançamento para conferir: { tipo, valor, nome, data, pix, desc, cat, pag }.
 *
 * Funciona com os formatos comuns dos bancos, ex.:
 *   "Pix enviado / R$ 25,50 / 17/12/2026 às 11:30 / Para / UBER DO BRASIL LTDA. / CNPJ ..."
 *   "Comprovante de transferência / 17 DEZ 2026 / Valor / R$ 1.250,00 / Destino / Nome / Padaria X"
 *   "Pix recebido / R$ 300,00 / Quem pagou / JOAO DA SILVA"
 */

const COMP_ROTULOS_SAIU = ['para', 'destino', 'destinatario', 'recebedor', 'favorecido', 'quem recebeu', 'nome do recebedor',
  'beneficiario', 'pago para', 'pago a', 'enviado para', 'transferido para', 'dados do recebedor', 'dados de quem recebeu'];
const COMP_ROTULOS_ENTROU = ['de', 'origem', 'pagador', 'quem pagou', 'quem enviou', 'remetente', 'enviado por', 'nome do pagador',
  'dados do pagador', 'dados de quem pagou'];
const COMP_NAO_NOME = /^(nome|cpf|cnpj|cpf\/cnpj|cpf \/ cnpj|instituicao|banco|agencia|conta|chave|chave pix|tipo|data|valor|id|e2e|autenticacao|documento|horario|hora|descricao|mensagem)\b/;
const COMP_MESES = { jan: 1, fev: 2, mar: 3, abr: 4, mai: 5, jun: 6, jul: 7, ago: 8, set: 9, out: 10, nov: 11, dez: 12 };

/** Data do comprovante em "yyyy-mm-dd" ('' se não achar). */
function dataComprovante_(t) {
  let m = t.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{2,4})\b/);
  if (m) return (m[3].length === 2 ? '20' + m[3] : m[3]) + '-' + pad2_(m[2]) + '-' + pad2_(m[1]);
  m = norm_(t).match(/\b(\d{1,2})\s*(?:de\s+)?(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-z]*\.?\s*(?:de\s+)?(\d{4})\b/);
  if (m) return m[3] + '-' + pad2_(COMP_MESES[m[2]]) + '-' + pad2_(m[1]);
  return '';
}

/** Limpa o nome: tira CPF/CNPJ mascarados, sufixos de empresa e pontuação; capitaliza se vier TUDO MAIÚSCULO. */
function nomeComprovante_(s) {
  s = String(s || '').replace(/\*{2,}.*$/, '').replace(/\b(?:cpf|cnpj)\b.*$/i, '')
    .replace(/[\s,.-]+\b(?:ltda|s\.?\s?\/?a\.?|me|eireli|epp|mei)\b\.?\s*$/i, '').replace(/[.,;:|-]+$/, '').replace(/\s+/g, ' ').trim();
  return s === s.toUpperCase() ? s.toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase()) : s;
}

function lerComprovante_(texto) {
  const linhas = String(texto || '').split(/\r?\n/).map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const tudo = linhas.join('\n'), n = norm_(tudo);
  const out = { tipo: TIPO.desp, valor: 0, nome: '', data: dataComprovante_(tudo), pix: /\bpix\b/.test(n) };

  // entrada ou saída
  if (/pix recebido|voce recebeu|transferencia recebida|comprovante de recebimento|recebido de|quem pagou|valor recebido/.test(n) &&
      !/pix enviado|voce enviou|voce pagou|transferencia enviada|quem recebeu/.test(n)) out.tipo = TIPO.rec;

  // valor: o que vem junto/abaixo de "Valor"; senão o primeiro R$ diferente de zero (ignora tarifa, saldo, limite)
  const reV = /R\$\s?(\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2})/;
  for (let i = 0; i < linhas.length && !out.valor; i++) {
    const nl = norm_(linhas[i]);
    if (/^valor\b/.test(nl) && !/tarifa/.test(nl)) {
      const m = linhas[i].match(reV) || (linhas[i + 1] || '').match(reV);
      if (m) out.valor = num_(m[1]);
    }
  }
  if (!out.valor) {
    for (let i = 0; i < linhas.length && !out.valor; i++) {
      if (/tarifa|saldo|limite|disponivel|juros|multa/.test(norm_(linhas[i]))) continue;
      const m = linhas[i].match(reV);
      if (m && num_(m[1]) > 0) out.valor = num_(m[1]);
    }
  }

  // nome: depois do rótulo ("Para", "Destino › Nome", "Quem pagou"…), na mesma linha ou nas seguintes
  const rotulos = out.tipo === TIPO.rec ? COMP_ROTULOS_ENTROU : COMP_ROTULOS_SAIU;
  for (let i = 0; i < linhas.length && !out.nome; i++) {
    const nl = norm_(linhas[i]).replace(/[:]/g, '').trim();
    const rot = rotulos.filter(r => nl === r || nl.indexOf(r + ' ') === 0)[0];
    if (!rot) continue;
    const resto = linhas[i].replace(/^[^:]*:\s*/, '').trim();
    const inline = nl !== rot && /:/.test(linhas[i]) && resto && !COMP_NAO_NOME.test(norm_(resto)) ? resto : '';
    if (inline) { out.nome = nomeComprovante_(inline); break; }
    if (nl !== rot) continue; // ex.: "Para pagamento..." não é rótulo
    for (let j = i + 1; j < Math.min(linhas.length, i + 4); j++) {
      const c = norm_(linhas[j]).replace(/:$/, '');
      if (COMP_NAO_NOME.test(c) || COMP_ROTULOS_SAIU.indexOf(c) >= 0 || COMP_ROTULOS_ENTROU.indexOf(c) >= 0) continue;
      if (/r\$|\d{3}/.test(c) || !/[a-z]{2}/.test(c)) continue;
      out.nome = nomeComprovante_(linhas[j]);
      break;
    }
  }

  const quem = out.nome || (out.tipo === TIPO.rec ? 'alguém' : 'alguém');
  out.desc = out.pix ? (out.tipo === TIPO.rec ? 'Pix de ' : 'Pix para ') + quem : (out.nome || (out.tipo === TIPO.rec ? 'Transferência recebida' : 'Transferência'));
  out.cat = categoriaPara_(out.nome || out.desc, out.tipo);
  out.pag = out.pix ? 'Pix' : 'Transferência';
  return out;
}

// ---- src/shared/Config.js
/**
 * Config.js — configuração lida das Propriedades do script.
 * Nenhum segredo nem dado pessoal fica no código (o repositório só tem código).
 *
 * Propriedades usadas:
 *   PLANILHA_ID         planilha do Orçamento Casa 2.0 (o setup() grava sozinho no projeto do app)
 *   ALLOWED_EMAILS      e-mails sempre liberados (além dos cadastrados na aba Pessoas)
 *   PLANILHA_ANTIGA     URL da planilha antiga, para importarHistorico()
 *   WA_TOKEN, WA_PHONE_NUMBER_ID, WA_VERIFY_TOKEN, WA_URL_SECRET, WA_PHONES, WA_API_VERSION
 */
const DEFAULTS = {
  ALLOWED_EMAILS: 'ana@demo.app,pedro@demo.app',
  WA_API_VERSION: 'v23.0',
  WA_VERIFY_TOKEN: 'orcamento-casa-verify'
};

function cfg_(k) {
  return SP_().getProperty(k) || DEFAULTS[k] || '';
}

// ---- src/shared/Dados.js
/**
 * Dados.js — modelo da planilha "Orçamento Casa 2.0" (fonte única para o app e o bot).
 *
 *  Lançamentos  1 linha por receita/despesa: ID | Data | Tipo | Descrição | Categoria | Valor | Quem |
 *               Pagamento | Status | Caixinha | Fixo | Parcela | Obs | Atualizado por | Atualizado em
 *  Fixos        cadastro de salários e contas que se repetem todo mês (ou parcelados)
 *               "Diária extra" = preço de 1 diária avulsa (ex.: creche R$ 460 + R$ 105 por pernoite):
 *               o lançamento do mês vale Valor + Diárias × Diária extra
 *  Categorias   nome, tipo, ícone, cor e limite mensal (orçamento)
 *  Caixinhas    reservas/metas: saldo = saldo inicial + guardado − resgatado
 *  Pessoas      quem usa (nome, e-mail, WhatsApp): o e-mail libera o acesso ao app
 *  Resumo       fórmulas por mês, para quem preferir olhar na planilha
 *  _Log         quem mudou o quê (oculta)
 *
 * Tipo: Receita | Despesa | Guardar (vai para caixinha) | Resgatar (sai da caixinha)
 * Status: Pago | Pendente  (para receitas o app mostra "Recebido")
 */
const ABA = { lanc: 'Lançamentos', fixos: 'Fixos', cat: 'Categorias', cx: 'Caixinhas', pes: 'Pessoas', resumo: 'Resumo', log: '_Log' };
const TIPO = { rec: 'Receita', desp: 'Despesa', guardar: 'Guardar', resgatar: 'Resgatar' };
const STATUS = { pago: 'Pago', pendente: 'Pendente' };
const CASA = 'Casa'; // "quem" para despesas da casa (conjuntas)

const COLS = {
  lanc: ['ID', 'Data', 'Tipo', 'Descrição', 'Categoria', 'Valor', 'Quem', 'Pagamento', 'Status', 'Caixinha', 'Fixo', 'Parcela', 'Obs', 'Atualizado por', 'Atualizado em', 'Diárias'],
  fixos: ['ID', 'Tipo', 'Descrição', 'Categoria', 'Valor', 'Dia', 'Quem', 'Pagamento', 'Caixinha', 'Início', 'Parcelas', 'Ativo', 'Diária extra'],
  cat: ['Categoria', 'Tipo', 'Ícone', 'Cor', 'Limite mensal', 'Dentro de'],
  cx: ['Caixinha', 'Ícone', 'Meta', 'Saldo inicial'],
  pes: ['Nome', 'E-mail', 'WhatsApp', 'Cor', 'Foto'],
  log: ['Quando', 'Quem', 'Origem', 'Ação', 'Tabela', 'ID', 'Descrição', 'Detalhe']
};
// nomes curtos dos campos, na mesma ordem das colunas
const CAMPOS = {
  lanc: ['id', 'data', 'tipo', 'desc', 'cat', 'valor', 'quem', 'pag', 'status', 'cx', 'fixo', 'parcela', 'obs', 'por', 'em', 'qtd'],
  fixos: ['id', 'tipo', 'desc', 'cat', 'valor', 'dia', 'quem', 'pag', 'cx', 'inicio', 'parcelas', 'ativo', 'diaria'],
  cat: ['nome', 'tipo', 'icone', 'cor', 'limite', 'pai'],
  cx: ['nome', 'icone', 'meta', 'inicial'],
  pes: ['nome', 'email', 'tel', 'cor', 'foto']
};

/* ------------------------------------------------------------------ acesso à planilha */

/* ---------------------------------------------------------------- desempenho
 * Cada execução do Apps Script começa do zero. Para não pagar várias vezes o mesmo custo:
 *  - SS_: a planilha é aberta uma vez por execução;
 *  - SP_(): as Propriedades do script são lidas de uma vez (getProperties) e servidas da memória;
 *  - linhas_(): o conteúdo das abas fica no CacheService (10 min) com a "versão dos dados";
 *    qualquer gravação troca a versão (dadosMudaram_), então ninguém lê dado velho depois de salvar.
 *    Dentro de comLock_ (gravações) a leitura é sempre direto da planilha.
 */
let SS_ = null, SP_MEMO_ = null, MEMO_ = {}, VER_DADOS_ = null, FRESCO_ = 0;
function ss_() {
  if (SS_) return SS_;
  const id = cfg_('PLANILHA_ID');
  if (!id) throw new Error('Planilha não configurada (PLANILHA_ID). Rode setup() no projeto do app.');
  return (SS_ = SpreadsheetApp.openById(id));
}
function SP_() {
  const real = PropertiesService.getScriptProperties();
  if (!SP_MEMO_) { try { SP_MEMO_ = real.getProperties() || {}; } catch (e) { SP_MEMO_ = {}; } }
  const m = SP_MEMO_;
  const api = {
    getProperty: k => (Object.prototype.hasOwnProperty.call(m, k) && m[k] != null ? m[k] : null),
    setProperty: (k, v) => { real.setProperty(k, v); m[k] = String(v); return api; },
    deleteProperty: k => { real.deleteProperty(k); delete m[k]; return api; },
    getProperties: () => Object.assign({}, m),
    getKeys: () => Object.keys(m),
    setProperties: (o, apagar) => { real.setProperties(o, apagar); if (apagar) Object.keys(m).forEach(k => { delete m[k]; }); Object.assign(m, o); return api; }
  };
  return api;
}
function verDados_() {
  if (VER_DADOS_ == null) VER_DADOS_ = SP_().getProperty('VER_DADOS') || '0';
  return VER_DADOS_;
}
/** Chame depois de gravar na planilha: invalida o cache das abas. */
function dadosMudaram_() {
  MEMO_ = {};
  VER_DADOS_ = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  try { SP_().setProperty('VER_DADOS', VER_DADOS_); } catch (e) { }
}
function cacheGet_(k) {
  try {
    const c = CacheService.getScriptCache(), meta = c.get(k);
    if (!meta) return null;
    let txt = '';
    for (let i = 0; i < +meta; i++) { const p = c.get(k + '#' + i); if (p == null) return null; txt += p; }
    return JSON.parse(txt, (kk, v) => (v && typeof v === 'object' && v.$d != null) ? new Date(v.$d) : v);
  } catch (e) { return null; }
}
function cachePut_(k, val) {
  try {
    const txt = JSON.stringify(val, function (kk, v) { const o = this[kk]; return Object.prototype.toString.call(o) === '[object Date]' ? { $d: o.getTime() } : v; });
    if (txt.length > 900000) return;
    const c = CacheService.getScriptCache(), n = Math.ceil(txt.length / 90000) || 1;
    for (let i = 0; i < n; i++) c.put(k + '#' + i, txt.slice(i * 90000, (i + 1) * 90000), 600);
    c.put(k, String(n), 600);
  } catch (e) { }
}

function aba_(nome) {
  const sh = ss_().getSheetByName(nome);
  if (!sh) throw new Error('Aba "' + nome + '" não existe. Rode setup().');
  return sh;
}

function linhas_(sh, ncols) { return lerAba_(sh.getName(), ncols, () => sh); }
/** Como linhas_, mas só abre a planilha se o conteúdo não estiver em memória/cache. abrir() devolve a aba. */
function lerAba_(nome, ncols, abrir) {
  const ler = () => { const sh = abrir(), n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, ncols).getValues(); };
  if (FRESCO_) return ler();
  const k = nome + ':' + ncols;
  if (MEMO_[k]) return MEMO_[k].map(r => r.slice());
  const ck = 'LN:' + verDados_() + ':' + k;
  let v = cacheGet_(ck);
  if (!v) { v = ler(); cachePut_(ck, v); }
  MEMO_[k] = v;
  return v.map(r => r.slice());
}

function novoId_(prefixo) {
  return (prefixo || '') + Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 6);
}

/* ------------------------------------------------------------------ normalização */

function tipoNorm_(t) {
  const n = norm_(t);
  if (/^(receita|entrada|renda|ganho)/.test(n)) return TIPO.rec;
  if (/^(guardar|guardado|aporte|reserva)/.test(n)) return TIPO.guardar;
  if (/^(resgatar|resgate|retirada)/.test(n)) return TIPO.resgatar;
  return TIPO.desp;
}

function statusNorm_(s) {
  const n = norm_(s);
  return (n === 'pago' || n === 'paga' || n === 'recebido' || n === 'ok' || s === true) ? 'pago' : 'pendente';
}

function simNao_(v) {
  if (v === '' || v == null) return true;
  return !(v === false || /^(nao|false|n|0)$/.test(norm_(v)));
}

/** Lê todas as tabelas como objetos. */
function lerBase_() {
  const ler = (tab) => lerAba_(ABA[tab], COLS[tab].length, () => aba_(ABA[tab])).map((r, i) => {
    const o = { row: i + 2 };
    CAMPOS[tab].forEach((k, j) => { o[k] = r[j]; });
    return o;
  });
  const lanc = ler('lanc').filter(l => l.id || l.desc || l.valor).map(l => {
    l.data = paraData_(l.data);
    l.chave = l.data ? chaveMes_(l.data) : '';
    l.tipo = tipoNorm_(l.tipo);
    l.valor = num_(l.valor);
    l.status = statusNorm_(l.status);
    ['id', 'desc', 'cat', 'quem', 'pag', 'cx', 'fixo', 'parcela', 'obs', 'por'].forEach(k => { l[k] = String(l[k] == null ? '' : l[k]).trim(); });
    l.em = paraData_(l.em) || (l.em && typeof l.em.getTime === 'function' ? l.em : null);
    l.qtd = (l.qtd === '' || l.qtd == null) ? null : Math.max(0, parseInt(l.qtd, 10) || 0); // só lançamentos por diária
    return l;
  }).filter(l => l.chave);
  const fixos = ler('fixos').filter(f => f.id && f.desc).map(f => {
    f.util = /util/.test(norm_(f.dia)); // "3 útil" = 3º dia útil
    f.tipo = tipoNorm_(f.tipo); f.valor = num_(f.valor); f.dia = Math.min(31, Math.max(1, parseInt(f.dia, 10) || 1));
    f.inicio = chaveDe_(f.inicio); f.parcelas = +f.parcelas || 0; f.ativo = simNao_(f.ativo);
    f.diaria = Math.abs(num_(f.diaria)); // preço da diária extra (0 = não tem)
    ['id', 'desc', 'cat', 'quem', 'pag', 'cx'].forEach(k => { f[k] = String(f[k] == null ? '' : f[k]).trim(); });
    return f;
  });
  const cat = ler('cat').filter(c => String(c.nome).trim()).map(c => {
    c.nome = String(c.nome).trim(); c.tipo = tipoNorm_(c.tipo) === TIPO.rec ? TIPO.rec : TIPO.desp;
    c.limite = num_(c.limite); c.icone = String(c.icone || '•'); c.cor = String(c.cor || '#94a3b8');
    c.pai = String(c.pai || '').trim(); if (norm_(c.pai) === norm_(c.nome)) c.pai = '';
    return c;
  });
  // subcategoria só vale se o pai existe e é de primeiro nível; ordena pai seguido dos filhos
  const topo = {}; cat.forEach(c => { if (!c.pai) topo[norm_(c.nome)] = c.nome; });
  cat.forEach(c => { c.pai = c.pai && topo[norm_(c.pai)] ? topo[norm_(c.pai)] : ''; });
  const ordCat = []; cat.filter(c => !c.pai).forEach(p => { ordCat.push(p); cat.filter(c => c.pai === p.nome).forEach(c => ordCat.push(c)); });
  cat.length = 0; ordCat.forEach(c => cat.push(c));
  const cx = ler('cx').filter(c => String(c.nome).trim()).map(c => {
    c.nome = String(c.nome).trim(); c.meta = num_(c.meta); c.inicial = num_(c.inicial); c.icone = String(c.icone || '🐷');
    return c;
  });
  const pes = ler('pes').filter(p => String(p.nome).trim()).map(p => {
    p.nome = String(p.nome).trim(); p.email = String(p.email || '').trim().toLowerCase();
    p.emails = p.email.split(/[,;\s]+/).filter(String); // pode ter mais de um (ex.: pessoal e trabalho)
    p.tel = String(p.tel || '').trim(); p.cor = String(p.cor || '#16a34a');
    p.foto = /^data:image\/(jpeg|png|webp);base64,/.test(String(p.foto)) ? String(p.foto) : '';
    return p;
  });
  return { lanc: lanc, fixos: fixos, cat: cat, cx: cx, pes: pes };
}

/* ------------------------------------------------------------------ grupos de lançamento */
// conta   = contas do mês (fixos, faturas de cartão, histórico importado)
// cartao  = compras no cartão (Apple Pay, notificação do banco, ou pagamento com nome de cartão)
// avulso  = outros gastos (Pix, dinheiro…)   ·   receita   ·   caixinha
const RE_CARTAO = /cart[aã]o|cr[eé]dito|visa|master|\belo\b|amex|nubank|ita[uú]|btg|uniclass|\binter\b|\bc6\b|santander|bradesco|final \d{4}|apple pay|carteira/i;

function grupoLanc_(l) {
  if (l.tipo === TIPO.rec) return 'receita';
  if (l.tipo === TIPO.guardar || l.tipo === TIPO.resgatar) return 'caixinha';
  if (l.fixo || l.cat === 'Cartão de crédito' || norm_(l.por) === 'importacao') return 'conta';
  // contas cadastradas (aba Contas) mandam: pagamento reconhecido como cartão = compra no cartão
  if (typeof CONTAS_CACHE_ !== 'undefined' && CONTAS_CACHE_ && l.pag) {
    const c = contaDoPag_(l.pag, CONTAS_CACHE_);
    if (c) return c.tipo === 'Cartão de crédito' ? 'cartao' : 'avulso';
  }
  if (RE_CARTAO.test(String(l.pag || ''))) return 'cartao';
  return 'avulso';
}

/* ------------------------------------------------------------------ cálculos (puros) */

function soma_(arr) { return arr.reduce((s, l) => s + l.valor, 0); }
function r2_(n) { return Math.round(n * 100) / 100; }

/** Totais de um mês + quebra por categoria e por pessoa. */
function resumoMes_(base, chave) {
  const ls = base.lanc.filter(l => l.chave === chave);
  const de = (tipo, st) => ls.filter(l => l.tipo === tipo && (!st || l.status === st));
  const receitas = soma_(de(TIPO.rec)), despesas = soma_(de(TIPO.desp));
  const guardado = soma_(de(TIPO.guardar)) - soma_(de(TIPO.resgatar));
  const recebido = soma_(de(TIPO.rec, 'pago')), pago = soma_(de(TIPO.desp, 'pago'));
  const guardadoPago = soma_(de(TIPO.guardar, 'pago')) - soma_(de(TIPO.resgatar, 'pago'));

  const mapaCat = {};
  base.cat.forEach(c => { mapaCat[c.nome] = c; });
  const porCat = {};
  de(TIPO.desp).forEach(l => {
    const sub = l.cat || 'Outros', nome = catTopo_(base, sub);
    if (!porCat[nome]) {
      const c = mapaCat[nome] || {};
      porCat[nome] = { nome: nome, icone: c.icone || '📦', cor: c.cor || '#94a3b8', limite: c.limite || 0, valor: 0, pago: 0, subs: [] };
    }
    porCat[nome].valor += l.valor;
    if (l.status === 'pago') porCat[nome].pago += l.valor;
    if (sub !== nome) {
      let s = porCat[nome].subs.find(x => x.nome === sub);
      if (!s) porCat[nome].subs.push(s = { nome: sub, icone: (mapaCat[sub] || {}).icone || '•', valor: 0 });
      s.valor = r2_(s.valor + l.valor);
    }
  });
  Object.keys(porCat).forEach(k => porCat[k].subs.sort((a, b) => b.valor - a.valor));
  // categorias com limite aparecem mesmo sem gasto (para o planejamento)
  base.cat.filter(c => c.tipo === TIPO.desp && c.limite && !c.pai && !porCat[c.nome]).forEach(c => {
    porCat[c.nome] = { nome: c.nome, icone: c.icone, cor: c.cor, limite: c.limite, valor: 0, pago: 0, subs: [] };
  });

  const porQuem = {};
  ls.forEach(l => {
    const q = l.quem || CASA;
    porQuem[q] = porQuem[q] || { nome: q, receitas: 0, despesas: 0 };
    if (l.tipo === TIPO.rec) porQuem[q].receitas += l.valor;
    if (l.tipo === TIPO.desp) porQuem[q].despesas += l.valor;
  });

  return {
    chave: chave,
    receitas: r2_(receitas), despesas: r2_(despesas), guardado: r2_(guardado),
    saldo: r2_(receitas - despesas - guardado),
    recebido: r2_(recebido), pago: r2_(pago),
    realizado: r2_(recebido - pago - guardadoPago),
    aReceber: r2_(receitas - recebido), aPagar: r2_(despesas - pago),
    porCategoria: Object.keys(porCat).map(k => porCat[k]).sort((a, b) => b.valor - a.valor || b.limite - a.limite),
    porQuem: Object.keys(porQuem).map(k => porQuem[k])
  };
}

/** Saldo de cada caixinha (só conta o que está Pago). */
/** Categoria de primeiro nível (a própria, ou o pai se for subcategoria). */
function catTopo_(base, nome) {
  const c = base.cat.find(x => x.nome === nome) || base.cat.find(x => norm_(x.nome) === norm_(nome));
  return c ? (c.pai || c.nome) : nome;
}

function caixinhas_(base) {
  return base.cx.map(c => {
    const mov = base.lanc.filter(l => l.cx && norm_(l.cx) === norm_(c.nome) && l.status === 'pago');
    const saldo = c.inicial + soma_(mov.filter(l => l.tipo === TIPO.guardar)) - soma_(mov.filter(l => l.tipo === TIPO.resgatar));
    return { nome: c.nome, icone: c.icone, meta: c.meta, inicial: c.inicial, saldo: r2_(saldo),
      pct: c.meta ? Math.min(100, Math.round(saldo / c.meta * 100)) : 0 };
  });
}

function mesesComDados_(base) {
  const m = {};
  base.lanc.forEach(l => { m[l.chave] = 1; });
  return Object.keys(m).sort();
}

/** Receitas x despesas dos últimos n meses até `chave`. */
function serie_(base, chave, n) {
  const out = [];
  let k = chave;
  for (let i = 0; i < (n || 6); i++) {
    const ls = base.lanc.filter(l => l.chave === k);
    out.unshift({ chave: k, receitas: r2_(soma_(ls.filter(l => l.tipo === TIPO.rec))), despesas: r2_(soma_(ls.filter(l => l.tipo === TIPO.desp))) });
    k = mesAnterior_(k);
  }
  return out;
}

/** Em que parcela o fixo está no mês (1..N), 0 se não vale no mês. Sem parcelas = todo mês a partir do início. */
function parcelaNoMes_(f, chave) {
  if (f.inicio && chave < f.inicio) return 0;
  if (!f.parcelas) return 1;
  const idx = difMeses_(f.inicio || chave, chave) + 1;
  return idx >= 1 && idx <= f.parcelas ? idx : 0;
}

/** n-ésimo dia útil (seg–sex, sem feriados) do mês "2026-12" -> número do dia. */
function diaUtil_(chave, n) {
  const y = +chave.slice(0, 4), m = +chave.slice(5, 7) - 1, ult = new Date(y, m + 1, 0).getDate();
  let cont = 0;
  for (let d = 1; d <= ult; d++) {
    const w = new Date(y, m, d).getDay();
    if (w !== 0 && w !== 6 && ++cont === n) return d;
  }
  return ult;
}

/** Dia do lançamento de um fixo no mês. */
function diaDoFixo_(f, chave) {
  const ult = new Date(+chave.slice(0, 4), +chave.slice(5, 7), 0).getDate();
  return f.util ? diaUtil_(chave, f.dia) : Math.min(f.dia, ult);
}

/* ------------------------------------------------------------------ escrita */

function comLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  SP_MEMO_ = null; VER_DADOS_ = null; MEMO_ = {};   // dentro da trava: tudo fresco
  FRESCO_++;
  try { return fn(); } finally { FRESCO_--; dadosMudaram_(); lock.releaseLock(); }
}

function log_(quem, origem, acao, tabela, id, desc, detalhe) {
  try {
    aba_(ABA.log).appendRow([new Date(), quem, origem, acao, tabela, id, desc, detalhe == null ? '' : String(detalhe).slice(0, 300)]);
  } catch (e) { console.warn('log: ' + e); }
}

function linhaDe_(tab, o) { return CAMPOS[tab].map(k => (o[k] == null ? '' : o[k])); }

/** Insere ou atualiza uma linha pela 1ª coluna (ID ou nome). */
function gravar_(tab, o, chaveCol) {
  FRESCO_++;
  try {
  const sh = aba_(ABA[tab]);
  const ncol = COLS[tab].length;
  const k = chaveCol || CAMPOS[tab][0];
  const atual = linhas_(sh, ncol);
  const idx = CAMPOS[tab].indexOf(k);
  let row = -1;
  if (o[k] !== '' && o[k] != null) {
    for (let i = 0; i < atual.length; i++) if (norm_(atual[i][idx]) === norm_(o[k])) { row = i + 2; break; }
  }
  if (row > 0) sh.getRange(row, 1, 1, ncol).setValues([linhaDe_(tab, o)]);
  else sh.getRange(sh.getLastRow() + 1, 1, 1, ncol).setValues([linhaDe_(tab, o)]);
  return row > 0 ? 'editado' : 'criado';
  } finally { FRESCO_--; dadosMudaram_(); }
}

function apagarLinha_(tab, valorChave) {
  FRESCO_++;
  try {
  const sh = aba_(ABA[tab]);
  const atual = linhas_(sh, 1);
  for (let i = atual.length - 1; i >= 0; i--) {
    if (norm_(atual[i][0]) === norm_(valorChave)) { sh.deleteRow(i + 2); return true; }
  }
  return false;
  } finally { FRESCO_--; dadosMudaram_(); }
}

/** Normaliza o que vem do app/bot para gravar em Lançamentos. */
function lancParaLinha_(o, quem) {
  const tipo = tipoNorm_(o.tipo);
  const valor = Math.abs(num_(o.valor));
  const qtd = (o.qtd === '' || o.qtd == null) ? '' : Math.max(0, parseInt(o.qtd, 10) || 0);
  if (!valor) throw new Error('Informe o valor.');
  const desc = String(o.desc || '').trim() || (o.cat || o.cx || tipo);
  const data = paraData_(o.data) || (/^\d{4}-\d{2}-\d{2}$/.test(String(o.data)) ? dataIso_(o.data) : new Date());
  const ehCx = tipo === TIPO.guardar || tipo === TIPO.resgatar;
  return {
    id: o.id || novoId_('L'), data: data, tipo: tipo, desc: desc,
    cat: ehCx ? '' : (o.cat || categoriaPara_(desc, tipo)), valor: valor,
    quem: o.quem || CASA, pag: o.pag || '', status: statusNorm_(o.status) === 'pago' ? STATUS.pago : STATUS.pendente,
    cx: ehCx ? (o.cx || 'Reserva de segurança') : '', fixo: o.fixo || '', parcela: o.parcela || '', obs: o.obs || '',
    por: quem, em: new Date(), qtd: qtd
  };
}

/** Cria/edita um lançamento. Se o.repetir, cria também o Fixo (e liga os dois). */
function salvarLanc_(o, quem, origem) {
  return comLock_(() => {
    const l = lancParaLinha_(o, quem);
    if (o.repetir && !l.fixo) {
      const ch = chaveMes_(l.data);
      const f = {
        id: novoId_('F'), tipo: l.tipo, desc: l.desc, cat: l.cat, valor: l.valor, dia: l.data.getDate(),
        quem: l.quem, pag: l.pag, cx: l.cx, inicio: dataDoMes_(ch), parcelas: +o.parcelas || '', ativo: true
      };
      gravar_('fixos', f);
      marcarGerado_(ch, [f.id]);
      l.fixo = f.id;
      if (f.parcelas) l.parcela = '1/' + f.parcelas;
      log_(quem, origem, 'criado', 'Fixos', f.id, f.desc, brl_(f.valor) + ' dia ' + f.dia);
    }
    const acao = gravar_('lanc', l);
    log_(quem, origem, acao, 'Lançamentos', l.id, l.desc, l.tipo + ' ' + brl_(l.valor) + ' ' + l.status);
    return l.id;
  });
}

function marcarLanc_(id, pago, quem, origem) {
  return comLock_(() => {
    const l = lerBase_().lanc.filter(x => x.id === id)[0];
    if (!l) throw new Error('Lançamento não encontrado.');
    const st = pago ? STATUS.pago : STATUS.pendente;
    const sh = aba_(ABA.lanc);
    sh.getRange(l.row, 9).setValue(st);
    if (!l.fixo && norm_(l.por) === 'importacao') sh.getRange(l.row, 11).setValue('IMP'); // continua "conta do mês" depois de marcar
    sh.getRange(l.row, 14, 1, 2).setValues([[quem, new Date()]]);
    log_(quem, origem, 'status', 'Lançamentos', id, l.desc, st);
    return l;
  });
}

function excluirLanc_(id, quem, origem) {
  return comLock_(() => {
    const l = lerBase_().lanc.filter(x => x.id === id)[0];
    if (!l) throw new Error('Lançamento não encontrado.');
    apagarLinha_('lanc', id);
    log_(quem, origem, 'excluído', 'Lançamentos', id, l.desc, brl_(l.valor) + ' ' + mesLegivel_(l.chave));
    return true;
  });
}

/** Cria/edita um fixo. Mudança de valor vale para os lançamentos pendentes desse fixo do mês atual em diante. */
function salvarFixo_(o, quem, origem) {
  return comLock_(() => {
    const tipo = tipoNorm_(o.tipo), ehCx = tipo === TIPO.guardar || tipo === TIPO.resgatar;
    const f = {
      id: o.id || novoId_('F'), tipo: tipo, desc: String(o.desc || '').trim(),
      cat: ehCx ? '' : (o.cat || categoriaPara_(o.desc, tipo)), valor: Math.abs(num_(o.valor)),
      dia: Math.min(31, Math.max(1, parseInt(o.dia, 10) || 1)) + (o.util ? ' útil' : ''), quem: o.quem || CASA, pag: o.pag || '',
      cx: ehCx ? (o.cx || 'Reserva de segurança') : '',
      inicio: dataDoMes_(chaveDe_(o.inicio) || mesAtual_()), parcelas: +o.parcelas || '', ativo: o.ativo !== false,
      diaria: Math.abs(num_(o.diaria)) || ''
    };
    if (!f.desc) throw new Error('Informe a descrição.');
    const acao = gravar_('fixos', f);
    if (acao === 'editado') {
      const base = lerBase_(), hoje = mesAtual_(), sh = aba_(ABA.lanc);
      base.lanc.filter(l => l.fixo === f.id && l.status === 'pendente' && l.chave >= hoje).forEach(l => {
        if (!f.ativo) { sh.getRange(l.row, 6).setValue(0); return; }
        // diária extra: valor do mês = fixo + diárias × preço da diária
        const qtd = f.diaria ? (l.qtd || 0) : '';
        sh.getRange(l.row, 3, 1, 6).setValues([[f.tipo, f.desc, f.cat, r2_(f.valor + (qtd || 0) * (f.diaria || 0)), f.quem, f.pag]]);
        sh.getRange(l.row, 10).setValue(f.cx);
        sh.getRange(l.row, 16).setValue(qtd);
      });
    }
    log_(quem, origem, acao, 'Fixos', f.id, f.desc, brl_(f.valor) + (f.diaria ? ' + diária ' + brl_(f.diaria) : '') + ' dia ' + f.dia + (f.ativo ? '' : ' (inativo)'));
    return f.id;
  });
}

/** Marca vários lançamentos como pagos de uma vez (ex.: avisos de atraso que você já pagou). */
function marcarVarios_(ids, quem, origem) {
  return comLock_(() => {
    const quer = {}; (ids || []).forEach(id => { quer[String(id)] = 1; });
    const agora = new Date(), sh = aba_(ABA.lanc);
    const alvo = lerBase_().lanc.filter(l => quer[l.id] && l.status === 'pendente');
    alvo.forEach(l => {
      sh.getRange(l.row, 9).setValue(STATUS.pago);
      sh.getRange(l.row, 14, 1, 2).setValues([[quem, agora]]);
    });
    if (alvo.length) log_(quem, origem, 'status', 'Lançamentos', '', alvo.map(l => l.desc).join(', ').slice(0, 200), alvo.length + ' marcados como pagos (' + brl_(soma_(alvo)) + ')');
    return { n: alvo.length, total: soma_(alvo) };
  });
}

/* ------------------------------------------------------------------ geração dos fixos */

function geradosDe_(chave) {
  try { return JSON.parse(SP_().getProperty('GER_' + chave) || '[]'); }
  catch (e) { return []; }
}

function marcarGerado_(chave, ids) {
  const atual = geradosDe_(chave);
  ids.forEach(id => { if (atual.indexOf(id) < 0) atual.push(id); });
  SP_().setProperty('GER_' + chave, JSON.stringify(atual));
}

/**
 * Cria os lançamentos (Pendente) dos fixos ativos no mês, uma única vez por fixo e mês.
 * Se você apagar um lançamento gerado, ele não volta. Devolve quantos criou.
 */
function garantirMes_(chave, quem) {
  garantirColunas_();
  // caminho rápido (quase sempre): nenhum fixo ativo falta gerar neste mês → nem trava nem relê a planilha
  const feitos0 = geradosDe_(chave);
  if (!lerBase_().fixos.some(f => f.ativo && feitos0.indexOf(f.id) < 0 && parcelaNoMes_(f, chave))) return 0;
  return comLock_(() => {
    const base = lerBase_(), feitos = geradosDe_(chave), agora = new Date();
    const novos = [], ids = [];
    base.fixos.forEach(f => {
      if (!f.ativo || feitos.indexOf(f.id) >= 0) return;
      const p = parcelaNoMes_(f, chave);
      if (!p) return;
      // já existe lançamento ligado ao fixo nesse mês (ex.: criado à mão)? só marca
      if (!base.lanc.some(l => l.fixo === f.id && l.chave === chave)) {
        novos.push(linhaDe_('lanc', {
          id: novoId_('L'), data: dataDoMes_(chave, diaDoFixo_(f, chave)), tipo: f.tipo, desc: f.desc, cat: f.cat,
          valor: f.valor, quem: f.quem, pag: f.pag, status: STATUS.pendente, cx: f.cx, fixo: f.id,
          parcela: f.parcelas ? p + '/' + f.parcelas : '', obs: '', por: quem || 'automático', em: agora, qtd: f.diaria ? 0 : ''
        }));
      }
      ids.push(f.id);
    });
    if (novos.length) {
      const sh = aba_(ABA.lanc);
      sh.getRange(sh.getLastRow() + 1, 1, novos.length, COLS.lanc.length).setValues(novos);
      log_(quem || 'automático', 'fixos', 'gerado', 'Lançamentos', '', mesLegivel_(chave), novos.length + ' lançamentos');
    }
    if (ids.length) marcarGerado_(chave, ids);
    return novos.length;
  });
}

/* ------------------------------------------------------------------ diárias extras (ex.: creche do pet) */

/**
 * Fixo com diária extra de um lançamento: o fixo ligado a ele ou, se o lançamento veio da
 * importação/foi lançado à mão, o fixo ativo de mesmo nome (ex.: a creche importada da planilha antiga).
 */
function fixoDaDiaria_(fixos, l) {
  const ligado = l.fixo && l.fixo !== 'IMP' ? fixos.filter(x => x.id === l.fixo)[0] : null;
  if (ligado) return ligado.diaria ? ligado : null;
  if (l.tipo !== TIPO.desp) return null;
  return fixos.filter(x => x.diaria && x.ativo && norm_(x.desc) === norm_(l.desc))[0] || null;
}

/** Preço da diária extra de um lançamento (vem do fixo). 0 = não tem diária extra. */
function precoDiaria_(base, l) {
  const f = fixoDaDiaria_(base.fixos, l);
  return f ? f.diaria : 0;
}

/**
 * Soma (delta, ex.: +1) ou define (qtd) as diárias extras de um lançamento.
 * Cada diária soma (ou tira) o preço da diária no valor do mês. Devolve { l, qtd, preco, valor }.
 */
function definirDiarias_(id, o, quem, origem) {
  return comLock_(() => {
    const base = lerBase_(), l = base.lanc.filter(x => x.id === id)[0];
    if (!l) throw new Error('Lançamento não encontrado.');
    const preco = precoDiaria_(base, l);
    if (!preco) throw new Error('"' + l.desc + '" não tem diária extra. No fixo, informe o valor da diária extra.');
    const atual = l.qtd || 0;
    const qtd = Math.max(0, o.qtd != null && o.qtd !== '' ? parseInt(o.qtd, 10) || 0 : atual + (parseInt(o.delta, 10) || 0));
    const valor = r2_(Math.max(0, l.valor + (qtd - atual) * preco));
    const sh = aba_(ABA.lanc);
    sh.getRange(l.row, 6).setValue(valor);
    sh.getRange(l.row, 14, 1, 3).setValues([[quem, new Date(), qtd]]);
    log_(quem, origem, 'diárias', 'Lançamentos', id, l.desc, atual + ' → ' + qtd + ' diária(s) de ' + brl_(preco) + ' · total ' + brl_(valor));
    return { l: l, qtd: qtd, preco: preco, valor: valor };
  });
}

/**
 * Liga a diária extra a partir de um lançamento: grava o preço no fixo dele
 * (o ligado ou, para os importados, o fixo ativo de mesmo nome).
 */
function configurarDiaria_(id, preco, quem, origem) {
  return comLock_(() => {
    const base = lerBase_(), l = base.lanc.filter(x => x.id === id)[0];
    if (!l) throw new Error('Lançamento não encontrado.');
    const p = Math.abs(num_(preco));
    if (!p) throw new Error('Informe o valor da diária extra.');
    const ligado = l.fixo && l.fixo !== 'IMP' ? base.fixos.filter(x => x.id === l.fixo)[0] : null;
    const f = ligado || base.fixos.filter(x => x.ativo && x.tipo === TIPO.desp && norm_(x.desc) === norm_(l.desc))[0];
    if (!f) throw new Error('Não achei a conta fixa "' + l.desc + '" em Planejamento. Crie o fixo e ligue "Tem diária extra" nele.');
    aba_(ABA.fixos).getRange(f.row, 13).setValue(p);
    log_(quem, origem, 'diária extra', 'Fixos', f.id, f.desc, brl_(p) + ' por diária');
    return f.id;
  });
}

/** Planilhas criadas antes das diárias: cria os cabeçalhos das colunas novas (uma vez). */
function garantirColunas_() {
  const sp = SP_(), marca = 'lanc' + COLS.lanc.length + 'fixos' + COLS.fixos.length;
  if (sp.getProperty('COLS_OK') === marca) return;
  ['lanc', 'fixos'].forEach(tab => {
    const sh = aba_(ABA[tab]), n = COLS[tab].length;
    if (typeof sh.getMaxColumns === 'function' && sh.getMaxColumns() < n) sh.insertColumnsAfter(sh.getMaxColumns(), n - sh.getMaxColumns());
    const cab = sh.getRange(1, 1, 1, n).getValues()[0];
    COLS[tab].forEach((nome, i) => {
      if (String(cab[i] || '').trim()) return;
      sh.getRange(1, i + 1).setValue(nome).setFontWeight('bold').setBackground('#0f5132').setFontColor('#ffffff');
    });
  });
  sp.setProperty('COLS_OK', marca);
}

/* ------------------------------------------------------------------ busca por nome (bot) */

/** Acha um lançamento do mês por nome aproximado. Erro claro se não achar ou se for ambíguo. */
function acharLanc_(lista, termo) {
  const t = norm_(termo);
  if (!t) throw new Error('Informe o nome.');
  const busca = fn => lista.filter(l => fn(norm_(l.desc)));
  let res = busca(n => n === t);
  if (!res.length) res = busca(n => n.indexOf(t) === 0);
  if (!res.length) res = busca(n => (' ' + n).indexOf(' ' + t) >= 0);
  if (res.length === 1) return res[0];
  if (!res.length) throw new Error('Não achei "' + termo + '" neste mês.');
  const pend = res.filter(l => l.status === 'pendente');
  if (pend.length === 1) return pend[0];
  throw new Error('"' + termo + '" pode ser: ' + res.map(l => l.desc + ' (' + brl_(l.valor) + ', dia ' + l.data.getDate() + ')').join(', '));
}

// ---- src/shared/Util.js
/**
 * Util.js — funções puras compartilhadas (texto, números, datas).
 * Fonte única em src/shared/ — o build copia para app/ e whatsapp/.
 */

function norm_(s) {
  return String(s == null ? '' : s)
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();
}

/** "1.230,50" | "R$ 320" | 320 -> número. */
function num_(v) {
  if (typeof v === 'number') return v;
  if (v === '' || v == null) return 0;
  let s = String(v).replace(/R\$|\s/gi, '');
  const neg = /^-/.test(s);
  s = s.replace(/^-/, '');
  if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const n = parseFloat(s);
  return isNaN(n) ? 0 : (neg ? -n : n);
}

function brl_(n) {
  n = Math.round((Number(n) || 0) * 100) / 100;
  const neg = n < 0, p = Math.abs(n).toFixed(2).split('.');
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (neg ? '-' : '') + 'R$ ' + p[0] + ',' + p[1];
}

function tz_() { return 'America/Sao_Paulo'; }

function paraData_(v) {
  if (v instanceof Date) return v;
  if (v && typeof v.getFullYear === 'function') return v;
  const s = String(v || '');
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
  const i = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return i ? new Date(+i[1], +i[2] - 1, +i[3]) : null;
}

function pad2_(n) { return ('0' + n).slice(-2); }

/** Date -> "2026-11" (usa o fuso de São Paulo). */
function chaveMes_(d) { return Utilities.formatDate(d, tz_(), 'yyyy-MM'); }
function mesAtual_() { return chaveMes_(new Date()); }

/** "2026-11" -> Date 01/11/2026 (script e planilha usam o fuso de São Paulo). */
function dataDoMes_(chave, dia) {
  const p = chave.split('-');
  return new Date(+p[0], +p[1] - 1, dia || 1);
}

function proximoMes_(chave) {
  const p = chave.split('-').map(Number);
  return p[1] === 12 ? (p[0] + 1) + '-01' : p[0] + '-' + pad2_(p[1] + 1);
}

function mesAnterior_(chave) {
  const p = chave.split('-').map(Number);
  return p[1] === 1 ? (p[0] - 1) + '-12' : p[0] + '-' + pad2_(p[1] - 1);
}

/** Meses de a até b ("2026-01" → "2026-03" = 2). */
function difMeses_(a, b) {
  const pa = a.split('-').map(Number), pb = b.split('-').map(Number);
  return (pb[0] - pa[0]) * 12 + (pb[1] - pa[1]);
}

/** "2026-12-05" -> Date local. */
function dataIso_(s) {
  const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
}

function isoDe_(d) { return d ? d.getFullYear() + '-' + pad2_(d.getMonth() + 1) + '-' + pad2_(d.getDate()) : ''; }

function mesLegivel_(chave) {
  const n = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const p = chave.split('-');
  return n[+p[1] - 1] + '/' + p[0];
}

/** Aceita data, "2026-11" ou "11/2026"; devolve "2026-11" ou ''. */
function chaveDe_(v) {
  const d = paraData_(v);
  if (d) return chaveMes_(d);
  const s = String(v || '').trim();
  let m = s.match(/^(\d{4})-(\d{2})$/);
  if (m) return s;
  m = s.match(/^(\d{1,2})\/(\d{4})$/);
  return m ? m[2] + '-' + pad2_(m[1]) : '';
}

// ---- src/app/Code.js
/**
 * Code.js — regras do app "Orçamento Casa 2.0" (chamadas pela API em Api.js ou pelo editor).
 * Toda função pública chama exigirAcesso_(): o e-mail precisa estar na aba Pessoas ou em ALLOWED_EMAILS.
 */

function emailAtual_() {
  if (EMAIL_API_ !== null) return EMAIL_API_;
  return String(Session.getActiveUser().getEmail() || '').toLowerCase();
}

function liberados_() {
  const lista = cfg_('ALLOWED_EMAILS').split(',').map(s => s.trim().toLowerCase()).filter(String);
  if (cfg_('PLANILHA_ID')) {
    try {
      lerAba_(ABA.pes, 2, () => aba_(ABA.pes)).forEach(r => String(r[1] || '').toLowerCase().split(/[,;\s]+/).filter(String).forEach(e => lista.push(e)));
    } catch (e) { /* sem acesso à planilha = sem acesso ao app */ }
  }
  return lista;
}

function autorizado_(email) {
  return !!email && liberados_().indexOf(email) >= 0;
}

/** Na API vale o e-mail da sessão; no editor ou em gatilho (sem usuário ativo), o dono do script. */
function exigirAcesso_() {
  const email = emailAtual_() || (EMAIL_API_ === null ? String(Session.getEffectiveUser().getEmail() || '').toLowerCase() : '');
  if (!autorizado_(email)) throw new Error('Acesso restrito (' + (email || 'conta não identificada') + ')');
  return email;
}

/* ------------------------------------------------------------------ trava do app: PIN e Face ID (por usuário) */
// PIN com hash; desbloqueio vale 20 min sem uso, por sessão (aparelho) na API.
const PIN_MINUTOS = 20;

function pinAtivo_() { return !!propsUsuario_().getProperty('PIN_HASH'); }
function travaAtiva_() { return pinAtivo_() || credsBio_().length > 0; }
function chaveLock_() { return 'lk_' + (SESSAO_API_ || hashHex_(chaveUsuario_()).slice(0, 32)); }

function hashPin_(pin, sal) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, sal + ':' + pin));
}

/** Acesso pelo app: e-mail liberado e, se houver trava, desbloqueado nos últimos minutos. */
function exigirApp_() {
  const email = exigirAcesso_();
  if (travaAtiva_()) {
    const c = CacheService.getScriptCache(), k = chaveLock_();
    if (c.get(k) !== '1') throw new Error('PIN_REQUERIDO');
    c.put(k, '1', PIN_MINUTOS * 60);
  }
  return email;
}

function apiPinStatus() {
  exigirAcesso_();
  const ativo = travaAtiva_();
  return { ativo: ativo, ok: !ativo || CacheService.getScriptCache().get(chaveLock_()) === '1', pin: pinAtivo_(), bio: credsBio_().length > 0 };
}

/** Confere o PIN; 5 erros seguidos bloqueiam por 15 minutos. */
function apiPinEntrar(pin) {
  exigirAcesso_();
  const up = propsUsuario_(), c = CacheService.getScriptCache(), ke = 'pe_' + hashHex_(chaveUsuario_()).slice(0, 32);
  if (!pinAtivo_()) throw new Error('Nenhum PIN cadastrado.');
  const erros = +(c.get(ke) || 0);
  if (erros >= 5) throw new Error('Muitas tentativas. Espere 15 minutos ou entre com o código por e-mail.');
  if (hashPin_(String(pin || ''), up.getProperty('PIN_SAL') || '') !== up.getProperty('PIN_HASH')) {
    c.put(ke, String(erros + 1), 900);
    throw new Error('PIN incorreto' + (erros + 1 >= 3 ? ' (' + (5 - erros - 1) + ' tentativas)' : ''));
  }
  c.put(ke, '0', 900);
  c.put(chaveLock_(), '1', PIN_MINUTOS * 60);
  return true;
}

/** Cria/troca (pin = 4 a 6 dígitos) ou remove (pin vazio) o PIN. Exige o app desbloqueado. */
function apiPinDefinir(pin) {
  exigirApp_();
  const up = propsUsuario_();
  pin = String(pin || '');
  if (!pin) { up.deleteProperty('PIN_HASH'); up.deleteProperty('PIN_SAL'); return false; }
  if (!/^\d{4,6}$/.test(pin)) throw new Error('O PIN deve ter de 4 a 6 números.');
  const sal = Utilities.getUuid() + Math.random().toString(36).slice(2);
  up.setProperty('PIN_SAL', sal);
  up.setProperty('PIN_HASH', hashPin_(pin, sal));
  CacheService.getScriptCache().put(chaveLock_(), '1', PIN_MINUTOS * 60);
  return true;
}

function apiPinBloquear() {
  exigirAcesso_();
  CacheService.getScriptCache().remove(chaveLock_());
  return true;
}

/** O app agora é um PWA no GitHub Pages; este endereço só serve a API (doPost em Api.js). */
function doGet(e) {
  if (e && e.parameter && e.parameter.ping !== undefined) {
    return ContentService.createTextOutput(JSON.stringify({ ok: true, app: 'orcamento-casa' })).setMimeType(ContentService.MimeType.JSON);
  }
  const url = cfg_('URL_PWA') || URL_PWA_PADRAO;
  return HtmlService.createHtmlOutput('<div style="font-family:system-ui;padding:40px 24px;text-align:center;color:#14532d">' +
    '<div style="font-size:48px">🏠</div><h2>Orçamento Casa</h2><p>O app mudou de endereço:</p>' +
    '<p><a style="font-size:18px;color:#0b8a4a;font-weight:700" href="' + url + '" target="_top">' + url + '</a></p></div>')
    .setTitle('Orçamento Casa').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* ------------------------------------------------------------------ leitura */

function pessoaDe_(base, email) {
  return base.pes.filter(p => p.emails.indexOf(email) >= 0)[0] || null;
}

function lancOut_(l, nomes) {
  return {
    id: l.id, data: isoDe_(l.data), dia: l.data.getDate(), tipo: l.tipo, desc: l.desc, cat: l.cat, valor: l.valor,
    quem: l.quem, pag: l.pag, status: l.status, cx: l.cx, fixo: l.fixo === 'IMP' ? '' : l.fixo, parcela: l.parcela, obs: l.obs,
    grupo: grupoLanc_(l), por: (nomes && nomes[String(l.por).toLowerCase()]) || '',
    conta: (typeof CONTAS_CACHE_ !== 'undefined' && CONTAS_CACHE_ && l.pag) ? ((contaDoPag_(l.pag, CONTAS_CACHE_) || {}).nome || '') : '',
    diaria: diariaOut_(l)
  };
}

/** Lançamento com diária extra: { qtd, preco } (preço vem do fixo), senão null. */
let FIXOS_DIARIA_ = null; // fixos (preenchido em dadosMes_) para achar a diária extra de cada lançamento
function diariaOut_(l) {
  const f = FIXOS_DIARIA_ ? fixoDaDiaria_(FIXOS_DIARIA_, l) : null;
  return f ? { qtd: l.qtd || 0, preco: f.diaria } : null;
}

/** e-mail -> nome da pessoa (para "pago por Pedro") */
function nomesPorEmail_(base) {
  const m = {};
  base.pes.forEach(p => p.emails.forEach(e => { m[e] = p.nome; }));
  return m;
}

/* ------------------------------------------------------------------ preferências (por usuário, valem em todos os aparelhos) */

const PREFS_PADRAO = { passado: false, quem: '', quemPadrao: '', comCartoes: true, avisar: false, tema: 'indigo', alertasEmail: true, pixCasa: 'ignorar' };
const PREFS_BOOL = ['passado', 'comCartoes', 'avisar', 'alertasEmail'];

function prefs_() {
  try { return Object.assign({}, PREFS_PADRAO, JSON.parse(propsUsuario_().getProperty('PREFS') || '{}')); }
  catch (e) { return Object.assign({}, PREFS_PADRAO); }
}

/** Salva preferências (passado: ver meses anteriores · quem: filtro de pessoa · quemPadrao: quem vem marcado ao lançar). */
function apiPrefs(p, chave) {
  const email = exigirApp_();
  const atual = prefs_();
  Object.keys(PREFS_PADRAO).forEach(k => { if (p && k in p) atual[k] = PREFS_BOOL.indexOf(k) >= 0 ? !!p[k] : String(p[k] || '').slice(0, 40); });
  propsUsuario_().setProperty('PREFS', JSON.stringify(atual));
  return dadosMes_(chaveValida_(chave, atual), email);
}

/** Sem "ver passado", não deixa abrir mês anterior ao atual. */
function chaveValida_(chave, p) {
  const hoje = mesAtual_();
  chave = chaveDe_(chave) || hoje;
  return (!p.passado && chave < hoje) ? hoje : chave;
}

/** Tudo o que a tela precisa para um mês (gera os fixos do mês atual e do próximo). */
function apiDados(chave, op) {
  const email = exigirApp_();
  if (op && op.fresco) dadosMudaram_();   // "Atualizar dados": relê a planilha (pega edições feitas direto nela)
  const hoje = mesAtual_();
  garantirMes_(hoje, email);
  garantirMes_(proximoMes_(hoje), email);
  garantirGatilhoAlertas_();
  return dadosMes_(chaveValida_(chave, prefs_()), email);
}

function dadosMes_(chave, email) {
  const base = lerBase_();
  const p = prefs_();
  const eu = pessoaDe_(base, email);
  const hojeD = new Date(), hoje = mesAtual_(), prox = proximoMes_(hoje);
  const todos = base.lanc;
  // modo "só eu": enquanto só uma pessoa tem e-mail na aba Pessoas, o app mostra só ela (e a Casa)
  const comEmail = base.pes.filter(x => x.email);
  const solo = comEmail.length <= 1 ? ((comEmail[0] || eu || base.pes[0] || { nome: '' }).nome) : '';
  if (solo) {
    const ok = q => { const n = norm_(q || CASA); return n === norm_(solo) || n === norm_(CASA); };
    base.lanc = base.lanc.filter(l => ok(l.quem));
    base.fixos = base.fixos.filter(f => ok(f.quem));
    p.quem = '';
  }
  // filtro de pessoa: vale para resumo, listas e gráficos (caixinhas são da casa toda)
  if (p.quem) base.lanc = base.lanc.filter(l => norm_(l.quem || CASA) === norm_(p.quem));
  const meses = mesesComDados_(base);
  const pags = {};
  todos.forEach(l => { if (l.pag) pags[l.pag] = (pags[l.pag] || 0) + 1; });
  const ini = new Date(hojeD.getFullYear(), hojeD.getMonth(), hojeD.getDate());
  const nomes = nomesPorEmail_(base);
  try { CONTAS_CACHE_ = lerContas_().filter(c => c.ativo); } catch (e) { CONTAS_CACHE_ = null; }
  FIXOS_DIARIA_ = base.fixos;
  // sem cartões: compras no cartão saem dos totais (a fatura já é uma conta do mês)
  const baseRes = p.comCartoes ? base : Object.assign({}, base, { lanc: base.lanc.filter(l => grupoLanc_(l) !== 'cartao') });
  const doMes = base.lanc.filter(l => l.chave === chave);
  const somaG = g => r2_(doMes.filter(l => grupoLanc_(l) === g).reduce((a, l) => a + l.valor, 0));
  const resumo = resumoMes_(baseRes, chave);
  resumo.grupos = { conta: somaG('conta'), cartao: somaG('cartao'), avulso: somaG('avulso'), receita: somaG('receita'), caixinha: somaG('caixinha') };
  resumo.cartoes = resumo.grupos.cartao;
  // atividade de outras pessoas nos últimos 14 dias (ex.: "Pedro pagou a luz")
  const limite = Date.now() - 14 * 864e5;
  const atividade = todos.filter(l => l.em && l.em.getTime() > limite && /@/.test(l.por) && l.por.toLowerCase() !== email && nomes[l.por.toLowerCase()])
    .sort((a, b) => b.em - a.em).slice(0, 8)
    .map(l => ({ nome: nomes[l.por.toLowerCase()], desc: l.desc, valor: l.valor, tipo: l.tipo, status: l.status, quando: Utilities.formatDate(l.em, tz_(), 'dd/MM HH:mm'), id: l.id }));
  return {
    eu: { email: email, nome: solo || (eu ? eu.nome : email.split('@')[0]) },
    solo: solo,
    prefs: p,
    chave: chave, mesAtual: hoje, hoje: isoDe_(hojeD),
    primeiroMes: meses[0] || chave,
    lancamentos: doMes.slice()
      .sort((a, b) => b.data - a.data || (a.tipo === TIPO.rec ? -1 : 1)).map(l => lancOut_(l, nomes)),
    // próximos: pendentes atrasados do mês atual + tudo de hoje até o fim do mês que vem
    proximos: base.lanc.filter(l => (l.chave === hoje || l.chave === prox) &&
      (l.data >= ini || l.status === 'pendente')).sort((a, b) => a.data - b.data).map(l => lancOut_(l, nomes)),
    resumo: resumo,
    gastar: gastar_(base.lanc.filter(l => l.chave === hoje && (p.comCartoes || grupoLanc_(l) !== 'cartao')).map(l => lancOut_(l, nomes)), isoDe_(hojeD)),
    resumoProx: resumoMes_(baseRes, prox),
    atividade: atividade,
    acertos: resumoAcertos_(eu ? eu.nome : (solo || '')),
    contas: resumoContas_({ lanc: todos }),
    alertas: alertas_(baseRes),
    relatorio: relatorio_(base, chave < hoje ? chave : hoje, 12),
    serie: serie_(baseRes, p.passado ? chave : (chave < prox ? prox : chave), p.passado ? 12 : 2),
    caixinhas: caixinhas_(base),
    categorias: base.cat.map(c => ({ nome: c.nome, tipo: c.tipo, icone: c.icone, cor: c.cor, limite: c.limite, pai: c.pai })),
    pessoas: base.pes.map(x => ({ nome: x.nome, email: x.email, tel: x.tel, cor: x.cor, foto: x.foto })),
    pin: travaAtiva_(),
    temPin: pinAtivo_(),
    temBio: credsBio_().length > 0,
    temAtalho: atalhoAtivo_(), extras: chavesExtras_(),
    temSenha: senhaAtiva_(),
    temAgente: !!cfg_('GEMINI_API_KEY'),
    disparos: (function () { try { return JSON.parse(propsUsuario_().getProperty('ATK_LOG') || '[]'); } catch (e) { return []; } })(),
    chavesErradas: (function () { try { return JSON.parse(SP_().getProperty('ATK_INVALIDA') || '[]'); } catch (e) { return []; } })(),
    lembretes: lembretesTela_(),
    disparosUlt: (function () { try { return JSON.parse(propsUsuario_().getProperty('ATK_ULT') || '{}'); } catch (e) { return {}; } })(),
    fixos: base.fixos.map(f => ({
      id: f.id, tipo: f.tipo, desc: f.desc, cat: f.cat, valor: f.valor, dia: f.dia, util: f.util, quem: f.quem, pag: f.pag,
      cx: f.cx, inicio: f.inicio, parcelas: f.parcelas, ativo: f.ativo, parcelaAtual: parcelaNoMes_(f, chave), diaria: f.diaria
    })).sort((a, b) => (b.ativo - a.ativo) || a.dia - b.dia),
    pagamentos: Object.keys(pags).sort((a, b) => pags[b] - pags[a]),
    planilhaUrl: 'https://docs.google.com/spreadsheets/d/' + cfg_('PLANILHA_ID') + '/edit',
    appUrl: urlDoApp_(),
    versao: versaoApp_(),
    dono: ehDono_(email)
  };
}

function urlDoApp_() {
  try { return ScriptApp.getService().getUrl() || ''; } catch (e) { return ''; }
}

/**
 * Compra dividida: quem pagou (o.quem; "Casa" = quem está lançando) fica com um acerto a receber
 * da outra pessoa. Ex.: Pedro pagou o mercado R$ 300 dividido → "Bruce deve para Pedro R$ 150".
 */
function dividirCompra_(o, email, soValidar) {
  const base = lerBase_(), eu = pessoaDe_(base, email);
  const pagador = (!o.quem || o.quem === CASA) ? (eu ? eu.nome : '') : o.quem;
  const outro = String(o.dividir.com || '');
  if (!pagador || !outro || norm_(pagador) === norm_(outro)) throw new Error('Escolha com quem dividir (outra pessoa, não quem pagou).');
  const total = Math.abs(num_(o.valor));
  const parte = Math.abs(num_(o.dividir.parte)) || r2_(total / 2);
  if (parte > total) throw new Error('A parte dividida é maior que o valor da compra.');
  if (soValidar) return;
  salvarAcerto_({ de: outro, para: pagador, valor: parte, data: o.data, desc: (String(o.desc || '').trim() || o.cat || 'Compra') + ' (dividido)' }, email);
}

/** Avisa por e-mail as outras pessoas que ligaram "Avisar quando alguém pagar". */
function avisarPagamento_(l, email) {
  try {
    const base = lerBase_(), nomes = nomesPorEmail_(base), quem = nomes[email] || email;
    const sp = SP_();
    base.pes.forEach(p => {
      if (p.emails.indexOf(email) >= 0) return;
      const alvo = p.emails.filter(e => { try { return JSON.parse(sp.getProperty('U:' + e + ':PREFS') || '{}').avisar === true; } catch (x) { return false; } })[0];
      if (!alvo) return;
      const verbo = l.tipo === TIPO.rec ? 'marcou como recebido' : 'pagou';
      MailApp.sendEmail({ to: alvo, name: 'Orçamento Casa', subject: '✅ ' + quem + ' ' + verbo + ': ' + l.desc + ' ' + brl_(l.valor),
        htmlBody: '<div style="font-family:system-ui,sans-serif;padding:16px"><b>' + quem + '</b> ' + verbo + ' <b>' + l.desc + '</b> (' + brl_(l.valor) + '), vencimento dia ' + l.data.getDate() + '.<br><br>' +
          '<a href="' + (cfg_('URL_PWA') || URL_PWA_PADRAO) + '">Abrir o Orçamento Casa</a></div>' });
    });
  } catch (e) { console.warn('aviso: ' + e); }
}

/* ------------------------------------------------------------------ escrita */

function apiMarcar(id, pago, chave) {
  const email = exigirApp_();
  const l = marcarLanc_(id, !!pago, email, 'app');
  if (pago) avisarPagamento_(l, email);
  return dadosMes_(chaveValida_(chave, prefs_()), email);
}

/** Diárias extras (ex.: pernoite na creche): o = { delta: 1 } soma uma, { delta: -1 } tira, { qtd: 3 } define. */
function apiDiarias(id, o, chave) {
  const email = exigirApp_();
  definirDiarias_(id, o || { delta: 1 }, email, 'app');
  return dadosMes_(chaveValida_(chave, prefs_()), email);
}

/** Liga a diária extra direto pela despesa do mês (grava o preço no fixo dela). */
function apiDiariaConfig(id, preco, chave) {
  const email = exigirApp_();
  configurarDiaria_(id, preco, email, 'app');
  return dadosMes_(chaveValida_(chave, prefs_()), email);
}

/** Marca como pagas as contas escolhidas (seleção nos Avisos). */
function apiMarcarVarios(ids, chave) {
  const email = exigirApp_();
  const r = marcarVarios_(ids, email, 'app');
  const d = dadosMes_(chaveValida_(chave, prefs_()), email);
  d.msg = r.n + (r.n === 1 ? ' conta marcada como paga' : ' contas marcadas como pagas') + ' (' + brl_(r.total) + ')';
  return d;
}

/**
 * Texto lido do print de um comprovante (OCR no aparelho) -> lançamento para conferir no app.
 * Não grava nada: o app preenche o formulário e você confirma.
 */
function apiLerComprovante(texto) {
  exigirApp_();
  const r = lerComprovante_(String(texto || '').slice(0, 8000));
  if (!r.valor) throw new Error('Não achei o valor no comprovante. Tente um print mais nítido ou digite o valor.');
  const base = lerBase_(), primeiro = norm_(r.nome).split(' ')[0];
  if (primeiro && base.pes.some(p => norm_(p.nome).split(' ')[0] === primeiro)) r.aviso = 'Parece Pix entre vocês ou entre as suas contas — confira antes de lançar.';
  // conta pendente que já existe e parece ser esta (mesmo valor, ou nome parecido), do mês do comprovante e vizinhos
  const ch = r.data ? r.data.slice(0, 7) : mesAtual_(), meses = [mesAnterior_(ch), ch, proximoMes_(ch)];
  const palavras = norm_(r.nome).split(' ').filter(w => w.length >= 4);
  const nomes = nomesPorEmail_(base);
  r.parecidos = base.lanc.filter(l => l.status === 'pendente' && meses.indexOf(l.chave) >= 0 && (l.tipo === TIPO.rec) === (r.tipo === TIPO.rec))
    .map(l => {
      const dv = Math.abs(l.valor - r.valor), nomeOk = palavras.some(w => norm_(l.desc).indexOf(w) >= 0);
      const pontos = (dv <= Math.max(0.5, r.valor * 0.01) ? 2 : dv <= r.valor * 0.15 ? 1 : 0) + (nomeOk ? 2 : 0) + (l.chave === ch ? 0.5 : 0);
      return { l: l, pontos: pontos, dv: dv };
    })
    .filter(x => x.pontos >= 2.5 || (x.pontos >= 2 && x.l.chave !== ch)).sort((a, b) => b.pontos - a.pontos || a.dv - b.dv).slice(0, 3)
    .map(x => lancOut_(x.l, nomes));
  return r;
}

/** tipo: lanc | fixo | cat | cx | pes */
function apiSalvar(tipo, o, chave) {
  const email = exigirApp_();
  o = o || {};
  if (tipo === 'lanc') {
    const div = o.dividir && o.dividir.com;
    if (div) dividirCompra_(o, email, true);   // valida antes de gravar
    salvarLanc_(o, email, 'app');
    if (div) dividirCompra_(o, email);
  }
  else if (tipo === 'fixo') salvarFixo_(o, email, 'app');
  else if (tipo === 'cat') salvarCadastro_('cat', o, email);
  else if (tipo === 'cx') salvarCadastro_('cx', o, email);
  else if (tipo === 'pes') salvarPessoa_(o, email);
  else throw new Error('Tipo inválido: ' + tipo);
  if (tipo === 'fixo') { garantirMes_(mesAtual_(), email); garantirMes_(proximoMes_(mesAtual_()), email); }
  return dadosMes_(chaveValida_(chave, prefs_()), email);
}

function apiExcluir(tipo, id, chave) {
  const email = exigirApp_();
  if (tipo === 'lanc') excluirLanc_(id, email, 'app');
  else if (tipo === 'fixo') excluirFixo_(id, email);
  else if (tipo === 'cat' || tipo === 'cx' || tipo === 'pes') {
    comLock_(() => apagarLinha_(tipo, id));
    log_(email, 'app', 'excluído', ABA[tipo], id, id, '');
  } else throw new Error('Tipo inválido: ' + tipo);
  return dadosMes_(chaveValida_(chave, prefs_()), email);
}

/** "Dentro de": só uma categoria de primeiro nível, do mesmo tipo, e que não tenha filhas próprias. */
function paiValido_(o, nome) {
  const pai = String(o.pai || '').trim();
  if (!pai || norm_(pai) === norm_(nome)) return '';
  const base = lerBase_(), p = base.cat.find(c => norm_(c.nome) === norm_(pai));
  if (!p) throw new Error('Categoria "' + pai + '" não existe.');
  if (p.pai) throw new Error('"' + pai + '" já é uma subcategoria. Escolha uma categoria principal.');
  const antigo = String(o.antigo || nome);
  if (base.cat.some(c => norm_(c.pai) === norm_(antigo))) throw new Error('"' + antigo + '" tem subcategorias; não pode ficar dentro de outra.');
  return p.nome;
}

/** Categoria/caixinha: chave é o nome. Renomear atualiza lançamentos e fixos. */
function salvarCadastro_(tab, o, email) {
  comLock_(() => {
    const nome = String(o.nome || '').trim();
    if (!nome) throw new Error('Informe o nome.');
    const antigo = String(o.antigo || '').trim();
    const linha = tab === 'cat'
      ? { nome: nome, tipo: o.tipo === TIPO.rec ? TIPO.rec : TIPO.desp, icone: o.icone || '•', cor: o.cor || '#94a3b8', limite: num_(o.limite) || '', pai: paiValido_(o, nome) }
      : { nome: nome, icone: o.icone || '🐷', meta: num_(o.meta) || '', inicial: num_(o.inicial) || 0 };
    if (antigo && norm_(antigo) !== norm_(nome)) {
      apagarLinha_(tab, antigo);
      const colL = tab === 'cat' ? 5 : 10, colF = tab === 'cat' ? 4 : 9;
      [[ABA.lanc, colL, COLS.lanc.length], [ABA.fixos, colF, COLS.fixos.length]].forEach(x => {
        const sh = aba_(x[0]);
        linhas_(sh, x[2]).forEach((r, i) => { if (norm_(r[x[1] - 1]) === norm_(antigo)) sh.getRange(i + 2, x[1]).setValue(nome); });
      });
    }
    gravar_(tab, linha, 'nome');
    if (tab === 'cat') {
      const sh = aba_(ABA.cat);
      if (!sh.getRange(1, 6).getValue()) sh.getRange(1, 6).setValue(COLS.cat[5]);
      if (antigo && norm_(antigo) !== norm_(nome)) linhas_(sh, COLS.cat.length).forEach((r, i) => { if (norm_(r[5]) === norm_(antigo)) sh.getRange(i + 2, 6).setValue(nome); });
    }
    log_(email, 'app', antigo ? 'editado' : 'salvo', ABA[tab], nome, nome, antigo && antigo !== nome ? 'antes: ' + antigo : '');
  });
}

/** Pessoa nova com e-mail ganha acesso de edição à planilha (necessário para abrir o app). */
function salvarPessoa_(o, email) {
  const nome = String(o.nome || '').trim();
  if (!nome) throw new Error('Informe o nome.');
  const emails = String(o.email || '').toLowerCase().split(/[,;\s]+/).filter(String);
  emails.forEach(e => { if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw new Error('E-mail inválido: ' + e); });
  const foto = String(o.foto || '');
  if (foto && (!/^data:image\/(jpeg|png|webp);base64,/.test(foto) || foto.length > 45000)) throw new Error('Foto inválida ou grande demais.');
  const p = { nome: nome, email: emails.join(', '), tel: String(o.tel || '').replace(/[^\d]/g, ''), cor: o.cor || '#16a34a', foto: foto };
  comLock_(() => {
    if (o.antigo && norm_(o.antigo) !== norm_(nome)) apagarLinha_('pes', o.antigo);
    gravar_('pes', p, 'nome');
  });
  emails.forEach(e => {
    try { ss_().addEditor(e); } catch (err) { console.warn('compartilhar ' + e + ': ' + err); }
  });
  log_(email, 'app', 'salvo', ABA.pes, nome, nome, p.email);
}

/** Apaga o fixo e os lançamentos pendentes dele do mês atual em diante (os pagos ficam). */
function excluirFixo_(id, email) {
  comLock_(() => {
    const base = lerBase_(), hoje = mesAtual_();
    const f = base.fixos.filter(x => x.id === id)[0];
    if (!f) throw new Error('Fixo não encontrado.');
    const sh = aba_(ABA.lanc);
    base.lanc.filter(l => l.fixo === id && l.status === 'pendente' && l.chave >= hoje)
      .sort((a, b) => b.row - a.row).forEach(l => sh.deleteRow(l.row));
    apagarLinha_('fixos', id);
    log_(email, 'app', 'excluído', 'Fixos', id, f.desc, brl_(f.valor));
  });
}

// ---- src/app/Api.js
/**
 * Api.js — servidor do app (PWA no GitHub Pages).
 * Implantação: Executar como = "Eu"   |   Quem pode acessar = "Qualquer pessoa"
 *
 * O app chama POST /exec com {acao, args, token}. Segurança:
 *   - login por código de 6 dígitos enviado ao e-mail (só e-mails da aba Pessoas / ALLOWED_EMAILS)
 *   - sessão de 60 dias (token aleatório; no servidor fica só o hash), renovada com o uso
 *   - só as funções da lista ACOES_ podem ser chamadas
 *   - PIN / Face ID por cima, como trava do app (ver Code.js)
 */

let EMAIL_API_ = null;   // e-mail da sessão da requisição atual (null = editor/gatilho)
let SESSAO_API_ = null;  // id (hash) da sessão atual

const SESSAO_DIAS = 60;
const URL_PWA_PADRAO = 'https://brucemello.github.io/orcamento-casa-app/';

function doPost(e) {
  let out;
  try {
    const req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    out = { ok: true, r: rotear_(req) };
  } catch (err) {
    out = { ok: false, erro: String((err && err.message) || err).replace(/^Error:\s*/, '') };
  } finally {
    EMAIL_API_ = null; SESSAO_API_ = null;
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function rotear_(req) {
  if (req.acao === 'codigo') return enviarCodigo_(req.email);
  if (req.acao === 'entrar') return entrarComCodigo_(req.email, req.codigo);
  if (req.acao === 'entrarSenha') return entrarComSenha_(req.email, req.senha);
  if (req.acao === 'ping') return { ok: true };
  if (req.acao === 'atalho') return lancarAtalho_(req);
  if (req.acao === 'agente') return agenteAtalho_(req);
  if (req.acao === 'resumo') return comChaveAtalho_(req, email => resumoAtalho_(email));
  const ACOES_ = {
    apiDados: apiDados, apiMarcar: apiMarcar, apiSalvar: apiSalvar, apiExcluir: apiExcluir, apiPrefs: apiPrefs,
    apiPinStatus: apiPinStatus, apiPinEntrar: apiPinEntrar, apiPinDefinir: apiPinDefinir, apiPinBloquear: apiPinBloquear,
    apiBioRegistrar: apiBioRegistrar, apiBioEntrar: apiBioEntrar, apiBioRemover: apiBioRemover,
    apiPublicar: apiPublicar, apiSair: apiSair, apiAtalhoChave: apiAtalhoChave, apiAtalhoRemover: apiAtalhoRemover,
    apiSenhaDefinir: apiSenhaDefinir, apiAcerto: apiAcerto, apiConta: apiConta, apiImportar: apiImportar, apiDuplicados: apiDuplicados, apiLote: apiLote, apiDiarias: apiDiarias, apiDiariaConfig: apiDiariaConfig, apiMarcarVarios: apiMarcarVarios, apiLerComprovante: apiLerComprovante, apiAgente: apiAgente, apiAgenteChave: apiAgenteChave, apiFrase: apiFrase, apiLembrete: apiLembrete
  };
  const fn = ACOES_[req.acao];
  if (!fn) throw new Error('Ação inválida');
  const s = sessao_(req.token);
  EMAIL_API_ = s.email; SESSAO_API_ = s.id;
  return fn.apply(null, Array.isArray(req.args) ? req.args : []);
}

/* ------------------------------------------------------------------ hash e armazenamento */

function hashHex_(txt) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(txt))
    .map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
}

function aleatorio_() {
  return Utilities.getUuid().replace(/-/g, '') + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/** E-mail de quem está usando (sessão da API ou usuário logado no Google). */
function chaveUsuario_() {
  return emailAtual_() || String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
}

/** Propriedades por usuário. O script roda como o dono, então as do Google seriam de todos: separa por e-mail. */
function propsUsuario_() {
  const sp = SP_(), pre = 'U:' + chaveUsuario_() + ':';
  return {
    getProperty: k => sp.getProperty(pre + k),
    setProperty: (k, v) => sp.setProperty(pre + k, v),
    deleteProperty: k => sp.deleteProperty(pre + k)
  };
}

/* ------------------------------------------------------------------ login por código */

function enviarCodigo_(email) {
  email = String(email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('E-mail inválido.');
  // não revela se o e-mail está cadastrado: responde igual, mas só envia para quem pode
  if (!autorizado_(email)) return { enviado: true };
  const c = CacheService.getScriptCache(), k = 'cod_' + hashHex_(email);
  const atual = JSON.parse(c.get(k) || 'null');
  if (atual && Date.now() - atual.em < 45000) throw new Error('Espere alguns segundos para pedir outro código.');
  const codigo = String(100000 + (parseInt(hashHex_(aleatorio_()).slice(0, 8), 16) % 900000));
  c.put(k, JSON.stringify({ h: hashHex_(email + ':' + codigo), t: 0, em: Date.now() }), 600);
  MailApp.sendEmail({
    to: email,
    subject: 'Orçamento Casa — código ' + codigo,
    htmlBody: '<div style="font-family:system-ui,sans-serif;max-width:420px;margin:auto;padding:24px;text-align:center">' +
      '<div style="font-size:40px">🏠</div><h2 style="color:#0b8a4a;margin:8px 0">Orçamento Casa</h2>' +
      '<p>Seu código para entrar no app:</p><p style="font-size:34px;font-weight:800;letter-spacing:8px;margin:12px 0">' + codigo + '</p>' +
      '<p style="color:#6b7280;font-size:13px">Vale por 10 minutos. Se não foi você, ignore este e-mail.</p></div>',
    name: 'Orçamento Casa'
  });
  return { enviado: true };
}

function entrarComCodigo_(email, codigo) {
  email = String(email || '').trim().toLowerCase();
  const c = CacheService.getScriptCache(), k = 'cod_' + hashHex_(email);
  const atual = JSON.parse(c.get(k) || 'null');
  if (!atual) throw new Error('Código expirado. Peça outro.');
  if (atual.t >= 5) { c.remove(k); throw new Error('Muitas tentativas. Peça outro código.'); }
  if (hashHex_(email + ':' + String(codigo || '').trim()) !== atual.h) {
    atual.t++; c.put(k, JSON.stringify(atual), 600);
    throw new Error('Código incorreto.');
  }
  c.remove(k);
  if (!autorizado_(email)) throw new Error('Acesso restrito.');
  // entrar com código vale como desbloqueio (serve para quem esqueceu o PIN ou trocou de aparelho)
  return novaSessao_(email, true);
}

function novaSessao_(email, desbloqueia) {
  const token = aleatorio_(), id = hashHex_(token).slice(0, 32);
  SP_().setProperty('SES_' + id, JSON.stringify({ e: email, x: Date.now() + SESSAO_DIAS * 864e5 }));
  if (desbloqueia) CacheService.getScriptCache().put('lk_' + id, '1', PIN_MINUTOS * 60);
  return { token: token, email: email };
}

/* ------------------------------------------------------------------ senha de login (opcional) */
// Hash com sal e várias rodadas de SHA-256; 5 erros seguidos bloqueiam 15 min por e-mail.

function hashSenha_(senha, sal) {
  let h = sal + ':' + senha;
  for (let i = 0; i < 400; i++) h = hashHex_(h + ':' + sal);
  return h;
}

function apiSenhaDefinir(senha) {
  exigirApp_();
  const up = propsUsuario_();
  senha = String(senha || '');
  if (!senha) { up.deleteProperty('SENHA_HASH'); up.deleteProperty('SENHA_SAL'); return false; }
  if (senha.length < 8) throw new Error('A senha precisa ter pelo menos 8 caracteres.');
  if (/^(\d)\1+$|^(12345678|123456789|87654321|senha123|password)$/i.test(senha)) throw new Error('Senha fácil demais. Escolha outra.');
  const sal = aleatorio_().slice(0, 24);
  up.setProperty('SENHA_SAL', sal);
  up.setProperty('SENHA_HASH', hashSenha_(senha, sal));
  return true;
}

function senhaAtiva_() { return !!propsUsuario_().getProperty('SENHA_HASH'); }

function entrarComSenha_(email, senha) {
  email = String(email || '').trim().toLowerCase();
  const c = CacheService.getScriptCache(), ke = 'se_' + hashHex_(email).slice(0, 24);
  const erros = +(c.get(ke) || 0);
  if (erros >= 5) throw new Error('Muitas tentativas. Espere 15 minutos ou entre com o código por e-mail.');
  const sp = SP_();
  const h = sp.getProperty('U:' + email + ':SENHA_HASH'), sal = sp.getProperty('U:' + email + ':SENHA_SAL') || '';
  if (!h || !autorizado_(email) || hashSenha_(String(senha || ''), sal) !== h) {
    c.put(ke, String(erros + 1), 900);
    throw new Error('E-mail ou senha incorretos.');
  }
  c.put(ke, '0', 900);
  return novaSessao_(email, false); // a trava do app (PIN/Face ID) continua valendo
}

/** Valida o token; renova quando falta menos da metade do prazo. */
function sessao_(token) {
  if (!token) throw new Error('SESSAO_INVALIDA');
  const id = hashHex_(token).slice(0, 32), sp = SP_();
  const s = JSON.parse(sp.getProperty('SES_' + id) || 'null');
  if (!s || s.x < Date.now()) { if (s) sp.deleteProperty('SES_' + id); throw new Error('SESSAO_INVALIDA'); }
  if (!autorizado_(s.e)) { sp.deleteProperty('SES_' + id); throw new Error('SESSAO_INVALIDA'); }
  if (s.x - Date.now() < SESSAO_DIAS * 864e5 / 2) {
    s.x = Date.now() + SESSAO_DIAS * 864e5;
    sp.setProperty('SES_' + id, JSON.stringify(s));
  }
  return { id: id, email: s.e };
}

function apiSair() {
  exigirAcesso_();
  if (SESSAO_API_) SP_().deleteProperty('SES_' + SESSAO_API_);
  return true;
}

/* ------------------------------------------------------------------ Face ID (WebAuthn) */
// O aparelho confirma o rosto/digital; o servidor só aceita credenciais registradas por esse usuário.

function credsBio_() {
  try { return JSON.parse(propsUsuario_().getProperty('BIO') || '[]'); } catch (e) { return []; }
}

function apiBioRegistrar(credId) {
  exigirApp_();
  credId = String(credId || '');
  if (!/^[A-Za-z0-9_\-+/=]{16,512}$/.test(credId)) throw new Error('Credencial inválida.');
  const l = credsBio_().filter(x => x !== credId).concat([credId]).slice(-5);
  propsUsuario_().setProperty('BIO', JSON.stringify(l));
  return true;
}

function apiBioEntrar(credId) {
  exigirAcesso_();
  if (credsBio_().indexOf(String(credId || '')) < 0) throw new Error('Face ID não cadastrado neste aparelho. Use o PIN ou o código por e-mail.');
  CacheService.getScriptCache().put(chaveLock_(), '1', PIN_MINUTOS * 60);
  return true;
}

function apiBioRemover(credId) {
  exigirApp_();
  const l = credId ? credsBio_().filter(x => x !== credId) : [];
  if (l.length) propsUsuario_().setProperty('BIO', JSON.stringify(l)); else propsUsuario_().deleteProperty('BIO');
  return true;
}

/* ------------------------------------------------------------------ Apple Pay (automação "Transação" do app Atalhos) */
// O iPhone chama POST /exec com {acao:'atalho', chave, valor, loja, cartao} a cada pagamento por aproximação.
// A chave é só para isso (lança despesas); não abre o app nem lê dados.

/** tipo: '' (Apple Pay/banco) | 'siri' | 'widget' — cada um tem sua chave; gerar uma não derruba as outras. */
function apiAtalhoChave(tipo) {
  exigirApp_();
  const slot = tipo === 'siri' || tipo === 'widget' ? 'ATK_' + tipo.toUpperCase() : 'ATK';
  const antiga = propsUsuario_().getProperty(slot);
  if (antiga) SP_().deleteProperty('ATK_' + antiga);
  const chave = (slot === 'ATK' ? 'ap_' : slot === 'ATK_SIRI' ? 'sr_' : 'wd_') + aleatorio_().slice(0, 40), h = hashHex_(chave).slice(0, 32);
  SP_().setProperty('ATK_' + h, chaveUsuario_());
  propsUsuario_().setProperty(slot, h);
  return { chave: chave };
}
function chavesExtras_() { const p = propsUsuario_(); return { siri: !!p.getProperty('ATK_SIRI'), widget: !!p.getProperty('ATK_WIDGET') }; }

function apiAtalhoRemover() {
  exigirAcesso_();
  const h = propsUsuario_().getProperty('ATK');
  if (h) { SP_().deleteProperty('ATK_' + h); propsUsuario_().deleteProperty('ATK'); }
  return true;
}

function atalhoAtivo_() { return !!propsUsuario_().getProperty('ATK'); }

/** "R$ 45,90", "45.90", "BRL 1.234,56" -> número */
function valorLivre_(v) { return Math.abs(num_(String(v == null ? '' : v).replace(/[^\d,.\-]/g, ''))); }

/** "IFOOD *RESTAURANTE" -> "Ifood Restaurante" */
function nomeLoja_(s) {
  s = String(s || '').replace(/[*_#]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!s) return 'Compra Apple Pay';
  return s === s.toUpperCase() ? s.toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase()) : s;
}

function comChaveAtalho_(req, fn) {
  const h = hashHex_(String(req.chave || '')).slice(0, 32);
  const email = SP_().getProperty('ATK_' + h);
  if (!email || !autorizado_(email)) throw new Error('Chave do atalho inválida. Gere outra em Mais › Apple Pay e Siri.');
  EMAIL_API_ = email;
  return fn(email);
}

function lancarAtalho_(req) {
  const h = hashHex_(String(req.chave || '')).slice(0, 32);
  const email = SP_().getProperty('ATK_' + h);
  if (!email || !autorizado_(email)) { chaveErrada_(req); throw new Error('Chave do atalho inválida. Copie a chave do atalho do Apple Pay (começa com ap_) ou gere outra em Mais › Lançamento automático.'); }
  EMAIL_API_ = email;
  try {
    const r = lancarAtalhoValido_(req, email);
    registrarDisparo_(req, r.msg);
    return r;
  } catch (e) {
    registrarDisparo_(req, '⚠️ ' + String(e.message || e));
    throw e;
  }
}

/** Chamada com chave errada não tem dono: guarda as 5 últimas (só o começo da chave) para a tela Situação avisar. */
function chaveErrada_(req) {
  const sp = SP_();
  let l = [];
  try { l = JSON.parse(sp.getProperty('ATK_INVALIDA') || '[]'); } catch (e) { }
  const ch = String(req.chave || '');
  l.unshift({ em: Utilities.formatDate(new Date(), tz_(), 'dd/MM HH:mm'), tipo: req.frase ? 'siri' : (req.texto || req.titulo || req.app) ? 'banco' : 'applepay', ini: ch ? ch.slice(0, 6) + '…' : '(vazia)', app: String(req.app || '').slice(0, 30) });
  sp.setProperty('ATK_INVALIDA', JSON.stringify(l.slice(0, 5)));
}

/** Guarda os 10 últimos disparos do atalho (para conferir no app se a automação está chegando). */
function registrarDisparo_(req, resultado) {
  const tipo = req.frase ? 'siri' : (req.texto || req.titulo || req.app) ? 'banco' : 'applepay';
  const em = Utilities.formatDate(new Date(), tz_(), 'dd/MM HH:mm'), p = propsUsuario_();
  let l = [], ult = {};
  try { l = JSON.parse(p.getProperty('ATK_LOG') || '[]'); } catch (e) { }
  try { ult = JSON.parse(p.getProperty('ATK_ULT') || '{}'); } catch (e) { }
  const txt = req._original || [req.titulo, req.texto].filter(Boolean).join(' · ').replace(/\s+/g, ' ');
  l.unshift({ em: em, tipo: tipo, app: String(req.app || req.cartao || '').slice(0, 30), loja: String(tipo === 'banco' && txt ? '“' + txt.slice(0, 120) + '”' : (req.loja || req.frase || '')).slice(0, 130), valor: String(req.valor == null ? '' : req.valor).slice(0, 20), r: String(resultado).slice(0, 100) });
  ult[tipo] = { em: em, r: String(resultado).slice(0, 100) };
  p.setProperty('ATK_LOG', JSON.stringify(l.slice(0, 30)));
  p.setProperty('ATK_ULT', JSON.stringify(ult));
}

/**
 * Lê uma notificação de Pix. Ex.:
 *  "Pix enviado: você enviou R$ 50,00 para MARIA SILVA"   ·   "Você fez um Pix de R$ 120,00 para Padaria X"
 *  "Pix realizado. Valor: R$ 45,90. Para: Mercado Bom Preço"
 *  "Pix recebido: você recebeu R$ 300,00 de JOAO PEREIRA" · "Você recebeu um Pix de FULANO no valor de R$ 80,00"
 * Devolve { pix: 'saiu'|'entrou', valor, nome }, { ignorar: true } (agendado, devolvido…) ou null se não é Pix.
 */
function lerPix_(texto) {
  const t = String(texto || '').replace(/\s+/g, ' ').trim(), n = norm_(t);
  // Pix, ou transferência sem cartão (alguns bancos, como o BTG, avisam "Transferência enviada… para Fulano" sem a palavra Pix)
  const transf = /transfer[eê]ncia|\bted\b|\btransferiu\b/.test(n) || (/\b(enviou|enviad[ao]|valor enviado)\b/.test(n) && /\bpara\b/.test(n));
  if (!/\bpix\b/.test(n) && !(transf && !/cart[aã]o|compra|credito|debito|fatura|boleto/.test(n))) return null;
  if (/agendad|cancelad|devolu|devolvid|estorn|nao (foi )?(realizad|conclu|efetuad)|falh|recusad|limite|chave pix|cadastr|cobranca|qr ?code gerado|aguardando/.test(n)) return { ignorar: true };
  let dir = '';
  if (/pix recebido|recebeu|recebido de|caiu|chegou um pix/.test(n)) dir = 'entrou';
  else if (/enviad|enviou|realizad|efetuad|pagou|pagamento|fez um pix|fez pix|transferiu|feito/.test(n)) dir = 'saiu';
  if (!dir) return null;
  const mv = t.match(/R\$\s?(\d{1,3}(?:\.\d{3})*,\d{2}|\d+(?:[.,]\d{2})?)/);
  if (!mv) return null;
  const fim = '(?=\\s+(?:no valor|em \\d|dia \\d|às \\d|as \\d|com sucesso|cpf|cnpj)|\\s*[.,;!(:]|\\s+-\\s|$)';
  let nome = '';
  const achar = re => { const r = new RegExp(re, 'gi'); let m; while ((m = r.exec(t))) { if (!/^r\$/i.test(m[1]) && /[a-zà-ú]/i.test(m[1])) return m[1]; } return ''; };
  nome = dir === 'saiu' ? achar('\\bpara:?\\s+(.+?)' + fim) : (achar('\\b(?:de|remetente):?\\s+(.+?)' + fim) || achar('\\bpor\\s+(.+?)' + fim));
  nome = nome.replace(/\b(?:um|uma)\s+pix\b.*$/i, '').replace(/[*]{2,}.*$/, '').replace(/[.,;:]+$/, '').trim();
  return { pix: dir, valor: mv[1], nome: nome };
}

/**
 * Lê o texto de uma notificação de compra do banco. Ex.:
 *  "Compra aprovada no cartão final 1234 de R$ 47,58 em UBER *TRIP em 03/12 às 18:45."
 *  "Compra de R$ 21,80 aprovada em BISCOITE PLAZA SUL"   ·   "Você gastou R$ 12,00 no IFOOD"
 * Devolve null se não for compra (Pix recebido, fatura, estorno, propaganda…).
 */
function lerNotificacao_(texto) {
  const t = String(texto || '').replace(/\s+/g, ' ').trim(), n = norm_(t);
  if (!t) return null;
  if (/estorno|cancelad|recusad|negad|nao aprovad|pix recebido|recebeu|transferencia recebida|deposito|fatura (fechou|vence|disponivel|paga|quitada)|pagamento (da|de|recebido da) fatura|fatura do cartao foi paga|boleto|vence|vencimento|se ainda nao|lembrete|debito automatico|agendad|aplicacao|investiment|resgate|limite disponivel|cashback|rendeu|oferta|promoc/.test(n)) return null;
  if (!/compra|gast|pagamento|pagou|debito|credito|aprovad|transacao/.test(n)) return null;
  const mv = t.match(/R\$\s?(\d{1,3}(?:\.\d{3})*,\d{2}|\d+(?:[.,]\d{2})?)/);
  if (!mv) return null;
  // tira "no cartão (de crédito) final 1234" do caminho antes de procurar a loja
  const depois = t.slice(mv.index + mv[0].length).replace(/\b(?:no|com o|com|do)\s+cart[aã]o\b[^,.;]*?final\s+\d{4}/i, '');
  let loja = '';
  const ml = depois.match(/^[^a-z0-9]*?(?:aprovad[ao]s?\s+)?(?:\b(?:em|no|na|com|para)\b)\s+(.+?)(?=\s+(?:em|dia|no dia|às|as)\s+\d|\s+às\b|[.,;!]\s|[.;!]$|$)/i);
  if (ml) loja = ml[1];
  if (!loja) { const ma = t.match(/(?:\b(?:em|no|na)\b)\s+([A-Z0-9*][A-Z0-9 *&'.-]{2,})/); if (ma) loja = ma[1]; }
  loja = loja.replace(/\b(cart[aã]o|final)\b.*$/i, '').replace(/[.,;]+$/, '').trim();
  const mc = t.match(/final\s+(\d{4})/i);
  return { valor: mv[1], loja: loja || 'Compra no cartão', cartao: mc ? 'final ' + mc[1] : '' };
}

/** Pix enviado = despesa "Pix para Fulano"; recebido = receita "Pix de Fulano". Pix entre vocês/suas contas é ignorado. */
function lancarPix_(pix, req, email) {
  const valor = valorLivre_(pix.valor);
  if (!valor) throw new Error('Valor do Pix não encontrado.');
  const base = lerBase_(), eu = base.pes.filter(p => p.emails.indexOf(email) >= 0)[0];
  const nome = pix.nome ? nomeLoja_(pix.nome) : '';
  // transferência entre vocês (ou entre as suas contas): nome de alguém da aba Pessoas
  const primeiro = norm_(nome).split(' ')[0];
  const daCasa = primeiro ? base.pes.find(p => norm_(p.nome).split(' ')[0] === primeiro) : null;
  // para você mesmo (outra conta sua): sempre ignora. Para outra pessoa da casa: depende da preferência.
  if (daCasa && (daCasa === eu || prefs_().pixCasa !== 'despesa')) return { ok: true, msg: 'Ignorado (' + (daCasa === eu ? 'Pix entre suas contas' : 'Pix entre vocês') + ': ' + nome + ')' };
  const entrou = pix.pix === 'entrou';
  const c = CacheService.getScriptCache(), kd = 'atk_' + hashHex_(email + ':' + (entrou ? 'rec:' : '') + valor).slice(0, 24);
  const desc = entrou ? 'Pix de ' + (nome || 'alguém') : 'Pix para ' + (nome || 'alguém');
  if (c.get(kd)) return { ok: true, msg: 'Já lançado: ' + desc + ' ' + brl_(valor) };
  c.put(kd, '1', 900);
  const tipo = entrou ? TIPO.rec : TIPO.desp;
  salvarLanc_({ tipo: tipo, desc: desc, cat: entrou ? categoriaPara_(nome, TIPO.rec) : categoriaPara_(nome || desc, TIPO.desp), valor: valor, data: new Date(),
    quem: eu ? eu.nome : CASA, pag: ('Pix ' + String(req.app || '').trim()).trim().slice(0, 40), status: 'pago',
    obs: req._original ? 'Veio da notificação' + (req.app ? ' do ' + String(req.app).trim() : '') + ': “' + req._original.slice(0, 200) + '”' : '' }, email, 'pix');
  return { ok: true, msg: '✅ ' + desc + ' ' + brl_(valor) + ' lançado' };
}

/**
 * O atalho montado pelo iPhone às vezes manda o corpo da notificação com outro nome
 * ("corpo", "body", "mensagem", "notificacao"…) ou dentro de um objeto. Junta todo texto que chegou.
 */
function textoDoAtalho_(req) {
  if (req.texto) return String(req.texto);
  const fora = ['acao', 'chave', 'valor', 'loja', 'cartao', 'app', 'titulo'];
  const partes = [];
  const juntar = v => {
    if (v == null) return;
    if (typeof v === 'object') { Object.keys(v).forEach(k => juntar(v[k])); return; }
    const t = String(v).trim(); if (t) partes.push(t);
  };
  Object.keys(req).filter(k => fora.indexOf(k) < 0).forEach(k => juntar(req[k]));
  return partes.join(' ');
}

function lancarAtalhoValido_(req, email) {
  if (req.frase) return lancarFrase_(req.frase, email, 'siri');
  if (!req.valor && !req.texto) { const tx = textoDoAtalho_(req); if (tx) req.texto = tx; }
  if (req.texto && !req.valor) {
    const txt = String(req.titulo || '') + ' ' + String(req.texto);
    req._original = [req.titulo, req.texto].filter(Boolean).join(' · ').replace(/\s+/g, ' ');
    const lemb = registrarLembrete_(txt, req, email);
    if (lemb) return lemb;
    const pix = lerPix_(txt);
    if (pix) return pix.ignorar ? { ok: true, msg: 'Ignorado (Pix agendado/devolvido)' } : lancarPix_(pix, req, email);
    const lido = lerNotificacao_(txt);
    if (!lido) return { ok: true, msg: 'Ignorado (não é compra)' };
    req.valor = lido.valor; req.loja = lido.loja;
    req.cartao = [String(req.app || '').trim(), lido.cartao].filter(String).join(' ') || req.cartao;
  }
  const valor = valorLivre_(req.valor);
  if (!valor) {
    const campos = Object.keys(req).filter(k => k !== 'chave' && k !== 'acao' && String(req[k] == null ? '' : req[k]).trim());
    throw new Error('Nada para ler: o atalho não mandou o texto da notificação' + (campos.length ? ' (chegou: ' + campos.join(', ') + ')' : ' (chegou vazio)'));
  }
  const loja = nomeLoja_(req.loja === 'Compra no cartão' && req.app ? 'Compra no cartão ' + String(req.app).trim() : req.loja);
  const origem = req._original ? ('Veio da notificação' + (req.app ? ' do ' + String(req.app).trim() : '') + ': “' + req._original.slice(0, 200) + '”') : (req.valor ? 'Veio do Apple Pay' + (req.cartao ? ' (' + String(req.cartao).slice(0, 30) + ')' : '') : '');
  // mesma compra pode chegar 2x (aproximação + notificação do banco, ou disparo repetido):
  // ignora o mesmo valor em 15 minutos
  const c = CacheService.getScriptCache(), kd = 'atk_' + hashHex_(email + ':' + valor).slice(0, 24);
  if (c.get(kd)) return { ok: true, msg: 'Já lançado: ' + loja + ' ' + brl_(valor) };
  c.put(kd, '1', 900);
  const base = lerBase_(), eu = base.pes.filter(p => p.emails.indexOf(email) >= 0)[0];
  salvarLanc_({ tipo: TIPO.desp, desc: loja, cat: categoriaPara_(loja, TIPO.desp), valor: valor, data: new Date(),
    quem: eu ? eu.nome : CASA, pag: String(req.cartao || 'Apple Pay').trim().slice(0, 40), status: 'pago', obs: origem }, email, 'apple pay');
  return { ok: true, msg: '✅ ' + loja + ' ' + brl_(valor) + ' lançado' };
}

// ---- src/app/Setup.js
/**
 * Setup.js — cria e formata a planilha "Orçamento Casa 2.0". Rode pelo editor do Apps Script:
 *   1) setup()              cria a planilha na sua conta, com categorias, caixinhas e pessoas iniciais
 *   2) importarHistorico()  (opcional) traz a planilha antiga — ver Importar.js
 * Pode rodar setup() de novo a qualquer momento: ele só completa o que falta (não apaga dados).
 */

function setup() {
  exigirAcesso_();
  const props = SP_();
  let id = props.getProperty('PLANILHA_ID'), ss;
  if (id) ss = SpreadsheetApp.openById(id);
  else {
    ss = SpreadsheetApp.create('Orçamento Casa 2.0');
    props.setProperty('PLANILHA_ID', ss.getId());
  }
  ss.setSpreadsheetTimeZone(tz_());
  // fórmulas são gravadas com a planilha em inglês (vírgula como separador) e só depois
  // ela vai para pt_BR: o Google converte as fórmulas sozinho (evita #ERROR! de separador)
  ss.setSpreadsheetLocale('en_US');

  const fmtRS = '"R$" #,##0.00', fmtDia = 'dd/mm/yyyy', fmtMes = 'mmm/yyyy', fmtHora = 'dd/mm/yyyy hh:mm';

  const shRes = prepararAba_(ss, ABA.resumo, ['Mês', 'Receitas', 'Despesas', 'Guardado', 'Saldo', 'Pendente a pagar'], [100, 120, 120, 120, 120, 140]);
  const shL = prepararAba_(ss, ABA.lanc, COLS.lanc, [90, 90, 85, 220, 140, 110, 80, 110, 85, 150, 80, 70, 160, 180, 130, 70]);
  const shF = prepararAba_(ss, ABA.fixos, COLS.fixos, [90, 85, 220, 140, 110, 50, 80, 110, 150, 90, 80, 60, 80]);
  const shC = prepararAba_(ss, ABA.cat, COLS.cat, [170, 90, 60, 90, 120]);
  const shX = prepararAba_(ss, ABA.cx, COLS.cx, [190, 60, 120, 120]);
  const shP = prepararAba_(ss, ABA.pes, COLS.pes, [120, 230, 150, 90, 80]);
  const shLog = prepararAba_(ss, ABA.log, COLS.log, [140, 190, 80, 80, 110, 90, 200, 260]);
  shLog.hideSheet();

  // dados iniciais (só se a aba estiver vazia)
  semear_(shC, CATEGORIAS_PADRAO);
  semear_(shX, CAIXINHAS_PADRAO);
  const dono = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (dono && !props.getProperty('DONO')) props.setProperty('DONO', dono);
  semear_(shP, [['Bruce', dono, '', '#16a34a'], ['Pedro', '', '', '#7c3aed']]);

  // formatos
  shL.getRange('B2:B').setNumberFormat(fmtDia);
  shL.getRange('F2:F').setNumberFormat(fmtRS);
  shL.getRange('O2:O').setNumberFormat(fmtHora);
  shF.getRange('E2:E').setNumberFormat(fmtRS);
  shF.getRange('J2:J').setNumberFormat(fmtMes);
  shC.getRange('E2:E').setNumberFormat(fmtRS);
  shX.getRange('C2:D').setNumberFormat(fmtRS);
  shRes.getRange('A2:A').setNumberFormat(fmtMes);
  shRes.getRange('B2:F').setNumberFormat(fmtRS);

  // listas suspensas
  const lista = (rng, itens) => rng.setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(itens, true).setAllowInvalid(false).build());
  lista(shL.getRange('C2:C'), [TIPO.desp, TIPO.rec, TIPO.guardar, TIPO.resgatar]);
  lista(shF.getRange('B2:B'), [TIPO.desp, TIPO.rec, TIPO.guardar, TIPO.resgatar]);
  lista(shL.getRange('I2:I'), [STATUS.pago, STATUS.pendente]);
  lista(shC.getRange('B2:B'), [TIPO.desp, TIPO.rec]);
  const deAba = (rng, aba) => rng.setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInRange(ss.getSheetByName(aba).getRange('A2:A'), true).setAllowInvalid(true).build());
  deAba(shL.getRange('E2:E'), ABA.cat);
  deAba(shF.getRange('D2:D'), ABA.cat);
  deAba(shL.getRange('J2:J'), ABA.cx);
  deAba(shF.getRange('I2:I'), ABA.cx);
  shF.getRange('L2:L').setDataValidation(SpreadsheetApp.newDataValidation().requireCheckbox().build());

  // cores: pendente em vermelho claro, receita em verde
  const area = shL.getRange('A2:O');
  shL.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND($A2<>"",$I2="' + STATUS.pendente + '")')
      .setBackground('#fdecea').setRanges([area]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$C2="' + TIPO.rec + '"')
      .setFontColor('#0f7a4a').setRanges([shL.getRange('F2:F')]).build()
  ]);
  shRes.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenNumberLessThan(0).setFontColor('#b42318')
      .setRanges([shRes.getRange('E2:E')]).build()
  ]);

  // Resumo por mês (fórmulas: continua certo mesmo editando direto na planilha)
  const L = "'" + ABA.lanc + "'";
  const noMes = m => 'IFERROR(EOMONTH(' + L + '!B2:B,-1)+1=' + m + ',FALSE)';
  const somaTipo = (m, tipo, extra) => 'SUMPRODUCT(' + noMes(m) + '*(' + L + '!C2:C="' + tipo + '")' + (extra || '') + '*' + L + '!F2:F)';
  shRes.getRange('A2').setFormula('=IFERROR(SORT(UNIQUE(FILTER(EOMONTH(' + L + '!B2:B,-1)+1, ' + L + '!B2:B<>""))))');
  shRes.getRange('B2').setFormula('=MAP(A2:A, LAMBDA(m, IF(m="",, ' + somaTipo('m', TIPO.rec) + ')))');
  shRes.getRange('C2').setFormula('=MAP(A2:A, LAMBDA(m, IF(m="",, ' + somaTipo('m', TIPO.desp) + ')))');
  shRes.getRange('D2').setFormula('=MAP(A2:A, LAMBDA(m, IF(m="",, ' + somaTipo('m', TIPO.guardar) + '-' + somaTipo('m', TIPO.resgatar) + ')))');
  shRes.getRange('E2').setFormula('=MAP(A2:A, B2:B, C2:C, D2:D, LAMBDA(m, r, d, g, IF(m="",, r-d-g)))');
  shRes.getRange('F2').setFormula('=MAP(A2:A, LAMBDA(m, IF(m="",, ' + somaTipo('m', TIPO.desp, '*(' + L + '!I2:I="' + STATUS.pendente + '")') + ')))');

  SpreadsheetApp.flush();
  ss.setSpreadsheetLocale('pt_BR');

  ['Página1', 'Sheet1', 'Planilha1'].forEach(n => {
    const s = ss.getSheetByName(n);
    if (s && s.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s);
  });
  ss.setActiveSheet(shRes);
  ss.moveActiveSheet(1);

  instalarGatilho_();
  Logger.log('✅ Planilha pronta: ' + ss.getUrl());
  return ss.getUrl();
}

function prepararAba_(ss, nome, cab, larguras) {
  let sh = ss.getSheetByName(nome);
  if (!sh) sh = ss.insertSheet(nome);
  sh.getRange(1, 1, 1, cab.length).setValues([cab])
    .setFontWeight('bold').setBackground('#0f5132').setFontColor('#ffffff');
  sh.setFrozenRows(1);
  (larguras || []).forEach((w, i) => sh.setColumnWidth(i + 1, w));
  return sh;
}

function semear_(sh, linhas) {
  if (sh.getLastRow() > 1 || !linhas.length) return;
  sh.getRange(2, 1, linhas.length, linhas[0].length).setValues(linhas);
}

/** Todo dia 1º, às 6h, cria os lançamentos dos fixos do mês (o app também faz isso ao abrir). */
function instalarGatilho_() {
  ScriptApp.getProjectTriggers()
    .filter(t => ['gerarProximoMesAuto', 'gerarFixosAuto'].indexOf(t.getHandlerFunction()) >= 0)
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('gerarFixosAuto').timeBased().onMonthDay(1).atHour(6).create();
}

function gerarFixosAuto() {
  exigirAcesso_();
  const hoje = mesAtual_();
  const n = garantirMes_(hoje, 'automático') + garantirMes_(proximoMes_(hoje), 'automático');
  Logger.log(n + ' lançamentos criados a partir dos fixos.');
}

/** Compartilha a planilha com todas as pessoas que têm e-mail (rode depois de cadastrar a Pedro). */
function compartilhar() {
  exigirAcesso_();
  const ss = ss_();
  lerBase_().pes.forEach(p => p.emails.forEach(e => {
    try { ss.addEditor(e); Logger.log('✅ ' + e); } catch (err) { Logger.log('⚠️ ' + e + ': ' + err); }
  }));
}

// ---- src/app/Publicar.js
/**
 * Publicar.js — publica a versão mais recente do código no link /exec do app, sem abrir o editor.
 * Usa a API do Apps Script com o login de quem clica (precisa ser o dono do projeto e ter a
 * "API do Google Apps Script" ativada em script.google.com/home/usersettings — a mesma do clasp).
 *
 * Pelo editor: execute publicarNovaVersao().  Pelo app: Mais › Atualização do app › Publicar.
 */

function publicarNovaVersao() {
  exigirAcesso_();
  const msg = publicar_();
  Logger.log('✅ ' + msg);
  return msg;
}

/** Botão do app (só o dono vê). Devolve a mensagem e a URL para recarregar. */
function apiPublicar() {
  const email = exigirApp_();
  if (!ehDono_(email)) throw new Error('Só o dono do projeto pode publicar.');
  const msg = publicar_();
  log_(email, 'app', 'publicar', 'app', '', msg, versaoApp_());
  return { msg: msg, url: urlDoApp_() };
}

function ehDono_(email) {
  const dono = cfg_('DONO');
  return !!email && (dono ? dono.toLowerCase() === email : DEFAULTS.ALLOWED_EMAILS.split(',').indexOf(email) >= 0);
}

function versaoApp_() {
  return typeof VERSAO_APP === 'string' ? VERSAO_APP : 'dev';
}

function publicar_() {
  const id = ScriptApp.getScriptId(), tok = ScriptApp.getOAuthToken();
  const api = 'https://script.googleapis.com/v1/projects/' + id;
  const chamar = (metodo, caminho, corpo) => {
    const op = { method: metodo, headers: { Authorization: 'Bearer ' + tok }, muteHttpExceptions: true };
    if (corpo) { op.contentType = 'application/json'; op.payload = JSON.stringify(corpo); }
    const r = UrlFetchApp.fetch(api + caminho, op), txt = r.getContentText();
    if (r.getResponseCode() >= 300) {
      if (/User has not enabled/i.test(txt)) {
        throw new Error('Ative a "API do Google Apps Script" em script.google.com/home/usersettings e tente de novo.');
      }
      if (/has not been used|is disabled|SERVICE_DISABLED/i.test(txt)) {
        // a API está desligada no projeto do Google Cloud ligado ao script (não na sua conta)
        const link = (txt.match(/https:\/\/console\.developers\.google\.com\/apis\/api\/script\.googleapis\.com\/overview\?project=\d+/) || [''])[0];
        throw new Error('A API do Apps Script está desligada no projeto Google Cloud do script. ' +
          (link ? 'Ative em: ' + link + ' — ' : '') + 'enquanto isso, publique por Implantar › Gerenciar implantações › Nova versão.');
      }
      throw new Error('API do Apps Script ' + r.getResponseCode() + ': ' + txt.slice(0, 200));
    }
    return txt ? JSON.parse(txt) : {};
  };
  const deps = (chamar('get', '/deployments').deployments || []).filter(d =>
    d.deploymentConfig && d.deploymentConfig.versionNumber && (d.entryPoints || []).some(e => e.entryPointType === 'WEB_APP'));
  if (!deps.length) throw new Error('Não há implantação de App da Web. Crie uma em Implantar › Nova implantação.');
  const v = chamar('post', '/versions', { description: 'Publicado pelo app · ' + versaoApp_() });
  deps.forEach(d => chamar('put', '/deployments/' + d.deploymentId, {
    deploymentConfig: { scriptId: id, versionNumber: v.versionNumber, manifestFileName: 'appsscript', description: 'v' + v.versionNumber + ' · ' + versaoApp_() }
  }));
  return 'Versão ' + v.versionNumber + ' publicada (' + versaoApp_() + ')';
}

// ---- src/app/Acertos.js
/**
 * Acertos.js — o que um deve ao outro (ex.: "devo à Pedro a metade do mercado").
 * Aba "Acertos" (criada sozinha): ID | Data | De | Para | Descrição | Valor | Status | Atualizado por | Atualizado em
 * Não entra no orçamento do mês: é só o controle entre as pessoas.
 */
const ABA_ACERTOS = 'Acertos';
const COLS_ACERTOS = ['ID', 'Data', 'De', 'Para', 'Descrição', 'Valor', 'Status', 'Atualizado por', 'Atualizado em'];

function abaAcertos_() {
  const ss = ss_();
  let sh = ss.getSheetByName(ABA_ACERTOS);
  if (!sh) {
    sh = ss.insertSheet(ABA_ACERTOS);
    sh.getRange(1, 1, 1, COLS_ACERTOS.length).setValues([COLS_ACERTOS]).setFontWeight('bold').setBackground('#312e81').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

function lerAcertos_() {
  return lerAba_(ABA_ACERTOS, COLS_ACERTOS.length, abaAcertos_).map((r, i) => ({
    row: i + 2, id: String(r[0]), data: paraData_(r[1]), de: String(r[2]), para: String(r[3]), desc: String(r[4]),
    valor: num_(r[5]), pago: statusNorm_(r[6]) === 'pago', por: String(r[7]), em: paraData_(r[8])
  })).filter(a => a.id && a.valor);
}

/** Saldo entre eu e cada outra pessoa: positivo = eu devo a ela. */
function resumoAcertos_(eu) {
  const ls = lerAcertos_(), pend = ls.filter(a => !a.pago && (norm_(a.de) === norm_(eu) || norm_(a.para) === norm_(eu)));
  const saldo = {};
  pend.forEach(a => {
    const outro = norm_(a.de) === norm_(eu) ? a.para : a.de, sinal = norm_(a.de) === norm_(eu) ? 1 : -1;
    saldo[outro] = r2_((saldo[outro] || 0) + sinal * a.valor);
  });
  const recentes = ls.filter(a => norm_(a.de) === norm_(eu) || norm_(a.para) === norm_(eu))
    .sort((a, b) => (a.pago - b.pago) || (b.data - a.data)).slice(0, 40)
    .map(a => ({ id: a.id, data: isoDe_(a.data), de: a.de, para: a.para, desc: a.desc, valor: a.valor, pago: a.pago }));
  return { saldo: Object.keys(saldo).map(k => ({ pessoa: k, valor: saldo[k] })).filter(x => x.valor), itens: recentes };
}

/** o: {id?, de, para, desc, valor, data?, pago?} */
function salvarAcerto_(o, email) {
  return comLock_(() => {
    const valor = Math.abs(num_(o.valor));
    if (!valor) throw new Error('Informe o valor.');
    if (!o.de || !o.para || norm_(o.de) === norm_(o.para)) throw new Error('Escolha quem deve para quem.');
    const sh = abaAcertos_(), id = o.id || novoId_('A');
    const linha = [id, paraData_(o.data) || new Date(), o.de, o.para, String(o.desc || '').trim() || 'Acerto', valor, o.pago ? STATUS.pago : STATUS.pendente, email, new Date()];
    const atual = lerAcertos_().filter(a => a.id === id)[0];
    if (atual) sh.getRange(atual.row, 1, 1, linha.length).setValues([linha]);
    else sh.getRange(sh.getLastRow() + 1, 1, 1, linha.length).setValues([linha]);
    log_(email, 'app', atual ? 'editado' : 'criado', ABA_ACERTOS, id, linha[4], o.de + ' → ' + o.para + ' ' + brl_(valor));
    return id;
  });
}

function apiAcerto(acao, o, chave) {
  const email = exigirApp_();
  o = o || {};
  if (acao === 'salvar') salvarAcerto_(o, email);
  else if (acao === 'pago' || acao === 'reabrir') {
    comLock_(() => {
      const a = lerAcertos_().filter(x => x.id === o.id)[0];
      if (!a) throw new Error('Acerto não encontrado.');
      abaAcertos_().getRange(a.row, 7, 1, 3).setValues([[acao === 'pago' ? STATUS.pago : STATUS.pendente, email, new Date()]]);
      log_(email, 'app', acao, ABA_ACERTOS, a.id, a.desc, brl_(a.valor));
    });
  } else if (acao === 'excluir') {
    comLock_(() => {
      const a = lerAcertos_().filter(x => x.id === o.id)[0];
      if (a) abaAcertos_().deleteRow(a.row);
    });
  } else throw new Error('Ação inválida.');
  return dadosMes_(chaveValida_(chave, prefs_()), email);
}

// ---- src/app/Contas.js
/**
 * Contas.js — contas e cartões (aba "Contas", criada sozinha).
 *   Nome | Tipo | Ícone | Cor | Saldo inicial | Fechamento | Vencimento | Limite | Reconhecer | Ativo
 * Tipo: Conta corrente · Cartão de crédito · Dinheiro · Investimento
 * "Reconhecer": palavras que identificam a conta no campo Pagamento do lançamento
 *   (ex.: "itau, uniclass, final 1234") — assim o Apple Pay / notificação caem no cartão certo.
 */
const ABA_CONTAS = 'Contas';
const COLS_CONTAS = ['Nome', 'Tipo', 'Ícone', 'Cor', 'Saldo inicial', 'Fechamento', 'Vencimento', 'Limite', 'Reconhecer', 'Ativo'];
const TIPOS_CONTA = ['Conta corrente', 'Cartão de crédito', 'Dinheiro', 'Investimento'];
let CONTAS_CACHE_ = null; // preenchido em dadosMes_ para grupoLanc_ reconhecer cartões cadastrados

function abaContas_() {
  const ss = ss_();
  let sh = ss.getSheetByName(ABA_CONTAS);
  if (!sh) {
    sh = ss.insertSheet(ABA_CONTAS);
    sh.getRange(1, 1, 1, COLS_CONTAS.length).setValues([COLS_CONTAS]).setFontWeight('bold').setBackground('#312e81').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

function lerContas_() {
  return lerAba_(ABA_CONTAS, COLS_CONTAS.length, abaContas_).map((r, i) => ({
    row: i + 2, nome: String(r[0]).trim(), tipo: TIPOS_CONTA.indexOf(String(r[1])) >= 0 ? String(r[1]) : 'Conta corrente',
    icone: String(r[2] || ''), cor: String(r[3] || '#4f46e5'), inicial: num_(r[4]),
    fechamento: Math.min(31, Math.max(0, parseInt(r[5], 10) || 0)), vencimento: Math.min(31, Math.max(0, parseInt(r[6], 10) || 0)),
    limite: num_(r[7]), reconhecer: String(r[8] || ''), ativo: simNao_(r[9])
  })).filter(c => c.nome);
}

/** Acha a conta de um lançamento pelo campo Pagamento (nome ou palavras de "Reconhecer"). */
function contaDoPag_(pag, contas) {
  const p = norm_(pag);
  if (!p) return null;
  let melhor = null, tam = 0;
  contas.forEach(c => {
    [c.nome].concat(c.reconhecer.split(/[,;]/)).map(norm_).filter(x => x.length >= 2).forEach(t => {
      if (p.indexOf(t) >= 0 && t.length > tam) { melhor = c; tam = t.length; }
    });
  });
  return melhor;
}

/** Em que fatura cai uma compra no cartão: { fecha: Date, vence: Date, chave: 'yyyy-MM' do vencimento }. */
function faturaDa_(data, cartao) {
  const F = cartao.fechamento || 31, V = cartao.vencimento || 10;
  const y = data.getFullYear(), m = data.getMonth();
  const ult = (yy, mm) => new Date(yy, mm + 1, 0).getDate();
  // fechamento no mês da compra se a compra foi até o dia do fechamento; senão no mês seguinte
  let fy = y, fm = m;
  if (data.getDate() > Math.min(F, ult(y, m))) { fm++; if (fm > 11) { fm = 0; fy++; } }
  const fecha = new Date(fy, fm, Math.min(F, ult(fy, fm)));
  // vencimento: mesmo mês do fechamento se o dia de vencimento vem depois; senão mês seguinte
  let vy = fy, vm = fm;
  if (V <= F) { vm++; if (vm > 11) { vm = 0; vy++; } }
  const vence = new Date(vy, vm, Math.min(V, ult(vy, vm)));
  return { fecha: fecha, vence: vence, chave: chaveMes_(vence) };
}

/** Resumo de contas e cartões para o app. */
function resumoContas_(base) {
  const contas = lerContas_().filter(c => c.ativo), hoje = new Date();
  const hojeD = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const daConta = {};
  base.lanc.forEach(l => { const c = contaDoPag_(l.pag, contas); if (c) (daConta[c.nome] = daConta[c.nome] || []).push(l); });
  return contas.map(c => {
    const ls = daConta[c.nome] || [];
    const o = { nome: c.nome, tipo: c.tipo, icone: c.icone || ({ 'Cartão de crédito': '💳', Dinheiro: '💵', Investimento: '📈' }[c.tipo] || '🏦'),
      cor: c.cor, inicial: c.inicial, fechamento: c.fechamento, vencimento: c.vencimento, limite: c.limite, reconhecer: c.reconhecer };
    if (c.tipo === 'Cartão de crédito') {
      const faturas = {};
      ls.filter(l => l.tipo === TIPO.desp && grupoLanc_(l) !== 'conta').forEach(l => {
        const f = faturaDa_(l.data, c);
        const k = f.chave;
        faturas[k] = faturas[k] || { chave: k, fecha: isoDe_(f.fecha), vence: isoDe_(f.vence), total: 0, qtd: 0 };
        faturas[k].total = r2_(faturas[k].total + l.valor); faturas[k].qtd++;
      });
      const lista = Object.keys(faturas).sort().map(k => faturas[k]);
      // fatura aberta = a primeira que ainda não fechou; atual = a que vence a seguir
      const aberta = lista.filter(f => dataIso_(f.fecha) >= hojeD)[0] || null;
      const aVencer = lista.filter(f => dataIso_(f.vence) >= hojeD)[0] || null;
      o.faturas = lista.slice(-6);
      o.aberta = aberta; o.aVencer = aVencer;
      o.usado = r2_(lista.filter(f => dataIso_(f.vence) >= hojeD).reduce((a, f) => a + f.total, 0));
      o.disponivel = c.limite ? r2_(c.limite - o.usado) : 0;
    } else {
      let saldo = c.inicial;
      ls.filter(l => l.status === 'pago').forEach(l => {
        if (l.tipo === TIPO.rec || l.tipo === TIPO.resgatar) saldo += l.valor;
        else saldo -= l.valor;
      });
      o.saldo = r2_(saldo);
    }
    return o;
  });
}

function salvarConta_(o, email) {
  return comLock_(() => {
    const nome = String(o.nome || '').trim();
    if (!nome) throw new Error('Informe o nome.');
    const tipo = TIPOS_CONTA.indexOf(o.tipo) >= 0 ? o.tipo : 'Conta corrente';
    if (tipo === 'Cartão de crédito' && (!(+o.fechamento) || !(+o.vencimento))) throw new Error('Informe o dia de fechamento e de vencimento do cartão.');
    const linha = [nome, tipo, o.icone || '', o.cor || '#4f46e5', num_(o.inicial) || 0, +o.fechamento || '', +o.vencimento || '', num_(o.limite) || '', String(o.reconhecer || '').trim(), o.ativo === false ? false : true];
    const sh = abaContas_(), atual = lerContas_();
    const antigo = String(o.antigo || nome);
    const ex = atual.filter(c => norm_(c.nome) === norm_(antigo))[0];
    if (ex) sh.getRange(ex.row, 1, 1, linha.length).setValues([linha]);
    else {
      if (atual.some(c => norm_(c.nome) === norm_(nome))) throw new Error('Já existe uma conta com esse nome.');
      sh.getRange(sh.getLastRow() + 1, 1, 1, linha.length).setValues([linha]);
    }
    log_(email, 'app', ex ? 'editado' : 'criado', ABA_CONTAS, nome, nome, tipo);
  });
}

/** Cria/atualiza nos Mensais o lançamento da fatura do cartão (vencimento, total das compras). */
function lancarFatura_(nomeCartao, chave, email) {
  const base = lerBase_(), c = resumoContas_(base).filter(x => x.nome === nomeCartao && x.tipo === 'Cartão de crédito')[0];
  if (!c) throw new Error('Cartão não encontrado.');
  const f = (c.faturas || []).filter(x => x.chave === chave)[0];
  if (!f || !f.total) throw new Error('Não há compras nessa fatura.');
  const idFixo = 'FAT:' + nomeCartao;
  const ex = base.lanc.filter(l => l.fixo === idFixo && l.chave === chave)[0];
  salvarLanc_({ id: ex ? ex.id : '', tipo: TIPO.desp, desc: 'Fatura ' + nomeCartao, cat: 'Cartão de crédito', valor: f.total, data: f.vence,
    quem: ex ? ex.quem : (pessoaDe_(base, email) || { nome: CASA }).nome, pag: '', status: ex ? (ex.status === 'pago' ? 'pago' : 'pendente') : 'pendente', fixo: idFixo }, email, 'app');
}

function apiConta(acao, o, chave) {
  const email = exigirApp_();
  o = o || {};
  if (acao === 'salvar') salvarConta_(o, email);
  else if (acao === 'excluir') comLock_(() => { const c = lerContas_().filter(x => norm_(x.nome) === norm_(o.nome))[0]; if (c) abaContas_().deleteRow(c.row); });
  else if (acao === 'fatura') lancarFatura_(o.nome, o.chave, email);
  else throw new Error('Ação inválida.');
  return dadosMes_(chaveValida_(chave, prefs_()), email);
}

// ---- src/app/Alertas.js
/**
 * Alertas.js — avisos de vencimento e de limite de categoria.
 *  - no app: d.alertas (quadro "Avisos" no Início)
 *  - por e-mail: alertasDiarios() roda todo dia às 8h (gatilho instalado sozinho) e manda
 *    um resumo para quem tem e-mail e não desligou "Alertas por e-mail"; só manda o que é novo.
 */
const ALERTA_DIAS = 3;

/** Lista de alertas do mês atual. nivel: alto (vermelho) · medio (amarelo) · info */
function alertas_(base) {
  const hojeD = new Date(), hoje = new Date(hojeD.getFullYear(), hojeD.getMonth(), hojeD.getDate());
  const mes = mesAtual_(), out = [];
  const diasAte = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - hoje) / 864e5);
  // contas do mês (e atrasadas de meses anteriores)
  base.lanc.filter(l => l.status === 'pendente' && l.valor && l.chave <= proximoMes_(mes)).forEach(l => {
    const n = diasAte(l.data), g = grupoLanc_(l);
    if (l.tipo === TIPO.rec) {
      if (n < 0 && l.chave === mes) out.push({ k: 'rec:' + l.id, nivel: 'info', icone: '💰', id: l.id, texto: l.desc + ' (' + brl_(l.valor) + ') ainda não marcado como recebido' });
      return;
    }
    if (g === 'cartao') return; // compra no cartão não vence sozinha (a fatura vence)
    if (n < 0) out.push({ k: 'atr:' + l.id, nivel: 'alto', icone: '⚠️', id: l.id, texto: l.desc + ' ' + brl_(l.valor) + ' venceu dia ' + l.data.getDate() + (l.chave !== mes ? '/' + pad2_(l.data.getMonth() + 1) : '') });
    else if (n <= ALERTA_DIAS) out.push({ k: 'ven:' + l.id + ':' + n, nivel: 'medio', icone: '⏰', id: l.id, texto: l.desc + ' ' + brl_(l.valor) + (n === 0 ? ' vence hoje' : n === 1 ? ' vence amanhã' : ' vence em ' + n + ' dias') });
  });
  // limites por categoria
  resumoMes_(base, mes).porCategoria.filter(c => c.limite).forEach(c => {
    const pct = Math.round(c.valor / c.limite * 100);
    if (pct >= 100) out.push({ k: 'lim100:' + c.nome + ':' + mes, nivel: 'alto', icone: '🚨', cat: c.nome, texto: c.nome + ': ' + brl_(c.valor) + ' de ' + brl_(c.limite) + ' (' + pct + '%) — limite estourado' });
    else if (pct >= 80) out.push({ k: 'lim80:' + c.nome + ':' + mes, nivel: 'medio', icone: '📊', cat: c.nome, texto: c.nome + ': ' + pct + '% do limite (' + brl_(c.limite - c.valor) + ' restante)' });
  });
  const ordem = { alto: 0, medio: 1, info: 2 };
  return out.sort((a, b) => ordem[a.nivel] - ordem[b.nivel]);
}

/** Gatilho diário (8h). Também pode ser rodado pelo editor para testar. */
function alertasDiarios() {
  exigirAcesso_();
  const base = lerBase_(), sp = SP_(), mes = mesAtual_();
  const lista = alertas_(base).filter(a => a.nivel !== 'info');
  if (!lista.length) return 0;
  let enviados = 0;
  base.pes.forEach(p => {
    p.emails.slice(0, 1).forEach(e => {
      let pr = {};
      try { pr = JSON.parse(sp.getProperty('U:' + e + ':PREFS') || '{}'); } catch (x) { }
      if (pr.alertasEmail === false) return;
      const kEnv = 'ALERTA_ENV:' + e;
      let ja = {};
      try { ja = JSON.parse(sp.getProperty(kEnv) || '{}'); } catch (x) { }
      if (ja.mes !== mes) ja = { mes: mes, k: [] };
      const novos = lista.filter(a => ja.k.indexOf(a.k) < 0);
      if (!novos.length) return;
      MailApp.sendEmail({
        to: e, name: 'Orçamento Casa', subject: novos[0].icone + ' ' + (novos.length === 1 ? novos[0].texto : novos.length + ' avisos do Orçamento Casa'),
        htmlBody: '<div style="font-family:system-ui,sans-serif;padding:16px;max-width:520px"><h3 style="margin:0 0 12px">Avisos de hoje</h3>' +
          novos.map(a => '<p style="margin:6px 0">' + a.icone + ' ' + a.texto + '</p>').join('') +
          '<p style="margin-top:16px"><a href="' + (cfg_('URL_PWA') || URL_PWA_PADRAO) + '">Abrir o Orçamento Casa</a></p>' +
          '<p style="color:#888;font-size:12px">Para não receber, desligue "Alertas por e-mail" em Mais › Preferências.</p></div>'
      });
      ja.k = ja.k.concat(novos.map(a => a.k)).slice(-200);
      sp.setProperty(kEnv, JSON.stringify(ja));
      enviados++;
    });
  });
  return enviados;
}

/** Instala o gatilho diário uma única vez (chamado ao abrir o app; não precisa rodar nada no editor). */
function garantirGatilhoAlertas_() {
  const sp = SP_();
  if (sp.getProperty('GATILHO_ALERTAS') === 'ok') return;
  try {
    const tem = ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'alertasDiarios');
    if (!tem) ScriptApp.newTrigger('alertasDiarios').timeBased().everyDays(1).atHour(8).create();
    sp.setProperty('GATILHO_ALERTAS', 'ok');
  } catch (e) { console.warn('gatilho alertas: ' + e); }
}

// ---- src/app/Extrato.js
/**
 * Extrato.js — importa lançamentos de um extrato (OFX/CSV lido no aparelho).
 * apiImportar(itens, op):
 *   itens: [{ data:'yyyy-mm-dd', valor: 12.3, tipo:'Despesa'|'Receita', desc, fitid? }]
 *   op: { conta?: nome da conta/cartão, gravar?: true }  — sem gravar = só prévia (duplicados e categorias)
 * Duplicado = mesmo FITID já importado, ou mesmo tipo + mesmo valor com data a até 2 dias.
 */
function apiImportar(itens, op, chave) {
  const email = exigirApp_();
  op = op || {};
  if (!Array.isArray(itens) || !itens.length) throw new Error('Nenhum lançamento no arquivo.');
  if (itens.length > 1500) throw new Error('Arquivo grande demais (máx. 1500 lançamentos por vez).');
  const base = lerBase_(), eu = pessoaDe_(base, email);
  const fitids = {};
  base.lanc.forEach(l => { const m = String(l.obs || '').match(/fitid:(\S+)/); if (m) fitids[m[1]] = l; });
  // 1ª passada: lê as linhas e resolve FITID
  const prev = itens.map(x => {
    const data = dataIso_(x.data), valor = Math.abs(num_(x.valor)), tipo = tipoNorm_(x.tipo) === TIPO.rec ? TIPO.rec : TIPO.desp;
    const desc = descExtrato_(String(x.desc || '').slice(0, 80), tipoNorm_(x.tipo) === TIPO.rec);
    if (!data || !valor) return { ok: false, motivo: 'linha inválida', desc: desc };
    const fitid = String(x.fitid || '').replace(/\s/g, '').slice(0, 60);
    const p = { ok: true, dup: false, dupNivel: '', dupDe: '', data: isoDe_(data), valor: valor, tipo: tipo, desc: desc, cat: categoriaPara_(desc, tipo), fitid: fitid, _d: data };
    if (fitid && fitids[fitid]) marcarDup_(p, fitids[fitid], 'certo');
    return p;
  });
  // 2ª passada: mesmo valor e tipo a até 3 dias. Cada lançamento existente segura no máximo UMA linha do arquivo
  // (dois Pix de 247 em dias seguidos são dois); os pares mais parecidos (nome em comum, data mais perto) ganham primeiro.
  const pares = [];
  prev.forEach((p, i) => {
    if (!p.ok || p.dup) return;
    base.lanc.forEach(l => {
      if (l.tipo !== p.tipo || Math.abs(l.valor - p.valor) >= 0.005) return;
      const dias = Math.abs(l.data - p._d) / 864e5;
      if (dias <= 3) pares.push({ i: i, l: l, dias: dias, nome: palavrasIguais_(l.desc, p.desc) });
    });
  });
  const usados = {};
  pares.sort((a, b) => (b.nome - a.nome) || (a.dias - b.dias)).forEach(c => {
    const p = prev[c.i];
    if (p.dup || usados[c.l.id]) return;
    usados[c.l.id] = 1;
    marcarDup_(p, c.l, (c.nome || c.dias <= 1) ? 'certo' : 'talvez');
  });
  prev.forEach(p => { delete p._d; });
  if (!op.gravar) return { previa: prev };
  const novos = prev.filter((p, i) => p.ok && (itens[i].incluir !== false) && (!p.dup || itens[i].incluir === true));
  let gravados = 0;
  if (novos.length) comLock_(() => {
    // dentro da trava, confere de novo pelo FITID: dois toques em "Importar" (ou o mesmo arquivo de novo) não duplicam
    const ja = {};
    lerBase_().lanc.forEach(l => { const m = String(l.obs || '').match(/fitid:(\S+)/); if (m) ja[m[1]] = 1; });
    const agora = new Date(), sh = aba_(ABA.lanc);
    const lista = novos.filter(p => !(p.fitid && ja[p.fitid]));
    gravados = lista.length;
    if (!lista.length) return;
    const linhas = lista.map(p => linhaDe_('lanc', {
      id: novoId_('L'), data: dataIso_(p.data), tipo: p.tipo, desc: p.desc, cat: p.cat, valor: p.valor,
      quem: eu ? eu.nome : CASA, pag: op.conta || '', status: STATUS.pago, cx: '', fixo: '', parcela: '',
      obs: p.fitid ? 'fitid:' + p.fitid : 'extrato', por: email, em: agora
    }));
    sh.getRange(sh.getLastRow() + 1, 1, linhas.length, COLS.lanc.length).setValues(linhas);
    log_(email, 'app', 'importar', 'Lançamentos', '', 'extrato', linhas.length + ' lançamentos' + (op.conta ? ' (' + op.conta + ')' : ''));
  });
  const d = dadosMes_(chaveValida_(chave, prefs_()), email);
  d.importados = gravados;
  return d;
}

/** "PIX TRANSF JOAO S 05/12" → "Pix para Joao S"; "PIX RECEBIDO MARIA" → "Pix de Maria". */
function descExtrato_(d, entrada) {
  const m = d.match(/^\s*(?:pix|ted|transf(?:er[eê]ncia)?)\b\s*(?:(?:transf(?:er[eê]ncia)?|enviad[oa]|env|emitid[oa]|recebid[oa]|rec|qrs|qr ?code|qr|-|:)\s*)*(.*)$/i);
  if (!m || !m[1]) return nomeLoja_(d);
  const resto = m[1].replace(/^[-–:·\s]+/, '').replace(/\s*\d{2}\/\d{2}(\/\d{2,4})?\s*$/, '').replace(/[-–:]\s*$/, '').trim();
  if (!resto) return nomeLoja_(d);
  return (entrada ? 'Pix de ' : 'Pix para ') + nomeLoja_(resto);
}

/** Quantas palavras de nome (3+ letras, fora termos de banco) as duas descrições têm em comum. */
function palavrasIguais_(a, b) {
  const fora = /^(pix|para|enviado|enviada|recebido|compra|debito|credito|autorizada|pagamento|boleto|conta|cartao|transf|transferencia|ted|qr|code|ltda|com|br|sa|de|da|do|dos|das)$/;
  const ws = t => norm_(t).split(/[^a-z0-9]+/).filter(w => w.length >= 3 && !fora.test(w));
  const A = ws(a), B = ws(b);
  return A.filter(w => B.indexOf(w) >= 0).length;
}

function marcarDup_(p, l, nivel) {
  p.dup = true; p.dupNivel = nivel;
  p.dupDe = l.desc ? l.desc + ' · ' + Utilities.formatDate(l.data, tz_(), 'dd/MM') + (l.pag ? ' · ' + l.pag : '') : '';
}

/**
 * Duplicados já gravados: mesmo tipo, valor e dia, e descrição igual ou com nome em comum.
 * acao 'listar' → { grupos: [{ itens: [...], sugerir: [ids para apagar] }] } · 'apagar' (ids) → dados do mês.
 */
function apiDuplicados(acao, ids, chave) {
  const email = exigirApp_();
  if (acao === 'apagar') {
    if (!Array.isArray(ids) || !ids.length) throw new Error('Nada selecionado.');
    let n = 0;
    comLock_(() => {
      const sh = aba_(ABA.lanc), alvo = {};
      ids.forEach(id => { alvo[String(id)] = 1; });
      lerBase_().lanc.filter(l => alvo[l.id]).sort((a, b) => b.row - a.row).forEach(l => { sh.deleteRow(l.row); n++; });
      log_(email, 'app', 'excluido', 'Lançamentos', '', 'duplicados', n + ' lançamentos');
    });
    const d = dadosMes_(chaveValida_(chave, prefs_()), email);
    d.apagados = n;
    return d;
  }
  const base = lerBase_(), porChave = {};
  base.lanc.forEach(l => {
    if (!l.id || !l.valor) return;
    const k = l.tipo + '|' + l.valor.toFixed(2) + '|' + isoDe_(l.data);
    (porChave[k] = porChave[k] || []).push(l);
  });
  const origem = l => /^fitid:|^extrato/.test(l.obs || '') ? 'extrato' : /^Veio/.test(l.obs || '') ? 'automático' : l.fixo ? 'fixo' : 'manual';
  const grupos = [];
  Object.keys(porChave).forEach(k => {
    const ls = porChave[k]; if (ls.length < 2) return;
    // separa em grupos de descrições parecidas
    const usados = {};
    ls.forEach((a, i) => {
      if (usados[a.id]) return;
      const g = [a]; usados[a.id] = 1;
      ls.slice(i + 1).forEach(b => { if (!usados[b.id] && (norm_(a.desc) === norm_(b.desc) || palavrasIguais_(a.desc, b.desc) > 0)) { g.push(b); usados[b.id] = 1; } });
      if (g.length < 2) return;
      // fica o mais antigo que não veio de extrato (ex.: o do Apple Pay); os demais são sugeridos para apagar
      const ordem = g.slice().sort((x, y) => (origem(x) === 'extrato') - (origem(y) === 'extrato') || ((x.em ? x.em.getTime() : 0) - (y.em ? y.em.getTime() : 0)) || (x.row - y.row));
      const iguais = g.every(x => norm_(x.desc) === norm_(g[0].desc)), temExtrato = g.some(x => origem(x) === 'extrato');
      grupos.push({
        data: isoDe_(a.data), valor: a.valor, tipo: a.tipo,
        itens: ordem.map(x => ({ id: x.id, desc: x.desc, pag: x.pag, quem: x.quem, status: x.status, origem: origem(x) })),
        sugerir: (iguais || temExtrato) ? ordem.slice(1).map(x => x.id) : []
      });
    });
  });
  grupos.sort((a, b) => a.data < b.data ? 1 : -1);
  return { grupos: grupos };
}

// ---- src/app/Relatorios.js
/**
 * Relatorios.js — evolução do patrimônio e comparação de categorias mês a mês.
 * Patrimônio = saldo inicial das contas (não cartão) + saldo inicial das caixinhas
 *            + receitas pagas − despesas pagas acumuladas até o fim de cada mês.
 * Compras no cartão ficam fora quando existe fatura lançada (senão contariam duas vezes).
 */
function relatorio_(base, mesRef, n) {
  n = n || 12;
  const meses = [];
  for (let k = mesRef, i = 0; i < n; i++, k = mesAnterior_(k)) meses.unshift(k);
  const temFatura = base.lanc.some(l => /^FAT:/.test(String(l.fixo || '')) || l.cat === 'Cartão de crédito');
  const ls = base.lanc.filter(l => !(temFatura && grupoLanc_(l) === 'cartao'));
  let inicial = 0;
  try { inicial += (CONTAS_CACHE_ || []).filter(c => c.tipo !== 'Cartão de crédito').reduce((a, c) => a + num_(c.inicial), 0); } catch (e) { }
  inicial += base.cx.reduce((a, c) => a + num_(c.inicial), 0);
  const delta = l => l.status !== 'pago' ? 0 : l.tipo === TIPO.rec ? l.valor : l.tipo === TIPO.desp ? -l.valor : 0;
  let acum = inicial + ls.filter(l => l.chave < meses[0]).reduce((a, l) => a + delta(l), 0);
  const patrimonio = meses.map(k => {
    const doMes = ls.filter(l => l.chave === k);
    acum += doMes.reduce((a, l) => a + delta(l), 0);
    return { chave: k, valor: r2_(acum), receitas: r2_(soma_(doMes.filter(l => l.tipo === TIPO.rec))), despesas: r2_(soma_(doMes.filter(l => l.tipo === TIPO.desp))) };
  });
  // categorias: últimos 6 meses
  const m6 = meses.slice(-6), info = {};
  base.cat.forEach(c => { info[c.nome] = c; });
  const porCat = {};
  base.lanc.filter(l => l.tipo === TIPO.desp && m6.indexOf(l.chave) >= 0).forEach(l => {
    const c = catTopo_(base, l.cat || 'Outros');
    porCat[c] = porCat[c] || m6.map(() => 0);
    porCat[c][m6.indexOf(l.chave)] += l.valor;
  });
  const categorias = Object.keys(porCat).map(nome => {
    const v = porCat[nome].map(r2_), atual = v[v.length - 1], ant = v.slice(-4, -1);
    const media = r2_(ant.reduce((a, x) => a + x, 0) / (ant.length || 1));
    return { nome: nome, icone: (info[nome] || {}).icone || '•', cor: (info[nome] || {}).cor || '#64748b', valores: v, atual: atual, media: media,
      variacao: media ? Math.round((atual - media) / media * 100) : null };
  }).sort((a, b) => b.atual - a.atual || b.media - a.media);
  return { meses: meses, patrimonio: patrimonio, inicial: r2_(inicial), meses6: m6, categorias: categorias };
}

// ---- src/app/Agente.js
/**
 * Agente.js — assistente por conversa (Gemini). Você fala ou digita ("paguei a luz com Pix para a Ana",
 * "passa o IPVA pro pagamento do dia 16", "gastei 80 no mercado ontem") e ele usa as mesmas funções do
 * app para lançar, mover, marcar como pago, mudar forma de pagamento, diárias e consultar.
 *
 * Chave: Propriedade do script GEMINI_API_KEY (cadastrada pelo app em Mais › Assistente).
 * Modelo: GEMINI_MODEL, ou o "gemini-…-flash" estável mais novo que a chave enxerga (escolhido sozinho).
 * Tudo que ele muda pode ser desfeito ("desfaz") — guarda as 15 últimas alterações por pessoa.
 */

const AG_MAX_PASSOS = 8;

/* ------------------------------------------------------------------ Gemini */

function geminiModelo_() {
  const fixo = cfg_('GEMINI_MODEL');
  if (fixo) return fixo;
  const sp = SP_(), c = CacheService.getScriptCache();
  const salvo = c.get('GEM_MODELO') || sp.getProperty('GEM_MODELO_AUTO');
  if (salvo && c.get('GEM_MODELO')) return salvo;
  try {
    const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200',
      { headers: { 'x-goog-api-key': cfg_('GEMINI_API_KEY') }, muteHttpExceptions: true });
    const nomes = (JSON.parse(r.getContentText()).models || [])
      .filter(m => (m.supportedGenerationMethods || []).indexOf('generateContent') >= 0)
      .map(m => String(m.name).replace(/^models\//, ''))
      .filter(n => /^gemini-\d+(\.\d+)?-flash$/.test(n));          // estável, sem "-lite", "-preview", data…
    const ver = n => parseFloat(n.match(/^gemini-(\d+(?:\.\d+)?)/)[1]);
    nomes.sort((a, b) => ver(b) - ver(a));
    if (nomes[0]) { sp.setProperty('GEM_MODELO_AUTO', nomes[0]); c.put('GEM_MODELO', nomes[0], 21600); return nomes[0]; }
  } catch (e) { console.warn('modelos: ' + e); }
  return salvo || 'gemini-2.5-flash';
}

function geminiGerar_(corpo) {
  const chave = cfg_('GEMINI_API_KEY');
  if (!chave) throw new Error('Assistente sem chave do Gemini. Cadastre em Mais › Assistente.');
  // modelo principal + reservas: quando o Google está sobrecarregado (503) ou no limite (429), tenta o próximo
  const principal = geminiModelo_();
  const modelos = [principal, 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash-lite'].filter((m, i, a) => a.indexOf(m) === i);
  let ultimo = '';
  for (let i = 0; i < modelos.length; i++) {
    for (let tent = 0; tent < (i === 0 ? 2 : 1); tent++) {
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + modelos[i] + ':generateContent', {
        method: 'post', contentType: 'application/json', headers: { 'x-goog-api-key': chave },
        payload: JSON.stringify(corpo), muteHttpExceptions: true
      });
      const cod = r.getResponseCode(), txt = r.getContentText();
      if (cod < 300) return JSON.parse(txt);
      if (cod === 400 && /API key not valid|API_KEY_INVALID/i.test(txt)) throw new Error('Chave do Gemini inválida. Cadastre de novo em Mais › Assistente.');
      if (cod === 404 && i === 0) { SP_().deleteProperty('GEM_MODELO_AUTO'); CacheService.getScriptCache().remove('GEM_MODELO'); }
      ultimo = cod;
      if (cod === 503 || cod === 500 || cod === 429) { if (tent === 0 && i === 0) Utilities.sleep(900); continue; }
      if (cod === 404) break;   // modelo não existe para essa chave: vai para o próximo
      throw new Error('O assistente não conseguiu responder (erro ' + cod + '). Tente de novo.');
    }
  }
  throw new Error(ultimo === 429
    ? 'O Gemini pediu uma pausa (limite do plano gratuito). Tente de novo em 1 minuto.'
    : 'O Gemini (Google) está sobrecarregado agora — não é problema do app. Tente de novo em alguns minutos.');
}

/* ------------------------------------------------------------------ ferramentas */

const AG_FERRAMENTAS = [
  { name: 'buscar_lancamentos', description: 'Procura contas/lançamentos (despesas, receitas, caixinha) de um mês. Use para achar o id antes de alterar algo que não está no contexto.',
    parameters: { type: 'OBJECT', properties: {
      mes: { type: 'STRING', description: 'yyyy-mm (padrão: mês atual)' },
      texto: { type: 'STRING', description: 'parte do nome, ex.: luz, ipva, creche' },
      status: { type: 'STRING', enum: ['pago', 'pendente'] } } } },
  { name: 'lancar', description: 'Cria um lançamento novo (despesa, receita ou guardar em caixinha).',
    parameters: { type: 'OBJECT', required: ['descricao', 'valor'], properties: {
      tipo: { type: 'STRING', enum: ['Despesa', 'Receita', 'Guardar', 'Resgatar'] },
      descricao: { type: 'STRING' }, valor: { type: 'NUMBER' },
      data: { type: 'STRING', description: 'yyyy-mm-dd (padrão: hoje)' },
      pagamento: { type: 'STRING', description: 'forma de pagamento, ex.: Pix, Pix para Ana, Cartão Itaú, Débito' },
      quem: { type: 'STRING', description: 'pessoa dona da despesa/receita ou "Casa"' },
      categoria: { type: 'STRING' }, caixinha: { type: 'STRING' },
      pago: { type: 'BOOLEAN', description: 'já pago/recebido? (padrão: true)' } } } },
  { name: 'alterar', description: 'Altera um lançamento existente: marcar pago/pendente, mudar forma de pagamento, valor, descrição, pessoa, categoria ou DATA (mover para outro dia, para outro pagamento — ex.: "pagamento do dia 16" = dia 16 — ou para outro mês).',
    parameters: { type: 'OBJECT', required: ['id'], properties: {
      id: { type: 'STRING' }, pago: { type: 'BOOLEAN' }, pagamento: { type: 'STRING' }, valor: { type: 'NUMBER' },
      data: { type: 'STRING', description: 'nova data yyyy-mm-dd' }, descricao: { type: 'STRING' },
      quem: { type: 'STRING' }, categoria: { type: 'STRING' }, obs: { type: 'STRING' } } } },
  { name: 'marcar_varios', description: 'Marca vários lançamentos como pagos (ou pendentes) de uma vez.',
    parameters: { type: 'OBJECT', required: ['ids'], properties: {
      ids: { type: 'ARRAY', items: { type: 'STRING' } }, pago: { type: 'BOOLEAN', description: 'padrão: true' },
      pagamento: { type: 'STRING', description: 'opcional: forma de pagamento para todos' } } } },
  { name: 'excluir', description: 'Apaga um lançamento. SÓ chame com confirmado=true depois que a pessoa confirmar explicitamente nesta conversa.',
    parameters: { type: 'OBJECT', required: ['id', 'confirmado'], properties: { id: { type: 'STRING' }, confirmado: { type: 'BOOLEAN' } } } },
  { name: 'diarias', description: 'Soma/tira diárias extras de uma conta com diária extra (ex.: creche do pet): delta +1/-1, ou total para definir.',
    parameters: { type: 'OBJECT', required: ['id'], properties: { id: { type: 'STRING' }, delta: { type: 'INTEGER' }, total: { type: 'INTEGER' } } } },
  { name: 'criar_fixo', description: 'Cria uma conta fixa/salário que se repete todo mês (ou parcelado).',
    parameters: { type: 'OBJECT', required: ['descricao', 'valor', 'dia'], properties: {
      tipo: { type: 'STRING', enum: ['Despesa', 'Receita', 'Guardar'] }, descricao: { type: 'STRING' }, valor: { type: 'NUMBER' },
      dia: { type: 'INTEGER' }, pagamento: { type: 'STRING' }, quem: { type: 'STRING' }, categoria: { type: 'STRING' },
      parcelas: { type: 'INTEGER' }, inicio: { type: 'STRING', description: 'yyyy-mm (padrão: mês atual)' } } } },
  { name: 'categoria_em_lote', description: 'Muda a categoria de VÁRIOS lançamentos de uma vez, pelo nome (ex.: todos que têm "auto posto" → Combustível). Use lembrar=true quando a pessoa disser "sempre"/"daqui pra frente".',
    parameters: { type: 'OBJECT', required: ['categoria'], properties: {
      categoria: { type: 'STRING', description: 'nome exato de uma categoria existente' },
      texto: { type: 'STRING', description: 'parte da descrição para achar os lançamentos, ex.: auto posto, uber, ifood' },
      ids: { type: 'ARRAY', items: { type: 'STRING' }, description: 'ou os ids exatos' },
      categoria_atual: { type: 'STRING', description: 'opcional: só os que estão nesta categoria (ex.: Outros)' },
      mes: { type: 'STRING', description: 'yyyy-mm, ou "todos" (padrão: todos os meses)' },
      lembrar: { type: 'BOOLEAN', description: 'usar essa categoria automaticamente nos próximos lançamentos com esse texto' } } } },
  { name: 'resumo', description: 'Totais de um mês: receitas, despesas, pago, falta pagar, saldo, por pagamento (dia do salário).',
    parameters: { type: 'OBJECT', properties: { mes: { type: 'STRING', description: 'yyyy-mm (padrão: mês atual)' } } } },
  { name: 'desfazer', description: 'Desfaz a última alteração feita pelo assistente (ou as n últimas).',
    parameters: { type: 'OBJECT', properties: { n: { type: 'INTEGER' } } } }
];

function agLinha_(l) {
  return { id: l.id, data: isoDe_(l.data), dia: l.data.getDate(), tipo: l.tipo, desc: l.desc, valor: l.valor, status: l.status,
    pagamento: l.pag, quem: l.quem, categoria: l.cat || l.cx };
}

/** Estado completo de um lançamento, para desfazer. */
function agFoto_(l) {
  return { id: l.id, data: isoDe_(l.data), tipo: l.tipo, desc: l.desc, cat: l.cat, valor: l.valor, quem: l.quem, pag: l.pag,
    status: l.status, cx: l.cx, fixo: l.fixo, parcela: l.parcela, obs: l.obs, qtd: l.qtd == null ? '' : l.qtd };
}

function agPilha_() { try { return JSON.parse(propsUsuario_().getProperty('AG_DESFAZER') || '[]'); } catch (e) { return []; } }
function agEmpilhar_(item) { const p = agPilha_(); p.push(item); propsUsuario_().setProperty('AG_DESFAZER', JSON.stringify(p.slice(-15))); }

function agAchar_(id) {
  const l = lerBase_().lanc.filter(x => x.id === String(id))[0];
  if (!l) throw new Error('Lançamento ' + id + ' não encontrado. Use buscar_lancamentos.');
  return l;
}

/** Executa uma ferramenta. Devolve { r: resultado para o modelo, acao: texto para a tela, mudou }. */
function agExecutar_(nome, a, email) {
  a = a || {};
  const s = v => (v == null ? '' : String(v));
  if (nome === 'buscar_lancamentos') {
    const mes = chaveDe_(a.mes) || mesAtual_(), t = norm_(a.texto || '');
    const ls = lerBase_().lanc.filter(l => l.chave === mes && (!t || norm_(l.desc).indexOf(t) >= 0 || norm_(l.cat).indexOf(t) >= 0) && (!a.status || l.status === a.status))
      .sort((x, y) => x.data - y.data).slice(0, 40).map(agLinha_);
    return { r: { mes: mes, lancamentos: ls } };
  }
  if (nome === 'resumo') {
    const mes = chaveDe_(a.mes) || mesAtual_(), base = lerBase_(), r = resumoMes_(base, mes);
    const ls = base.lanc.filter(l => l.chave === mes), dias = [...new Set(ls.filter(l => l.tipo === TIPO.rec).map(l => l.data.getDate()))].sort((x, y) => x - y);
    const pag = (dias.length ? dias : [1]).map((d, i, arr) => {
      const it = ls.filter(l => { const dd = l.data.getDate(); return (i === 0 || dd >= d) && (i === arr.length - 1 || dd < arr[i + 1]); });
      const rec = soma_(it.filter(l => l.tipo === TIPO.rec)), contas = soma_(it.filter(l => l.tipo !== TIPO.rec && l.tipo !== TIPO.resgatar));
      return { pagamento_dia: d, receita: rec, contas: contas, falta_pagar: soma_(it.filter(l => l.tipo !== TIPO.rec && l.status === 'pendente')), sobra: r2_(rec - contas) };
    });
    const gr = {}; ls.filter(l => l.tipo === TIPO.desp).forEach(l => { const g = /^FAT:/.test(String(l.fixo || '')) || l.cat === 'Cartão de crédito' ? 'faturas_cartao' : ({ conta: 'contas_fixas_boletos', cartao: 'compras_no_cartao', avulso: 'pix_e_dia_a_dia' }[grupoLanc_(l)] || 'outros'); gr[g] = r2_((gr[g] || 0) + l.valor); });
    const maiores = ls.filter(l => l.tipo === TIPO.desp).sort((x, y) => y.valor - x.valor).slice(0, 10).map(l => l.desc + ' ' + l.valor + ' (' + isoDe_(l.data).slice(8) + ')');
    return { r: { mes: mes, receitas: r.receitas, despesas: r.despesas, a_receber: r.aReceber, a_pagar: r.aPagar, guardado: r.guardado, saldo_previsto: r.saldo, em_caixa: r.realizado, por_pagamento: pag,
      despesas_por_grupo: gr, despesas_por_categoria: r.porCategoria.slice(0, 10).map(c => ({ categoria: c.nome, valor: r2_(c.valor) })), maiores_despesas: maiores,
      aviso: gr.faturas_cartao && gr.compras_no_cartao ? 'compras no cartão e faturas podem estar contando duas vezes' : '' } };
  }
  if (nome === 'lancar') {
    const eu = pessoaDe_(lerBase_(), email);
    const o = { tipo: a.tipo || TIPO.desp, desc: s(a.descricao), valor: a.valor, data: a.data || isoDe_(new Date()), pag: s(a.pagamento),
      quem: s(a.quem) || (eu ? eu.nome : ''), cat: s(a.categoria), cx: s(a.caixinha), status: a.pago === false ? 'pendente' : 'pago' };
    const id = salvarLanc_(o, email, 'assistente');
    agEmpilhar_({ k: 'criar', id: id, desc: o.desc });
    return { r: { ok: true, id: id }, acao: '➕ ' + o.desc + ' ' + brl_(num_(a.valor)) + (o.status === 'pago' ? ' (pago)' : ' (pendente)'), mudou: true };
  }
  if (nome === 'alterar') {
    const l = agAchar_(a.id), antes = agFoto_(l), o = agFoto_(l), mud = [];
    if (a.pago != null) { o.status = a.pago ? 'pago' : 'pendente'; mud.push(a.pago ? 'pago' : 'pendente'); }
    if (a.pagamento != null) { o.pag = s(a.pagamento); mud.push('pagamento: ' + o.pag); }
    if (a.valor != null) { o.valor = Math.abs(num_(a.valor)); mud.push('valor ' + brl_(o.valor)); }
    if (a.data) { const d = dataIso_(String(a.data)); if (!d) throw new Error('Data inválida: ' + a.data); o.data = isoDe_(d); mud.push('data ' + pad2_(d.getDate()) + '/' + pad2_(d.getMonth() + 1)); }
    if (a.descricao) { o.desc = s(a.descricao); mud.push('nome "' + o.desc + '"'); }
    if (a.quem) { o.quem = s(a.quem); mud.push('de ' + o.quem); }
    if (a.categoria) { o.cat = s(a.categoria); mud.push('categoria ' + o.cat); }
    if (a.obs != null) { o.obs = s(a.obs); mud.push('obs'); }
    if (!mud.length) return { r: { ok: false, erro: 'nada para alterar' } };
    salvarLanc_(o, email, 'assistente');
    if (a.pago && antes.status !== 'pago') avisarPagamento_(lerBase_().lanc.filter(x => x.id === l.id)[0], email);
    agEmpilhar_({ k: 'alterar', antes: antes });
    return { r: { ok: true, depois: agLinha_(agAchar_(l.id)) }, acao: '✏️ ' + l.desc + ': ' + mud.join(', '), mudou: true };
  }
  if (nome === 'marcar_varios') {
    const ids = (a.ids || []).map(String), pago = a.pago !== false, feitos = [];
    ids.forEach(id => {
      const l = lerBase_().lanc.filter(x => x.id === id)[0]; if (!l) return;
      const antes = agFoto_(l), o = agFoto_(l); o.status = pago ? 'pago' : 'pendente'; if (a.pagamento) o.pag = s(a.pagamento);
      salvarLanc_(o, email, 'assistente'); agEmpilhar_({ k: 'alterar', antes: antes }); feitos.push(l.desc);
    });
    return { r: { ok: true, alterados: feitos.length }, acao: (pago ? '✅ ' : '↩️ ') + feitos.join(', ') + (pago ? ' pagos' : ' pendentes') + (a.pagamento ? ' (' + a.pagamento + ')' : ''), mudou: feitos.length > 0 };
  }
  if (nome === 'excluir') {
    const l = agAchar_(a.id);
    if (a.confirmado !== true) return { r: { precisa_confirmar: true, lancamento: agLinha_(l) } };
    agEmpilhar_({ k: 'excluir', antes: agFoto_(l) });
    excluirLanc_(l.id, email, 'assistente');
    return { r: { ok: true }, acao: '🗑️ ' + l.desc + ' ' + brl_(l.valor) + ' excluído', mudou: true };
  }
  if (nome === 'diarias') {
    const l = agAchar_(a.id), antes = agFoto_(l);
    const r = definirDiarias_(l.id, a.total != null ? { qtd: a.total } : { delta: a.delta == null ? 1 : a.delta }, email, 'assistente');
    agEmpilhar_({ k: 'alterar', antes: antes });
    return { r: { ok: true, diarias: r.qtd, valor: r.valor }, acao: '🗓️ ' + l.desc + ': ' + r.qtd + ' diária(s) extra · ' + brl_(r.valor), mudou: true };
  }
  if (nome === 'criar_fixo') {
    const id = salvarFixo_({ tipo: a.tipo || TIPO.desp, desc: s(a.descricao), valor: a.valor, dia: a.dia, pag: s(a.pagamento), quem: s(a.quem) || '',
      cat: s(a.categoria), parcelas: a.parcelas || '', inicio: chaveDe_(a.inicio) || mesAtual_() }, email, 'assistente');
    garantirMes_(mesAtual_(), email); garantirMes_(proximoMes_(mesAtual_()), email);
    agEmpilhar_({ k: 'fixo', id: id, desc: s(a.descricao) });
    return { r: { ok: true, id: id }, acao: '🔁 Fixo ' + a.descricao + ' ' + brl_(num_(a.valor)) + ' todo dia ' + a.dia, mudou: true };
  }
  if (nome === 'categoria_em_lote') {
    const t = norm_(a.texto || ''), mes = a.mes && a.mes !== 'todos' ? chaveDe_(a.mes) : '', de = norm_(a.categoria_atual || '');
    let ids = (a.ids || []).map(String);
    if (!ids.length) {
      if (!t && !de) return { r: { ok: false, erro: 'diga o texto (ex.: auto posto) ou a categoria atual' } };
      ids = lerBase_().lanc.filter(l => (!t || norm_(l.desc).indexOf(t) >= 0) && (!mes || l.chave === mes) && (!de || norm_(l.cat) === de)).map(l => l.id);
    }
    if (!ids.length) return { r: { ok: false, erro: 'nenhum lançamento encontrado com esse texto' } };
    const r = mudarCategoriaLote_(ids, a.categoria, email);
    if (a.lembrar && t) lembrarRegra_(t, r.cat, r.tipo);
    if (r.feitos.length) agEmpilhar_({ k: 'lote', itens: r.feitos.map(x => ({ id: x.id, cat: x.antes })), cat: r.cat });
    return { r: { ok: true, alterados: r.feitos.length, ja_estavam: ids.length - r.feitos.length, lembrar: !!a.lembrar },
      acao: '🏷️ ' + r.feitos.length + ' lançamento(s) → ' + r.cat + (a.lembrar && t ? ' (e os próximos com "' + a.texto + '")' : ''), mudou: r.feitos.length > 0 };
  }
  if (nome === 'desfazer') {
    const n = Math.max(1, Math.min(15, parseInt(a.n, 10) || 1)), feitos = [];
    for (let i = 0; i < n; i++) {
      const p = agPilha_(), it = p.pop(); if (!it) break;
      propsUsuario_().setProperty('AG_DESFAZER', JSON.stringify(p));
      if (it.k === 'criar') { try { excluirLanc_(it.id, email, 'assistente (desfazer)'); } catch (e) { } feitos.push('lançamento ' + it.desc + ' removido'); }
      else if (it.k === 'fixo') { try { excluirFixo_(it.id, email); } catch (e) { } feitos.push('fixo ' + it.desc + ' removido'); }
      else if (it.k === 'lote') {
        const porCat = {}; it.itens.forEach(x => { (porCat[x.cat] = porCat[x.cat] || []).push(x.id); });
        Object.keys(porCat).forEach(c => { try { if (c) mudarCategoriaLote_(porCat[c], c, email); } catch (e) { } });
        feitos.push(it.itens.length + ' lançamento(s) voltaram da categoria ' + it.cat);
      }
      else { salvarLanc_(it.antes, email, 'assistente (desfazer)'); feitos.push(it.antes.desc + ' voltou como estava'); }
    }
    return { r: { ok: true, desfeitos: feitos }, acao: feitos.length ? '↶ ' + feitos.join('; ') : 'Nada para desfazer', mudou: feitos.length > 0 };
  }
  throw new Error('Ferramenta desconhecida: ' + nome);
}

/* ------------------------------------------------------------------ conversa */

function agInstrucoes_(email) {
  const base = lerBase_(), hoje = new Date(), mes = mesAtual_(), prox = proximoMes_(mes);
  const eu = pessoaDe_(base, email);
  const dias = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const pags = {}; base.lanc.forEach(l => { if (l.pag) pags[l.pag] = (pags[l.pag] || 0) + 1; });
  const linhas = base.lanc.filter(l => l.chave === mes || (l.chave === prox && l.status === 'pendente') || (l.chave < mes && l.status === 'pendente' && l.tipo !== TIPO.rec))
    .sort((a, b) => a.data - b.data).slice(0, 120)
    .map(l => [l.id, isoDe_(l.data), l.tipo, l.desc, l.valor, l.status, l.pag || '-', l.quem || '-'].join(' | '));
  return [
    'Você é o assistente do app "Orçamento Casa" de ' + (eu ? eu.nome : 'um casal') + '. Responda SEMPRE em português do Brasil, curto e direto (1 a 3 frases).',
    'Hoje é ' + dias[hoje.getDay()] + ', ' + isoDe_(hoje) + '. Mês atual: ' + mes + '. Valores em reais (R$).',
    'Você mexe nas contas usando as ferramentas. Nunca invente ids: use os da lista abaixo ou chame buscar_lancamentos.',
    'Regras:',
    '- "paguei X", "X tá pago" → alterar com pago=true. Se disser como pagou ("com Pix para a Ana", "no cartão do Itaú"), coloque em pagamento (ex.: "Pix para Ana").',
    '- "passa/move/transporta X pro dia N" → alterar data para o dia N do mesmo mês. "pro pagamento do dia 16" = dia 16. "pro mês que vem" = mesmo dia no mês seguinte.',
    '- "gastei/paguei 80 no mercado" sem conta existente → lancar (pago=true, data de hoje, ou "ontem" = ontem). Recebimentos → tipo Receita.',
    '- Se mais de uma conta combinar com o pedido e não der para saber qual, pergunte (mostre as opções com dia e valor). Se só uma combinar, faça.',
    '- Para excluir: primeiro pergunte confirmando nome e valor; só chame excluir com confirmado=true depois do "sim".',
    '- Depois de agir, diga o que fez com valores (ex.: "✅ Luz R$ 230,00 paga, Pix para Ana."). Se pedirem para desfazer, use desfazer.',
    '- "muda/coloca todos os X na categoria Y" → categoria_em_lote com texto=X (todos os meses). "sempre"/"daqui pra frente" → lembrar=true. Diga quantos mudou.',
    '- "detalhe/de onde vem as despesas", "por que gastei tanto" → resumo e explique por grupo e as maiores; avise se compras no cartão + faturas podem estar contando duas vezes, ou Pix para a própria pessoa.',
    '- Perguntas ("quanto falta pagar?", "quanto sobra do dia 16?") → use resumo/buscar e responda com números.',
    'Pessoas: ' + base.pes.map(p => p.nome).join(', ') + ' (despesa conjunta = "Casa"). Quem está falando: ' + (eu ? eu.nome : email) + '.',
    'Formas de pagamento já usadas: ' + Object.keys(pags).sort((a, b) => pags[b] - pags[a]).slice(0, 15).join(', ') + '.',
    'Categorias: ' + base.cat.map(c => c.nome).join(', ') + '. Caixinhas: ' + base.cx.map(c => c.nome).join(', ') + '.',
    'Contas do mês atual, pendentes do próximo e atrasadas (id | data | tipo | descrição | valor | status | pagamento | quem):',
    linhas.join('\n')
  ].join('\n');
}

/**
 * Uma rodada de conversa. historico = [{ role: 'user'|'model', text }] (últimas mensagens da tela).
 * Devolve { resposta, acoes: [texto], mudou }.
 */
function agente_(historico, email) {
  const contents = (historico || []).slice(-12).filter(m => m && String(m.text || '').trim())
    .map(m => ({ role: m.role === 'model' ? 'model' : 'user', parts: [{ text: String(m.text).slice(0, 2000) }] }));
  if (!contents.length || contents[contents.length - 1].role !== 'user') throw new Error('Diga o que você quer fazer.');
  const corpo = { systemInstruction: { parts: [{ text: agInstrucoes_(email) }] }, contents: contents,
    tools: [{ functionDeclarations: AG_FERRAMENTAS }], generationConfig: { temperature: 0.2 } };
  const acoes = []; let mudou = false;
  for (let passo = 0; passo < AG_MAX_PASSOS; passo++) {
    const res = geminiGerar_(corpo);
    const cand = (res.candidates || [])[0];
    const parts = (cand && cand.content && cand.content.parts) || [];
    const chamadas = parts.filter(p => p.functionCall);
    if (!chamadas.length) {
      const texto = parts.map(p => p.text || '').join('').trim();
      return { resposta: texto || (acoes.length ? 'Pronto.' : 'Não entendi. Pode falar de outro jeito?'), acoes: acoes, mudou: mudou };
    }
    corpo.contents.push(cand.content); // devolve a resposta do modelo como veio (inclui assinaturas de raciocínio)
    const respostas = chamadas.map(p => {
      const fc = p.functionCall; let saida;
      try {
        const x = agExecutar_(fc.name, fc.args, email);
        if (x.acao) acoes.push(x.acao);
        if (x.mudou) mudou = true;
        saida = x.r;
      } catch (e) { saida = { erro: String(e.message || e) }; }
      return { functionResponse: { name: fc.name, response: { resultado: saida } } };
    });
    corpo.contents.push({ role: 'user', parts: respostas });
  }
  return { resposta: acoes.length ? 'Pronto.' : 'Não consegui concluir. Tente de novo com outras palavras.', acoes: acoes, mudou: mudou };
}

/* ------------------------------------------------------------------ API do app */

function apiAgente(historico, chave) {
  const email = exigirApp_();
  const r = agente_(historico, email);
  log_(email, 'assistente', 'conversa', '', '', String(((historico || []).slice(-1)[0] || {}).text || '').slice(0, 120), r.acoes.join(' · ').slice(0, 200));
  if (r.mudou) r.dados = dadosMes_(chaveValida_(chave, prefs_()), email);
  return r;
}

/** Cadastra a chave do Gemini (só o dono). Testa antes de salvar. */
function apiAgenteChave(chave) {
  const email = exigirApp_();
  if (!ehDono_(email)) throw new Error('Só o dono do projeto pode cadastrar a chave.');
  chave = String(chave || '').trim();
  if (!/^[A-Za-z0-9_.\-]{20,}$/.test(chave)) throw new Error('Isso não parece uma chave do Gemini (começa com "AIza…" ou "AQ.…").');
  const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1', { headers: { 'x-goog-api-key': chave }, muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('O Google recusou a chave (' + r.getResponseCode() + '). Confira e cole de novo.');
  const sp = SP_();
  sp.setProperty('GEMINI_API_KEY', chave); sp.deleteProperty('GEM_MODELO_AUTO'); CacheService.getScriptCache().remove('GEM_MODELO');
  return { ok: true, modelo: geminiModelo_() };
}

/** Siri / Atalhos: { acao: 'agente', chave: <chave do atalho>, texto } -> resposta para a Siri falar. */
function agenteAtalho_(req) {
  const h = hashHex_(String(req.chave || '')).slice(0, 32);
  const email = SP_().getProperty('ATK_' + h);
  if (!email || !autorizado_(email)) throw new Error('Chave do atalho inválida. Gere outra em Mais › Apple Pay.');
  EMAIL_API_ = email;
  const r = agente_([{ role: 'user', text: String(req.texto || '') }], email);
  return { ok: true, msg: r.resposta, acoes: r.acoes };
}

// ---- src/app/Rapido.js
/**
 * Rapido.js — lançamento por frase (digitada no app ou falada pela Siri) e
 * resumo "quanto posso gastar" (hoje / semana / mês) usado no Início e no widget.
 */

/** Pode gastar: (receitas − contas e guardado − dia a dia até ontem) ÷ dias que faltam. ls = lancOut_ do mês atual. */
function gastar_(ls, hojeIso) {
  const y = +hojeIso.slice(0, 4), m = +hojeIso.slice(5, 7), dia = +hojeIso.slice(8, 10), ult = new Date(y, m, 0).getDate();
  const dow = new Date(y, m - 1, dia).getDay();                       // 0 = domingo
  const fimSemana = Math.min(ult, dia + (dow === 0 ? 0 : 7 - dow));   // semana vai até domingo
  let receitas = 0, contas = 0, antes = 0, hoje = 0;
  ls.forEach(l => {
    if (l.tipo === TIPO.rec) receitas += l.valor;
    else if (l.tipo === TIPO.resgatar) { /* resgate não é renda */ }
    else if (l.tipo === TIPO.desp && (l.grupo === 'cartao' || (l.grupo === 'avulso' && l.status === 'pago'))) {
      if (l.data < hojeIso) antes += l.valor; else if (l.data === hojeIso) hoje += l.valor;
    } else contas += l.valor;
  });
  const restam = ult - dia + 1, livre = receitas - contas - antes, porDia = livre / restam;
  const r = x => Math.round(x * 100) / 100;
  return { receitas: r(receitas), contas: r(contas), antes: r(antes), hojeGasto: r(hoje), restam: restam, ult: ult, livre: r(livre), porDia: r(porDia),
    hoje: r(porDia - hoje), semana: r(porDia * (fimSemana - dia + 1) - hoje), mes: r(livre - hoje), diasSemana: fimSemana - dia + 1 };
}

/**
 * Lê uma frase como "gastei 35,90 na padaria no nubank", "uber 23", "recebi 500 do freela ontem".
 * Devolve { tipo, valor, desc, data, pag } ou null se não achar valor.
 */
function lerFrase_(texto, contas) {
  let t = String(texto || '').replace(/\s+/g, ' ').trim();
  if (!t) return null;
  const n0 = norm_(t);
  const receita = /\b(recebi|ganhei|entrou|caiu|salario|reembolso)\b/.test(n0);
  // valor: "R$ 35,90" | "35,90" | "35.90" | "35 reais e 90 (centavos)" | "1.200"
  let valor = 0, mv = t.match(/(\d+)\s*rea(?:is|l)\s*e\s*(\d{1,2})(?:\s*centavos?)?/i);
  if (mv) { valor = +mv[1] + +mv[2] / 100; t = t.replace(mv[0], ' '); }
  else {
    mv = t.match(/(?:R\$\s?)?(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)(?:\s*(?:reais|real|conto|pila))?/i);
    if (mv) { valor = num_(mv[1].indexOf(',') < 0 && /\.\d{3}$/.test(mv[1]) ? mv[1].replace(/\./g, '') : mv[1]); t = t.replace(mv[0], ' '); }
  }
  if (!valor) return null;
  // data
  const hoje = new Date(); let data = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  if (/\bontem\b/i.test(t)) { data.setDate(data.getDate() - 1); t = t.replace(/\bontem\b/i, ' '); }
  else if (/\banteontem\b/i.test(t)) { data.setDate(data.getDate() - 2); t = t.replace(/\banteontem\b/i, ' '); }
  t = t.replace(/\bhoje\b/i, ' ');
  // conta / cartão citado
  let pag = '';
  if (contas && contas.length) {
    const c = contaDoPag_(t, contas);
    if (c) {
      pag = c.nome;
      [c.nome].concat(String(c.reconhecer || '').split(',')).map(x => x.trim()).filter(x => x.length > 2 && !/^cart[aã]o$/i.test(x)).forEach(w => {
        t = t.replace(new RegExp('(?:\\b(?:no|na|com o|com a|com|pelo|pela)\\s+)?(?:cart[aã]o\\s+(?:do\\s+|da\\s+)?)?' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'ig'), ' ');
      });
    }
  }
  const mp = t.match(/\b(?:no|com|via|pelo)\s+(pix|d[eé]bito|dinheiro|cr[eé]dito)\b/i);
  if (mp && !pag) { pag = mp[1].charAt(0).toUpperCase() + mp[1].slice(1).toLowerCase(); t = t.replace(mp[0], ' '); }
  // descrição: tira verbos e preposições soltas
  t = t.replace(/\b(gastei|paguei|comprei|compra|gasto|recebi|ganhei|entrou|caiu|foi|de|do|da|dos|das|no|na|nos|nas|em|com|um|uma|pra|para|o|a|reais|real|r\$)\b/gi, ' ').replace(/[^\p{L}\p{N}&'\- ]/gu, ' ').replace(/\s+/g, ' ').trim();
  const desc = t ? (t === t.toUpperCase() ? nomeLoja_(t) : t.charAt(0).toUpperCase() + t.slice(1)) : (receita ? 'Receita' : 'Gasto');
  return { tipo: receita ? TIPO.rec : TIPO.desp, valor: Math.round(valor * 100) / 100, desc: desc, data: data, pag: pag };
}

function lancarFrase_(texto, email, origem) {
  let contas = [];
  try { contas = lerContas_().filter(c => c.ativo); } catch (e) { }
  const f = lerFrase_(texto, contas);
  if (!f) throw new Error('Não entendi o valor. Diga algo como "35 reais padaria".');
  const base = lerBase_(), eu = pessoaDe_(base, email);
  const id = salvarLanc_({ tipo: f.tipo, desc: f.desc, cat: categoriaPara_(f.desc, f.tipo), valor: f.valor, data: f.data,
    quem: eu ? eu.nome : CASA, pag: f.pag, status: 'pago' }, email, origem || 'app');
  return { id: id, f: f, msg: (f.tipo === TIPO.rec ? '💰 ' : '✅ ') + f.desc + ' ' + brl_(f.valor) + (f.pag ? ' · ' + f.pag : '') + ' lançado' };
}

/** App: caixa "Lançar rápido" do Início. */
function apiFrase(texto, chave) {
  const email = exigirApp_();
  const r = lancarFrase_(texto, email, 'app');
  const d = dadosMes_(chaveValida_(chave, prefs_()), email);
  d.lancado = { id: typeof r.id === 'string' ? r.id : '', msg: r.msg };
  return d;
}

/** Widget / Siri: resumo com a chave do atalho. */
function resumoAtalho_(email) {
  const d = dadosMes_(mesAtual_(), email), g = d.gastar;
  const falta = d.lancamentos.filter(l => l.status !== 'pago' && l.tipo !== TIPO.rec && l.grupo !== 'cartao' && !(l.grupo === 'avulso' && l.status === 'pago')).sort((a, b) => a.data < b.data ? -1 : 1);
  return { ok: true, hoje: g.hoje, semana: g.semana, mes: g.mes, porDia: g.porDia, gastoHoje: g.hojeGasto, ult: g.ult,
    faltaPagar: r2_(falta.reduce((a, l) => a + l.valor, 0)), contasFaltam: falta.length,
    proxima: falta[0] ? { desc: falta[0].desc, valor: falta[0].valor, dia: falta[0].dia } : null,
    atualizado: Utilities.formatDate(new Date(), tz_(), 'HH:mm'),
    texto: 'Hoje dá para gastar ' + brl_(Math.max(0, g.hoje)) + '. Na semana ' + brl_(Math.max(0, g.semana)) + ' e no mês ' + brl_(Math.max(0, g.mes)) + '.' };
}

// ---- src/app/Lembretes.js
/**
 * Lembretes.js — avisos de vencimento que chegam pela notificação do banco
 * ("Seu boleto X vence amanhã, no valor de R$ 548,77") viram lembretes no app:
 * aparecem num popup ao abrir e no quadro Avisos; dá para lançar como conta a pagar ou dispensar.
 */
function lerLembrete_(texto) {
  const t = String(texto || '').replace(/\s+/g, ' ').trim(), n = norm_(t);
  if (!/\bvence|vencimento|vencer\b/.test(n)) return null;
  const mv = t.match(/R\$\s?(\d{1,3}(?:\.\d{3})*,\d{2}|\d+(?:[.,]\d{2})?)/);
  if (!mv) return null;
  const hoje = new Date(); let vence = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  if (/\bamanha\b/.test(n)) vence.setDate(vence.getDate() + 1);
  else if (/\bhoje\b/.test(n)) { /* hoje */ }
  else {
    const md = t.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/) || n.match(/\bdia (\d{1,2})\b/);
    if (md) {
      const d = +md[1], m = md[2] ? +md[2] - 1 : vence.getMonth(), a = md[3] ? (md[3].length === 2 ? 2000 + +md[3] : +md[3]) : vence.getFullYear();
      vence = new Date(a, m, d); if (!md[3] && vence < hoje && (hoje - vence) > 60 * 864e5) vence.setFullYear(a + 1);
    } else { const mn = n.match(/\bem (\d+) dias?\b/); if (mn) vence.setDate(vence.getDate() + +mn[1]); }
  }
  let desc = '';
  const mdsc = t.match(/\b(boleto|fatura|conta|parcela|cobran[cç]a)\s+(?:d[aoe]s?\s+)?(.+?)\s+(?:vence|com vencimento|tem vencimento|est[aá] para vencer)/i);
  if (mdsc) desc = mdsc[2].replace(/^(seu|sua)\s+/i, '');
  else { const mt = t.match(/\b(boleto|fatura|conta|parcela)\b/i); desc = mt ? mt[1] : 'Conta'; }
  desc = nomeLoja_(desc.replace(/[.,;:]+$/, '').slice(0, 60)) || 'Conta';
  if (/^fatura$/i.test(desc) || /\bfatura\b/i.test(n) && !mdsc) desc = 'Fatura do cartão';
  return { desc: desc, valor: valorLivre_(mv[1]), vence: vence };
}

function lembretes_() { try { return JSON.parse(propsUsuario_().getProperty('LEMBRETES') || '[]'); } catch (e) { return []; } }
function gravarLembretes_(l) { propsUsuario_().setProperty('LEMBRETES', JSON.stringify(l.slice(0, 40))); }

/** Chamado pelo atalho do banco. Devolve a resposta do atalho ou null se não for lembrete. */
function registrarLembrete_(txt, req, email) {
  const lb = lerLembrete_(txt);
  if (!lb || !lb.valor) return null;
  const vence = isoDe_(lb.vence), l = lembretes_();
  const ja = l.find(x => x.valor === lb.valor && x.vence === vence);
  if (ja) return { ok: true, msg: '🔔 Lembrete já registrado: ' + ja.desc + ' ' + brl_(lb.valor) };
  // já existe conta pendente com esse valor perto da data? então só aponta para ela
  const base = lerBase_();
  const conta = base.lanc.find(x => x.tipo === TIPO.desp && x.status === 'pendente' && Math.abs(x.valor - lb.valor) < 0.01 && Math.abs(x.data - lb.vence) <= 7 * 864e5);
  l.unshift({ id: 'B' + Date.now().toString(36), desc: lb.desc, valor: lb.valor, vence: vence, app: String(req.app || '').slice(0, 30),
    texto: String(txt).slice(0, 240), em: Utilities.formatDate(new Date(), tz_(), 'dd/MM HH:mm'), status: 'novo', conta: conta ? conta.id : '' });
  gravarLembretes_(l);
  // o ✅ no fim faz o atalho do banco mostrar a notificação no iPhone (ele só avisa quando há ✅)
  return { ok: true, msg: '🔔 Lembrete: ' + lb.desc + ' ' + brl_(lb.valor) + ' vence ' + Utilities.formatDate(lb.vence, tz_(), 'dd/MM') + ' · salvo no app ✅' };
}

/** Para a tela: lembretes ainda relevantes (não dispensados, vencimento até 3 dias atrás). */
function lembretesTela_() {
  const lim = isoDe_(new Date(Date.now() - 3 * 864e5));
  return lembretes_().filter(x => x.status !== 'dispensado' && x.status !== 'lancado' && x.vence >= lim);
}

/** acao: visto (marca os novos) | lancar (cria conta a pagar) | dispensar */
function apiLembrete(acao, id, chave) {
  const email = exigirApp_();
  const l = lembretes_();
  if (acao === 'visto') l.forEach(x => { if (x.status === 'novo') x.status = 'visto'; });
  else {
    const x = l.find(y => y.id === id);
    if (!x) throw new Error('Lembrete não encontrado.');
    if (acao === 'dispensar') x.status = 'dispensado';
    else if (acao === 'lancar') {
      const base = lerBase_(), eu = pessoaDe_(base, email);
      x.conta = salvarLanc_({ tipo: TIPO.desp, desc: x.desc, cat: categoriaPara_(x.desc, TIPO.desp), valor: x.valor, data: paraData_(x.vence),
        quem: eu ? eu.nome : CASA, pag: x.app ? 'Boleto ' + x.app : 'Boleto', status: 'pendente', obs: 'Veio do lembrete do ' + (x.app || 'banco') + ': “' + x.texto + '”' }, email, 'lembrete');
      x.status = 'lancado';
    }
  }
  gravarLembretes_(l);
  return dadosMes_(chaveValida_(chave, prefs_()), email);
}

// ---- src/app/Lote.js
/**
 * Lote.js — mudar a categoria de vários lançamentos de uma vez (pela seleção ou pelo assistente)
 * e regras de categoria ensinadas pela pessoa (usadas nos próximos lançamentos automáticos e importações).
 */
function regrasUsuario_() {
  try { return JSON.parse(SP_().getProperty('REGRAS_CAT') || '[]'); } catch (e) { return []; }
}
function lembrarRegra_(texto, cat, tipo) {
  const t = norm_(texto).trim(); if (t.length < 3) return;
  const l = regrasUsuario_().filter(x => x.texto !== t);
  l.unshift({ texto: t, cat: cat, tipo: tipo || TIPO.desp });
  SP_().setProperty('REGRAS_CAT', JSON.stringify(l.slice(0, 200)));
}

/** Troca a categoria dos ids. Devolve [{ id, desc, antes }] (para desfazer). */
function mudarCategoriaLote_(ids, cat, email) {
  cat = String(cat || '').trim();
  const base0 = lerBase_();
  const c = base0.cat.find(x => norm_(x.nome) === norm_(cat));
  if (!c) throw new Error('Categoria "' + cat + '" não existe. Crie em Mais › Categorias.');
  const alvo = {}; (ids || []).forEach(id => { alvo[String(id)] = 1; });
  const feitos = [];
  comLock_(() => {
    const sh = aba_(ABA.lanc), col = CAMPOS.lanc.indexOf('cat') + 1;
    lerBase_().lanc.filter(l => alvo[l.id] && l.cat !== c.nome).forEach(l => {
      sh.getRange(l.row, col).setValue(c.nome);
      feitos.push({ id: l.id, desc: l.desc, antes: l.cat });
    });
    if (feitos.length) log_(email, 'app', 'editado', 'Lançamentos', '', 'categoria em lote', feitos.length + ' → ' + c.nome);
  });
  return { cat: c.nome, tipo: c.tipo, feitos: feitos };
}

/** App: acao 'cat' (ids, { cat, lembrar }) */
function apiLote(acao, ids, op, chave) {
  const email = exigirApp_();
  op = op || {};
  if (acao !== 'cat') throw new Error('Ação desconhecida.');
  const r = mudarCategoriaLote_(ids, op.cat, email);
  if (op.lembrar) {
    // ensina a regra pelo começo comum das descrições (ex.: "Pix para Auto Posto")
    const descs = [...new Set(r.feitos.map(x => x.desc).concat(lerBase_().lanc.filter(l => (ids || []).indexOf(l.id) >= 0).map(l => l.desc)))];
    const comum = prefixoComum_(descs);
    if (comum) lembrarRegra_(comum, r.cat, r.tipo);
  }
  const d = dadosMes_(chaveValida_(chave, prefs_()), email);
  d.alterados = r.feitos.length;
  return d;
}

/** Maior começo em comum (palavras inteiras), sem "Pix para" sozinho. */
function prefixoComum_(descs) {
  if (!descs.length) return '';
  const ws = descs.map(d => norm_(d).split(/\s+/).filter(Boolean));
  const out = [];
  for (let i = 0; i < ws[0].length; i++) { const w = ws[0][i]; if (ws.every(x => x[i] === w)) out.push(w); else break; }
  const t = out.join(' ');
  return /^(pix( para| de)?|compra|pagamento|boleto)?$/.test(t) ? '' : t;
}

/* demo-seed.js — dados fictícios do modo demonstração (casal Ana e Pedro), relativos ao mês atual. */
function semearDemo_() {
  const sp = PropertiesService.getScriptProperties();
  sp.setProperty('ALLOWED_EMAILS', 'ana@demo.app,pedro@demo.app');
  setup();
  sp.setProperty('DONO', 'ninguem@demo.app'); // esconde "Publicar atualização"

  // pessoas fictícias
  aba_(ABA.pes).getRange(2, 1, 2, 5).setValues([
    ['Ana', 'ana@demo.app', '11900000001', '#16a34a', ''],
    ['Pedro', 'pedro@demo.app', '11900000002', '#7c3aed', '']
  ]);

  const hoje = mesAtual_(), m1 = mesAnterior_(hoje), m2 = mesAnterior_(m1), prox = proximoMes_(hoje);
  const fixo = (o) => salvarFixo_(Object.assign({ inicio: m2 }, o), 'demo', 'demo');
  fixo({ tipo: 'Receita', desc: 'Salário Ana', cat: 'Salário', valor: 6200, dia: 5, util: true, quem: 'Ana' });
  fixo({ tipo: 'Receita', desc: 'Salário Pedro', cat: 'Salário', valor: 4800, dia: 15, quem: 'Pedro' });
  fixo({ desc: 'Aluguel', cat: 'Casa', valor: 2100, dia: 5, quem: 'Casa', pag: 'Pix' });
  fixo({ desc: 'Condomínio', cat: 'Casa', valor: 650, dia: 10, quem: 'Casa', pag: 'Boleto' });
  fixo({ desc: 'Conta de luz', cat: 'Contas', valor: 230, dia: 12, quem: 'Casa', pag: 'Débito' });
  fixo({ desc: 'Internet', cat: 'Contas', valor: 120, dia: 15, quem: 'Casa', pag: 'Débito' });
  fixo({ desc: 'Água', cat: 'Contas', valor: 95, dia: 20, quem: 'Casa', pag: 'Boleto' });
  fixo({ desc: 'Academia', cat: 'Saúde e esporte', valor: 129, dia: 8, quem: 'Ana', pag: 'Cartão' });
  fixo({ desc: 'Fatura Nubank', cat: 'Cartão de crédito', valor: 1450, dia: 10, quem: 'Ana' });
  fixo({ desc: 'Celular', cat: 'Contas', valor: 60, dia: 18, quem: 'Pedro', pag: 'Cartão' });
  fixo({ desc: 'Fatura Inter', cat: 'Cartão de crédito', valor: 980, dia: 22, quem: 'Pedro' });
  fixo({ tipo: 'Guardar', desc: 'Reserva mensal', valor: 500, dia: 6, quem: 'Casa', cx: 'Reserva de segurança' });
  fixo({ tipo: 'Guardar', desc: 'Viagem de férias', valor: 300, dia: 16, quem: 'Casa', cx: 'Viagem' });
  fixo({ desc: 'Sofá novo', cat: 'Compras', valor: 320, dia: 10, quem: 'Casa', inicio: m1, parcelas: 10, pag: 'Cartão' });

  fixo({ desc: 'Creche do pet', cat: 'Pet', valor: 460, dia: 5, quem: 'Casa', pag: 'Pix', diaria: 105 });
  [m2, m1, hoje, prox].forEach(m => garantirMes_(m, 'demo'));
  // creche: fixo + diárias extras (pernoites) em cada mês
  [[m2, 2], [m1, 1], [hoje, 1]].forEach(x => { const l = lerBase_().lanc.find(y => y.desc === 'Creche do pet' && y.chave === x[0]); if (l) definirDiarias_(l.id, { qtd: x[1] }, 'demo', 'demo'); });

  // gastos do dia a dia (só até hoje)
  const d = (ch, dia) => ch + '-' + ('0' + dia).slice(-2);
  // a demo finge estar pelo menos no meio do mês, para ter o que mostrar
  gravar_('cat', { nome: 'Restaurantes', tipo: 'Despesa', icone: '🍽️', cor: '#db2777', limite: '', pai: 'Lazer' }, 'nome');
  gravar_('cat', { nome: 'Delivery', tipo: 'Despesa', icone: '🛵', cor: '#db2777', limite: '', pai: 'Lazer' }, 'nome');
  const hojeDia = Math.max(new Date().getDate(), 16);
  const varios = [
    [7, 'Supermercado', 'Mercado', 412.35, 'Ana'], [21, 'Supermercado', 'Mercado', 368.9, 'Pedro'], [14, 'Feira', 'Mercado', 86.5, 'Ana'],
    [3, 'iFood', 'Delivery', 78.9, 'Pedro'], [19, 'Cinema', 'Lazer', 64, 'Ana'], [26, 'Restaurante', 'Restaurantes', 142, 'Casa'],
    [9, 'Uber', 'Transporte', 32.4, 'Ana'], [17, 'Combustível', 'Transporte', 210, 'Pedro'], [24, 'Farmácia', 'Saúde e esporte', 58.7, 'Ana'],
    [12, 'Padaria', 'Dia a dia', 23.5, 'Pedro'], [28, 'Presente aniversário', 'Compras', 150, 'Ana']
  ];
  [m2, m1].forEach((m, k) => varios.forEach(v => salvarLanc_({ desc: v[1], cat: v[2], valor: Math.round(v[3] * (k ? 1.07 : 0.94) * 100) / 100, data: d(m, Math.min(v[0], 28)), quem: v[4], status: 'pago', pag: 'Cartão' }, 'demo', 'demo')));
  varios.filter(v => v[0] < hojeDia).forEach(v => salvarLanc_({ desc: v[1], cat: v[2], valor: v[3], data: d(hoje, v[0]), quem: v[4], status: 'pago', pag: 'Cartão' }, 'demo', 'demo'));
  salvarLanc_({ tipo: 'Receita', desc: 'Freela de design', cat: 'Renda extra', valor: 850, data: d(hoje, 9), quem: 'Ana', status: 'pago', pag: 'Pix' }, 'demo', 'demo');

  // meses anteriores pagos; mês atual pago até ontem (o resto fica em "falta pagar")
  const base = lerBase_(), sh = aba_(ABA.lanc);
  base.lanc.forEach(l => {
    if (l.chave < hoje || (l.chave === hoje && l.data.getDate() < hojeDia)) sh.getRange(l.row, 9).setValue(STATUS.pago);
  });

  // contas e cartões
  salvarConta_({ nome: 'Nubank', tipo: 'Cartão de crédito', fechamento: 3, vencimento: 10, limite: 8000, reconhecer: 'nubank, cartão', cor: '#8b5cf6' }, 'demo');
  salvarConta_({ nome: 'Conta Inter', tipo: 'Conta corrente', inicial: 3200, reconhecer: 'pix, débito, boleto, inter', cor: '#f97316' }, 'demo');
  salvarConta_({ nome: 'Carteira', tipo: 'Dinheiro', inicial: 150, reconhecer: 'dinheiro', cor: '#16a34a' }, 'demo');

  // caixinhas e orçamento
  gravar_('cx', { nome: 'Reserva de segurança', icone: '🛟', meta: 15000, inicial: 8000 }, 'nome');
  gravar_('cx', { nome: 'Viagem', icone: '✈️', meta: 6000, inicial: 1200 }, 'nome');
  gravar_('cx', { nome: 'Investimentos', icone: '📈', meta: '', inicial: 3500 }, 'nome');
  [['Mercado', 1500], ['Lazer', 600], ['Transporte', 400], ['Compras', 500]].forEach(x => {
    const c = lerBase_().cat.find(c => c.nome === x[0]);
    if (c) gravar_('cat', { nome: c.nome, tipo: c.tipo, icone: c.icone, cor: c.cor, limite: x[1] }, 'nome');
  });

  // sessão fixa e preferência de ver histórico
  const token = 'demo-' + Utilities.getUuid();
  sp.setProperty('SES_' + hashHex_(token).slice(0, 32), JSON.stringify({ e: DEMO_EMAIL_, x: Date.now() + 864e5 }));
  sp.setProperty('U:' + DEMO_EMAIL_ + ':PREFS', JSON.stringify({ passado: true, quem: '', quemPadrao: 'Ana' }));
  // um lembrete de boleto, como o que chega pela notificação do banco
  const amanha = new Date(); amanha.setDate(amanha.getDate() + 1);
  sp.setProperty('U:' + DEMO_EMAIL_ + ':LEMBRETES', JSON.stringify([{ id: 'Bdemo', desc: 'Financiamento Habitacional', valor: 548.77, vence: isoDe_(amanha), app: 'Banco', texto: 'Seu boleto vence amanhã, no valor de R$548,77.', em: '', status: 'novo', conta: '' }]));
  return token;
}

window.DEMO_BACKEND = (function () {
  const token = semearDemo_();
  return {
    chamar: (acao, args) => {
      const r = JSON.parse(doPost({ postData: { contents: JSON.stringify({ acao: acao, args: args, token: token }) } }).texto);
      if (!r.ok) throw new Error(r.erro);
      return JSON.parse(JSON.stringify(r.r));
    }
  };
})();

})();
