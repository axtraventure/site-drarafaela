# Blueprint Visual e Estrutural Multipage — Dra. Rafaela Argones

**Projeto:** Site Institucional Médico — Dra. Rafaela Argones  
**Arquitetura:** Multipage (5 páginas independentes)  
**Referências Analisadas:** `/04-referencia-visual/` (`01-principal.png`, `02.png`, `03.png`, `04.png`, `05.png`)  
**Fontes de Conteúdo e SEO:** `/01-briefing/projeto.yaml`, `/02-arquitetura-seo/arquitetura.md` e `/03-copy/` (`copy-home.md`, `copy-endometriose.md`, `copy-saude-mamaria.md`, `copy-saude-ginecologica-reprodutiva.md`, `segunda-leitura-de-laudos.md`)

---

## 1. Mapeamento das Referências Visuais por Página

| Página | URL | Referência Visual Escolhida | Justificativa Estrutural |
| :--- | :--- | :--- | :--- |
| **01 — Home** | `/` | `01-principal.png` | Referência principal obrigatória; define o sistema editorial de cores, hero sobreposta, cards numerados, blocos institucionais alternados, FAQ em acordeão, bloco de localização e rodapé global. |
| **02 — Endometriose** | `/endometriose/` | `02.png` | Estrutura voltada a páginas clínicas com múltiplos exames detalhados: hero dividida, bloco de sintomas em grade de 2 colunas, cards horizontais amplos (imagem + texto estruturado + lista + CTA), faixa comparativa equilibrada, FAQ e CTA final. |
| **03 — Saúde Mamária** | `/saude-mamaria/` | `04.png` | Combina blocos editoriais alternados (imagem lateral + conteúdo estruturado + CTA) com grade comparativa de 3 colunas (ideal para o comparativo educativo entre mamografia, ultrassom e ressonância), FAQ e CTA final. |
| **04 — Saúde Ginecológica e Reprodutiva** | `/saude-ginecologica-reprodutiva/` | `05.png` | Projetada para páginas com múltiplos eixos clínicos e listas extensas: cards horizontais emoldurados com listas em 2 colunas, bloco específico de atuação clínica e hospitalar em linhas empilhadas, FAQ e CTA final. |
| **05 — Segunda Leitura de Laudos** | `/segunda-leitura-de-laudos/` | `03.png` | Combina blocos editoriais de explicação e passos com grade 2x2 de 4 cards (ideal para as 4 áreas de avaliação com links internos), listas organizadas, FAQ e CTA final. |

---

## 2. Sistema Visual Global (Consistência entre as 5 Páginas)

### 2.1 Paleta de Cores Predominante (Extraída das Referências)
- **Fundo Principal (Alternância de Seções):** Off-White / Creme Claro (`#FAF8F5`) e Branco Puro (`#FFFFFF`) para cards e blocos em destaque, alternando com Bege Areia Suave (`#EFECE6`) entre seções para criar ritmo visual sem linhas divisórias pesadas.
- **Cor de Ação Principal (Botões e CTAs):** Verde Oliva Profundo (`#4A533E`) com texto branco (`#FFFFFF`) e estado hover levemente escurecido (`#3B4331`).
- **Cor de Destaque Institucional (Bordas sutis, marca e detalhes):** Bordô / Vinho Suave (`#6E2E3A`) presente no monograma do logo, marcadores sutis de lista e bordas finas de cartões informativos.
- **Tipografia de Títulos (`H1`, `H2`):** Bordô Escuro / Marrom Editorial (`#4A2C2A`).
- **Tipografia de Subtítulos (`H3`) e Corpo:** Carvão Quente (`#2C2A29`) para `H3` e Cinza Taupe Escuro (`#4A4642`) para parágrafos; Cinza Médio (`#736D66`) para identificações superiores (*eyebrows* com traço horizontal `—`).

### 2.2 Tipografia e Pesos Visuais
- **Títulos Principais (`H1`, `H2` e citações de destaque):** Família **Serifada Editorial** (ex.: estilo *Cormorant Garamond* / *Lora*), peso regular a médio (`400`–`500`), entrelinha confortável (`1.15`–`1.25`), transmitindo sofisticação médica.
- **Subtítulos (`H3`), Corpo, Navegação e Botões:** Família **Sans-Serif Humanista** (ex.: estilo *Plus Jakarta Sans* / *Inter*), peso `400` para textos corridos (`15px`–`16px`, entrelinha `1.65`), peso `500`–`600` para `H3` e botões (`14px`), e `11px`–`12px` em caixa alta com *letter-spacing* ampliado para rótulos superiores (`— IDENTIFICAÇÃO`).

