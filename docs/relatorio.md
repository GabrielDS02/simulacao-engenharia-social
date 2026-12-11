# Relatório — Simulação Educativa de Engenharia Social

**Integrantes:** Gabriel da Silva Machado e João Paulo Ferreira  
**Curso:** Técnico em Desenvolvimento de Sistemas  
**Disciplina:** Segurança da Informação  
**Instituição:** Proz Educação Venda Nova  
**Professora:** Barbara Almeida  
**Modalidade:** Dupla  
**Data de entrega:** 11/12/2026

**Página publicada:** [https://gabrields02.github.io/simulacao-engenharia-social/](https://gabrields02.github.io/simulacao-engenharia-social/)  
**Repositório:** [https://github.com/GabrielDS02/simulacao-engenharia-social](https://github.com/GabrielDS02/simulacao-engenharia-social)

---

## Resumo

Este relatório descreve o desenvolvimento e a aplicação de uma **simulação educativa de engenharia social**, realizada como Trabalho Prático da disciplina de Segurança da Informação do curso Técnico em Desenvolvimento de Sistemas. O objetivo foi demonstrar, de forma ética, controlada e autorizada, como técnicas de persuasão exploram a curiosidade e a confiança das pessoas para induzi-las a clicar em links potencialmente maliciosos.

A simulação foi construída em HTML, CSS e JavaScript, publicada via GitHub Pages e compartilhada por mensagens de WhatsApp e e-mail com **aproximadamente 30 participantes voluntários** e previamente autorizados. A página conduz o visitante por três cenas: um terminal animado que simula uma varredura de segurança, um alerta visual que informa que o link "poderia ser malicioso" e, por fim, uma tela de revelação com conteúdo educativo, orientações de segurança e um formulário anônimo de reação.

O link recebeu **23 cliques humanos** (27 no total, contando acessos automáticos), o que representa uma **taxa de cliques de aproximadamente 77%**. Dos participantes que responderam ao formulário anônimo, **80% não verificaram o endereço do link antes de clicar** — metade por confiar no remetente e metade por pura curiosidade. A análise permitiu concluir que a **curiosidade** e a **confiança no remetente** são os gatilhos mais eficazes para induzir o clique, e que a conscientização do usuário é a camada de defesa mais importante contra ataques de engenharia social.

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

A simulação foi realizada com **aproximadamente 30 participantes voluntários**, previamente autorizados, todos maiores de idade ou devidamente autorizados pelos responsáveis. Os participantes foram informados sobre a realização de um trabalho acadêmico sobre segurança da informação, mas **não receberam detalhes sobre o conteúdo da simulação** — o que preservou o caráter natural da reação.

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
| Short.io | Encurtamento do link e contagem agregada de cliques |
| Google Forms | Formulário anônimo de reação |
| WhatsApp e e-mail | Envio das mensagens isca |
| Canvas Confetti, Font Awesome, Google Fonts | Recursos visuais (via CDN) |

### 3.5 Mensagens isca

Foram elaboradas duas mensagens — uma para WhatsApp e uma para e-mail — construídas com base em cinco gatilhos psicológicos empilhados: **abertura de loop mental**, **relevância pessoal**, **dúvida produtiva**, **reciprocidade** e **compromisso social**. Nenhuma das mensagens utiliza nome de empresa ou instituição.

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
2. Envio das mensagens isca para os participantes autorizados, em **09/12/2026**;
3. Monitoramento dos cliques pelo painel do Short.io;
4. Coleta das reações pelo Google Forms, de forma anônima e voluntária;
5. Encerramento da coleta em **11/12/2026**, após **3 dias**.

### 3.7 Considerações éticas

A simulação foi conduzida em estrita conformidade com as regras do trabalho e com a LGPD. **Nenhum dado pessoal foi coletado, armazenado ou compartilhado pela equipe.** A página não indexa no Google (`noindex, nofollow`), não usa cookies de rastreamento e não registra IPs. A única informação "detectada" pelo código (`navigator.userAgent`) é pública, visível a qualquer site, e é usada **apenas para exibição na tela**, sem armazenamento.

O painel do Short.io exibe apenas **estatísticas agregadas** (total de cliques, cidade, sistema operacional e navegador), sem identificar quem clicou; a equipe não teve acesso a endereços IP nem a qualquer dado individual. O formulário de reação é **opcional e anônimo** — não pede nome, e-mail ou telefone.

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
- Explicação sobre engenharia social e seus riscos;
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
├── README.MD
├── LICENSE
├── css/style.css
├── js/script.js
├── assets/
│   ├── favicon.svg
│   └── og-image.png
└── docs/
    ├── relatorio.md
    ├── relatorio.pdf
    └── img/            (gráficos do Google Forms e do Short.io)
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
| Participantes que receberam a mensagem | ≈ 30 |
| Cliques totais no link (Short.io) | 27 |
| Cliques humanos (descontados robôs e pré-visualizações) | 23 |
| **Taxa de cliques** (23 ÷ 30) | **≈ 77%** |
| Respostas ao formulário anônimo | 5 |
| Taxa de resposta ao formulário (5 ÷ 23 cliques) | ≈ 22% |

> **Observação:** o Short.io conta cliques, e não pessoas únicas. Como uma mesma pessoa pode ter aberto o link mais de uma vez, a taxa de ≈ 77% deve ser lida como o valor máximo. A diferença entre os 27 cliques totais e os 23 humanos corresponde a acessos automáticos, como os robôs que geram a pré-visualização do link no WhatsApp.

![Cliques totais e humanos no Short.io](img/shortio-cliques-totais.png)
*Figura 1 — Total de cliques registrados no link curto (Short.io).*

![Cliques por dia no Short.io](img/shortio-cliques-por-dia.png)
*Figura 2 — Cliques por dia: praticamente todos ocorreram em 09/12/2026, dia do envio das mensagens.*

### 5.2 Perfil dos acessos (dados agregados do Short.io)

| Sistema operacional | Cliques | % |
|---|---|---|
| Android | 11 | 47,8% |
| iOS | 10 | 43,5% |
| Windows | 2 | 8,7% |

| Navegador | Cliques | % |
|---|---|---|
| Mobile Safari | 10 | 43,5% |
| Chrome Mobile | 9 | 39,1% |
| Chrome | 2 | 8,7% |
| Samsung Internet | 2 | 8,7% |

- **91% dos acessos (21 de 23) foram feitos pelo celular**;
- **100% dos cliques** vieram de Belo Horizonte (Brasil), o que confirma que o link circulou apenas entre os participantes convidados;
- Apenas 2 cliques tiveram referenciador identificado (aplicativo do Google); os demais chegaram diretamente, o que é típico de links abertos a partir de aplicativos de mensagem.

![Cidades e países](img/shortio-cidades-paises.png)
*Figura 3 — Localização agregada dos cliques.*

![Sistemas operacionais e navegadores](img/shortio-sistemas-navegadores.png)
*Figura 4 — Sistemas operacionais e navegadores utilizados.*

![Referenciadores](img/shortio-referenciadores.png)
*Figura 5 — Referenciadores dos cliques.*

### 5.3 Reações registradas (formulário anônimo — 5 respostas)

| Pergunta | Resultado |
|---|---|
| Como se sentiu ao ver a tela de "ataque"? | 20% não se assustou / 40% se assustou um pouco / 40% se assustou bastante |
| Verificou o endereço do link antes de clicar? | 20% sim, sempre verifica / 40% não, confiou no remetente / 40% não, foi pela curiosidade |
| Costuma clicar em links assim no dia a dia? | 20% sim, sempre / 0% às vezes / 40% nunca / 40% "vou repensar depois disso" |

**Pergunta 1 — "Você clicou no link achando que era o quê?"** (respostas abertas)
- "Golpe"
- "Um questionário"
- "Achei que tinham coletado os meus dados"
- "Achei o link estranho de primeira, e cliquei por curiosidade"
- "Pix de 100 reais"

**Pergunta 5 — "O que você aprendeu com essa simulação?"** (respostas abertas)
- "Nunca apertar um link sem antes consultar a origem dele."
- "Não clicar em qualquer link suspeito."
- "Não clicar em qualquer coisa."
- "Não devo confiar em ninguém."
- "Aprendi que posso ser roubado bem fácil pela minha ingenuidade, irei parar de clicar nesses links suspeitos, depois de ter me conscientizado com esse trabalho incrível!"

### 5.4 Gráficos do Google Forms

![Pergunta 1](img/forms-q1-achou-que-era.png)
*Figura 6 — O que os participantes acharam que era o link.*

![Pergunta 2](img/forms-q2-susto.png)
*Figura 7 — Reação ao ver a tela de "ataque".*

![Pergunta 3](img/forms-q3-verificou-link.png)
*Figura 8 — Verificação do endereço do link antes de clicar.*

![Pergunta 4](img/forms-q4-habito.png)
*Figura 9 — Hábito de clicar em links no dia a dia.*

![Pergunta 5](img/forms-q5-aprendizado.png)
*Figura 10 — O que os participantes aprenderam com a simulação.*

---

## 6. Análise e Discussão

### 6.1 Comportamento observado

Os dados coletados revelam um padrão consistente com a literatura sobre engenharia social. A **taxa de cliques de aproximadamente 77%** confirma que mensagens que combinam **curiosidade** e **relevância pessoal** ("seu nome apareceu num site") são altamente eficazes em induzir ação — mesmo quando o contexto é informal e o link não tem nenhuma explicação.

Observou-se que:

- **80% dos respondentes não verificaram o link antes de clicar**: metade confiou no remetente e metade foi movida pela curiosidade;
- Dois participantes **desconfiaram** ("Golpe", "Achei o link estranho de primeira") e **clicaram mesmo assim** — a curiosidade venceu a suspeita, exatamente o que a engenharia social explora;
- **Os cliques aconteceram quase todos no mesmo dia do envio** (09/12), o que mostra que esse tipo de mensagem provoca uma reação imediata, sem tempo para reflexão;
- **91% dos acessos foram pelo celular**, onde não é possível "passar o mouse" sobre o link para ver o endereço real — o que torna a verificação mais difícil e o clique mais impulsivo;
- **40% dos respondentes disseram que "nunca" clicam em links assim**, mas clicaram neste. Isso revela o **viés de otimismo**: as pessoas tendem a se achar menos vulneráveis do que realmente são;
- Um participante esperava um **"Pix de 100 reais"**, embora a mensagem não falasse em dinheiro — sinal de que golpes financeiros já fazem parte do imaginário de quem recebe links desconhecidos.

### 6.2 Reação emocional

**80% dos respondentes se assustaram** ao ver o alerta (40% um pouco e 40% bastante). O susto foi intencionalmente breve: a tela de alerta dura apenas 6 segundos, com contagem regressiva visível, e é seguida imediatamente pela mensagem "Calma! Nada foi coletado." e pelo conteúdo educativo. Nenhum participante relatou prejuízo ou constrangimento, e todas as respostas abertas da Pergunta 5 são reflexões positivas sobre o que aprenderam — o que indica que o susto controlado cumpriu seu papel pedagógico.

### 6.3 Impacto educativo

O principal resultado do trabalho aparece nas respostas sobre aprendizado:

- **40% afirmaram que vão repensar** o hábito de clicar em links depois da simulação;
- **100% das respostas abertas** citam alguma mudança de comportamento: verificar a origem do link, não clicar em qualquer coisa, desconfiar de mensagens inesperadas;
- Um participante resumiu a experiência dizendo que percebeu que "poderia ser roubado bem fácil" e que vai parar de clicar em links suspeitos.

Vale um ponto de atenção: a resposta "Não devo confiar em ninguém" mostra que a mensagem pode ser levada ao extremo. O ideal não é desconfiar de todos, e sim **verificar antes de agir** — confirmar com o remetente por outro canal e conferir o endereço do link.

### 6.4 Por que as pessoas clicam

A análise das mensagens isca e das respostas permitiu identificar cinco fatores que explicam o comportamento observado:

1. **Confiança no remetente** — mensagens de conhecidos baixam a guarda (40% dos respondentes);
2. **Curiosidade** — "algo sobre você" é difícil de ignorar (40% dos respondentes);
3. **Relevância pessoal** — o cérebro prioriza informações sobre si mesmo;
4. **Reciprocidade** — "alguém me avisando" parece favor, não ameaça;
5. **Falta de verificação** — no celular, a maioria não confere o endereço real antes de tocar no link.

### 6.5 Implicações para a segurança da informação

A experiência reforça a tese de que **a conscientização do usuário é a camada de defesa mais importante** contra engenharia social. Nenhuma solução puramente técnica (antivírus, firewall, autenticação) é suficiente se o usuário clica em links maliciosos por conta própria.

Do ponto de vista do desenvolvimento de sistemas, o trabalho evidencia a importância de:

- Criar interfaces que **avisem** o usuário sobre riscos (como o fez a própria página);
- Implementar **confirmações** antes de ações sensíveis;
- Pensar a segurança **primeiro para o celular**, já que é nele que a maioria dos cliques acontece;
- Promover **educação continuada** dentro das organizações.

### 6.6 Limitações do estudo

- Amostra pequena (≈ 30 destinatários) e restrita ao círculo social dos autores;
- Apenas 5 respostas ao formulário: cada resposta equivale a 20% do total, então os percentuais devem ser lidos com cautela;
- O Short.io conta cliques, não pessoas únicas, então a taxa de cliques é uma estimativa máxima;
- Contexto controlado, diferente de um ataque real;
- Participantes previamente informados sobre o caráter acadêmico da ação, o que pode ter reduzido a naturalidade da reação.

---

## 7. Conclusão

Este trabalho cumpriu seu objetivo: desenvolveu uma simulação educativa de engenharia social tecnicamente sólida, eticamente responsável e pedagogicamente eficaz. A página construída em HTML, CSS e JavaScript conduz o participante por uma jornada emocional controlada — do susto à conscientização — e os dados coletados de forma anônima permitiram analisar o comportamento humano diante de um ataque simulado.

Os resultados mostram que **cerca de 77% dos destinatários clicaram no link** e que **80% dos respondentes não verificaram o endereço antes de clicar**, seja por confiança no remetente, seja por curiosidade. Mesmo quem desconfiou acabou clicando. A experiência mostrou, também, que é possível conscientizar sem prejudicar: o "susto controlado" foi breve, seguido de explicação imediata, e todos os respondentes relataram algum aprendizado.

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

### Anexo A — Página da simulação

A simulação pode ser acessada em:
[https://gabrields02.github.io/simulacao-engenharia-social/](https://gabrields02.github.io/simulacao-engenharia-social/)

### Anexo B — Respostas do Google Forms (planilha anônima)

![Planilha de respostas](img/forms-planilha-respostas.png)
*Figura 11 — Planilha de respostas do formulário (sem identificação dos participantes).*

![Planilha de aprendizado](img/forms-planilha-aprendizado.png)
*Figura 12 — Respostas da pergunta "O que você aprendeu com essa simulação?".*

### Anexo C — Painel do Short.io

Os prints do painel do Short.io estão nas Figuras 1 a 5 (seção 5).

### Anexo D — Código-fonte

O código completo está disponível em:
[https://github.com/GabrielDS02/simulacao-engenharia-social](https://github.com/GabrielDS02/simulacao-engenharia-social)

---

<div align="center">

**⚠️ Pense antes de clicar! ⚠️**

*"A segurança da informação começa com a conscientização do usuário."*

</div>
