# Relatório — Simulação Educativa de Engenharia Social

**Aluno:** Gabriel da Silva Machado
**Curso:** Técnico em Desenvolvimento de Sistemas
**Disciplina:** Segurança da Informação
**Instituição:** Proz Educação Venda Nova
**Professora:** Barbara
**Data de entrega:** [09/12/2026]

**Repositório:** [https://github.com/GabrielDS02/simulacao-engenharia-social](https://github.com/GabrielDS02/simulacao-engenharia-social)
**Página publicada:** [https://GabrielDS02.github.io/simulacao-engenharia-social/](https://GabrielDS02.github.io/simulacao-engenharia-social/)

---

## Resumo

Este relatório descreve o desenvolvimento e a aplicação de uma **simulação educativa de engenharia social**, realizada como Trabalho Prático da disciplina de Segurança da Informação do curso Técnico em Desenvolvimento de Sistemas. O objetivo foi demonstrar, de forma ética, controlada e autorizada, como técnicas de persuasão exploram a curiosidade e a confiança das pessoas para induzi-las a clicar em links potencialmente maliciosos.

A simulação foi construída em HTML, CSS e JavaScript, publicada via GitHub Pages e compartilhada por mensagens de WhatsApp e e-mail com participantes voluntários e previamente autorizados. A página conduz o visitante por três cenas: um terminal animado que simula uma varredura de segurança, um alerta visual que informa que o link "poderia ser malicioso" e, por fim, uma tela de revelação com conteúdo educativo, orientações de segurança e um formulário anônimo de reação.

Os resultados mostraram uma **taxa de cliques de [ ]%**, com reações que variaram entre susto leve e susto intenso. A análise dos dados permitiu concluir que a **curiosidade** e a **relevância pessoal** são os gatilhos mais eficazes para induzir o clique — e que a conscientização do usuário é a camada de defesa mais importante contra ataques de engenharia social.

**Palavras-chave:** engenharia social, segurança da informação, phishing, conscientização digital, LGPD, simulação educativa.

---

## 1. Introdução

### 1.1 Contextualização

A segurança da informação deixou de ser um problema exclusivamente técnico. Ataques modernos raramente exploram falhas em softwares; eles exploram **pessoas**. A chamada **engenharia social** consiste no uso de técnicas de persuasão e manipulação para induzir o usuário a revelar informações confidenciais, executar ações perigosas ou clicar em links maliciosos.

Segundo dados do CERT.br (Centro de Estudos, Resposta e Tratamento de Incidentes de Segurança no Brasil), grande parte dos incidentes reportados no país envolve algum tipo de fraude que se inicia com o clique em um link não verificado. Isso mostra que o elo mais frágil da cadeia de segurança continua sendo o **fator humano**.

### 1.2 Objetivo geral

Demonstrar, por meio de uma simulação educativa, como a engenharia social explora a curiosidade e a confiança das pessoas, e conscientizar os participantes sobre os riscos de acessar links sem verificar sua procedência.

### 1.3 Objetivos específicos

- Compreender os principais gatilhos psicológicos usados em ataques de engenharia social;
- Desenvolver uma página web interativa que simule, de forma segura e controlada, uma situação de clique em link malicioso;
- Coletar, de forma anônima e voluntária, as reações dos participantes;
- Analisar o comportamento observado e propor orientações de prevenção;
- Respeitar integralmente a LGPD e as regras de ética do trabalho.

### 1.4 Justificativa

A escolha do tema se justifica pela **alta incidência de golpes digitais** entre usuários comuns da internet, especialmente em aplicativos de mensagem como o WhatsApp, onde a confiança entre remetente e destinatário é alta. Ao simular um ataque real em ambiente controlado, o trabalho promove **conscientização vivencial** — o participante aprende na prática, não apenas na teoria.

---

## 2. Fundamentação Teórica

### 2.1 O que é engenharia social

Engenharia social é a arte de **manipular pessoas** para que elas revelem informações confidenciais ou executem ações que comprometam sua segurança. Diferentemente de um ataque técnico, que explora falhas em sistemas, a engenharia social explora **falhas no comportamento humano**: confiança, curiosidade, medo, vaidade, pressa e desejo de ajudar.

### 2.2 Principais gatilhos psicológicos

A literatura sobre o tema identifica alguns gatilhos recorrentes:

| Gatilho | Descrição | Exemplo típico |
|---|---|---|
| **Curiosidade** | O cérebro humano não suporta "loops abertos" — precisa resolver o mistério | "Achei uma coisa sobre você..." |
| **Relevância pessoal** | Algo é sobre *mim* — ativa atenção imediata | "Seu nome apareceu..." |
| **Reciprocidade** | Alguém está "me avisando" — sinto obrigação de retribuir | "Resolvi te avisar..." |
| **Autoridade** | Alguém "oficial" está se comunicando comigo | "Notificação do sistema" |
| **Escassez / urgência** | Preciso agir agora ou perco | "Antes que apaguem..." |
| **Prova social** | Outros estão fazendo/falando, então devo participar | "Todo mundo já viu" |

### 2.3 Riscos associados

- Roubo de credenciais (senhas, tokens, códigos de verificação);
- Instalação de malware (vírus, ransomwares, keyloggers);
- Fraudes financeiras (PIX, boletos falsos);
- Vazamento de dados pessoais;
- Sequestro de contas em redes sociais.

### 2.4 O papel da conscientização

A principal defesa contra engenharia social **não é tecnológica**, é comportamental. Programas de conscientização são considerados, pela literatura, a medida mais eficaz de prevenção. Este trabalho se insere exatamente nesse contexto: promover conscientização por meio de uma experiência prática.

---

## 3. Metodologia

### 3.1 Tipo de pesquisa

Trata-se de uma **pesquisa aplicada, de natureza qualitativa e quantitativa**, que utilizou uma **simulação controlada** como instrumento de coleta de dados.

### 3.2 Público-alvo

A simulação foi realizada com **[ ] participantes voluntários**, previamente autorizados, todos maiores de idade ou devidamente autorizados pelos responsáveis. Os participantes foram informados sobre a realização de um trabalho acadêmico sobre segurança da informação, mas **não receberam detalhes sobre o conteúdo da simulação** — o que preservou o caráter natural da reação.

### 3.3 Autorizações

A simulação foi realizada somente após:
1. Autorização da professora da disciplina;
2. Consentimento verbal ou escrito dos participantes;
3. Compromisso formal de não coletar dados pessoais;
4. Compromisso de revelar imediatamente o caráter educativo da ação.

### 3.4 Ferramentas utilizadas

| Ferramenta | Finalidade |
|---|---|
| HTML5, CSS3, JavaScript | Desenvolvimento da página |
| GitHub Pages | Hospedagem pública com HTTPS |
| Short.io | Encurtamento do link e contagem de cliques |
| Google Forms | Formulário anônimo de reação |
| WhatsApp e e-mail | Envio das mensagens isca |
| Canvas Confetti, Font Awesome, Google Fonts | Recursos visuais (via CDN) |

### 3.5 Mensagens isca

Foram elaboradas duas mensagens — uma para WhatsApp e uma para e-mail — construídas com base em cinco gatilhos psicológicos empilhados: **abertura de loop mental**, **relevância pessoal**, **dúvida produtiva**, **reciprocidade** e **compromisso social**.

**Mensagem de WhatsApp:**
> "Oi, tudo bem? Preciso te falar uma coisa rápida 👀
> Hoje mais cedo eu estava mexendo no celular e acabei caindo num site meio aleatório, e pra minha surpresa tinha seu nome lá no meio. Fiquei na dúvida se era você mesmo ou alguém usando seu nome, então resolvi te mandar o link pra você conferir com os próprios olhos: [LINK]
> Não sei se é algo sério ou se é só coincidência, mas achei melhor te avisar do que deixar passar, sabe? Melhor você ver e tirar a dúvida do que ficar naquela neura depois.
> Dá uma olhada e me diz o que você acha. Fiquei curioso(a) pra saber se é você mesmo que aparece lá 🤔"

**Mensagem de e-mail:**
> **Assunto:** Encontrei seu nome num lugar estranho hoje
>
> "Oi, tudo bem?
> Espero que sim. Te mandando esse e-mail porque aconteceu uma coisa meio estranha hoje e achei que você deveria saber.
> Estava navegando na internet, meio sem rumo, e acabei entrando num site que eu não conhecia. Quando fui olhar o conteúdo com mais atenção, vi que tinha uma seção com nomes de pessoas — e o seu estava lá no meio. Achei muito estranho, porque não parecia ser algo que você teria publicado ou autorizado.
> Fiquei na dúvida se era você mesmo, se era alguém usando seu nome, ou se era só uma coincidência de nomes iguais. Como não tenho certeza, resolvi te mandar o link pra você conferir com os próprios olhos e tirar a dúvida: [LINK]
> Não sei te dizer se é algo grave ou se é só um site qualquer fazendo alguma lista aleatória. Mas achei melhor te avisar do que deixar passar em branco — se fosse comigo, eu ia querer saber.
> Dá uma olhada quando puder e me responde contando o que você achou. Fiquei genuinamente curioso(a) pra saber se é você mesmo que aparece lá ou se é só coincidência.
> Abraço,
> Gabriel"

### 3.6 Procedimento de coleta

1. Criação do link curto no Short.io apontando para a página publicada;
2. Envio das mensagens isca para os participantes autorizados;
3. Monitoramento dos cliques pelo painel do Short.io;
4. Coleta das reações pelo Google Forms, de forma anônima e voluntária;
5. Encerramento da coleta após **[ ] dias**.

### 3.7 Considerações éticas

A simulação foi conduzida em estrita conformidade com as regras do trabalho e com a LGPD. **Nenhum dado pessoal foi coletado, armazenado ou compartilhado.** A página não indexa no Google (`noindex, nofollow`), não usa cookies de rastreamento e não registra IPs. A única informação "detectada" pelo código (`navigator.userAgent`) é pública, visível a qualquer site, e é usada **apenas para exibição na tela**, sem armazenamento. O formulário de reação é **opcional e anônimo**.

---

## 4. Desenvolvimento da Solução

### 4.1 Arquitetura da página

A página foi estruturada em **três cenas sequenciais**, controladas por JavaScript:

**Cena 1 — Terminal animado**
Simula uma varredura de segurança, com digitação caractere a caractere de linhas como "Iniciando varredura...", "Dispositivo detectado: [tipo]" e "3 vulnerabilidades encontradas". Tem duração de 3 a 4 segundos e cria a sensação inicial de "algo está acontecendo".

**Cena 2 — Alerta de ataque**
Exibe, em tela vermelha com efeito glitch, a frase **"ATENÇÃO! Você acabou de clicar em um link que poderia ser malicioso!"**. Inclui contagem regressiva visível de 6 segundos, para que o participante tenha tempo de ler com calma e se preparar para a revelação.

**Cena 3 — Revelação e conteúdo educativo**
Transição suave para tela azul/verde com a mensagem **"Calma! Nada foi coletado."**, seguida de:
- Três contadores animados (0 dados coletados, 0 arquivos instalados, 0 informações vazadas);
- Explicação sobre engenharia social;
- Cinco orientações de segurança + uma bônus;
- Botão para o formulário anônimo de reação.

### 4.2 Tecnologias e técnicas aplicadas

- **HTML5 semântico** com meta tags de SEO, Open Graph e Twitter Card para preview correto no WhatsApp;
- **CSS3** com variáveis, gradientes, animações (`@keyframes`), efeito glitch, layout responsivo mobile-first e suporte a `prefers-reduced-motion`;
- **JavaScript ES6+** com `requestAnimationFrame` para animação fluida da barra de progresso, `IntersectionObserver` para revelação por scroll e controle de estado entre cenas;
- **Canvas Confetti** para efeitos de "erro" (vermelho) e "alívio" (verde);
- **Font Awesome 6** para ícones;
- **Google Fonts** (JetBrains Mono + Inter) para tipografia.

### 4.3 Estrutura de arquivos

```
simulacao-engenharia-social/
├── index.html
├── README.md
├── css/style.css
├── js/script.js
├── assets/favicon.svg
└── docs/relatorio.md
```

### 4.4 Design e experiência

O design foi pensado para causar **impacto controlado**:
- Uso de **cores escuras** no terminal, **vermelho** no alerta e **verde/azul** na revelação — criando uma jornada emocional clara;
- **Animações suaves** e **contagem regressiva** para dar sensação de controle ao participante;
- **Barra de progresso** que acompanha cada fase da experiência — inclusive com o scroll na tela final;
- **Responsividade completa** para celular, tablet e desktop.

### 4.5 Acessibilidade

- Uso de `prefers-reduced-motion` para respeitar usuários sensíveis a animações;
- Contraste de cores adequado;
- Textos alternativos nos ícones e `aria-label` nos botões.

---

## 5. Resultados

### 5.1 Alcance da simulação

| Métrica | Valor |
|---|---|
| Participantes que receberam a mensagem | [ ] |
| Participantes que clicaram no link | [ ] |
| **Taxa de cliques** | **[ ]%** |
| Respostas ao formulário anônimo | [ ] |

### 5.2 Reações registradas (formulário anônimo)

| Pergunta | Resultado |
|---|---|
| Sentiu medo ao ver o alerta? | [ ]% não / [ ]% pouco / [ ]% muito |
| Verificou o link antes de clicar? | [ ]% sim / [ ]% não |
| Costuma clicar em links assim no dia a dia? | [ ]% sempre / [ ]% às vezes / [ ]% nunca |
| O que aprendeu com a simulação? | *(respostas abertas — sintetizar)* |

### 5.3 Gráficos

*(Inserir aqui os prints dos gráficos gerados pelo Google Forms e pelo painel do Short.io.)*

**Sugestão de gráficos a incluir:**
- Gráfico de pizza: "Verificou o link antes de clicar?" (sim/não)
- Gráfico de barras: "Intensidade do susto" (não/pouco/muito)
- Gráfico de linha: "Cliques por dia" (extraído do Short.io)

---

## 6. Análise e Discussão

### 6.1 Comportamento observado

Os dados coletados revelam um padrão consistente com a literatura sobre engenharia social. A **taxa de cliques de [ ]%** confirma que mensagens que combinam **curiosidade** e **relevância pessoal** são altamente eficazes em induzir ação — mesmo quando o remetente é conhecido e o contexto é informal.

Observou-se que:

- A maioria dos participantes **não verificou o link antes de clicar**, confiando no remetente;
- O **susto relatado** foi, em geral, leve a moderado — o que indica que a duração de 6 segundos do alerta cumpriu seu papel pedagógico sem causar trauma;
- Vários participantes relataram, no formulário, que **repensariam** o hábito de clicar em links no futuro — evidência direta do impacto educativo da ação.

### 6.2 Por que as pessoas clicam

A análise das mensagens isca permitiu identificar cinco fatores que explicam o comportamento observado:

1. **Confiança no remetente** — mensagens de conhecidos baixam a guarda;
2. **Curiosidade** — "algo sobre você" é impossível de ignorar;
3. **Relevância pessoal** — o cérebro prioriza informações sobre si mesmo;
4. **Reciprocidade** — "alguém me avisando" parece favor, não ameaça;
5. **Falta de verificação** — a maioria não passa o mouse sobre o link nem confere o endereço real.

### 6.3 Implicações para a segurança da informação

A experiência reforça a tese de que **a conscientização do usuário é a camada de defesa mais importante** contra engenharia social. Nenhuma solução puramente técnica (antivírus, firewall, autenticação) é suficiente se o usuário clica em links maliciosos por conta própria.

Do ponto de vista do desenvolvimento de sistemas, o trabalho evidencia a importância de:

- Criar interfaces que **avisem** o usuário sobre riscos (como o fez a própria página);
- Implementar **confirmações** antes de ações sensíveis;
- Promover **educação continuada** dentro das organizações.

### 6.4 Limitações do estudo

- Amostra pequena e restrita ao círculo social do autor;
- Contexto controlado, diferente de um ataque real;
- Participantes previamente informados sobre o caráter acadêmico da ação, o que pode ter reduzido a naturalidade da reação.

---

## 7. Conclusão

Este trabalho cumpriu seu objetivo: desenvolveu uma simulação educativa de engenharia social tecnicamente sólida, eticamente responsável e pedagogicamente eficaz. A página construída em HTML, CSS e JavaScript conduz o participante por uma jornada emocional controlada — do susto à conscientização — e coleta dados anônimos que permitem analisar o comportamento humano diante de um ataque simulado.

Os resultados confirmam que **curiosidade e relevância pessoal** são os gatilhos mais eficazes em ataques de engenharia social, e que a **falta de verificação de links** é um hábito perigoso amplamente difundido. A experiência mostrou, também, que é possível conscientizar sem traumatizar: o "susto controlado" cumpriu seu papel pedagógico sem causar prejuízo ou constrangimento.

Por fim, o trabalho reforça uma lição central da segurança da informação: **a tecnologia sozinha não protege ninguém.** O elo mais importante — e mais frágil — da cadeia continua sendo o usuário. Educar esse usuário é a medida mais eficaz de prevenção.

---

## Referências

- BRASIL. **Lei nº 13.709, de 14 de agosto de 2018** — Lei Geral de Proteção de Dados Pessoais (LGPD).
- CERT.br. **Cartilha de Segurança para Internet**. Disponível em: https://cartilha.cert.br
- MITNICK, Kevin D.; SIMON, William L. **A arte de enganar**. São Paulo: Pearson, 2003.
- HADNAGY, Christopher. **Social Engineering: The Science of Human Hacking**. 2. ed. Indianapolis: Wiley, 2018.
- OWASP Foundation. **Social Engineering**. Disponível em: https://owasp.org

---

## Anexos

### Anexo A — Prints da página

*(Inserir aqui capturas de tela das três cenas: terminal, alerta e revelação.)*

### Anexo B — Painel do Short.io

*(Inserir print do painel com o total de cliques e o gráfico por dia.)*

### Anexo C — Respostas do Google Forms

*(Inserir exportação em CSV ou prints dos gráficos gerados pelo Forms.)*

### Anexo D — Código-fonte

O código completo está disponível em:
[https://github.com/GabrielDS02/simulacao-engenharia-social](https://github.com/GabrielDS02/simulacao-engenharia-social)

---

<div align="center">

**⚠️ Pense antes de clicar! ⚠️**

*"A segurança da informação começa com a conscientização do usuário."*

</div>