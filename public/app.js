/* ===== Configuração: preencher antes de divulgar ===== */
const CONTATO = { whatsapp: "+55 31 98859-7332", wa: "5531988597332", instagram: "@claudioinjr" };

const FRENTES = ["Estratégia","Financeiro","Comercial","Operações","Pessoas","Projetos","Dados","Governança"];
const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs={}, parent) => { const e=document.createElementNS(NS,tag); for(const k in attrs) e.setAttribute(k,attrs[k]); if(parent) parent.appendChild(e); return e; };
const brl = n => "R$ " + (n>=1000 ? (n/1000).toLocaleString("pt-BR",{maximumFractionDigits:1})+" mil" : n.toLocaleString("pt-BR"));
const $id = id => document.getElementById(id);
const mk = (txt,cls,on) => { const b=document.createElement("button"); b.type="button"; b.className="chip "+cls; b.textContent=txt; b.onclick=on; return b; };
const store = { get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}} };

/* ===== Origem do contato (fica só no navegador) ===== */
const ORIG = {ig:"Instagram", evento:"Evento", qr:"QR code", in:"LinkedIn", ind:"Indicação", wa:"WhatsApp"};
{ const o = new URLSearchParams(location.search).get("o"); if(o && ORIG[o]) store.set("inei-origem", o); }
const origem = () => ORIG[store.get("inei-origem")] || "";
const withOrig = t => origem() ? `${t}\n\nOrigem: ${origem()}` : t;

/* ===== Octógono ===== */
function octagon(container, values, opts={}){
  const size = opts.size || 420, c = size/2, R = size*0.34, labelR = R + (opts.labelGap||34), padX = 60;
  const svg = el("svg",{viewBox:`${-padX} 0 ${size+padX*2} ${size}`, role:"img", "aria-label": opts.label || "Mapa das oito frentes"});
  const pt = (i,r) => { const a = -Math.PI/2 + i*Math.PI/4 - Math.PI/8; return [c + r*Math.cos(a), c + r*Math.sin(a)]; };
  [0.25,0.5,0.75,1].forEach((f,idx) => {
    el("polygon",{points:FRENTES.map((_,i)=>pt(i,R*f).join(",")).join(" "), fill: idx===3 ? "rgba(201,162,74,.04)" : "none", stroke:"#3A3028","stroke-width":1}, svg);
  });
  FRENTES.forEach((_,i)=>{ const [x,y]=pt(i,R); el("line",{x1:c,y1:c,x2:x,y2:y,stroke:"#3A3028","stroke-width":1},svg); });
  if(values){
    const poly = el("polygon",{points:values.map((v,i)=>pt(i,R*Math.max(.04,v/100)).join(",")).join(" "), fill:"rgba(201,162,74,.2)", stroke:"#C9A24A","stroke-width":2,"stroke-linejoin":"round"}, svg);
    values.forEach((v,i)=>{ const [x,y]=pt(i,R*Math.max(.04,v/100)); el("circle",{cx:x,cy:y,r:4,fill: v<40 ? "#C4566A" : "#E3C77E"},svg); });
  }
  FRENTES.forEach((f,i)=>{
    const [x,y]=pt(i,labelR);
    const anchor = Math.abs(x-c)<8 ? "middle" : (x>c ? "start" : "end");
    const t = el("text",{x,y:y+4,"text-anchor":anchor,fill:"#EDE6DA","font-size":opts.font||13,"font-family":"Manrope, sans-serif","font-weight":600},svg);
    t.textContent = f;
    if(values){ const s = el("text",{x,y:y+20,"text-anchor":anchor,fill: values[i]<40?"#C4566A":"#A99E8E","font-size":11,"font-family":"IBM Plex Mono, monospace"},svg); s.textContent = Math.round(values[i]); }
  });
  if(opts.center){ const t=el("text",{x:c,y:c+8,"text-anchor":"middle",fill:"#C9A24A","font-size":22,"font-family":"Bodoni Moda, serif","font-style":"italic"},svg); t.textContent=opts.center; }
  container.innerHTML=""; container.appendChild(svg);
}
if($id("heroOcto")){
octagon(document.getElementById("heroOcto"), [72,48,60,55,66,44,58,62], {label:"Octógono das oito frentes do Método Inei", size:440, labelGap:30});
document.querySelectorAll("#heroOcto text").forEach(t=>{ if(/^\d+$/.test(t.textContent)) t.remove(); });
{ const pl=document.querySelector("#heroOcto svg polygon:last-of-type"); const polys=document.querySelectorAll("#heroOcto svg polygon"); polys[polys.length-1].classList.add("hero-poly"); }
}