### 2.3 Espaçamento, Cards, Botões e Tratamento de Imagens
- **Espaçamento entre Seções:** `72px` a `96px` de padding vertical no desktop (`48px` a `64px` no mobile), com largura máxima de container entre `1140px` e `1200px` centralizada.
- **Estilo de Cards:** Fundo `#FFFFFF` ou `#FAF8F5`, borda fina sutil (`1px solid #E5DFD7`), cantos levemente arredondados (`6px`–`8px`), sombra difusa muito suave e numeração editorial (`01`, `02`, `03`, `04`) quando aplicável.
- **Estilo de Botões e CTAs:** Formato retangular com cantos suavemente arredondados (`4px`–`6px`), preenchimento sólido `#4A533E` e texto branco centralizado; largura ajustada ao texto no desktop e *full-width* opcional no mobile. Todos os CTAs de atendimento/agendamento apontam para `https://wa.me/5571984214495`.
- **Restrições Visuais:** Sem emojis e sem ícones decorativos (`emojis: false`, `icones_decorativos: false`). Elementos de marcação devem usar apenas numeração tipográfica limpa, traços horizontais finos (`—`) ou marcadores geométricos mínimos.
- **Tratamento de Imagens:** Fotografias reais em tons neutros, quentes e naturais, com cantos arredondados (`8px`), enquadramento limpo (`object-cover`) e contraste suave; *alt text* descritivo obrigatório na implementação.

---

## 3. Componentes Globais Compartilhados

### 3.1 Header (Cabeçalho Global)
- **Estrutura Horizontal (Desktop):**
  - **Esquerda:** Logo oficial (`/assets/img/logo.png`) com link para `/`.
  - **Centro:** Menu de navegação horizontal com os 5 itens oficiais:
    1. `Início` (`/`)
    2. `Endometriose` (`/endometriose/`)
    3. `Saúde Mamária` (`/saude-mamaria/`)
    4. `Saúde Ginecológica e Reprodutiva` (`/saude-ginecologica-reprodutiva/`)
    5. `Segunda Leitura de Laudos` (`/segunda-leitura-de-laudos/`)
    *(Com destaque visual discreto — sublinhado fino ou peso médio — para a página ativa).*
  - **Direita:** Botão CTA sólido verde oliva (`Agende seu exame`) direcionando para `https://wa.me/5571984214495`.
- **Comportamento Sticky:** Fixado no topo durante a rolagem (`sticky`), com fundo translúcido claro (`#FAF8F5` com leve desfoque e borda inferior sutil `#E5DFD7`) para manter legibilidade constante.
- **Comportamento Mobile:** Exibe logo à esquerda e botão de menu acessível (*hamburger*) à direita; ao abrir, apresenta os 5 links verticais e o botão `Agende seu exame` em destaque.
- **Breadcrumb (Apenas nas 4 Páginas Internas):** Posicionado logo acima ou no topo da área de conteúdo da Hero/Seção 01 (`Início > [Nome da Página]`), em tipografia discreta (`12px`–`13px`) com link rastreável para `/`.

### 3.2 Footer (Rodapé Global Compartilhado)
Reutilizado integralmente nas 5 páginas, sobre fundo bege suave (`#EFECE6`), dividido em **5 colunas no desktop** (empilhadas no mobile) + **faixa legal inferior**:
1. **Coluna 1 — Identificação:** Logo, minibiografia institucional (*"Médica radiologista em Salvador, com atuação dedicada ao diagnóstico por imagem da mulher, endometriose, infertilidade feminina, tumores ginecológicos e saúde mamária."*) e registro `CRM-BA 18659 | RQE 10528`.
2. **Coluna 2 — Navegação:**
   - Páginas principais: `Início` (`/`), `Endometriose` (`/endometriose/`), `Saúde Mamária` (`/saude-mamaria/`), `Saúde Ginecológica e Reprodutiva` (`/saude-ginecologica-reprodutiva/`), `Segunda Leitura de Laudos` (`/segunda-leitura-de-laudos/`).
   - Âncoras da Home ativas: `Quem sou` (`/#sobre`), `Áreas de atuação` (`/#areas-de-atuacao`), `Dúvidas frequentes` (`/#faq`), `Onde me encontrar` (`/#onde-me-encontrar`).
   - *Regra:* Links para `/#formacao-e-trajetoria` e `/#avaliacoes` permanecem **ocultos** enquanto essas seções estiverem pendentes/desativadas.
3. **Coluna 3 — Redes Sociais:** Botões/links em estilo *pill* com borda fina (`1px solid`) para `Instagram: @rafaelaargones` (`https://www.instagram.com/rafaelaargones/`) e `LinkedIn: Rafaela Argones` (`https://br.linkedin.com/in/rafaela-argones-23643147`). *(Sem Facebook por ausência de URL oficial).*
4. **Coluna 4 — Contato:** `Alpha Clínica de Imagem`, endereço completo (`Av. Luís Viana Filho, 7416, Ed. Alpha Medical Center, sala 504, Alphaville I, Salvador – BA, CEP 41730-101`), `WhatsApp: (71) 98421-4495` (`https://wa.me/5571984214495`) e horário (`Segunda a sexta-feira, das 8h às 18h. Atendimento mediante agendamento.`).
5. **Coluna 5 — Locais de Atuação:** Lista simples com `Alpha Clínica de Imagem`, `Hospital Aliança Star`, `Hospital Cardiopulmonar`, `Hospital São Rafael`, `Hospital Aeroporto`.
6. **Faixa Inferior Centralizada:** Aviso legal (*"As informações disponibilizadas neste site possuem caráter informativo e não substituem a avaliação médica individualizada."*), direitos autorais (`© 2026 Dra. Rafaela Argones. Todos os direitos reservados.`), menção `Política de Privacidade` (destino futuro `/politica-de-privacidade/` — manter sem link funcional até a criação da página) e crédito `Desenvolvido por Axtra Venture` (link institucional pendente de confirmação — manter como texto sem link até definição).

