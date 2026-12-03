/* api.js — liga a interface (Index.html) ao servidor Apps Script quando o app roda como PWA.
 * - imita google.script.run com fetch (assim as telas são as mesmas do Apps Script)
 * - login por código de 6 dígitos no e-mail; sessão guardada no aparelho
 * - Face ID / digital via WebAuthn (passkey do aparelho)
 * - service worker: funciona como app instalado e avisa quando há versão nova
 */
(function () {
  'use strict';
  const LS = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } },
    del: k => { try { localStorage.removeItem(k); } catch (e) { } }
  };
  const apiUrl = () => LS.get('oc_api') || window.API_URL || '';
  // modo demonstração (?demo): servidor simulado no aparelho, dados fictícios, nada vai para o servidor real
  const DEMO = new URLSearchParams(location.search).has('demo');
  window.MODO_DEMO = DEMO;
  let demoPronto = null;
  function demo() {
    if (!demoPronto) demoPronto = new Promise((ok, ko) => {
      const sc = document.createElement('script'); sc.src = 'demo.js';
      sc.onload = () => ok(window.DEMO_BACKEND); sc.onerror = () => ko(new Error('Não consegui abrir a demonstração.'));
      document.head.appendChild(sc);
    });
    return demoPronto;
  }
  const fila = [];
  let logando = false;

  async function post(body) {
    const r = await fetch(apiUrl(), { method: 'POST', body: JSON.stringify(body), redirect: 'follow' });
    if (!r.ok) throw new Error('Servidor respondeu ' + r.status);
    return r.json();
  }

  function chamar(acao, args, ok, ko) {
    if (DEMO) {
      return demo().then(b => setTimeout(() => {
        let r; try { r = b.chamar(acao, args); } catch (e) { return ko && ko(e); }
        ok && ok(r);
      }, 60), e => ko && ko(e));
    }
    if (!apiUrl()) { fila.push([acao, args, ok, ko]); return mostrarLogin(); }
    const token = LS.get('oc_token');
    if (!token) { fila.push([acao, args, ok, ko]); return mostrarLogin(); }
    post({ acao: acao, args: args, token: token }).then(res => {
      if (res.ok) return ok && ok(res.r);
      if (res.erro === 'SESSAO_INVALIDA') { LS.del('oc_token'); fila.push([acao, args, ok, ko]); return mostrarLogin(); }
      ko && ko(new Error(res.erro));
    }, err => ko && ko(new Error(navigator.onLine ? 'Sem resposta do servidor. Tente de novo.' : 'Sem internet.')));
  }

  /* imitação de google.script.run */
  function runner(ok, ko) {
    return new Proxy({}, {
      get: (t, nome) => {
        if (nome === 'withSuccessHandler') return f => runner(f, ko);
        if (nome === 'withFailureHandler') return f => runner(ok, f);
        return (...args) => chamar(nome, args, ok, ko);
      }
    });
  }
  window.google = { script: { run: runner(null, null) } };

  /* ------------------------------------------------------------- login */
  function mostrarLogin(msg) {
    if (logando) return;
    logando = true;
    let el = document.getElementById('login');
    if (!el) {
      el = document.createElement('div');
      el.id = 'login';
      el.className = 'lock on';
      document.body.appendChild(el);
    }
    el.classList.add('on');
    el.innerHTML = '<div class="av">🏠</div><b style="font-size:22px">Orçamento Casa</b>' +
      '<small id="lgMsg" style="margin:6px 0 18px">' + (msg || 'Entre com o seu e-mail') + '</small>' +
      (apiUrl() ? '' : '<input id="lgApi" class="lgin" placeholder="Endereço do servidor (link /exec)" autocapitalize="off">') +
      '<input id="lgEmail" class="lgin" type="email" inputmode="email" autocomplete="email" autocapitalize="off" placeholder="seu@gmail.com" value="' + (LS.get('oc_email') || '') + '">' +
      '<button id="lgBtn" class="lgbtn">Receber código</button>' +
      '<a class="lglink" href="?demo" style="display:block">Ver demonstração (dados fictícios)</a>' +
      '<div id="lgCod" style="display:none;width:100%;max-width:320px">' +
      '<input id="lgCodigo" class="lgin" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="Código de 6 números" style="letter-spacing:6px;text-align:center;font-size:22px">' +
      '<button id="lgEntrar" class="lgbtn">Entrar</button><button id="lgVoltar" class="lglink">Usar outro e-mail / reenviar</button></div>';
    const $ = id => document.getElementById(id);
    const aviso = (t, err) => { $('lgMsg').textContent = t; $('lgMsg').style.color = err ? '#ffe4e4' : ''; };
    $('lgBtn').onclick = async () => {
      if ($('lgApi')) { const u = $('lgApi').value.trim(); if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(u)) return aviso('Cole o link do servidor que termina em /exec', true); LS.set('oc_api', u); }
      const email = $('lgEmail').value.trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return aviso('E-mail inválido', true);
      $('lgBtn').disabled = true; aviso('Enviando…');
      try {
        const r = await post({ acao: 'codigo', email: email });
        if (!r.ok) throw new Error(r.erro);
        LS.set('oc_email', email);
        $('lgBtn').style.display = 'none'; $('lgEmail').disabled = true; $('lgCod').style.display = 'block';
        aviso('Se o e-mail estiver cadastrado, o código chegou (veja também o spam).');
        $('lgCodigo').focus();
      } catch (e) { aviso(e.message, true); }
      $('lgBtn').disabled = false;
    };
    const entrar = async () => {
      const cod = $('lgCodigo').value.replace(/\D/g, '');
      if (cod.length !== 6) return aviso('O código tem 6 números', true);
      $('lgEntrar').disabled = true; aviso('Conferindo…');
      try {
        const r = await post({ acao: 'entrar', email: LS.get('oc_email'), codigo: cod });
        if (!r.ok) throw new Error(r.erro);
        LS.set('oc_token', r.r.token);
        el.classList.remove('on'); logando = false;
        window.__entrouComCodigo = true;
        const lk = document.getElementById('lock'); if (lk) lk.classList.remove('on');
        if (window.LOCK) window.LOCK.aberta = false;
        const pend = fila.splice(0);
        if (pend.length) pend.forEach(p => chamar.apply(null, p)); else if (window.iniciar) window.iniciar();
      } catch (e) { aviso(e.message, true); $('lgEntrar').disabled = false; }
    };
    $('lgEntrar').onclick = entrar;
    $('lgCodigo').oninput = () => { if ($('lgCodigo').value.replace(/\D/g, '').length === 6) entrar(); };
    $('lgVoltar').onclick = () => { logando = false; mostrarLogin(); };
    $('lgEmail').onkeydown = e => { if (e.key === 'Enter') $('lgBtn').click(); };
  }

  /* ------------------------------------------------------------- Face ID (WebAuthn) */
  const b64u = buf => btoa(String.fromCharCode.apply(null, new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const deB64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
  const desafio = () => crypto.getRandomValues(new Uint8Array(32));
  window.BIO = DEMO ? undefined : {
    async disponivel() {
      try { return !!(window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()); }
      catch (e) { return false; }
    },
    temLocal: () => !!LS.get('oc_bio'),
    async ativar(email, nome) {
      const cred = await navigator.credentials.create({ publicKey: {
        challenge: desafio(), rp: { name: 'Orçamento Casa', id: location.hostname },
        user: { id: crypto.getRandomValues(new Uint8Array(16)), name: email, displayName: nome || email },
        pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
        authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'preferred' },
        timeout: 60000
      } });
      const id = b64u(cred.rawId);
      LS.set('oc_bio', id);
      return id;
    },
    /** Pede o Face ID; devolve o id da credencial se o aparelho confirmou. Precisa de toque do usuário (iPhone). */
    async confirmar() {
      const id = LS.get('oc_bio');
      if (!id) throw new Error('Face ID não ativado neste aparelho.');
      await navigator.credentials.get({ publicKey: {
        challenge: desafio(), rpId: location.hostname, allowCredentials: [{ type: 'public-key', id: deB64u(id) }],
        userVerification: 'required', timeout: 60000
      } });
      return id;
    },
    desativar: () => { const id = LS.get('oc_bio'); LS.del('oc_bio'); return id; }
  };

  /* ------------------------------------------------------------- app instalado e atualizações */
  window.PWA = {
    sair() {
      if (DEMO) { location.href = location.pathname; return; } const t = LS.get('oc_token'); if (t) post({ acao: 'apiSair', token: t }).catch(() => { }); LS.del('oc_token'); LS.del('oc_bio'); location.reload(); },
    entrarDeNovo() { LS.del('oc_token'); logando = false; mostrarLogin('Entre com o código para desbloquear'); },
    async atualizar() {
      const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      if (reg) { await reg.update(); if (reg.waiting) { reg.waiting.postMessage('ativar'); return 'nova'; } }
      return 'ok';
    },
    versao: window.VERSAO_WEB || 'dev',
    instalado: () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
  };
  if (DEMO) document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('a');
    b.className = 'demobar'; b.href = location.pathname;
    b.innerHTML = '🎭 Demonstração · dados fictícios · <u>sair</u>';
    document.body.appendChild(b);
  });
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    let recarregou = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!recarregou) { recarregou = true; location.reload(); } });
    navigator.serviceWorker.register('sw.js').then(reg => {
      const avisar = w => {
        const t = document.getElementById('toast');
        const b = document.createElement('button');
        b.className = 'upd'; b.textContent = '✨ Nova versão — tocar para atualizar';
        b.onclick = () => w.postMessage('ativar');
        document.body.appendChild(b);
      };
      if (reg.waiting && navigator.serviceWorker.controller) avisar(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) avisar(w); });
      });
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => { }); });
    });
  }
})();