/* ===== Checkup ===== */
const QS = [
 [0,"A empresa tem metas anuais escritas e conhecidas pela equipe."],
 [0,"Sei quais clientes e produtos dão mais resultado e priorizo esses."],
 [0,"Reviso o plano da empresa pelo menos a cada trimestre."],
 [1,"Sei a margem de cada produto ou serviço que vendo."],
 [1,"Acompanho o fluxo de caixa toda semana, com projeção para os próximos meses."],
 [1,"As contas da empresa e as minhas são separadas."],
 [2,"Sei de onde vêm meus clientes e quanto custa conquistar cada um."],
 [2,"Tenho um funil de vendas com etapas e taxa de conversão medida."],
 [2,"Existe uma rotina de acompanhamento de propostas e orçamentos enviados."],
 [3,"As atividades principais têm procedimento escrito."],
 [3,"A empresa entrega com a mesma qualidade quando eu não estou."],
 [3,"Problemas que se repetem têm a causa investigada e corrigida."],
 [4,"Cada pessoa sabe o que se espera dela e como é avaliada."],
 [4,"Um novo funcionário fica produtivo rápido porque existe integração estruturada."],
 [4,"A empresa não depende de uma única pessoa para funções críticas."],
 [5,"Melhorias e mudanças têm responsável, prazo e acompanhamento."],
 [5,"Os projetos começados costumam ser concluídos."],
 [5,"Sei quanto cada projeto custou e o que trouxe de retorno."],
 [6,"Tenho um painel com os principais indicadores atualizados."],
 [6,"As decisões importantes são tomadas com números, e não só com intuição."],
 [6,"Os dados da empresa ficam em sistema ou planilha organizada, e não espalhados."],
 [7,"Existe uma reunião de gestão periódica, com pauta e registro de decisões."],
 [7,"Estão claros os limites de decisão de cada pessoa."],
 [7,"Consigo me afastar uma semana sem que a empresa pare."]
];
const PRIO = [
 ["Estratégia","Sem metas claras, cada área puxa para um lado e o esforço não soma.","Diagnóstico de Gestão"],
 ["Financeiro","Preço e margem sem critério fazem a empresa crescer em faturamento e encolher em caixa.","Kit Margem e Preço e Diagnóstico de Gestão"],
 ["Comercial","Sem funil medido, você não sabe onde perde venda nem quanto vale cada centavo investido em marketing.","Estruturação comercial e gestão integrada ao marketing"],
 ["Operações","Sem padrão escrito, a qualidade depende de quem está no turno e o dono vira apagador de incêndio.","Padronização de processos"],
 ["Pessoas","Papéis indefinidos e dependência de pessoas-chave travam o crescimento e cansam a equipe.","Treinamento de equipes e matriz de polivalência"],
 ["Projetos","Melhorias começam e não terminam; o mesmo problema volta todo mês.","Projeto Lean Seis Sigma"],
 ["Dados","Decidir sem painel é dirigir sem velocímetro: você só percebe o problema quando ele já custou caro.","Painel de indicadores no Diagnóstico de Gestão"],
 ["Governança","Sem ritos e alçadas, toda decisão sobe para você e a empresa não anda sem a sua presença.","Kit Dono Livre e COO fracionado"]
];
const LABELS = ["Nada a ver","Pouco","Em parte","Quase","Totalmente"];
function scores(ans){ return FRENTES.map((_,f)=>{ const v=[0,1,2].map(k=>ans[f*3+k]); return (v.reduce((a,b)=>a+b,0)/3-1)/4*100; }); }
window.leadResult = () => { const r = (typeof checkupResult==="function") ? checkupResult() : null; return r ? `Checkup de Gestão: ${r.total} de 100 (${r.nivel}). Frentes mais fracas: ${r.fracas.join(", ")}.` : null; };
function checkupResult(){ const a=store.get("inei-checkup"); if(!Array.isArray(a)||a.length!==24||a.some(x=>x===null)) return null; const s=scores(a), total=Math.round(s.reduce((x,y)=>x+y,0)/8); const nivel= total<40?"Crítico":total<70?"Em construção":"Estruturado"; const order=s.map((v,i)=>[v,i]).sort((x,y)=>x[0]-y[0]).slice(0,3); return {total,nivel,fracas:order.map(([v,i])=>`${FRENTES[i]} (${Math.round(v)})`), idx:order.map(([v,i])=>i)}; }
if($id("qScale")){
let answers = store.get("inei-checkup") || Array(24).fill(null);
let qi = Math.max(0, answers.findIndex(a=>a===null)); if(answers.every(a=>a!==null)) qi = 23;
const qScale = document.getElementById("qScale");
LABELS.forEach((l,i)=>{ const b=document.createElement("button"); b.type="button"; b.setAttribute("aria-pressed","false"); b.innerHTML=`${i+1}<small>${l}</small>`; b.onclick=()=>answer(i+1); qScale.appendChild(b); });
function renderQ(){
  const [f,t]=QS[qi];
  document.getElementById("qFront").textContent=FRENTES[f];
  document.getElementById("qCount").textContent=`${qi+1} de 24`;
  document.getElementById("qText").textContent=t;
  document.getElementById("qBar").style.width = (answers.filter(a=>a!==null).length/24*100)+"%";
  [...qScale.children].forEach((b,i)=>{ const on=answers[qi]===i+1; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  document.getElementById("qBack").disabled = qi===0;
}
function answer(v){
  answers[qi]=v; store.set("inei-checkup",answers);
  if(qi<23){ qi++; renderQ(); } else { renderQ(); }
  if(answers.every(a=>a!==null)) renderResult(true);
}
document.getElementById("qBack").onclick=()=>{ if(qi>0){qi--;renderQ();} };
document.getElementById("qReset").onclick=()=>{ answers=Array(24).fill(null); store.set("inei-checkup",answers); qi=0; renderQ(); renderResult(false); };
let lastResult = null;
function renderResult(own){
  const ans = own ? answers : [4,3,4, 2,3,4, 3,2,2, 3,2,3, 4,3,3, 2,2,1, 3,2,3, 2,3,2];
  const s = scores(ans), total = Math.round(s.reduce((a,b)=>a+b,0)/8);
  const lvl = total<40 ? ["Crítico","var(--bad)"] : total<70 ? ["Em construção","var(--warn)"] : ["Estruturado","var(--ok)"];
  document.getElementById("resTag").textContent = own ? "Seu resultado" : "Exemplo de resultado";
  document.getElementById("resScore").innerHTML = `${total}<small> / 100</small>`;
  const L=document.getElementById("resLevel"); L.textContent=lvl[0]; L.style.color=lvl[1];
  octagon(document.getElementById("radar"), s, {size:380, font:12, labelGap:26, label:"Pontuação por frente"});
  const order = s.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]).slice(0,3);
  document.getElementById("prio").innerHTML = '<p class="eyebrow">Três prioridades</p>' + order.map(([v,i])=>`<div><b>${PRIO[i][0]} · <span class="num">${Math.round(v)}</span></b><p>${PRIO[i][1]}</p><p style="color:var(--gold-soft);margin-top:.2rem">Indicado: ${PRIO[i][2]}</p></div>`).join("");
  lastResult = own ? {total, nivel:lvl[0], fracas: order.map(([v,i])=>`${FRENTES[i]} (${Math.round(v)})`), idx: order.map(([v,i])=>i)} : null;
  const st = v => v<40 ? "Crítico" : v<70 ? "Em construção" : "Estruturado";
  document.getElementById("ftable").hidden = !own; document.getElementById("prio").hidden = !own;
  document.getElementById("ftable").innerHTML = `<caption class="note" style="text-align:left;caption-side:top;padding-bottom:.3rem">${own?"Sua pontuação":"Pontuação do exemplo"} por frente</caption><tr><th>Frente</th><th>Nota</th><th>Situação</th></tr>` + FRENTES.map((f,i)=>`<tr><td>${f}</td><td class="n">${Math.round(s[i])}</td><td class="st" style="color:${s[i]<40?"var(--bad)":s[i]<70?"var(--warn)":"var(--ok)"}">${st(s[i])}</td></tr>`).join("");
  const cta = document.getElementById("resCta"), note = document.getElementById("resNote");
  document.getElementById("exHint").hidden = own;
  document.getElementById("resPrev").hidden = !own; document.getElementById("resSol").hidden = !own;
  if(own){
    let txt = `Olá, Cláudio. Fiz o Checkup de Gestão: ${total}/100 (${lvl[0]}). Frentes mais fracas: ${lastResult.fracas.join(", ")}. Quero agendar a conversa de diagnóstico.`;
    txt = withOrig(txt);
    document.getElementById("resMsg").textContent = txt;
    cta.href = `https://wa.me/5531988597332?text=${encodeURIComponent(txt)}`; cta.target="_blank"; cta.rel="noopener";
    cta.textContent = "Enviar resultado e agendar pelo WhatsApp";
    note.textContent = "A conversa dura 45 minutos, sem custo. Abrir o WhatsApp não envia nada: a mensagem só chega quando você tocar em enviar.";
  } else { cta.href="../contato/"; cta.removeAttribute("target"); cta.textContent="Agendar conversa de diagnóstico"; note.textContent="Responda as 24 afirmações para ver o seu resultado e enviá-lo direto pelo WhatsApp. A conversa dura 45 minutos, sem custo."; }
}
renderQ(); renderResult(answers.every(a=>a!==null));
$id("resSol").onclick=()=>{ location.href="../solucoes/?foco=checkup"; };
}

