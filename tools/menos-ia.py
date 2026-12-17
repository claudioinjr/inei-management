"""Reduz o peso da IA no site: gestão em primeiro plano, IA como ferramenta.
Uso: python3 tools/menos-ia.py (a partir da raiz do repositório)."""
import os, re, sys
P = "public/"
def rd(p): return open(P + p, encoding="utf-8").read()
def wr(p, s): open(P + p, "w", encoding="utf-8").write(s)
def rep(s, old, new, label, required=True):
    if old not in s:
        if required: sys.exit("NOT FOUND " + label)
        return s
    return s.replace(old, new)

# 1. Menu: sai "IA" do topo de todas as páginas; a página continua no rodapé
for root, _, fs in os.walk(P):
    for f in fs:
        if not f.endswith(".html"): continue
        p = os.path.join(root, f); t = open(p, encoding="utf-8").read(); o = t
        t = re.sub(r'<li><a href="([^"]*)ia/"( aria-current="page")?>IA</a></li>', "", t)
        m = re.search(r'<a href="([^"]*)copiloto/">Copiloto</a>', t)
        if m and 'ia/">Automação com IA</a>' not in t:
            t = t.replace(m.group(0), m.group(0) + f'<a href="{m.group(1)}ia/">Automação com IA</a>', 1)
        if t != o: open(p, "w", encoding="utf-8").write(t)

# 2. Home: gestão primeiro; o card do Copiloto dá lugar ao Checkup Solo
h = rd("index.html")
h = rep(h, "Organizo a gestão para o crescimento não depender só de você, com IA onde ela fizer sentido.", "Organizo caixa, vendas, processos e equipe para o crescimento não depender só de você.", "hero")
h = rep(h, "gestão, marketing, vendas e IA.", "gestão, caixa, vendas e processos.", "meta desc")
copiloto = re.search(r'<a href="copiloto/">.*?</span></span></a>', h, re.S)
if copiloto:
    solo = ('<a href="solo/"><svg viewBox="0 0 120 90" aria-hidden="true"><polygon points="60,14 96,45 60,76 24,45" fill="none" stroke="#3A3028"/>'
            '<polygon points="60,24 84,45 60,62 36,45" fill="rgba(201,162,74,.22)" stroke="#C9A24A" stroke-width="1.5"/><circle cx="60" cy="24" r="3.5" fill="#E3C77E"/>'
            '<circle cx="84" cy="45" r="3.5" fill="#E3C77E"/><circle cx="60" cy="62" r="3.5" fill="#D4798C"/><circle cx="36" cy="45" r="3.5" fill="#E3C77E"/></svg>'
            '<span><b>Checkup Solo</b><small>Para quem trabalha sozinho: preço, caixa, clientes e tempo.</small><span class="go">Fazer agora →</span></span></a>')
    h = h.replace(copiloto.group(0), solo, 1)
wr("index.html", h)

# 3. Página de IA: tom de pé no chão
ia = rd("ia/index.html")
ia = rep(ia, "Agentes que trabalham dentro da sua operação, com meta assinada", "IA só depois do processo organizado", "ia h1")
ia = rep(ia, "O agente é a parte visível. O resultado vem do processo redesenhado em volta dele, com regras, limites e um indicador de aceite combinado antes de começar.",
         "Automação não conserta processo bagunçado, só faz a bagunça andar mais rápido. Por isso a IA entra por último: primeiro organizamos a rotina, depois testamos um piloto pequeno e só seguimos se o ganho aparecer nos números. Em muitos casos, a resposta certa é uma planilha bem feita.", "ia lead")
ia = rep(ia, "Agentes de IA implantados dentro da operação, com processo redesenhado, piloto supervisionado e meta assinada.", "IA aplicada à gestão com os pés no chão: primeiro o processo, depois um piloto pequeno e medido.", "ia desc")
ia = rep(ia, "IA aplicada à operação</p>", "Automação com IA</p>", "ia eyebrow", required=False)
wr("ia/index.html", ia)

# 4. Catálogo de soluções: sem "meta assinada"
a = rd("app.js")
a = a.replace("meta assinada", "meta combinada")
wr("app.js", a)
print("ok menos-ia")

# 5. O Checkup agora pede contato: tira "sem cadastro" da home
h = rd("index.html")
h = h.replace("8 minutos · resultado na hora · sem cadastro", "Grátis · 8 minutos · resultado na hora").replace(">Grátis e sem cadastro<", ">Grátis e com resultado na hora<")
wr("index.html", h)