### 3.3 WhatsApp Flutuante Global
- Botão circular fixo no canto inferior direito em todas as 5 páginas, em verde oliva ou verde institucional discreto, direcionando para `https://wa.me/5571984214495`.

---

## 4. Blueprint Página 01 — Home (`/`)

**Referência Visual:** `01-principal.png`  
**Copy Base:** `03-copy/copy-home.md`

### 4.1 Ordem das Seções (De Cima para Baixo)

1. **Seção 01 — Hero (`#inicio`)**
   - **Tipo:** Hero editorial com cartão sobreposto à esquerda e fotografia de fundo à direita.
   - **Estrutura:** 1 coluna de cartão flutuante (fundo `#FAF8F5`, ~48% da largura à esquerda) sobre imagem profissional da Dra. Rafaela Argones ocupando a metade direita/fundo.
   - **Distribuição:** Rótulo superior (`— Dra. Rafaela Argones`), `H1` (`Radiologia e Diagnóstico por Imagem da Mulher em Salvador`), frase de destaque (`Precisão no olhar. Sensibilidade no cuidado.`), texto descritivo + `CRM-BA 18659 | RQE 10528`, bloco de ações com CTA principal (`Agende seu exame` -> WhatsApp) + CTA secundário (`Conheça minhas áreas de atuação` -> `#areas-de-atuacao`), e indicação de localização (`Alphaville I · Salvador – BA`).

2. **Seção 02 — Quem Sou (`#sobre`)**
   - **Tipo:** Seção mista (texto institucional à esquerda + retrato profissional à direita + destaque centralizado).
   - **Estrutura:** Grade de 2 colunas (60% texto / 40% fotografia vertical com cantos arredondados) sobre fundo `#FAF8F5`, seguida de faixa centralizada inferior.
   - **Distribuição:** Eyebrow `— QUEM SOU`, `H2`, 4 parágrafos + `CRM-BA 18659 | RQE 10528` alinhados à esquerda; retrato da médica à direita; abaixo, mensagem de destaque em serifado centralizada e botão `Agende seu atendimento` (WhatsApp).

3. **Seção 03 — Formação e Trajetória (`#formacao-e-trajetoria`) — [OCULTA / PENDENTE DE VALIDAÇÃO]**
   - **Status:** `PENDENTE DE VALIDAÇÃO MÉDICA` (`publicar_antes_da_validacao: false`). Não renderizar no site publicado até aprovação expressa.
   - **Tipo (quando ativada):** Linha do tempo horizontal em faixa de fundo `#EFECE6`.
   - **Estrutura:** Eyebrow `— FORMAÇÃO E TRAJETÓRIA`, `H2`, texto introdutório, linha horizontal com **8 marcos (`H3`)** alternando acima e abaixo do eixo (`2007` a `Atuação acadêmica`) e mensagem de destaque inferior.

4. **Seção 04 — Áreas de Atuação (`#areas-de-atuacao`)**
   - **Tipo:** Grade de cards numerados com imagem e link interno.
   - **Estrutura:** Fundo `#FAF8F5`, cabeçalho centralizado (`— ÁREAS DE ATUAÇÃO`, `H2`, texto introdutório) + **grade 2x2 com 4 cards** (no mobile, 1 coluna empilhada).
   - **Distribuição por Card:** Imagem temática retangular no topo, numeração editorial (`01` a `04`), `H3` (`Endometriose`, `Saúde mamária`, `Saúde ginecológica e reprodutiva`, `Segunda leitura de laudos`), resumo descritivo e link/botão `Saiba mais` (com identificação acessível específica da área) apontando para `/endometriose/`, `/saude-mamaria/`, `/saude-ginecologica-reprodutiva/` e `/segunda-leitura-de-laudos/`.

5. **Seção 05 — Meu Compromisso com Você (`#diferenciais`)**
   - **Tipo:** Grade de diferenciais estruturados.
   - **Estrutura:** Fundo `#EFECE6`, cabeçalho centralizado (`— MEU COMPROMISSO COM VOCÊ`, `H2`, texto introdutório) + **grade de 2 colunas x 3 linhas com 6 blocos** (nota: o item `05 — Formação nacional e internacional` permanece oculto até validação da formação pela médica, ajustando a grade para 5 itens ativos ou mantendo simetria visual limpa).
   - **Distribuição:** Cada item exibe numeração (`01`–`06`), `H3` e parágrafo curto; ao final, frase de destaque centralizada em serifado (`Por trás de cada imagem existe uma mulher...`).

6. **Seção 06 — Atuação Clínica e Hospitalar (`#locais-de-atendimento`)**
   - **Tipo:** Bloco institucional de atuação local e hospitalar.
   - **Estrutura:** Fundo `#FAF8F5`, cabeçalho centralizado (`— ATUAÇÃO CLÍNICA E HOSPITALAR`, `H2`, texto introdutório) + **2 blocos complementares** (destaque para `Alpha Clínica de Imagem` em Alphaville I + bloco `Atuação hospitalar em ressonância magnética` listando os 4 hospitais: `Hospital Aliança Star`, `Hospital Cardiopulmonar`, `Hospital São Rafael`, `Hospital Aeroporto`), texto de orientação sobre disponibilidade e botão centralizado `Informações e agendamento` (WhatsApp).