/* ===== Portfólio ===== */
const MOSTRAR_IA = false; /* true reabre a frente de IA no site */
const AXES = ["Gestão","Marketing","Vendas","Operação com IA","Pessoas"];
const DEGRAUS = ["Entrada","Diagnóstico","Implantação","Direção"];
const SOL = [
 {id:"checkup",n:"Checkup de Gestão",a:0,d:0,p:0,m:false,dor:"Não saber por onde começar.",e:"Nota de 0 a 100, mapa das oito frentes e as três prioridades.",pz:"8 minutos"},
 {id:"donolivre",n:"Kit Dono Livre",a:0,d:0,p:1,m:false,dor:"A empresa para quando você para.",e:"Autodiagnóstico de dependência do dono, levantamento de processos, modelo de POP, matriz de decisões, painel de 5 indicadores, guia Organize em 7 dias e 16 prompts de IA de bônus.",pz:"7 dias"},
 {id:"kit",n:"Kit Margem e Preço",a:0,d:0,p:1500,m:false,dor:"Preço definido no olho e margem desconhecida.",e:"Planilha de precificação, DRE simplificada e fluxo de caixa com semáforos, com vídeo de uso.",pz:"Imediato"},
 {id:"diag",n:"Diagnóstico de Gestão",a:0,d:1,p:8000,m:false,dor:"Decisões tomadas no escuro.",e:"Oito frentes avaliadas com evidência, plano de prioridades de 12 meses e apresentação ao dono.",pz:"4 a 6 semanas"},
 {id:"padr",n:"Padronização de processos e ferramentas",a:0,d:2,p:20000,m:false,dor:"Cada um faz de um jeito.",e:"Processos mapeados, POPs, checklists, ferramenta de gestão configurada e equipe treinada.",pz:"6 a 12 semanas"},
 {id:"lss",n:"Projeto Lean Seis Sigma",a:0,d:2,p:25000,m:false,dor:"Problema crônico que custa caro.",e:"Projeto DMAIC com meta, análise de causa, solução testada e plano de controle.",pz:"8 a 16 semanas"},
 {id:"coo",n:"COO fracionado",a:0,d:3,p:12000,m:true,dor:"Ninguém toca a operação além do dono.",e:"Direção de operações com ritos semanais, indicadores, cobrança de metas e decisões compartilhadas.",pz:"6 a 12 meses"},
 {id:"conselho",n:"Conselho consultivo",a:0,d:3,p:5000,m:true,dor:"Decisões grandes sem um par para discutir.",e:"Reunião mensal de conselho, pauta estratégica e acompanhamento do plano.",pz:"12 meses"},
 {id:"raiox",n:"Raio-X de posicionamento",a:1,d:0,p:2500,m:false,dor:"Marca que não se diferencia.",e:"Leitura de público, proposta de valor e mensagem central, com recomendações práticas.",pz:"1 a 2 semanas"},
 {id:"diagmkt",n:"Diagnóstico de marketing e funil",a:1,d:1,p:8000,m:false,dor:"Investe em marketing sem saber o retorno.",e:"Canais, funil, custo por lead e conversão analisados, com plano de 6 meses.",pz:"3 a 4 semanas"},
 {id:"mktint",n:"Gestão integrada ao marketing",a:1,d:2,p:24000,m:false,dor:"Marketing desligado do caixa.",e:"Posicionamento, funil com indicadores, calendário de conteúdo e plano de lançamentos ligados às metas de venda.",pz:"2 a 4 meses"},
 {id:"conteudo",n:"Máquina de Conteúdo e Lançamentos",a:1,d:2,p:25000,m:false,dor:"Conteúdo irregular e lançamentos improvisados.",e:"Calendário de conteúdo, roteiros e peças planejados junto com o funil de lançamento.",pz:"6 a 10 semanas"},
 {id:"dirmkt",n:"Direção de marketing fracionada",a:1,d:3,p:8000,m:true,dor:"Sem alguém que responda pelo marketing.",e:"Planejamento, gestão de fornecedores, indicadores e reunião mensal de resultado.",pz:"6 a 12 meses"},
 {id:"roteiro",n:"Roteiro de conversa comercial",a:2,d:0,p:1500,m:false,dor:"Cada vendedor conduz de um jeito.",e:"Roteiro de uma página da primeira conversa ao fechamento, com objeções mapeadas.",pz:"1 semana"},
 {id:"diagcom",n:"Diagnóstico comercial",a:2,d:1,p:8000,m:false,dor:"Não saber onde a venda se perde.",e:"Funil, taxas, ciclo de venda e motivos de perda analisados, com plano de ação.",pz:"3 a 4 semanas"},
 {id:"estcom",n:"Estruturação comercial",a:2,d:2,p:20000,m:false,dor:"Lead que não vira venda.",e:"Funil e CRM configurados, metas, rotina comercial, roteiro e painel de conversão.",pz:"6 a 10 semanas"},
 {id:"sdr",n:"Agente de Pré-vendas",a:2,d:2,p:24000,m:false,dor:"Lead esperando horas por resposta.",e:"Atendimento no WhatsApp a qualquer hora, qualificação, agendamento e registro no CRM.",pz:"6 a 8 semanas"},
 {id:"dirven",n:"Gestão de vendas fracionada",a:2,d:3,p:8000,m:true,dor:"Equipe comercial sem gestão.",e:"Reunião semanal de pipeline, metas, acompanhamento individual e ajuste de rota.",pz:"6 a 12 meses"},
 {id:"copdemo",n:"Copiloto de Gestão (demonstração)",a:3,d:0,p:0,m:false,dor:"Curiosidade em usar IA na gestão.",e:"Amostra aberta do assistente neste site.",pz:"Agora"},
 {id:"mapaia",n:"Mapa de automação e agentes",a:3,d:1,p:9000,m:false,dor:"Não saber onde a IA dá retorno.",e:"Processos priorizados por ganho e esforço, com desenho dos agentes e estimativa de retorno.",pz:"3 semanas"},
 {id:"copiloto",n:"Copiloto de Gestão com IA",a:3,d:2,p:22000,m:false,dor:"Dono sozinho nas decisões.",e:"Assistente com os dados da empresa, relatório semanal, alertas e pauta da reunião de gestão.",pz:"4 a 8 semanas"},
 {id:"agentes",n:"Implantação com agentes",a:3,d:2,p:22000,m:false,dor:"Horas de trabalho repetitivo todos os dias.",e:"Um ou mais agentes do catálogo, com piloto supervisionado e meta combinada.",pz:"6 a 14 semanas"},
 {id:"opia",n:"Operação Assistida por IA",a:3,d:3,p:90000,m:false,dor:"Quer escalar sem inchar a equipe.",e:"Diagnóstico, Copiloto do Dono, três a cinco agentes e três meses de direção de operações.",pz:"4 a 6 meses"},
 {id:"trein",n:"Treinamento de equipes",a:4,d:0,p:4000,m:false,dor:"Equipe que não sustenta o padrão.",e:"Trilhas em gestão, processos e melhoria contínua, presencial ou on-line.",pz:"1 dia a 3 meses"},
 {id:"poli",n:"Matriz de polivalência",a:4,d:1,p:3500,m:false,dor:"Dependência de pessoas-chave.",e:"Mapa de quem sabe fazer o quê, risco de dependência e plano de capacitação.",pz:"2 semanas"},
 {id:"mentoria",n:"Mentoria de lideranças",a:4,d:3,p:4000,m:true,dor:"Líderes técnicos sem preparo de gestão.",e:"Encontros quinzenais com líderes, plano individual e acompanhamento de metas.",pz:"6 meses"}
];
const PAINS = [
 ["Tudo passa por mim",["donolivre","diag","padr","coo"]],
 ["Vendo, mas não sei quanto sobra",["kit","diag","copiloto","agentes"]],
 ["Marketing não traz cliente",["raiox","diagmkt","mktint","conteudo"]],
 ["Tenho lead, mas não fecho",["roteiro","estcom","sdr","dirven"]],
 ["Cada um faz de um jeito",["donolivre","padr","trein","poli"]],
 ["Um problema que volta sempre",["lss","diag"]],
 ["Quero IA na operação",["copdemo","mapaia","copiloto","agentes","opia"]],
 ["Quero alguém tocando a operação comigo",["coo","opia","conselho"]]
];
const TRAILS = [
 {n:"Organização e caixa", ids:["kit","diag","copiloto","lss"], why:"tratam margem, preço, caixa e indicadores financeiros"},
 {n:"Tração e vendas", ids:["raiox","diagmkt","mktint","roteiro","diagcom","estcom","sdr","dirven"], why:"ligam marketing, atendimento e vendas a um processo medido"},
 {n:"Autonomia e direção", ids:["donolivre","padr","coo","conselho","copiloto","poli","mentoria"], why:"organizam processos, responsabilidades e ritos para reduzir a dependência do dono"}
];
const FRONT_SOL = [["diag","conselho"],["kit","copiloto"],["diagcom","estcom","mktint"],["padr","lss","donolivre"],["trein","poli","mentoria"],["lss","padr"],["copiloto","mapaia"],["donolivre","coo","conselho"]];
if(!MOSTRAR_IA){
  const fora = new Set(SOL.filter(s=>s.a===3 || s.id==="sdr").map(s=>s.id));
  for(let i=SOL.length-1;i>=0;i--) if(fora.has(SOL[i].id)) SOL.splice(i,1);
  for(let i=PAINS.length-1;i>=0;i--){ PAINS[i][1]=PAINS[i][1].filter(id=>!fora.has(id)); if(/IA/.test(PAINS[i][0]) || !PAINS[i][1].length) PAINS.splice(i,1); }
  TRAILS.forEach(t=>t.ids=t.ids.filter(id=>!fora.has(id)));
  FRONT_SOL.forEach((l,i)=>FRONT_SOL[i]=l.filter(id=>!fora.has(id)));
  FRONT_SOL[6] = FRONT_SOL[6].length ? FRONT_SOL[6] : ["diag","padr"];
}
let picked = store.get("inei-pacote") || [];
if($id("cards")){
let fPain=null, fAxis=null, fStep=null, showAll=false, focus=null, expanded=false;
const PREVIEW = 8;
function setFocus(f){ focus=f; fPain=null; showAll=false; drawChips(); drawCards(); const el=document.getElementById("focus"); el.hidden=!f; if(f) document.getElementById("focusTxt").textContent=f.label; document.querySelectorAll(".trail").forEach(t=>t.classList.toggle("on", !!f && f.trail===+t.dataset.t)); }
document.getElementById("focusClear").onclick=()=>setFocus(null);
document.querySelectorAll(".trail").forEach(t=>t.querySelector("button").onclick=()=>{ const tr=TRAILS[+t.dataset.t]; setFocus({ids:tr.ids, trail:+t.dataset.t, label:`Trilha ${tr.n}: as soluções em destaque foram associadas porque ${tr.why}. As demais continuam disponíveis.`}); document.getElementById("solucoes").scrollIntoView({behavior:"smooth"}); });
const painsEl=document.getElementById("pains"), axesEl=document.getElementById("axes"), stepsEl=document.getElementById("steps");
PAINS.forEach((p,i)=>painsEl.appendChild(mk(p[0],"pain",()=>{ const nf=fPain===i?null:i; if(focus) setFocus(null); fPain=nf; showAll=false;drawChips();drawCards();})));
document.getElementById("showAll").onclick=()=>{showAll=true;drawCards();};
document.getElementById("showMore").onclick=()=>{expanded=true;drawCards();};
axesEl.appendChild(mk("Todas","",()=>{fAxis=null;drawChips();drawCards();}));
AXES.forEach((a,i)=>(MOSTRAR_IA || i!==3) && axesEl.appendChild(mk(a,"",()=>{fAxis=i;drawChips();drawCards();})));
stepsEl.appendChild(mk("Todos","",()=>{fStep=null;drawChips();drawCards();}));
DEGRAUS.forEach((d,i)=>stepsEl.appendChild(mk(`${i+1}. ${d}`,"",()=>{fStep=i;drawChips();drawCards();})));
function drawChips(){
  const set=(b,on)=>{b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);};
  [...painsEl.children].forEach((b,i)=>set(b,fPain===i));
  [...axesEl.children].forEach((b,i)=>set(b,i===0?fAxis===null:fAxis===i-1));
  [...stepsEl.children].forEach((b,i)=>set(b,i===0?fStep===null:fStep===i-1));
}
function priceTxt(s){ if(s.p===0) return "Gratuito"; return "Consulte condições"; }
function drawCards(){
  const box=document.getElementById("cards"); box.innerHTML="";
  const hits = fPain!==null ? PAINS[fPain][1] : (focus ? focus.ids : null);
  let list = SOL.filter(s=>(fAxis===null||s.a===fAxis)&&(fStep===null||s.d===fStep));
  if(hits) list.sort((x,y)=>(hits.includes(y.id)?1:0)-(hits.includes(x.id)?1:0));
  const hidden = hits && !showAll ? list.filter(s=>!hits.includes(s.id)).length : 0;
  if(hits && !showAll) list = list.filter(s=>hits.includes(s.id));
  const sm=document.getElementById("showMore"); const plain = !hits && fAxis===null && fStep===null;
  if(plain && !expanded && list.length>PREVIEW){ sm.hidden=false; sm.textContent=`Ver todas as ${list.length} soluções`; list = list.slice(0,PREVIEW); } else sm.hidden=true;
  const sa=document.getElementById("showAll"); sa.hidden = !hidden; sa.textContent = `Mostrar as outras ${hidden} soluções`;
  list.forEach(s=>{
    const on = picked.includes(s.id);
    const c=document.createElement("article"); c.className="card"+(hits?(hits.includes(s.id)?" hit":" dim"):"")+(on?" sel":"");
    c.innerHTML=`<div class="card-tags"><span class="tag">${AXES[s.a]}</span><span class="tag">${s.d+1}. ${DEGRAUS[s.d]}</span></div>
      <h3>${s.n}</h3><p class="dor">${s.dor}</p>
      <details><summary>O que você recebe</summary><p>${s.e}</p><p>Prazo: ${s.pz}</p></details>
      <div class="card-foot"><span>${s.p===0?'<span class="free">Gratuito</span>':''}</span><button class="add${on?" on":""}" type="button" aria-pressed="${on}" aria-label="${on?"Remover":"Marcar interesse em"} ${s.n}">${on?"Selecionada ✓":"Tenho interesse"}</button></div>`;
    c.querySelector(".add").onclick=()=>togglePick(s.id);
    box.appendChild(c);
  });
  if(!list.length) box.innerHTML='<p class="empty">Nenhuma solução com esse filtro. Tente outra área ou degrau.</p>';
}
picked = [...new Set(picked.filter(id=>SOL.some(s=>s.id===id)))];
function togglePick(id){ picked = picked.includes(id) ? picked.filter(x=>x!==id) : [...picked,id]; store.set("inei-pacote",picked); drawCards(); drawBuilder(); }
function drawBuilder(){
  const items = SOL.filter(s=>picked.includes(s.id)).sort((a,b)=>a.d-b.d);
  const L=document.getElementById("bList"), B=document.getElementById("bSend"), C=document.getElementById("bClear");
  const pb=document.getElementById("pbar"); pb.classList.toggle("show", items.length>0); document.getElementById("pbarTxt").textContent = `${items.length} ${items.length===1?"solução":"soluções"} de interesse`;
  if(!items.length){ L.innerHTML='<p class="empty">Toque em "Tenho interesse" nas soluções que fazem sentido. A sequência por etapa aparece aqui.</p>'; B.disabled=true; C.hidden=true; return; }
  L.innerHTML="<ol>"+items.map(s=>`<li><div class="bl-item"><span>${s.n}<br><span>${DEGRAUS[s.d]} · ${s.pz}</span></span><button type="button" data-id="${s.id}" aria-label="Remover ${s.n}">Remover</button></div></li>`).join("")+"</ol>";
  L.querySelectorAll("button[data-id]").forEach(b=>b.onclick=()=>togglePick(b.dataset.id));
  B.disabled=false; C.hidden=false;
}
document.getElementById("bClear").onclick=()=>{ picked=[]; store.set("inei-pacote",picked); drawCards(); drawBuilder(); };
document.getElementById("bSend").onclick=()=>{ location.href="../contato/"; };
drawChips(); drawCards(); drawBuilder();
{ const q=new URLSearchParams(location.search);
  if(q.has("trilha")){ const t=+q.get("trilha"); const b=document.querySelector(`.trail[data-t="${t}"] button`); if(b) b.click(); }
  else if(q.has("dor")){ const i=+q.get("dor"); if(PAINS[i]){ fPain=i; drawChips(); drawCards(); $id("solucoes").scrollIntoView(); } }
  else if(q.get("foco")==="checkup"){ const r=checkupResult(); if(r){ const ids=[...new Set(r.idx.flatMap(i=>FRONT_SOL[i]))]; setFocus({ids, label:`Destaque pelas suas três frentes mais fracas no Checkup: ${r.idx.map(i=>FRENTES[i]).join(", ")}. É uma indicação inicial, validada na conversa.`}); $id("solucoes").scrollIntoView(); } }
}
}

