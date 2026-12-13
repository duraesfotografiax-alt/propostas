/* ===========================================================
   ORÇAMENTO — link único para a mensagem de saudação.
   O cliente escolhe o serviço, monta o pacote e envia no WhatsApp.
   Link direto para um serviço: orcamento.html#casamento
   (casamento, civil, ensaio, quinze, infantil, evento)
   Os serviços de cada tipo ficam em js/pacote.js.
   =========================================================== */
(function () {
  var C = window.CONFIG || {}, MO = window.MONTE || { servicos: {} };
  var app = document.getElementById("app");

  /* campo: [id, rótulo, tipo, obrigatório, placeholder] */
  var CIDADE = ["cidade", "Cidade do evento", "cidade", true, "Ex.: Artur Nogueira"];
  var TIPOS = [
    { id: "casamento", nome: "Casamento", sub: "Cerimônia e Festa", foto: "couple",
      campos: [["noiva", "Nome da noiva", "text", true], ["noivo", "Nome do noivo", "text", true], ["whats", "Seu WhatsApp", "tel", true, "(19) 99999-9999"], ["data", "Data do casamento", "date", true], CIDADE] },
    { id: "civil", nome: "Casamento Civil", sub: "Cartório e Comemoração", foto: "civ_a",
      campos: [["noiva", "Nome da noiva", "text", true], ["noivo", "Nome do noivo", "text", true], ["whats", "Seu WhatsApp", "tel", true, "(19) 99999-9999"], ["data", "Data do civil", "date", true], ["cidade", "Cidade do cartório", "cidade", true, "Ex.: Artur Nogueira"]] },
    { id: "ensaio", nome: "Ensaio Fotográfico", sub: "Família, Casal, Gestante e Mais", foto: "o_ensaio",
      campos: [["nome", "Seu nome", "text", true], ["whats", "Seu WhatsApp", "tel", true, "(19) 99999-9999"], ["data", "Data desejada", "date", false], ["cidade", "Cidade do ensaio", "cidade", true, "Ex.: Holambra"]],
      escolha: [
        { id: "tipo", rotulo: "Tipo de ensaio", obrig: true, ops: ["Família", "Casal", "Gestante", "Individual", "Perfil profissional", "Infantil", "Pré-wedding"] },
        { id: "local", rotulo: "Onde?", obrig: false, ops: ["Ao ar livre", "Em estúdio", "Ainda não sei"] }
      ] },
    { id: "quinze", nome: "Debutante 15 Anos", sub: "Festa e Pré-15", foto: "q_hero",
      campos: [["debutante", "Nome da debutante", "text", true], ["nome", "Seu nome", "text", true], ["whats", "Seu WhatsApp", "tel", true, "(19) 99999-9999"], ["data", "Data da festa", "date", true], ["cidade", "Cidade da festa", "cidade", true, "Ex.: Cosmópolis"]] },
    { id: "infantil", nome: "Aniversário Infantil", sub: "Festa e Pré-Aniversário", foto: "i_a",
      campos: [["crianca", "Nome do aniversariante", "text", true], ["nome", "Seu nome", "text", true], ["whats", "Seu WhatsApp", "tel", true, "(19) 99999-9999"], ["data", "Data da festa", "date", true], ["cidade", "Cidade da festa", "cidade", true, "Ex.: Paulínia"]] },
    { id: "evento", nome: "Eventos", sub: "Corporativo, Chá Revelação e Mais", foto: "e_palco",
      campos: [["nome", "Seu nome", "text", true], ["tipoEvento", "Qual é o evento?", "text", true, "Ex.: chá revelação, confraternização"], ["whats", "Seu WhatsApp", "tel", true, "(19) 99999-9999"], ["data", "Data do evento", "date", true], ["cidade", "Cidade do evento", "cidade", true, "Ex.: Limeira"]] }
  ];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function img(k) { return "img/" + k + ".jpg"; }
  function dataBR(v) { var p = String(v).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : v; }
  function wa(msg) { var d = String(C.WHATSAPP || "").replace(/\D/g, ""); if (d.length <= 11) d = "55" + d; return "https://wa.me/" + d + "?text=" + encodeURIComponent(msg); }
  var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2s9.8 4.4 9.8 9.8-4.4 9.8-9.8 9.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z"/></svg>';


  function slugify(s) {
    var base = String(s || "pedido").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, "e").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "pedido";
    var a = "abcdefghjkmnpqrstuvwxyz23456789", r = "", b = new Uint8Array(6); crypto.getRandomValues(b);
    for (var i = 0; i < 6; i++) r += a[b[i] % a.length];
    return base + "-" + r;
  }
  /* grava o pedido no painel (Propostas salvas) — não trava o envio se falhar */
  function salvar(t, d, sel) {
    try {
      if (!window.supabase || !C.SUPABASE_URL) return Promise.resolve();
      var M = window.MODELOS || {}, T = M[t.id] || {};
      var cliente = d.noiva ? d.noiva + " e " + d.noivo : d.debutante || d.crianca || d.nome || "Cliente";
      var extra = [];
      if (d.tipo) extra.push("Tipo de ensaio: " + d.tipo);
      if (d.local) extra.push("Onde: " + d.local);
      if (d.tipoEvento) extra.push("Evento: " + d.tipoEvento);
      if ((d.debutante || d.crianca) && d.nome) extra.push("Responsável: " + d.nome);
      if (d.obs) extra.push("Obs.: " + d.obs);
      var dados = {
        modelo: t.id, cliente: cliente, clienteWhats: d.whats, data: d.data ? dataBR(d.data) : "", local: d.cidade || "",
        validade: "", nota: T.nota || "", pacotes: JSON.parse(JSON.stringify(T.pacotes || [])), parceira: {}, parceria: true,
        montar: true, mostrarPacotes: true, modo: "montar", origem: "site", pedidoInfo: extra.join(" · "),
        escolha: { quando: new Date().toISOString(), cidade: d.cidade || "", servicos: sel.map(function (n) { return { nome: n, valor: null }; }), obs: d.obs || "" }
      };
      var sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_KEY);
      var p = sb.rpc("criar_pedido", { p_slug: slugify(cliente), p_dados: dados });
      return Promise.race([p, new Promise(function (ok) { setTimeout(ok, 3000); })]);
    } catch (e) { return Promise.resolve(); }
  }


  var REDES = [
    ["Instagram", "https://www.instagram.com/duraesfotografiax", "@duraesfotografiax", '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7c-.1-1.6-.4-3-1.6-4.2C19.1 1.6 17.6 1.2 16 1.1 14.4 1 9.6 1 8 1.1 6.4 1.2 5 1.5 3.8 2.7 2.6 3.9 2.2 5.4 2.1 7 2 8.6 2 15.4 2.1 17c.1 1.6.4 3 1.6 4.2 1.2 1.2 2.6 1.6 4.2 1.7 1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.7 1.2-1.2 1.6-2.6 1.7-4.2.1-1.6.1-8.4 0-10zm-2.1 12a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4A3.2 3.2 0 0 1 4.8 19c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7A3.2 3.2 0 0 1 6.6 5.8c1.3-.5 4.3-.4 5.7-.4s4.4-.1 5.7.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7z"/>'],
    ["Facebook", "https://www.facebook.com/duraesfotografiax", "/duraesfotografiax", '<path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z"/>'],
    ["TikTok", C.TIKTOK ? "https://www.tiktok.com/@" + C.TIKTOK : "", C.TIKTOK ? "@" + C.TIKTOK : "", '<path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z"/>'],
    ["YouTube", "https://www.youtube.com/@DuraesFotografia", "@DuraesFotografia", '<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.8 15.2V8.8l5.7 3.2-5.7 3.2z"/>']
  ];
  function redesHtml() {
    return '<div class="redes">' + REDES.filter(function (r) { return r[1]; }).map(function (r) {
      return '<a href="' + r[1] + '" target="_blank" rel="noopener" aria-label="' + r[0] + '"><i><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + r[3] + "</svg></i>" + esc(r[0]) + "</a>";
    }).join("") + '</div><p class="arroba">@duraesfotografiax</p>';
  }

  function home() {
    document.title = "Orçamento | Durães Fotografia";
    app.innerHTML =
      '<header class="top"><img src="img/logo.png" alt="Durães Fotografia"><h1>Que bom ter você aqui</h1>' +
      "<p>Escolha o serviço que você procura e monte o seu pacote. Em poucos passos a gente recebe tudo no WhatsApp.</p></header>" +
      '<main class="wrap"><section class="quem"><div class="k">Quem somos</div>' +
      "<p>Há 10 anos eternizamos casamentos, 15 anos, aniversários, ensaios e eventos com fotografia e filmagem, em Artur Nogueira e toda a região.</p>" +
      '<div class="team">' + [1, 2, 3].map(function (i) { return '<img src="img/t' + i + '.jpg" alt="Equipe Durães Fotografia">'; }).join("") + "</div>" + redesHtml() + "</section>" +
      '<h2 class="esc">Escolha o seu serviço</h2><div class="cards">' +
      TIPOS.map(function (t) {
        return '<button class="card" type="button" data-t="' + t.id + '"><img src="' + img(t.foto) + '" alt="" loading="lazy"><span>' + esc(t.nome) + "<small>" + esc(t.sub) + "</small></span></button>";
      }).join("") + "</div></main>" +
      '<p class="foot">Durães Fotografia · @' + esc(C.INSTAGRAM || "duraesfotografiax") + "</p>";
    window.scrollTo(0, 0);
  }

  function campoHtml(c) {
    var id = c[0], tipo = c[2], ob = c[3];
    var b = "<b>" + esc(c[1]) + (ob ? " <i>*</i>" : "") + "</b>";
    var inp = tipo === "tel" ? '<input type="tel" inputmode="tel" autocomplete="tel" id="f-' + id + '" data-k="' + id + '"' + (c[4] ? ' placeholder="' + esc(c[4]) + '"' : "") + (ob ? " required" : "") + ">" : tipo === "date" ? '<input type="date" id="f-' + id + '" data-k="' + id + '"' + (ob ? " required" : "") + ">" :
      '<input type="text" id="f-' + id + '" data-k="' + id + '"' + (tipo === "cidade" ? ' list="cidades" autocomplete="off"' : ' autocomplete="' + (id === "nome" ? "name" : "off") + '"') +
      (c[4] ? ' placeholder="' + esc(c[4]) + '"' : "") + (ob ? " required" : "") + ">";
    return '<label class="f" for="f-' + id + '">' + b + inp + "</label>";
  }

  function form(t) {
    var lista = MO.servicos[t.id] || [];
    document.title = t.nome + " | Durães Fotografia";
    var nomes = t.campos.filter(function (c) { return c[2] === "text" || c[2] === "tel"; }), resto = t.campos.filter(function (c) { return c[2] !== "text" && c[2] !== "tel"; });
    app.innerHTML =
      '<header class="hd"><button class="back" type="button" id="voltar">‹ Voltar</button><img src="' + img(t.foto) + '" alt=""><div class="wrap"><p>' + esc(t.nome) + '</p><h2>Monte o seu pacote</h2></div></header>' +
      '<main class="wrap"><form id="fm" novalidate>' +
      '<fieldset><legend>Seus dados</legend><div class="row2">' + nomes.map(campoHtml).join("") + "</div>" +
      '<div class="row2">' + resto.map(campoHtml).join("") + "</div></fieldset>" +
      (t.escolha || []).map(function (e) {
        return '<fieldset data-esc="' + e.id + '"' + (e.obrig ? ' data-ob="1"' : "") + "><legend>" + esc(e.rotulo) + (e.obrig ? ' <i style="color:var(--err);font-style:normal">*</i>' : "") + '</legend><div class="chips">' +
          e.ops.map(function (o, i) { return '<label class="chip"><input type="radio" name="e-' + e.id + '" value="' + esc(o) + '"><span>' + esc(o) + "</span></label>"; }).join("") + "</div></fieldset>";
      }).join("") +
      '<fieldset><legend>O que você quer?</legend>' +
      lista.map(function (s, i) {
        return '<label class="opt"><input type="checkbox" value="' + i + '"' + (t.id === "ensaio" && i === 0 ? " checked" : "") + "><span>" + esc(s.nome) + "</span></label>";
      }).join("") + "</fieldset>" +
      '<fieldset><legend>Quer contar mais alguma coisa?</legend><label class="f" for="f-obs"><textarea id="f-obs" placeholder="Opcional: horário, quantidade de convidados, ideias..."></textarea></label></fieldset>' +
      '<datalist id="cidades">' + (window.CIDADES_SP || []).map(function (c) { return '<option value="' + esc(c[0]) + '">'; }).join("") + "</datalist>" +
      "</form></main>" +
      '<div class="bar"><div class="wrap"><div class="miss" id="miss" aria-live="polite"></div><button class="send" type="button" id="enviar">' + WA_ICON + "Enviar pelo WhatsApp</button></div></div>";
    window.scrollTo(0, 0);

    var fm = document.getElementById("fm"), miss = document.getElementById("miss"), tentou = false;
    document.getElementById("voltar").addEventListener("click", function () { history.length > 1 && location.hash ? history.back() : (location.hash = ""); });

    function ler() {
      var faltam = [], dados = {};
      t.campos.forEach(function (c) {
        var el = document.getElementById("f-" + c[0]), v = el.value.trim();
        dados[c[0]] = v;
        var ruim = c[3] && (!v || (c[2] === "tel" && v.replace(/\D/g, "").length < 10));
        el.classList.toggle("bad", tentou && ruim);
        if (ruim) faltam.push(c[1].toLowerCase());
      });
      (t.escolha || []).forEach(function (e) {
        var r = fm.querySelector('input[name="e-' + e.id + '"]:checked');
        dados[e.id] = r ? r.value : "";
        if (e.obrig && !r) faltam.push(e.rotulo.toLowerCase());
      });
      var sel = Array.prototype.slice.call(fm.querySelectorAll(".opt input:checked")).map(function (i) { return lista[+i.value].nome; });
      if (!sel.length) faltam.push("pelo menos um serviço");
      dados.obs = document.getElementById("f-obs").value.trim();
      return { faltam: faltam, dados: dados, sel: sel };
    }
    function avisar() { var r = ler(); miss.textContent = tentou && r.faltam.length ? "Falta preencher: " + r.faltam.join(", ") + "." : ""; return r; }
    fm.addEventListener("input", avisar); fm.addEventListener("change", avisar);

    document.getElementById("enviar").addEventListener("click", function () {
      tentou = true; var r = avisar();
      if (r.faltam.length) {
        var prim = fm.querySelector(".bad"); if (prim) prim.focus();
        return;
      }
      var d = r.dados, L = [];
      t.campos.forEach(function (c) { if (d[c[0]] && c[0] !== "whats") L.push(c[1].replace(/^Seu nome$/, "Nome") + ": " + (c[2] === "date" ? dataBR(d[c[0]]) : d[c[0]])); });
      (t.escolha || []).forEach(function (e) { if (d[e.id]) L.push(e.rotulo.replace("?", "") + ": " + d[e.id]); });
      var msg = "Olá! Vim pelo link da Durães Fotografia e quero um orçamento de *" + t.nome + "*.\n\n" + L.join("\n") +
        "\n\n*Meu pacote:*\n" + r.sel.map(function (s) { return "• " + s; }).join("\n") +
        (d.obs ? "\n\nObservações: " + d.obs : "");
      var btn = this; btn.disabled = true; btn.lastChild.textContent = "Enviando...";
      var ir = function () { location.href = wa(msg); setTimeout(function () { btn.disabled = false; btn.lastChild.textContent = "Enviar pelo WhatsApp"; }, 1500); };
      salvar(t, d, r.sel).then(ir, ir);
    });
  }

  function rota() {
    var id = location.hash.replace("#", ""), t = TIPOS.filter(function (x) { return x.id === id; })[0];
    t ? form(t) : home();
  }
  app.addEventListener("click", function (e) {
    var b = e.target.closest("[data-t]"); if (b) location.hash = b.getAttribute("data-t");
  });
  window.addEventListener("hashchange", rota);
  rota();
})();