7. **Seção 07 — Muito Além do Diagnóstico (`#proposito`)**
   - **Tipo:** Faixa editorial de propósito e citação médica.
   - **Estrutura:** Fundo `#EFECE6` ou cartão editorial centralizado em `#FFFFFF` com fotografia menor ou assinatura visual limpa.
   - **Distribuição:** Eyebrow `— MUITO ALÉM DO DIAGNÓSTICO`, `H2`, 2 parágrafos reflexivos e bloco de destaque com as 3 frases curtas (*"Ciência para investigar. Sensibilidade para compreender. Cuidado para acolher."*) e assinatura `Dra. Rafaela Argones`.

8. **Seção 08 — Experiências e Confiança (`#avaliacoes`) — [SEÇÃO DESATIVADA]**
   - **Status:** `SEÇÃO DESATIVADA` (`exibir_secao: false`). Não renderizar na interface nem na navegação até existirem avaliações reais autorizadas.

9. **Seção 09 — Dúvidas Frequentes (`#faq`)**
   - **Tipo:** Lista em acordeão (*accordion*) acessível.
   - **Estrutura:** Fundo `#EFECE6`, cabeçalho centralizado (`— DÚVIDAS FREQUENTES`, `H2`) + coluna única centralizada (`max-width: 780px`) contendo **7 itens de acordeão (`H3`)** em cartões brancos (`#FFFFFF`) empilhados com espaçamento uniforme (`12px`) e links internos contextuais nas respostas conforme `copy-home.md`.

10. **Seção 10 — Onde Me Encontrar (`#onde-me-encontrar`)**
    - **Tipo:** Seção mista de localização (dados estruturados à esquerda + área de mapa à direita).
    - **Estrutura:** Fundo `#FAF8F5`, grade de 2 colunas (50% / 50%).
    - **Distribuição:** À esquerda: `— ONDE ME ENCONTRAR`, `H2`, texto, `H3: Alpha Clínica de Imagem`, endereço completo, horário, telefone `(71) 98421-4495` e botão `Agende seu atendimento` (WhatsApp) — botão `Como chegar` permanece oculto até fornecimento do link oficial do Google Maps. À direita: espaço reservado para o iframe oficial do Google Maps (quando fornecido).

11. **Seção 11 — CTA Final (`#contato`)**
    - **Tipo:** Faixa de encerramento e conversão centralizada.
    - **Estrutura:** Fundo `#EFECE6` com textura visual sutil e conteúdo centralizado (`max-width: 720px`).
    - **Distribuição:** Eyebrow `— UM OLHAR DEDICADO À SUA SAÚDE`, `H2`, parágrafo, frase de destaque e botão `Agende seu atendimento` (WhatsApp).

12. **Seção 12 — Rodapé Global (`<footer>`)**
    - Conforme especificação da Seção 3.2.

---

## 5. Blueprint Página 02 — Endometriose (`/endometriose/`)

**Referência Visual:** `02.png`  
**Copy Base:** `03-copy/copy-endometriose.md`

### 5.1 Ordem das Seções (De Cima para Baixo)

1. **Seção 01 — Hero (`#hero-endometriose`)**
   - **Tipo:** Hero dividida com breadcrumb, cartão de conteúdo à esquerda e imagem à direita.
   - **Estrutura:** Breadcrumb discreto (`Início > Endometriose`) + cartão `#FAF8F5` sobre imagem clínica/acolhedora à direita.
   - **Distribuição:** Eyebrow `— ENDOMETRIOSE`, `H1` (`Ultrassom e Ressonância Magnética para Endometriose em Salvador`), 2 parágrafos introdutórios (sem repetir CRM/RQE) e botão `Agende seu exame` (WhatsApp).

2. **Seção 02 — Entenda a Endometriose (`#investigacao-endometriose`)**
   - **Tipo:** Texto explicativo + lista de sintomas em grade de 2 colunas.
   - **Estrutura:** Fundo `#FAF8F5`, bloco superior com `— ENTENDA A ENDOMETRIOSE`, `H2`, 2 parágrafos explicativos (com possível imagem ilustrativa lateral conforme `02.png`), seguido de `H3: Sintomas que merecem atenção` com **6 itens distribuídos em grade 2x3** (cartões/caixas sutis com borda `#E5DFD7` sem ícones decorativos) e parágrafo final de fechamento.

3. **Seção 03 — Ultrassom para Pesquisa de Endometriose (`#ultrassom-mapeamento-endometriose`)**
   - **Tipo:** Card horizontal amplo emoldurado (imagem + conteúdo estruturado + CTA).
   - **Estrutura:** Fundo `#EFECE6` envolvendo cartão branco (`#FFFFFF`, borda sutil, padding generoso) dividido em 2 colunas internas (35% imagem à esquerda / 65% conteúdo à direita).
   - **Distribuição:** Eyebrow `— INVESTIGAÇÃO ESPECIALIZADA`, `H2`, 2 parágrafos, `H3: O que pode ser avaliado durante o exame?` (lista com 6 itens), `H3: Ultrassom para endometriose com preparo intestinal` (parágrafo + fechamento) e botão `Agende seu ultrassom` (WhatsApp).