/* ===== Agentes ===== */
const AG = [
 ["Gestão","Copiloto do Dono","Lê vendas, caixa e operação; entrega relatório semanal, alertas e a pauta da reunião de gestão.","Ritual semanal rodando com indicadores atualizados","R$ 28 mil a R$ 48 mil","R$ 3 mil a R$ 5 mil/mês"],
 ["Vendas","Agente de Pré-vendas","Atende leads no WhatsApp a qualquer hora, qualifica, agenda e registra no CRM, com follow-up.","tempo de primeira resposta e taxa de agendamento","R$ 24 mil a R$ 38 mil","R$ 2,5 mil a R$ 4,5 mil/mês"],
 ["Vendas","Propostas e Orçamentos","Monta propostas padronizadas a partir do briefing, com regra de margem mínima.","prazo de envio e margem média","R$ 22 mil a R$ 35 mil","R$ 2 mil a R$ 3,5 mil/mês"],
 ["Gestão","Agente Financeiro","Cobrança, conciliação assistida, alerta de caixa e DRE semanal.","inadimplência e dias de caixa visíveis","R$ 26 mil a R$ 42 mil","R$ 2,5 mil a R$ 4,5 mil/mês"],
 ["Clientes","Atendimento e Pós-venda","Dúvidas, status de pedido, chamados, pesquisa de satisfação e recompra.","tempo de resolução e satisfação","R$ 22 mil a R$ 35 mil","R$ 2 mil a R$ 4 mil/mês"],
 ["Operação","Processos e Conhecimento","POPs consultáveis por conversa, integração de novos funcionários e auditoria de padrão.","tempo de integração e não conformidades","R$ 22 mil a R$ 36 mil","R$ 2 mil a R$ 3,5 mil/mês"],
 ["Marketing","Conteúdo e Lançamentos","Pauta, roteiros, peças, reaproveitamento de conteúdo e leitura do funil de lançamento.","volume publicado e custo por lead","R$ 25 mil a R$ 40 mil","R$ 2,5 mil a R$ 4,5 mil/mês"],
 ["Operação","Agente de Operações","Ordens de serviço, compras, estoque mínimo e programação.","atrasos e rupturas de estoque","R$ 28 mil a R$ 45 mil","R$ 3 mil a R$ 5 mil/mês"]
];
const agHtml = a=>`<div class="agent"><span class="k">${a[0]}</span><h3>${a[1]}</h3><p>${a[2]}</p><p class="kpi">${a[3]}</p></div>`;
if($id("agents")){ document.getElementById("agents").innerHTML = AG.slice(0,4).map(agHtml).join("");
document.getElementById("agentsMore").innerHTML = AG.slice(4).map(agHtml).join(""); }

