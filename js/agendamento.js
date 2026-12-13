/* Validação + mensagem para WhatsApp. Não confirma horário: quem confirma é a clínica. */
(function(){
  const form = document.querySelector("form[data-form]"); if(!form) return;
  const phone = form.elements.telefone;
  phone.addEventListener("input", () => { let d = phone.value.replace(/\D/g,"").slice(0,11);
    phone.value = d.length>10 ? d.replace(/(\d{2})(\d{5})(\d{4})/,"($1) $2-$3") : d.length>6 ? d.replace(/(\d{2})(\d{4})(\d*)/,"($1) $2-$3") : d.replace(/(\d{2})(\d*)/,"($1) $2"); });
  const rules = { nome: v => v.trim().length>=3 || "Informe seu nome completo.",
    telefone: v => /^\(\d{2}\) \d{4,5}-\d{4}$/.test(v) || "Informe um telefone válido com DDD.",
    tratamento: v => !!v || "Selecione um tratamento." };
  form.addEventListener("submit", e => { e.preventDefault(); let ok = true;
    form.querySelectorAll(".err").forEach(n => n.textContent = "");
    for (const [k,fn] of Object.entries(rules)) { const f = form.elements[k]; if(!f) continue; const r = fn(f.value);
      f.setAttribute("aria-invalid", r!==true); if(r!==true){ ok=false; document.getElementById("e-"+k).textContent = r; } }
    if(!ok) return form.querySelector("[aria-invalid=true]").focus();
    const g = n => (form.elements[n]?.value||"").trim();
    const linhas = [`Olá! Sou ${g("nome")} e gostaria de solicitar uma avaliação.`, `Telefone: ${g("telefone")}`];
    if(g("tratamento")) linhas.push(`Tratamento de interesse: ${g("tratamento")}`);
    if(g("dia")) linhas.push(`Preferência de dia: ${g("dia")}`);
    if(g("periodo")) linhas.push(`Período: ${g("periodo")}`);
    if(g("obs")) linhas.push(`Observações: ${g("obs")}`);
    window.open(waLink(linhas.join("\n")), "_blank", "noopener");
    document.getElementById("status").textContent = "Abrimos o WhatsApp com sua mensagem. O horário só está agendado após a confirmação da clínica.";
  });
})();