4. **Seção 04 — Ressonância Magnética (`#ressonancia-magnetica-endometriose`)**
   - **Tipo:** Card horizontal amplo emoldurado (continuação do padrão visual da Seção 03).
   - **Estrutura:** Cartão branco (`#FFFFFF`) em 2 colunas (35% imagem à esquerda / 65% conteúdo à direita) sobre fundo `#EFECE6` ou `#FAF8F5` alternado.
   - **Distribuição:** Eyebrow `— DIAGNÓSTICO POR IMAGEM`, `H2`, 2 parágrafos, `H3: O que a ressonância magnética pode avaliar?` (6 itens), `H3: A importância do protocolo direcionado à endometriose` (2 parágrafos), `H3: Onde realizar a ressonância magnética em Salvador?` (lista dos 4 hospitais + aviso de confirmação) e botão `Agende sua ressonância` (WhatsApp).

5. **Seção 05 — Exames Complementares (`#exames-complementares`)**
   - **Tipo:** Blocos comparativos lado a lado (2 colunas equilibradas).
   - **Estrutura:** Fundo `#FAF8F5`, cabeçalho centralizado (`— EXAMES COMPLEMENTARES`, `H2`, parágrafo introdutório) + **2 cartões paralelos de mesma altura** (`H3: Ultrassonografia` com 5 itens vs. `H3: Ressonância magnética` com 5 itens), sem estabelecer superioridade visual entre eles, seguidos da mensagem de destaque e parágrafo complementar centralizados.

6. **Seção 06 — Avaliação Especializada (`#avaliacao-especializada`)**
   - **Tipo:** Faixa editorial institucional com lista de princípios e CTA.
   - **Estrutura:** Fundo `#EFECE6`, bloco centralizado ou em 2 colunas equilibradas (`— UM OLHAR ALÉM DAS IMAGENS`, `H2`, 3 parágrafos), `H3: O que orienta minha atuação` (5 itens em lista limpa), mensagem de destaque e botão `Agende seu exame` (WhatsApp).

7. **Seção 07 — Perguntas Frequentes (`#faq-endometriose`)**
   - **Tipo:** Acordeão acessível + chamada complementar.
   - **Estrutura:** Fundo `#FAF8F5`, cabeçalho centralizado (`— PERGUNTAS FREQUENTES`, `H2`, texto) + **7 perguntas e respostas (`H3`)** empilhadas em cartões brancos (`max-width: 780px`), preservando o link interno de *"saúde reprodutiva"* (6ª resposta) para `/saude-ginecologica-reprodutiva/` e o link do WhatsApp `(71) 98421-4495` (7ª resposta), finalizando com mensagem complementar e botão `Entre em contato`.

8. **Seção 08 — CTA Final (`#agendamento-endometriose`)**
   - **Tipo:** Faixa de conversão centralizada.
   - **Estrutura:** Fundo `#EFECE6` (`— CUIDADO, CIÊNCIA E ACOLHIMENTO`, `H2`, texto, destaque, botão `Agende seu exame` -> WhatsApp e linha final `Atendimento mediante agendamento em Salvador – BA.`).
   - **Rodapé:** Rodapé Global (Seção 3.2).

---

## 6. Blueprint Página 03 — Saúde Mamária (`/saude-mamaria/`)

**Referência Visual:** `04.png`  
**Copy Base:** `03-copy/copy-saude-mamaria.md`

### 6.1 Ordem das Seções (De Cima para Baixo)

1. **Seção 01 — Hero (`#hero-saude-mamaria`)**
   - **Tipo:** Hero dividida com breadcrumb, cartão de conteúdo à esquerda e fotografia à direita.
   - **Estrutura:** Breadcrumb (`Início > Saúde Mamária`) + cartão `#FAF8F5` à esquerda sobre fotografia acolhedora à direita.
   - **Distribuição:** Eyebrow `— SAÚDE MAMÁRIA`, `H1` (`Ultrassom de Mama e Ressonância Magnética das Mamas em Salvador`), 2 parágrafos (sem repetir CRM/RQE) e botão `Agende seu exame` (WhatsApp).

2. **Seção 02 — Atenção à Saúde das Mamas (`#investigacao-alteracoes-mamarias`)**
   - **Tipo:** Bloco editorial explicativo + lista de sinais de atenção.
   - **Estrutura:** Fundo `#FAF8F5`, introdução (`— ATENÇÃO À SAÚDE DAS MAMAS`, `H2`, 2 parágrafos) + `H3: Alterações que merecem atenção` com **7 itens organizados em grade limpa de 2 colunas** (cartões sutis em `#FFFFFF` com borda `#E5DFD7`) e parágrafo de orientação clínica abaixo.

3. **Seção 03 — Ultrassonografia Mamária (`#ultrassom-de-mama`)**
   - **Tipo:** Bloco editorial alternado (imagem à esquerda + texto e lista à direita).
   - **Estrutura:** Fundo `#EFECE6`, cartão/container amplo com 2 colunas (35% imagem / 65% conteúdo).
   - **Distribuição:** Eyebrow `— ULTRASSONOGRAFIA MAMÁRIA`, `H2`, 2 parágrafos, `H3: O que pode ser avaliado pelo ultrassom de mama?` (6 itens), `H3: Como é realizado o ultrassom de mama?` (2 parágrafos) e botão `Agende seu ultrassom de mama` (WhatsApp).