/* ===== ROI ===== */
(function(){
  if(!$id("rPeople")) return;
  const g=id=>document.getElementById(id), ids=["rPeople","rHours","rCost","rShare","rInv","rSus","rOther","rOwnH","rOwnS"];
  const fmt = n => "R$ " + Math.round(n).toLocaleString("pt-BR");
  const num = (id, lo, hi) => { const v=parseFloat(g(id).value); return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : 0; };
  const WEEKS = 52/12;
  function calc(){
    const n=num("rPeople",0,1e4), h=num("rHours",0,168), c=num("rCost",0,1e5), s=num("rShare",0,100)/100, inv=num("rInv",0,1e8), sus=num("rSus",0,1e7), oth=num("rOther",0,1e7);
    g("oPeople").textContent=n; g("oHours").textContent=h+" h"; g("oCost").textContent="R$ "+c; g("oShare").textContent=Math.round(s*100)+"%";
    g("oInv").textContent=fmt(inv); g("oSus").textContent=fmt(sus); g("oOther").textContent=fmt(oth);
    const hrsMes = n*h*WEEKS*s, valMes = hrsMes*c, custos = sus+oth, saldo = valMes - custos;
    g("vHours").textContent = Math.round(hrsMes).toLocaleString("pt-BR")+" h/mês";
    g("vMonth").textContent = fmt(valMes)+"/mês";
    g("vYear").textContent = fmt(valMes*12)+" por ano, se as horas forem usadas em trabalho de valor";
    g("vCost").textContent = fmt(custos)+"/mês";
    g("vNet").textContent = (saldo<0?"− ":"")+fmt(Math.abs(saldo))+"/mês";
    let pay;
    if(saldo<=0) pay = "Sem recuperação com estas premissas";
    else if(inv===0) pay = "Sem investimento informado";
    else { const m = inv/saldo; pay = m<1 ? "Menos de 1 mês" : `≈ ${Math.round(m).toLocaleString("pt-BR")} meses` + (m>=24 ? ` (${(m/12).toLocaleString("pt-BR",{maximumFractionDigits:1})} anos)` : ""); }
    g("vPay").textContent = pay;
    const oh=num("rOwnH",0,168), os=num("rOwnS",0,100)/100;
    g("oOwnH").textContent=oh+" h"; g("oOwnS").textContent=Math.round(os*100)+"%";
    g("vOwn").textContent = Math.round(oh*WEEKS*os).toLocaleString("pt-BR")+" h/mês";
  }
  ids.forEach(i=>g(i).addEventListener("input",calc)); calc();
})();

