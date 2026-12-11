# ⚠️ Simulação Educativa de Engenharia Social

> **Aviso importante:** este projeto é uma **simulação educativa e segura**. Nenhum dado pessoal é coletado, armazenado ou compartilhado. O objetivo é conscientizar sobre os riscos de clicar em links não verificados. Leia a seção [Ética e LGPD](#-ética-e-lgpd) antes de usar.

---

## 📌 Sobre o projeto

Este repositório contém a página desenvolvida para o **Trabalho Prático de Engenharia Social** da disciplina de **Segurança da Informação** do curso **Técnico em Desenvolvimento de Sistemas**.

A simulação reproduz, de forma controlada e ética, o fluxo típico de um ataque de engenharia social:

1. **Mensagem isca** — enviada apenas a participantes voluntários e previamente autorizados
2. **Clique no link** — leva a uma página que simula um "ataque" por alguns segundos
3. **Revelação** — a página mostra que tudo não passou de uma simulação educativa
4. **Conteúdo educativo** — explicação sobre engenharia social + 5 orientações de segurança
5. **Pesquisa anônima** — coleta voluntária das reações dos participantes (sem dados pessoais)

O diferencial do projeto é o **"momento de choque controlado"**: o participante sente, por poucos segundos, a sensação de ter caído em um golpe — e imediatamente é acolhido com a explicação e o conteúdo educativo.

---

## 🎯 Objetivo

Demonstrar, na prática, como a **engenharia social** explora a curiosidade, a confiança e as emoções humanas para induzir o clique em links perigosos — e conscientizar sobre a importância de verificar a procedência antes de acessar qualquer link.

---

## ✨ Funcionalidades

- 🖥️ **Terminal animado** com digitação caractere a caractere
- ⚠️ **Alerta de "ataque"** com efeito glitch e contagem regressiva visível
- ✅ **Tela de revelação** com contadores animados (0 dados coletados, 0 arquivos instalados, 0 informações vazadas)
- 🧠 **Explicação sobre engenharia social** e seus riscos
- 🛡️ **5 orientações de segurança** + 1 bônus para evitar golpes virtuais
- 🎉 **Confetes** de "erro" (vermelho) e de "alívio" (verde/azul) nas transições
- 📊 **Barra de progresso** que acompanha cada fase da experiência
- 🔗 **Formulário anônimo** (Google Forms) para coleta voluntária das reações
- 📱 **Design responsivo** e mobile-first
- ♿ **Acessibilidade** com suporte a `prefers-reduced-motion`
- 🔍 **SEO e Open Graph** completos para preview no WhatsApp e redes sociais
- 🔒 **`noindex, nofollow`** — a página não é indexada pelo Google (privacidade)

---

## 🚀 Demonstração

🔗 **Acesse a página:** [https://gabrields02.github.io/simulacao-engenharia-social/](https://gabrields02.github.io/simulacao-engenharia-social/)

📄 **Relatório completo:** [docs/relatorio.md](docs/relatorio.md) · [docs/relatorio.pdf](docs/relatorio.pdf)

---

## 📁 Estrutura do projeto

```
simulacao-engenharia-social/
│
├── index.html              ← página principal (3 cenas)
├── README.MD               ← este arquivo
├── LICENSE                 ← licença do projeto
│
├── css/
│   └── style.css           ← estilos + animações + responsivo
│
├── js/
│   └── script.js           ← lógica das cenas, barra de progresso, contadores
│
├── assets/
│   ├── favicon.svg         ← ícone do site
│   └── og-image.png        ← imagem de pré-visualização do link
│
└── docs/
    ├── relatorio.md        ← relatório final (Markdown)
    ├── relatorio.pdf       ← relatório final (PDF)
    └── img/                ← gráficos do Google Forms e do Short.io
```

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica das 3 cenas |
| **CSS3** | Estilos, animações (`@keyframes`), glitch, responsividade |
| **JavaScript (ES6+)** | Controle de cenas, `requestAnimationFrame`, `IntersectionObserver` |
| **Canvas Confetti** | Confetes nas transições (via CDN) |
| **Font Awesome 6** | Ícones (via CDN) |
| **Google Fonts** | JetBrains Mono + Inter |
| **GitHub Pages** | Hospedagem gratuita com HTTPS |
| **Short.io** | Encurtador de link com métricas de cliques |
| **Google Forms** | Formulário anônimo de reação |

---

## 🧪 Como rodar localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/GabrielDS02/simulacao-engenharia-social.git
   ```

2. Entre na pasta:
   ```bash
   cd simulacao-engenharia-social
   ```

3. Abra o `index.html` no navegador — ou, se preferir um servidor local:
   ```bash
   # Python 3
   python -m http.server 8000
   ```
   Depois acesse `http://localhost:8000`.

> 💡 Não é necessário instalar nada. O projeto é 100% estático.

---

## 🔄 Como a simulação funciona

```
┌─────────────────────┐
│  Mensagem isca      │  ← enviada só para participantes autorizados
│  (WhatsApp / e-mail)│
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Clique no link     │  ← link encurtado (Short.io) mede os cliques
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Cena 1: Terminal   │  ← simulação de "varredura" (3–4 s)
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Cena 2: Alerta     │  ← "Você clicou em um link malicioso!" (6 s)
│  + contagem 6 → 0   │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Cena 3: Revelação  │  ← "Calma! Nada foi coletado."
│  + conteúdo educati.│  ← explicação + 5 dicas + formulário
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Formulário anônimo │  ← reações voluntárias (Google Forms)
└─────────────────────┘
```

---

## 🔒 Ética e LGPD

Este projeto foi construído **desde o início** com foco em ética, privacidade e conformidade com a **Lei Geral de Proteção de Dados (LGPD)**.

### O que o projeto **NÃO** faz

- ❌ Não coleta senhas, endereços IP ou informações pessoais
- ❌ Não instala vírus, arquivos maliciosos ou códigos prejudiciais
- ❌ Não se passa por empresas ou instituições
- ❌ Não provoca medo, constrangimento ou prejuízo
- ❌ Não envia mensagens sem autorização prévia
- ❌ Não indexa a página no Google (`noindex, nofollow`)
- ❌ Não usa cookies de rastreamento
- ❌ Não grava logs de acesso com IP

### O que o projeto **FAZ**

- ✅ Exibe apenas informações **públicas** do navegador (que qualquer site vê) para efeito educativo
- ✅ Revela **imediatamente** que se trata de uma simulação
- ✅ Oferece formulário **anônimo e voluntário** para coleta de reações
- ✅ Mede cliques via encurtador **sem identificar** quem clicou
- ✅ Solicita **autorização prévia** da professora e dos participantes
- ✅ Segue as regras do trabalho prático à risca

### Sobre a detecção de dispositivo

O script usa `navigator.userAgent` apenas para **exibir na tela** o tipo de dispositivo e navegador — informações que **qualquer site do mundo vê** ao ser acessado. Esses dados **não são armazenados, enviados ou registrados em lugar nenhum**. É puramente visual, para reforçar o efeito educativo.

---

## 📊 Resultados da simulação

A simulação foi aplicada entre **09/12/2026 e 11/12/2026** com participantes voluntários e previamente autorizados. Todos os dados abaixo são **anônimos e agregados**.

### Alcance

| Métrica | Valor |
|---|---|
| Participantes que receberam a mensagem | ≈ 30 |
| Cliques totais no link (Short.io) | 27 |
| Cliques humanos (sem robôs e pré-visualizações) | 23 |
| **Taxa de cliques** (23 ÷ 30) | **≈ 77%** |
| Respostas ao formulário anônimo | 5 |
| Acessos pelo celular | 91% (21 de 23) |

> O Short.io conta cliques, e não pessoas únicas. Por isso a taxa de ≈ 77% é o valor máximo.

<p align="center">
  <img src="docs/img/shortio-cliques-totais.png" alt="Cliques totais e humanos no Short.io" width="800">
</p>

<p align="center">
  <img src="docs/img/shortio-cliques-por-dia.png" alt="Cliques por dia no Short.io" width="800"><br>
  <em>Praticamente todos os cliques aconteceram em 09/12/2026, dia do envio das mensagens.</em>
</p>

### Perfil dos acessos

| Sistema operacional | Cliques | | Navegador | Cliques |
|---|---|---|---|---|
| Android | 11 (47,8%) | | Mobile Safari | 10 (43,5%) |
| iOS | 10 (43,5%) | | Chrome Mobile | 9 (39,1%) |
| Windows | 2 (8,7%) | | Chrome | 2 (8,7%) |
| | | | Samsung Internet | 2 (8,7%) |

- 📍 **100% dos cliques** vieram de Belo Horizonte (Brasil): o link circulou só entre os convidados
- 🔗 Apenas 2 cliques tiveram referenciador (app do Google); os demais vieram direto de apps de mensagem

<p align="center">
  <img src="docs/img/shortio-cidades-paises.png" alt="Cidades e países" width="800">
</p>

<p align="center">
  <img src="docs/img/shortio-sistemas-navegadores.png" alt="Sistemas operacionais e navegadores" width="800">
</p>

<p align="center">
  <img src="docs/img/shortio-referenciadores.png" alt="Referenciadores" width="800">
</p>

### Reações (formulário anônimo — 5 respostas)

| Pergunta | Resultado |
|---|---|
| Como se sentiu ao ver a tela de "ataque"? | 20% não se assustou / 40% um pouco / 40% bastante |
| Verificou o link antes de clicar? | 20% sim / 40% não, confiou no remetente / 40% não, foi pela curiosidade |
| Clica em links assim no dia a dia? | 20% sempre / 0% às vezes / 40% nunca / 40% "vou repensar depois disso" |

<p align="center">
  <img src="docs/img/forms-q1-achou-que-era.png" alt="Você clicou no link achando que era o quê?" width="600">
</p>

<p align="center">
  <img src="docs/img/forms-q2-susto.png" alt="Como você se sentiu ao ver a tela de ataque?" width="600">
</p>

<p align="center">
  <img src="docs/img/forms-q3-verificou-link.png" alt="Antes de clicar, você verificou o endereço do link?" width="600">
</p>

<p align="center">
  <img src="docs/img/forms-q4-habito.png" alt="Você costuma clicar em links assim no dia a dia?" width="600">
</p>

<p align="center">
  <img src="docs/img/forms-q5-aprendizado.png" alt="O que você aprendeu com essa simulação?" width="600">
</p>

<details>
<summary>📋 Ver planilha de respostas (anônima)</summary>

<p align="center">
  <img src="docs/img/forms-planilha-respostas.png" alt="Planilha de respostas do formulário" width="900">
</p>

<p align="center">
  <img src="docs/img/forms-planilha-aprendizado.png" alt="Planilha de respostas sobre aprendizado" width="900">
</p>

</details>

### 💭 Reflexão

- **80% dos respondentes não verificaram o link** antes de clicar: metade confiou no remetente e metade foi pela curiosidade.
- Dois participantes **desconfiaram** ("Golpe", "Achei o link estranho de primeira") e **clicaram mesmo assim**. A curiosidade venceu a suspeita.
- **40% disseram que "nunca" clicam** em links assim, mas clicaram neste. É o viés de otimismo: as pessoas se acham menos vulneráveis do que são.
- **91% dos acessos foram pelo celular**, onde não dá para "passar o mouse" sobre o link e ver o endereço real.
- O susto foi breve (6 segundos) e seguido da explicação imediata. **Todos os respondentes relataram algum aprendizado**, e 40% disseram que vão repensar o hábito de clicar em links.

> *"Aprendi que posso ser roubado bem fácil pela minha ingenuidade, irei parar de clicar nesses links suspeitos."* — participante anônimo

A experiência confirma que **a conscientização do usuário é a principal defesa contra a engenharia social**. A análise completa está no [relatório](docs/relatorio.md).

---

## 📚 Orientações de segurança apresentadas na página

1. **Desconfie da urgência** — golpes usam pressa para você não pensar
2. **Verifique o remetente** — confira e-mail, telefone e nome de quem enviou
3. **Passe o mouse sobre o link** — veja o endereço real antes de clicar
4. **Não clique em links de desconhecidos** — mesmo que pareçam inofensivos
5. **Ative a verificação em duas etapas** — protege suas contas mesmo se a senha vazar
6. **Bônus: na dúvida, não clique** — vá direto ao site oficial digitando o endereço

---

## 👨‍💻 Autores

- **Gabriel da Silva Machado** — GitHub: [@GabrielDS02](https://github.com/GabrielDS02)
- **João Paulo Ferreira**

| | |
|---|---|
| **Curso** | Técnico em Desenvolvimento de Sistemas |
| **Disciplina** | Segurança da Informação |
| **Instituição** | Proz Educação Venda Nova |
| **Professora** | Barbara Almeida |

---

## 📄 Licença

Este projeto foi desenvolvido para fins **exclusivamente educacionais**. É proibido o uso para fins maliciosos, comerciais ou que violem a LGPD.

---

## 🙏 Agradecimentos

- À professora Barbara Almeida, pela orientação e autorização da simulação
- Aos participantes voluntários, pela colaboração e pelas reações coletadas
- A todas as pessoas que se dedicam a tornar a internet um lugar mais seguro

---

<div align="center">

**⚠️ Pense antes de clicar! ⚠️**

*"A segurança da informação começa com a conscientização do usuário."*

</div>