4. **Seção 04 — Ressonância Magnética das Mamas (`#ressonancia-magnetica-das-mamas`)**
   - **Tipo:** Bloco editorial alternado (conteúdo à esquerda + imagem à direita, ou cartão emoldurado em `#FAF8F5`).
   - **Estrutura:** Fundo `#FAF8F5`, 2 colunas equilibradas preservando o ritmo alternado da referência `04.png`.
   - **Distribuição:** Eyebrow `— AVALIAÇÃO COMPLEMENTAR POR IMAGEM`, `H2`, 2 parágrafos, `H3: Quando a ressonância magnética das mamas pode ser indicada?` (6 itens), `H3: Ressonância magnética das mamas com contraste` (2 parágrafos), `H3: Onde realizar a ressonância magnética das mamas em Salvador?` (lista dos 4 hospitais + aviso de confirmação) e botão `Agende sua ressonância de mamas` (WhatsApp).

5. **Seção 05 — Conheça os Exames (`#comparativo-exames-mamarios`)**
   - **Tipo:** Grade comparativa de **3 cards em 3 colunas** (no desktop; 1 coluna no mobile).
   - **Estrutura:** Fundo `#EFECE6`, cabeçalho centralizado (`— CONHEÇA OS EXAMES`, `H2`, texto introdutório) + **3 cards brancos (`#FFFFFF`) de altura uniforme**:
     - `H3: 01 — Mamografia` (3 itens — mantida exclusivamente como conteúdo educativo e comparativo)
     - `H3: 02 — Ultrassonografia mamária` (3 itens)
     - `H3: 03 — Ressonância magnética` (3 itens)
   - **Fechamento:** Mensagem de destaque e texto complementar centralizados abaixo dos 3 cards.

6. **Seção 06 — Avaliação Especializada (`#avaliacao-especializada-mamaria`)**
   - **Tipo:** Bloco editorial com retrato/imagem lateral e lista de princípios.
   - **Estrutura:** Fundo `#FAF8F5`, 2 colunas (imagem à esquerda + cartão/texto à direita conforme bloco de autoridade da referência `04.png`).
   - **Distribuição:** Eyebrow `— UM OLHAR ALÉM DAS IMAGENS`, `H2`, 3 parágrafos, `H3: O que orienta minha atuação` (6 itens), mensagem de destaque e botão `Agende seu atendimento` (WhatsApp).

7. **Seção 07 — Perguntas Frequentes (`#faq-saude-mamaria`)**
   - **Tipo:** Acordeão acessível.
   - **Estrutura:** Fundo `#EFECE6`, cabeçalho centralizado (`— PERGUNTAS FREQUENTES`, `H2`, texto) + **7 perguntas e respostas (`H3`)** em cartões brancos empilhados (`max-width: 780px`), número de WhatsApp clicável na 7ª resposta, mensagem complementar e botão `Entre em contato` (WhatsApp).

8. **Seção 08 — CTA Final (`#agendamento-saude-mamaria`)**
   - **Tipo:** Faixa de encerramento centralizada.
   - **Estrutura:** Fundo `#FAF8F5` ou `#EFECE6` com contraste suave (`— CIÊNCIA, PRECISÃO E SENSIBILIDADE`, `H2`, texto, destaque, botão `Agende seu exame` -> WhatsApp e linha `Atendimento mediante agendamento em Salvador – BA.`).
   - **Rodapé:** Rodapé Global (Seção 3.2).

---

## 7. Blueprint Página 04 — Saúde Ginecológica e Reprodutiva (`/saude-ginecologica-reprodutiva/`)

**Referência Visual:** `05.png`  
**Copy Base:** `03-copy/copy-saude-ginecologica-reprodutiva.md`

### 7.1 Ordem das Seções (De Cima para Baixo)

1. **Seção 01 — Hero (`#hero-saude-ginecologica-reprodutiva`)**
   - **Tipo:** Hero dividida com breadcrumb, cartão de conteúdo à esquerda e imagem à direita.
   - **Estrutura:** Breadcrumb (`Início > Saúde Ginecológica e Reprodutiva`) + cartão `#FAF8F5` sobre fotografia acolhedora à direita.
   - **Distribuição:** Eyebrow `— SAÚDE GINECOLÓGICA E REPRODUTIVA`, `H1` (`Exames de Imagem para Infertilidade Feminina e Alterações Ginecológicas em Salvador`), 2 parágrafos (sem repetir CRM/RQE) e botão `Agende seu exame` (WhatsApp).

2. **Seção 02 — Compreendendo a Saúde Feminina (`#investigacao-alteracoes-ginecologicas`)**
   - **Tipo:** Card horizontal emoldurado com imagem lateral e lista em 2 colunas.
   - **Estrutura:** Fundo `#FAF8F5`, bloco com `— COMPREENDENDO A SAÚDE FEMININA`, `H2`, 2 parágrafos + `H3: Situações que merecem avaliação médica` com **7 itens em caixas limpas de 2 colunas** (padrão da referência `05.png`) e parágrafo de encerramento.