/* ===== Copiloto (demonstração com respostas preparadas) ===== */
const QA = [
 ["Como sei se estou cobrando o preço certo?",["Comece pela margem de contribuição de cada produto: preço menos custo variável, incluindo impostos, comissão e frete. Se ela não paga a sua parte dos custos fixos com folga, o preço está baixo, mesmo que o produto venda bem.","Na prática: liste seus dez produtos mais vendidos, calcule a margem de cada um e marque em vermelho os que ficam abaixo de 30%. Essa lista costuma revelar onde a empresa trabalha de graça."]],
 ["Minha equipe não segue o processo. Por onde começo?",["Antes de cobrar, verifique se o processo existe de verdade: escrito, curto e acessível no local de trabalho. Na maioria das empresas, o que se chama de processo é um combinado verbal.","Escolha o processo que mais gera retrabalho, escreva com quem executa em uma página, teste por duas semanas e só então cobre. Padrão construído com a equipe é seguido; padrão imposto é contornado."]],
 ["Vale a pena colocar um agente de IA no atendimento?",["Vale quando três condições se cumprem: volume alto de perguntas repetidas, respostas que seguem regras claras e um custo visível de demora, como lead que esfria ou cliente que desiste.","O primeiro passo é medir a linha de base: quantas mensagens por dia, tempo médio de resposta e quantas viram venda. Sem esses números, você não consegue provar o retorno do agente depois."]],
 ["O que discutir numa reunião semanal de gestão?",["Uma boa reunião semanal cabe em 45 minutos e tem sempre a mesma ordem: indicadores da semana contra a meta, desvios com responsável e prazo, decisões que precisam do dono, e pendências da semana anterior.","O segredo é o registro: cada decisão sai com nome e data. Em um mês, a reunião deixa de ser conversa e vira o motor da empresa."]]
];
if($id("msgs")){
const msgs=document.getElementById("msgs"), quick=document.getElementById("quick");
function addMsg(who, parts){ const m=document.createElement("div"); m.className="msg "+who; m.innerHTML = Array.isArray(parts)?parts.map(p=>`<p>${p}</p>`).join(""):parts; msgs.appendChild(m); msgs.scrollTop=msgs.scrollHeight; }
addMsg("ai",["Olá. Sou o Copiloto de Gestão da Inei. Escolha uma das perguntas abaixo para ver como eu respondo. Na versão implantada, respondo com os números da sua empresa."]);
function resetCopilot(){ msgs.innerHTML=""; addMsg("ai",["Olá. Sou o Copiloto de Gestão da Inei. Escolha uma das perguntas abaixo para ver como eu respondo. Na versão implantada, respondo com os números da sua empresa."]); [...quick.querySelectorAll(".chip")].forEach(b=>{b.disabled=false;b.style.opacity="";}); }
QA.forEach(([q,a],i)=>{ const b=mk(q,"",()=>{ addMsg("me",q); b.disabled=true; b.style.opacity=.4; setTimeout(()=>{ addMsg("ai",a); if([...quick.querySelectorAll(".chip")].every(x=>x.disabled)) addMsg("ai",["Essa foi a amostra. Para ter o Copiloto trabalhando com os dados da sua empresa, agende a conversa de diagnóstico na página de contato."]); },450); }); quick.appendChild(b); });
{ const r=document.createElement("button"); r.type="button"; r.className="linkbtn"; r.textContent="Recomeçar demonstração"; r.onclick=resetCopilot; quick.appendChild(r); }
}

