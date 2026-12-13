(function () {
  const C = window.CONFIG, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pages = [["index.html", "Início"], ["sobre.html", "A clínica"], ["tratamentos.html", "Tratamentos"], ["equipe.html", "Equipe"], ["contato.html", "Contato"]];
  const cur = location.pathname.split("/").pop() || "index.html";
  const wa = (t = "") => `https://wa.me/${C.whats}${t ? `?text=${encodeURIComponent(t)}` : ""}`;

  $("#site-header").innerHTML = `<div class="wrap bar">
    <a class="logo" href="index.html" aria-label="${C.nome} – início"><span class="mark">L</span>${C.nome}</a>
    <button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Abrir menu"><span></span></button>
    <nav id="nav" aria-label="Principal">${pages.map(([h, t]) => `<a href="${h}" ${h === cur ? 'aria-current="page"' : ""}>${t}</a>`).join("")}
    <a class="btn btn-gold" href="agendamento.html">Agendar avaliação</a></nav></div>`;
  $("#site-footer").innerHTML = `<div class="wrap fgrid">
    <div><a class="logo" href="index.html"><span class="mark">L</span>${C.nome}</a><p>Odontologia com planejamento individual e atendimento acolhedor.</p></div>
    <div><h3>Navegação</h3>${pages.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="agendamento.html">Agendamento</a><a href="privacidade.html">Política de privacidade</a></div>
    <div><h3>Contato</h3><p>${C.end}</p><p>${C.tel}</p><p>${C.horarios}</p><a href="${C.instaUrl}" target="_blank" rel="noopener">${C.insta}</a></div></div>
    <p class="wrap demo">Site demonstrativo: nomes, CROs, endereço e depoimentos são fictícios.</p>`;
  const burger = $(".burger"), nav = $("#nav");
  burger.onclick = () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };

  const card = (t, i) => `<article class="card reveal"><div class="ph ph${i % 4}" role="img" aria-label="Imagem ilustrativa: ${t[0]}"></div>
    <h3>${t[0]}</h3><p>${t[1]}</p>${$("[data-trat='full']") ? `<p class="small">${t[2]}</p><a class="btn btn-line" href="agendamento.html?t=${encodeURIComponent(t[0])}">Solicitar avaliação</a>` : `<a class="more" href="tratamentos.html">Saiba mais →</a>`}</article>`;
  $$("[data-trat]").forEach(el => el.innerHTML = C.trat.map(card).join(""));
  $$("[data-equipe]").forEach(el => el.innerHTML = C.equipe.map((p, i) => `<article class="card reveal"><div class="ph ph${i} person" role="img" aria-label="Foto ilustrativa de ${p[0]}"></div>
    <h3>${p[0]}</h3><p class="gold">${p[1]}</p><p class="small">${p[2]}</p><p class="small">${p[3]}</p></article>`).join(""));
  $$("select[name=tratamento]").forEach(s => { s.innerHTML += C.trat.map(t => `<option>${t[0]}</option>`).join(""); const q = new URLSearchParams(location.search).get("t"); if (q) s.value = q; });
  $$("[data-cfg]").forEach(el => { const v = C[el.dataset.cfg]; if (el.tagName === "IFRAME") el.src = v; else el.textContent = v; });
  $$("[data-wa]").forEach(a => a.href = wa("Olá! Gostaria de agendar uma avaliação."));

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));
  const up = document.createElement("button"); up.className = "up"; up.setAttribute("aria-label", "Voltar ao topo"); up.textContent = "↑";
  up.onclick = () => scrollTo({ top: 0, behavior: "smooth" }); document.body.append(up);
  addEventListener("scroll", () => up.classList.toggle("show", scrollY > 600), { passive: true });
  window.waLink = wa;
})();