3. **Seção 03 — Investigação da Infertilidade Feminina (`#investigacao-infertilidade-feminina`)**
   - **Tipo:** Card horizontal amplo emoldurado (imagem à esquerda + texto, grade de itens e CTA à direita).
   - **Estrutura:** Fundo `#EFECE6` com cartão interno (`#FFFFFF` / `#FAF8F5`, borda fina).
   - **Distribuição:** Eyebrow `— SAÚDE REPRODUTIVA`, `H2`, 2 parágrafos, `H3: O que pode ser investigado por meio dos exames de imagem?` (7 itens em grade de 2 colunas, preservando o link da palavra *"endometriose"* para `/endometriose/`), `H3: O papel do ultrassom e da ressonância magnética na investigação da infertilidade` (2 parágrafos) e botão `Agende seu exame` (WhatsApp).

4. **Seção 04 — Histerorressonância (`#histerorressonancia`)**
   - **Tipo:** Card horizontal amplo emoldurado (imagem à direita ou à esquerda + conteúdo + bloco comparativo educativo + CTA).
   - **Estrutura:** Fundo `#FAF8F5` com bloco destacado (`#FFFFFF`, borda sutil).
   - **Distribuição:** Eyebrow `— INVESTIGAÇÃO DA SAÚDE REPRODUTIVA`, `H2`, 2 parágrafos, `H3: O que a histerorressonância pode avaliar?` (5 itens em grade de 2 colunas), `H3: Qual a diferença entre histerorressonância e histerossalpingografia?` (2 parágrafos — mantendo histerossalpingografia apenas como conteúdo educativo/comparativo), `H3: Como agendar a histerorressonância em Salvador?` (parágrafo com orientação de confirmação hospitalar) e botão `Informações e agendamento` (WhatsApp).

5. **Seção 05 — Avaliação de Tumores Ginecológicos (`#avaliacao-tumores-ginecologicos`)**
   - **Tipo:** Card horizontal amplo emoldurado (padrão de bloco detalhado da referência `05.png`).
   - **Estrutura:** Fundo `#EFECE6` com cartão interno `#FFFFFF`.
   - **Distribuição:** Eyebrow `— DIAGNÓSTICO POR IMAGEM GINECOLÓGICO`, `H2`, 2 parágrafos, `H3: Principais condições avaliadas` (7 itens em grade de 2 colunas), `H3: A importância da ressonância magnética na avaliação de tumores ginecológicos` (3 parágrafos) e botão `Agende seu atendimento` (WhatsApp).

6. **Seção 06 — Avaliação Especializada e Locais de Atuação (`#avaliacao-especializada-ginecologica`)**
   - **Tipo:** Bloco institucional + seção de locais em linhas empilhadas (padrão da parte inferior de `05.png`).
   - **Estrutura:** Fundo `#FAF8F5`, dividido em duas sub-partes visuais claras:
     - **Parte A (Abordagem):** `— CIÊNCIA, SENSIBILIDADE E ACOLHIMENTO`, `H2`, 3 parágrafos, `H3: O que orienta minha atuação` (6 itens em grade de 2 colunas) e mensagem de destaque.
     - **Parte B (Locais de Atuação):** `H3: Onde realizar seus exames em Salvador?`, bloco destacado para `H3: Alpha Clínica de Imagem` (endereço completo em Alphaville I) e bloco separado `H3: Atuação hospitalar em ressonância magnética` com os **4 hospitais em linhas empilhadas** (`Hospital Aliança Star`, `Hospital Cardiopulmonar`, `Hospital São Rafael`, `Hospital Aeroporto`), aviso de confirmação e botão `Informações e agendamento` (WhatsApp).

7. **Seção 07 — Perguntas Frequentes (`#faq-saude-ginecologica-reprodutiva`)**
   - **Tipo:** Acordeão acessível.
   - **Estrutura:** Fundo `#EFECE6`, cabeçalho centralizado (`— PERGUNTAS FREQUENTES`, `H2`, texto) + **7 perguntas e respostas (`H3`)** em cartões brancos empilhados (`max-width: 780px`), preservando o link de *"endometriose"* (5ª resposta) para `/endometriose/` e o link do WhatsApp `(71) 98421-4495` (7ª resposta), mensagem complementar e botão `Entre em contato` (WhatsApp).

8. **Seção 08 — CTA Final (`#agendamento-saude-ginecologica-reprodutiva`)**
   - **Tipo:** Faixa de encerramento centralizada.
   - **Estrutura:** Fundo `#FAF8F5` (`— RESPEITO À SUA HISTÓRIA`, `H2`, texto, destaque, botão `Agende seu atendimento` -> WhatsApp e linha `Atendimento mediante agendamento em Salvador – BA.`).
   - **Rodapé:** Rodapé Global (Seção 3.2).

---

## 8. Blueprint Página 05 — Segunda Leitura de Laudos (`/segunda-leitura-de-laudos/`)

**Referência Visual:** `03.png`  
**Copy Base:** `03-copy/segunda-leitura-de-laudos.md`

### 8.1 Ordem das Seções (De Cima para Baixo)