/* ===== Entrega: Daily de exemplo e bastidores ===== */
const SQ = [{"n": "Orquestração", "c": 7, "cam": "Camada 1"}, {"n": "Diagnóstico e Estratégia", "c": 7, "cam": "Camada 2"}, {"n": "Processos e Operações", "c": 6, "cam": "Camada 2"}, {"n": "Finanças e Indicadores", "c": 6, "cam": "Camada 2"}, {"n": "Projetos e PMO", "c": 5, "cam": "Camada 2"}, {"n": "Pessoas e Desempenho", "c": 7, "cam": "Camada 2"}, {"n": "Tecnologia e IA Aplicada", "c": 6, "cam": "Camada 2"}, {"n": "Suprimentos e Estoque", "c": 5, "cam": "Camada 2"}, {"n": "Governança e Conselho", "c": 5, "cam": "Camada 2"}, {"n": "Pesquisa e Inteligência", "c": 5, "cam": "Camada 2"}, {"n": "Marketing Estratégico", "c": 6, "cam": "Camada 2"}, {"n": "Conteúdo e Copy", "c": 8, "cam": "Camada 2"}, {"n": "Design e Criativos", "c": 5, "cam": "Camada 2"}, {"n": "Mídia Paga e Performance", "c": 5, "cam": "Camada 2"}, {"n": "SEO e Site", "c": 4, "cam": "Camada 2"}, {"n": "Relações e Reputação", "c": 5, "cam": "Camada 2"}, {"n": "CRM e Automação", "c": 5, "cam": "Camada 2"}, {"n": "Comercial", "c": 5, "cam": "Camada 2"}, {"n": "Atendimento e Sucesso do Cliente", "c": 4, "cam": "Camada 2"}, {"n": "Dados e BI", "c": 4, "cam": "Camada 2"}, {"n": "Canais Digitais de Venda", "c": 5, "cam": "Camada 2"}, {"n": "Agência Interna", "c": 4, "cam": "Camada 3"}];
if($id("bsAg")){ document.getElementById("bsAg").textContent = SQ.reduce((a,s)=>a+s.c,0);
document.getElementById("bsSq").textContent = SQ.length;
document.getElementById("bsList").innerHTML = SQ.map(s=>`<span>${s.n}<small>${s.c}</small></span>`).join(""); }
(function(){
  const WD=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"], p2=n=>String(n).padStart(2,"0");
  const shift=(base,k)=>{ const d=new Date(base); let step=k<0?-1:1, left=Math.abs(k); while(left){ d.setDate(d.getDate()+step); if(d.getDay()%6) left--; } return d; };
  const t0=new Date(); while(t0.getDay()%6===0) t0.setDate(t0.getDate()+1);
  const lab=d=>({d:WD[d.getDay()], n:`${p2(d.getDate())}/${p2(d.getMonth()+1)}`});
  const D = [
    {...lab(shift(t0,-2)), today:false, it:[["Finanças","DRE gerencial do mês anterior","ok","entregue"],["Conteúdo","Posts da semana","ok","aprovado"]]},
    {...lab(t0), today:true, it:[["Mídia","Anúncios por bairro no ar","ok","entregue"],["CRM","Mensagens de confirmação de consulta","wait","aprovar"],["Processos","POP de abertura da loja","wait","aprovar"]]},
    {...lab(shift(t0,2)), today:false, it:[["Dados","Resumo semanal em uma página","","planejado"],["Comercial","Proposta modelo revisada","","em produção"]]}
  ];
  const box = document.getElementById("dailyDemo"); if(!box) return;
  function draw(){
    box.innerHTML = D.map((x,di)=>`<div class="dday${x.today?" today":""}"><div class="dday-h"><b class="num">${x.n}</b><i>${x.d}</i>${x.today?"<em>HOJE</em>":""}</div>${x.it.map((i,ii)=>`<div class="ditem"><span class="t">${i[0]}</span><span>${i[1]}</span>${i[2]==="wait"?`<button type="button" data-d="${di}" data-i="${ii}" aria-label="Aprovar ${i[1]} (exemplo)">Aprovar</button>`:`<span class="s ${i[2]}">${i[3]}</span>`}</div>`).join("")}</div>`).join("");
  }
  box.addEventListener("click",e=>{ const b=e.target.closest("button"); if(!b) return; const it=D[+b.dataset.d].it[+b.dataset.i]; it[2]="ok"; it[3]="aprovado"; draw(); });
  draw();
})();

/* ===== Método interativo ===== */
(function(){
  const FR = [{"n": "Estratégia", "p": "Metas, foco de mercado e plano revisado com ritmo."}, {"n": "Financeiro", "p": "Margem por produto, caixa projetado, preço com critério."}, {"n": "Comercial", "p": "Funil medido, conversão, rotina de vendas e marketing ligado ao caixa."}, {"n": "Operações", "p": "Processos escritos, qualidade estável, causa raiz de problemas."}, {"n": "Pessoas", "p": "Papéis claros, integração, polivalência e desenvolvimento."}, {"n": "Projetos", "p": "Melhorias com dono, prazo, custo e retorno acompanhados."}, {"n": "Dados", "p": "Indicadores confiáveis, painel atualizado, decisão com número."}, {"n": "Governança", "p": "Ritos de gestão, alçadas de decisão, empresa que anda sem o dono."}];
  if(!$id("metOcto")) return;
  const box=document.getElementById("metOcto"), panel=document.getElementById("frPanel"), tabs=[...document.querySelectorAll(".fr-tabs button")];
  function show(i){
    tabs.forEach((t,j)=>{t.setAttribute("aria-selected", j===i); t.tabIndex = j===i?0:-1;});
    panel.innerHTML = `<b>${FR[i].n}</b><p>${FR[i].p}</p>`;
    const vals = FRENTES.map((_,j)=> j===i ? 100 : 45);
    octagon(box, vals, {size:400, font:12, labelGap:26, label:"Frente selecionada: "+FR[i].n});
    box.querySelectorAll("text").forEach(t=>{ if(/^\d+$/.test(t.textContent)) t.remove(); });
  }
  tabs.forEach((t,i)=>{ t.onclick=()=>show(i); t.onkeydown=e=>{ const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key]; if(k){ e.preventDefault(); const n=(i+k+8)%8; tabs[n].focus(); show(n);} }; });
  show(0);
})();

/* ===== Revelação suave ===== */
(function(){
  if(!("IntersectionObserver" in window)) return;
  document.querySelectorAll(".card,.agent,.doc,.step,.dday").forEach(e=>e.classList.add("rv"));
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }),{rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll(".rv").forEach(e=>io.observe(e));
})();

/* ===== Contato ===== */
if($id("cForm")){
const lastResult = checkupResult();
const picked2 = store.get("inei-pacote") || [];
document.getElementById("cWhats").innerHTML = `<a href="https://wa.me/${CONTATO.wa}" target="_blank" rel="noopener">${CONTATO.whatsapp}</a>`;
document.getElementById("cInsta").innerHTML = `<a href="https://instagram.com/${CONTATO.instagram.slice(1)}" target="_blank" rel="noopener">${CONTATO.instagram}</a>`;
const waBtn = document.getElementById("cWa");
document.getElementById("cPain").innerHTML = PAINS.map(p=>`<option>${p[0]}</option>`).join("") + "<option>Outro assunto</option>";
const syncWa = () => { waBtn.href = `https://wa.me/${CONTATO.wa}?text=${encodeURIComponent(document.getElementById("cOut").textContent)}`; };
function buildMsg(){
  const v=id=>document.getElementById(id).value.trim();
  const items = SOL.filter(s=>picked2.includes(s.id)).sort((a,b)=>a.d-b.d).map(s=>"- "+s.n);
  const abre = (lastResult || items.length) ? "Quero agendar a conversa de diagnóstico." : "Quero conversar a respeito da gestão da minha empresa.";
  let t = `Olá, Cláudio. ${abre}\n\nNome: ${v("cName")||"(preencher)"}\nEmpresa: ${v("cCompany")||"(preencher)"}\nPrincipal assunto: ${v("cPain")}`;
  if(v("cMsg")) t += `\n\n${v("cMsg")}`;
  if(lastResult) t += `\n\nResultado do Checkup: ${lastResult.total}/100 (${lastResult.nivel}). Frentes mais fracas: ${lastResult.fracas.join(", ")}.`;
  if(items.length) t += `\n\nSoluções de interesse:\n${items.join("\n")}`;
  t = withOrig(t);
  document.getElementById("cOut").textContent = t;
  syncWa();
  return t;
}
document.getElementById("cForm").addEventListener("submit",e=>{ e.preventDefault(); buildMsg(); });
["cName","cCompany","cPain","cMsg"].forEach(id=>{ const e=document.getElementById(id); e.addEventListener("input",buildMsg); e.addEventListener("change",buildMsg); });
buildMsg();
document.getElementById("cCopy").onclick=()=>{
  const t = buildMsg(), toast=document.getElementById("cToast");
  const fallback=()=>{ const r=document.createRange(); r.selectNodeContents(document.getElementById("cOut")); const s=getSelection(); s.removeAllRanges(); s.addRange(r); toast.textContent="Texto selecionado. Copie com Ctrl+C ou toque longo."; };
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(()=>toast.textContent="Mensagem copiada.").catch(fallback); } else fallback();
};
}

