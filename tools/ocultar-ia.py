"""Oculta a frente de IA do site sem apagar nada.
Páginas /ia/, /copiloto/ e /calculadora/ continuam no servidor, sem links e fora do Google.
Para reabrir: em public/app.js troque MOSTRAR_IA = false por true e devolva os links.
Uso: python3 tools/ocultar-ia.py (a partir da raiz do repositório)."""
import os, re, sys
P = "public/"
def rd(p): return open(P + p, encoding="utf-8").read()
def wr(p, s): open(P + p, "w", encoding="utf-8").write(s)
def rep(s, old, new, label):
    if old not in s: sys.exit("NOT FOUND " + label)
    return s.replace(old, new, 1)

# 1. Dados do site (app.js)
a = rd("app.js")
if "MOSTRAR_IA" not in a:
    a = rep(a, "const AXES = [", "const MOSTRAR_IA = false; /* true reabre a frente de IA no site */\nconst AXES = [", "flag")
    a = rep(a, '"Kit Margem e Preço e Agente Financeiro"', '"Kit Margem e Preço e Diagnóstico de Gestão"', "prio fin")
    a = rep(a, '"Copiloto do Dono"]', '"Painel de indicadores no Diagnóstico de Gestão"]', "prio dados")
    a = rep(a, 'e:"Agentes que geram pauta, roteiros e peças, reaproveitam conteúdo e leem o funil de lançamento."', 'e:"Calendário de conteúdo, roteiros e peças planejados junto com o funil de lançamento."', "conteudo")
    a = rep(a, "Trilhas em gestão, processos, melhoria contínua e uso de IA, presencial ou on-line.", "Trilhas em gestão, processos e melhoria contínua, presencial ou on-line.", "trein")
    # filtro aplicado logo depois de FRONT_SOL, quando todos os dados já existem
    a = rep(a, "let picked = store.get(\"inei-pacote\") || [];\nif($id(\"cards\")){", '''if(!MOSTRAR_IA){
  const fora = new Set(SOL.filter(s=>s.a===3 || s.id==="sdr").map(s=>s.id));
  for(let i=SOL.length-1;i>=0;i--) if(fora.has(SOL[i].id)) SOL.splice(i,1);
  for(let i=PAINS.length-1;i>=0;i--){ PAINS[i][1]=PAINS[i][1].filter(id=>!fora.has(id)); if(/IA/.test(PAINS[i][0]) || !PAINS[i][1].length) PAINS.splice(i,1); }
  TRAILS.forEach(t=>t.ids=t.ids.filter(id=>!fora.has(id)));
  FRONT_SOL.forEach((l,i)=>FRONT_SOL[i]=l.filter(id=>!fora.has(id)));
  FRONT_SOL[6] = FRONT_SOL[6].length ? FRONT_SOL[6] : ["diag","padr"];
}
let picked = store.get("inei-pacote") || [];
if($id("cards")){''', "filtro")
    a = rep(a, 'AXES.forEach((a,i)=>axesEl.appendChild(', 'AXES.forEach((a,i)=>(MOSTRAR_IA || i!==3) && axesEl.appendChild(', "chips")
    wr("app.js", a)

# 2. Links: saem do rodapé e da home; páginas de IA ficam fora do Google
for root, _, fs in os.walk(P):
    for f in fs:
        if not f.endswith(".html"): continue
        p = os.path.join(root, f); t = open(p, encoding="utf-8").read(); o = t
        t = re.sub(r'<a href="[^"]*(?:calculadora|copiloto|ia)/">(?:Calculadora|Copiloto|Automação com IA)</a>', "", t)
        if re.search(r'/(ia|copiloto|calculadora)/index\.html$', p.replace(os.sep, "/")) and 'name="robots"' not in t:
            t = t.replace("<title>", '<meta name="robots" content="noindex">\n<title>', 1)
        if t != o: open(p, "w", encoding="utf-8").write(t)

h = rd("index.html")
calc = re.search(r'<a href="calculadora/">.*?</span></span></a>', h, re.S)
if calc: h = h.replace(calc.group(0), "", 1)
if 'class="tools tools2"' not in h:
    h = rep(h, '<div class="tools">', '<div class="tools tools2">', "tools2")
wr("index.html", h)
css = rd("style.css")
if ".tools2" not in css:
    css += "\n.tools.tools2{grid-template-columns:repeat(2,minmax(0,1fr));max-width:900px}\n@media (max-width:860px){.tools.tools2{grid-template-columns:1fr}}\n"
    wr("style.css", css)

# 3. Método: a seção de entregas não promete agentes; Dúvidas sem a pergunta de IA
d = rd("duvidas/index.html")
d = re.sub(r'<details[^>]*>\s*<summary>E se o agente de IA errar\?</summary>.*?</details>', "", d, count=1, flags=re.S)
wr("duvidas/index.html", d)
print("ok ocultar-ia")

# 4. Textos que ainda citavam agentes, Copiloto ou calculadora
m = rd("metodo/index.html")
m = m.replace("Processos, ferramentas, funil comercial e agentes de IA implantados em ondas mensais, com critério de aceite.", "Processos, ferramentas e funil comercial implantados em ondas mensais, com critério de aceite.")
m = re.sub(r'\n      <div class="doc" data-tipo="IA"><b>Agentes com manual de operação</b><p>.*?</p></div>', "", m)
m = m.replace("Ver os 8 entregáveis", "Ver os 7 entregáveis")
m = m.replace("Checkup, calculadora, Copiloto e Daily funcionam neste site, antes de qualquer conversa.", "O Checkup de Gestão, o Checkup Solo e o Daily funcionam neste site, antes de qualquer conversa.")
wr("metodo/index.html", m)
s = rd("solucoes/index.html")
s = s.replace("Funil, CRM, rotina comercial, pré-vendas e automação, quando adequados", "Funil, CRM, rotina comercial e pré-vendas").replace("Processos, indicadores, delegação, Copiloto e direção fracionada", "Processos, indicadores, delegação e direção fracionada")
wr("solucoes/index.html", s)
print("ok textos")