1. **Seção 01 — Hero (`#inicio`)**
   - **Tipo:** Hero dividida com breadcrumb, cartão de conteúdo à esquerda e imagem à direita.
   - **Estrutura:** Breadcrumb (`Início > Segunda Leitura de Laudos`) + cartão `#FAF8F5` à esquerda sobre imagem à direita.
   - **Distribuição:** Eyebrow `— SEGUNDA LEITURA DE LAUDOS`, `H1` (`Segunda Opinião em Radiologia e Revisão de Laudos em Salvador`), 2 parágrafos (sem repetir CRM/RQE) e botão `Solicite sua avaliação` (WhatsApp).

2. **Seção 02 — O Que É a Segunda Leitura (`#segunda-leitura`)**
   - **Tipo:** Bloco editorial emoldurado com imagem lateral e texto explicativo.
   - **Estrutura:** Fundo `#FAF8F5`, cartão/container em 2 colunas (imagem à esquerda + texto à direita, seguindo os blocos centrais de `03.png`).
   - **Distribuição:** Eyebrow `— UMA AVALIAÇÃO COMPLEMENTAR`, `H2`, 3 parágrafos e frase de destaque em negrito/serifado (*"Uma nova perspectiva sobre as imagens, considerando a história e as necessidades de cada mulher."*).

3. **Seção 03 — Indicações (`#indicacoes`)**
   - **Tipo:** Seção de texto + lista estruturada de indicações.
   - **Estrutura:** Fundo `#EFECE6`, bloco centralizado ou em 2 colunas (`— COMPREENDENDO SEUS EXAMES`, `H2`, parágrafo introdutório) + `H3: Situações em que a reavaliação pode contribuir` com **7 itens em linhas empilhadas ou grade de 2 colunas** (caixas brancas `#FFFFFF` com borda sutil) e parágrafo ético de fechamento.

4. **Seção 04 — Áreas de Avaliação (`#areas-de-avaliacao`)**
   - **Tipo:** Grade **2x2 com 4 cards** (padrão principal da referência `03.png`) + bloco informativo complementar + CTA.
   - **Estrutura:** Fundo `#FAF8F5`, cabeçalho centralizado (`— RADIOLOGIA DA MULHER`, `H2`, texto introdutório) + **grade 2x2 de cards brancos (`#FFFFFF`)**:
     - `H3: 01 — Endometriose` (link para `/endometriose/`)
     - `H3: 02 — Saúde mamária` (link para `/saude-mamaria/`)
     - `H3: 03 — Infertilidade feminina` (link para `/saude-ginecologica-reprodutiva/`)
     - `H3: 04 — Tumores ginecológicos` (link para `/saude-ginecologica-reprodutiva/`)
   - **Sub-bloco Inferior:** `H3: Quais exames podem ser reavaliados?` (2 parágrafos diferenciando ressonância magnética e ultrassonografia) + botão centralizado `Consulte a possibilidade de revisão do seu exame` (WhatsApp).

5. **Seção 05 — Como Funciona (`#como-funciona`)**
   - **Tipo:** Fluxo em 4 etapas numeradas + lista de documentos necessários + CTA.
   - **Estrutura:** Fundo `#EFECE6`, cabeçalho (`— ETAPAS DO ATENDIMENTO`, `H2`, texto) + **grade de 4 cards/passos horizontais ou 2x2** (`01 — Entre em contato`, `02 — Organize seus exames anteriores`, `03 — Avaliação especializada das imagens`, `04 — Segunda opinião médica`), seguido de bloco destacado `H3: Quais documentos devo apresentar?` (5 itens + observação sobre imagens originais DICOM) e botão `Solicite orientações para sua avaliação` (WhatsApp).

6. **Seção 06 — Abordagem Profissional (`#abordagem`)**
   - **Tipo:** Bloco editorial com imagem lateral, lista de princípios e CTA.
   - **Estrutura:** Fundo `#FAF8F5`, 2 colunas (imagem à esquerda + conteúdo à direita, padrão de `03.png`).
   - **Distribuição:** Eyebrow `— UM OLHAR ALÉM DAS IMAGENS`, `H2`, 3 parágrafos, `H3: O que orienta minha avaliação` (6 itens), frase de destaque e botão `Agende sua avaliação` (WhatsApp).

7. **Seção 07 — FAQ (`#faq`)**
   - **Tipo:** Acordeão acessível.
   - **Estrutura:** Fundo `#EFECE6`, cabeçalho centralizado (`— PERGUNTAS FREQUENTES`, `H2`, texto) + **7 perguntas e respostas (`H3`)** em cartões brancos empilhados (`max-width: 780px`), número de WhatsApp clicável na 7ª resposta, pergunta complementar e botão `Entre em contato` (WhatsApp).

8. **Seção 08 — CTA Final (`#contato`)**
   - **Tipo:** Faixa de encerramento centralizada.
   - **Estrutura:** Fundo `#FAF8F5` (`— CONHECIMENTO, PRECISÃO E ACOLHIMENTO`, `H2`, texto, frase de destaque, botão `Solicite sua avaliação` -> WhatsApp e linha `Atendimento mediante agendamento em Salvador – BA.`).
   - **Rodapé:** Rodapé Global (Seção 3.2).