/* ===== Links fixos de WhatsApp levam a origem ===== */
if(origem()) document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>{ const u=new URL(a.href); const t=u.searchParams.get("text"); if(t && !t.includes("Origem:")){ a.href = u.origin + u.pathname + "?text=" + encodeURIComponent(withOrig(t)); } });

/* ===== Captura de contato (Google Formulários) ===== */
(function(){
  const URL_F = "https://docs.google.com/forms/d/e/1FAIpQLSdJ0wvqUrrix12KFqkICr-ZN3pmfCtNGO0i1WEroR9OAEekNA/formResponse", F = {"nome": "entry.701393744", "wa": "entry.1660350028", "email": "entry.710852111", "origem": "entry.1815806216", "aut": "entry.2048409209", "res": "entry.1145005901"};
  const gates = [...document.querySelectorAll("form[data-gate]")], forms = [...document.querySelectorAll("form[data-lead]")];
  if(!gates.length && !forms.length) return;
  const KEY = "inei-lead";
  const lead = () => { try{ return JSON.parse(localStorage.getItem(KEY)); }catch(e){ return null; } };
  const saveLead = l => { try{ localStorage.setItem(KEY, JSON.stringify(l)); }catch(e){} };
  const resultado = () => { try{ return typeof window.leadResult==="function" ? window.leadResult() : null; }catch(e){ return null; } };
  const pagina = () => location.pathname.includes("/solo") ? "Checkup Solo" : "Checkup de Gestão";
  const esc = s => String(s).replace(/[<>&"]/g,"");
  async function enviar(l, res){
    const body = new URLSearchParams();
    body.append(F.nome, l.nome); body.append(F.wa, l.wa); body.append(F.email, l.email);
    body.append(F.origem, (typeof origem==="function" && origem()) || "Direto");
    body.append(F.aut, "Sim, em " + (l.quando || new Date().toLocaleString("pt-BR")));
    body.append(F.res, res);
    await fetch(URL_F, {method:"POST", mode:"no-cors", body});
  }
  function validar(f){
    const err=f.querySelector(".err"); err.textContent="";
    const nome=f.nome.value.trim(), waRaw=f.wa.value.trim(), wa=waRaw.replace(/\D/g,""), email=f.email.value.trim();
    if(nome.length<2){ err.textContent="Escreva o seu nome."; f.nome.focus(); return null; }
    if(wa.length<10||wa.length>13){ err.textContent="Confira o WhatsApp: use o DDD e o número, por exemplo (31) 9 0000-0000."; f.wa.focus(); return null; }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ err.textContent="Confira o e-mail."; f.email.focus(); return null; }
    if(!f.aut.checked){ err.textContent="Para continuar, marque a autorização de contato."; f.aut.focus(); return null; }
    return {nome, wa:waRaw, email, quando:new Date().toLocaleString("pt-BR")};
  }
  function obrigado(f, l, r){
    const msg = "Olá, Cláudio. Sou " + l.nome + " e acabei de fazer o " + pagina() + " no site.\n\n" + r;
    const href = "https://wa.me/5531988597332?text=" + encodeURIComponent(typeof withOrig==="function" ? withOrig(msg) : msg);
    f.hidden=false; f.dataset.sent="1";
    f.innerHTML = '<div class="ok"><p class="eyebrow">Resultado recebido</p><h3>Obrigado, ' + esc(l.nome.split(" ")[0]) + '!</h3><p class="note">O seu resultado já chegou para mim. Em até um dia útil eu te chamo no WhatsApp com o plano. Se preferir adiantar a conversa, me chame agora.</p><div><a class="btn btn-line" target="_blank" rel="noopener" href="' + href + '">Chamar no WhatsApp agora</a></div></div>';
  }
  /* Portão: libera a ferramenta depois do contato */
  const abrir = () => { gates.forEach(g=>g.hidden=true); document.querySelectorAll("[data-gated]").forEach(x=>x.classList.remove("locked")); };
  if(gates.length){
    if(lead()) abrir();
    else document.querySelectorAll("[data-gated]").forEach(x=>x.classList.add("locked"));
    gates.forEach(g=>g.addEventListener("submit", async e=>{
      e.preventDefault();
      const l = validar(g); if(!l) return;
      const btn=g.querySelector("button"); btn.disabled=true; btn.textContent="Liberando...";
      saveLead(l);
      try{ await enviar(l, pagina() + ": começou a responder. O resultado chega numa segunda linha ao terminar."); }catch(ex){}
      abrir();
      const alvo=document.querySelector("[data-gated]"); if(alvo) alvo.scrollIntoView({behavior:"smooth", block:"start"});
    }));
  }
  /* Resultado: envia sozinho quando o contato já foi informado */
  let ultimo = null;
  const sync = () => forms.forEach(async f=>{
    const r = resultado(), l = lead();
    if(!r){ if(!f.dataset.sent) f.hidden = true; return; }
    if(l){
      let enviado=null; try{ enviado=localStorage.getItem("inei-lead-res"); }catch(e){}
      if(ultimo === r) return; ultimo = r;
      if(enviado === r){ obrigado(f, l, r); return; }
      try{ localStorage.setItem("inei-lead-res", r); }catch(e){}
      try{ await enviar(l, r); }catch(ex){}
      obrigado(f, l, r); return;
    }
    if(!f.dataset.sent) f.hidden = false;
  });
  sync(); setInterval(sync, 800);
  forms.forEach(f=>f.addEventListener("submit", async e=>{
    e.preventDefault();
    const l = validar(f); if(!l) return;
    const r = resultado() || "Sem resultado";
    const btn=f.querySelector("button"); btn.disabled=true; btn.textContent="Enviando...";
    try{ await enviar(l, r); saveLead(l); ultimo = r; try{ localStorage.setItem("inei-lead-res", r); }catch(e){} obrigado(f, l, r); }
    catch(ex){ btn.disabled=false; btn.textContent="Enviar e receber meu plano"; f.querySelector(".err").textContent="Não consegui enviar agora. Tente de novo ou use o botão do WhatsApp do resultado."; }
  }));
})();
