# Arquitetura SEO Estratégica Multipage — Dra. Rafaela Argones

**Projeto:** Site Institucional Médico — Dra. Rafaela Argones  
**Especialidade:** Radiologia e Diagnóstico por Imagem (Diagnóstico por Imagem da Mulher)  
**Identificação Profissional:** CRM-BA 18659 | RQE 10528  
**Praça Principal:** Salvador – BA (Alphaville I, Região Metropolitana e Bahia)  
**Fonte Base:** `/01-briefing/projeto.yaml`  
**Canal Oficial de Conversão:** WhatsApp (`https://wa.me/5571984214495`)  
**Domínio Oficial:** `[DOMINIO_OFICIAL]` *(pendente de definição)*

---

## 1. Contexto do Projeto e Diagnóstico de Pendências Documentais

Este documento define a arquitetura estratégica de **SEO Local, SEO Semântico, GEO, AEO, E-E-A-T, SEO Técnico e Conversão Ética** para o site multipage da **Dra. Rafaela Argones**, estruturado em **cinco páginas independentes**, acessíveis por URLs próprias e interligadas por navegação global e links internos contextualizados:

1. **Home** — `/` (`index.html`)
2. **Endometriose** — `/endometriose/` (`endometriose/index.html`)
3. **Saúde Mamária** — `/saude-mamaria/` (`saude-mamaria/index.html`)
4. **Saúde Ginecológica e Reprodutiva** — `/saude-ginecologica-reprodutiva/` (`saude-ginecologica-reprodutiva/index.html`)
5. **Segunda Leitura de Laudos** — `/segunda-leitura-de-laudos/` (`segunda-leitura-de-laudos/index.html`)

### Sinalização de Pendências Encontradas no Repositório e no Briefing

Antes da execução das próximas etapas (copy, blueprint e build), registram-se as seguintes pendências identificadas diretamente em `/01-briefing/projeto.yaml` e na verificação do diretório do projeto:

- **Documentos de textos aprovados ausentes no repositório (`/03-copy/` vazio):** Embora `materiais_disponiveis` em `projeto.yaml` indique `textos_institucionais: true` e `textos_paginas_internas: true`, nenhum arquivo de texto aprovado está disponível na pasta `/03-copy/` até o momento, alinhado à pendência *"Consolidar os textos finais das cinco páginas"*. Portanto, a ordem detalhada de seções internas e eventuais FAQs das páginas internas são apresentadas como **estrutura preliminar condicionada aos textos aprovados**, sem invenção de conteúdo.
- **Assets do cliente ausentes no repositório (`/06-assets-cliente/` vazio):** Logo (`/assets/img/logo.png`) e fotos profissionais ainda não constam na pasta de assets.
- **Formação profissional não validada (`publicar_antes_da_validacao: false`):** Os oito itens listados em `formacao_profissional.curriculo` possuem status *"Pendente de validação pela médica"* e **não devem ser publicados** até aprovação expressa.
- **Conteúdos médicos e locais de realização de exames:** Pendente validação médica dos conteúdos e confirmação de quais exames e protocolos são realizados na clínica e em cada hospital parceiro.
- **Identidade visual, domínio, mapa e avaliações:** Paleta de cores (`primaria`, `secundaria`, `fundo`, `texto`), `dominio`, `hospedagem`, `google_maps_iframe`, URL do `facebook` (atualmente vazia) e avaliações do Google (`possui_avaliacoes_google: false`, `exibir_secao: false`) permanecem pendentes.

---

## 2. Diretrizes Obrigatórias de Governança e Conformidade Médica

Toda a arquitetura SEO respeita integralmente as premissas do briefing e as normas aplicáveis à publicidade médica (contexto YMYL):

- Preservar integralmente textos aprovados e ordem das seções quando consolidados em `/03-copy/`.
- Não criar páginas adicionais de serviços além das 5 páginas definidas.
- Não utilizar promessas de resultados médicos, apelos comerciais agressivos ou gatilhos artificiais de urgência.
- Não publicar formação acadêmica/profissional antes da validação pela médica (`publicar_antes_da_validacao: false`).
- Não criar seções de depoimentos ou avaliações de pacientes (`exibir_secao: false`).
- Diferenciar claramente o atendimento clínico na **Alpha Clínica de Imagem** da atuação em **Ressonância Magnética** nos hospitais **Aliança Star, Cardiopulmonar, São Rafael e Aeroporto**, sem afirmar que todos os exames são realizados em todos os hospitais.
- Não repetir CRM/RQE nas heroes das páginas internas (`repetir_crm_rqe_nas_heroes_internas: false`), mantendo a identificação médica (`CRM-BA 18659 | RQE 10528`) na hero da Home e no rodapé global (`manter_identificacao_medica_no_rodape: true`).
- Direcionar todos os CTAs de agendamento e contato para o WhatsApp oficial (`https://wa.me/5571984214495`), sem formulários.

---

## 3. Estratégia Global de Palavras-Chave

> **Nota Metodológica:** Não existem dados quantitativos de volume de pesquisa provenientes de ferramentas de palavras-chave no briefing. Todas as prioridades e agrupamentos abaixo representam **recomendações estratégicas não validadas por volume**, baseadas no posicionamento clínico e geográfico do projeto.

### 3.1 Palavra-Chave Principal do Site

- **`Radiologista em Salvador`** *(concentrada na Home `/` para consolidar a autoridade profissional e o posicionamento geográfico central do domínio).*

### 3.2 Palavras-Chave Secundárias Estratégicas (14 termos do briefing + derivações de núcleo)

| Prioridade Estratégica | Palavra-Chave Secundária | Categoria Temática | Página de Destino |
| :--- | :--- | :--- | :--- |
| Alta | Radiologia da Mulher em Salvador | Autoridade Institucional | Home (`/`) |
| Alta | Diagnóstico por Imagem da Mulher | Autoridade Institucional | Home (`/`) |
| Alta | Radiologista em Alphaville Salvador | SEO Local Hiperlocalizado | Home (`/`) |
| Alta | Exames para Endometriose em Salvador | Endometriose | Endometriose (`/endometriose/`) |
| Alta | Radiologista especialista em Endometriose | Endometriose | Endometriose (`/endometriose/`) |
| Alta | Ultrassom para Endometriose em Salvador | Endometriose | Endometriose (`/endometriose/`) |
| Alta | Mapeamento de Endometriose em Salvador | Endometriose | Endometriose (`/endometriose/`) |
| Média-Alta | Ressonância Magnética para Endometriose | Endometriose | Endometriose (`/endometriose/`) |
| Alta | Exames de Imagem das Mamas em Salvador | Saúde Mamária | Saúde Mamária (`/saude-mamaria/`) |
| Alta | Ultrassom de Mama em Salvador | Saúde Mamária | Saúde Mamária (`/saude-mamaria/`) |
| Média-Alta | Ressonância Magnética das Mamas em Salvador | Saúde Mamária | Saúde Mamária (`/saude-mamaria/`) |
| Alta | Diagnóstico por Imagem Ginecológica em Salvador | Saúde Ginecológica e Reprodutiva | Saúde Ginecológica e Reprodutiva (`/saude-ginecologica-reprodutiva/`) |
| Média-Alta | Diagnóstico por Imagem da Infertilidade Feminina | Infertilidade Feminina | Saúde Ginecológica e Reprodutiva (`/saude-ginecologica-reprodutiva/`) |
| Média-Alta | Histerorressonância em Salvador | Infertilidade / Pelve | Saúde Ginecológica e Reprodutiva (`/saude-ginecologica-reprodutiva/`) |
| Média | Diagnóstico por Imagem de Tumores Ginecológicos | Oncologia Ginecológica | Saúde Ginecológica e Reprodutiva (`/saude-ginecologica-reprodutiva/`) |
| Alta | Segunda Leitura de Laudos | Segunda Opinião | Segunda Leitura de Laudos (`/segunda-leitura-de-laudos/`) |
| Alta | Segunda Opinião em Exames de Imagem | Segunda Opinião | Segunda Leitura de Laudos (`/segunda-leitura-de-laudos/`) |

### 3.3 Variações Semânticas, Long Tails e Termos de Localização

#### Variações Semânticas (Entidades e Sinônimos Clínicos)
- Médica radiologista em Salvador; médica especialista em diagnóstico por imagem; radiologia feminina; imagem da saúde da mulher; ultrassonografia para pesquisa e mapeamento de endometriose; ressonância magnética de pelve para endometriose; ultrassonografia mamária; ressonância magnética mamária; investigação por imagem da fertilidade feminina; ressonância magnética ginecológica; revisão de exames de imagem; avaliação complementar de laudos.

#### Long Tails Relevantes (Não validadas por volume)
- `onde fazer ultrassom para pesquisa de endometriose em Salvador`
- `médica radiologista especialista em saúde da mulher em Salvador`
- `ultrassom com mapeamento de endometriose em Alphaville Salvador`
- `ressonância magnética de pelve para endometriose em Salvador`
- `exame de histerorressonância em Salvador`
- `avaliação por imagem para infertilidade feminina em Salvador`
- `segunda opinião em ressonância magnética ginecológica`
- `revisão especializada de laudo de exame de imagem da mulher`
- `ultrassom de mama com atendimento acolhedor em Salvador`

#### Termos Relacionados à Localização
- **Primários:** `Salvador`, `Salvador BA`, `Alphaville I`, `Alphaville Salvador`.
- **Estruturais / Referência:** `Alpha Medical Center`, `Alpha Clínica de Imagem`, `Avenida Luís Viana Filho`.
- **Abrangência Contextualizada:** `Região Metropolitana de Salvador`, `Bahia`.
- **Atuação Hospitalar (restrita à Ressonância Magnética):** `Hospital Aliança Star`, `Hospital Cardiopulmonar`, `Hospital São Rafael`, `Hospital Aeroporto`.

### 3.4 Classificação por Intenção de Busca e Distribuição

| Intenção de Busca | Exemplos de Termos | Página(s) Responsável(is) |
| :--- | :--- | :--- |
| **Comercial Local / Navegacional Profissional** | `Radiologista em Salvador`, `Dra. Rafaela Argones`, `Radiologista em Alphaville Salvador` | Home (`/`) |
| **Investigação Diagnóstica Especializada** | `Ultrassom para Endometriose em Salvador`, `Ultrassom de Mama em Salvador`, `Histerorressonância em Salvador` | Páginas de Áreas de Atuação (`/endometriose/`, `/saude-mamaria/`, `/saude-ginecologica-reprodutiva/`) |
| **Informacional / Esclarecimento Clínico** | `Como funciona segunda leitura de laudos`, `Para que serve a histerorressonância`, `Exames para investigação de infertilidade feminina` | Seções explicativas e FAQs das páginas correspondentes |
| **Agendamento / Conversão Local** | `Onde fazer ultrassom de endometriose em Salvador`, `Agendar exame com Dra. Rafaela Argones` | CTAs de todas as páginas + FAQ da Home (`/`) |
| **Segunda Opinião / Decisão Médica** | `Segunda leitura de laudos em Salvador`, `Segunda opinião em exames de imagem` | Segunda Leitura de Laudos (`/segunda-leitura-de-laudos/`) |

---

## 4. Estratégia SEO Individual por Página

### 4.1 Página 1 — Home

- **Nome da página:** Home
- **URL amigável:** `/` (`index.html`)
- **Objetivo estratégico:** Apresentar a Dra. Rafaela Argones, consolidar sua autoridade profissional e credenciais médicas (`CRM-BA 18659 | RQE 10528`), apresentar a visão geral das quatro áreas de atuação, esclarecer dúvidas gerais de atendimento e direcionar pacientes (e médicos solicitantes) para as páginas especializadas ou para agendamento via WhatsApp.
- **Palavra-chave principal:** `Radiologista em Salvador`
- **Palavras-chave secundárias:**
  1. `Radiologia da Mulher em Salvador`
  2. `Diagnóstico por Imagem da Mulher`
  3. `Diagnóstico por Imagem em Salvador`
  4. `Radiologista em Alphaville Salvador`
  5. `Alpha Clínica de Imagem Salvador`
  6. `Médica Radiologista em Salvador`
  7. `Agendar exame de imagem em Salvador`
- **Variações semânticas:** Médica especialista em Radiologia e Diagnóstico por Imagem; diagnóstico por imagem focado na saúde feminina; atendimento radiológico humanizado em Salvador.
- **Intenção de busca predominante:** Comercial Local e Navegacional de Autoridade (busca pelo profissional/especialidade na cidade).
- **Público-alvo:** Mulheres que buscam médica radiologista especializada na saúde da mulher em Salvador e Região Metropolitana; médicos solicitantes (ginecologistas, mastologistas, oncologistas, cirurgiões ginecológicos e especialistas em reprodução humana) em busca de referência diagnóstica.
- **Serviços relacionados:** Visão geral integrada dos 8 serviços listados no briefing (direcionando para suas páginas específicas).
- **Estratégia de conversão:** CTA principal na Hero (`Agende seu exame` -> WhatsApp), CTA de navegação secundário (`Conheça minhas áreas de atuação` -> `#areas-de-atuacao`), links para as 4 páginas de especialidade e bloco de FAQ seguido de chamada final para WhatsApp.
- **Relação temática com as demais páginas:** Atua como **página pilar institucional (Hub)** do domínio, distribuindo autoridade e relevância semântica para os quatro clusters especializados sem competir pelas palavras-chave específicas de cada exame.

---

### 4.2 Página 2 — Endometriose

- **Nome da página:** Endometriose
- **URL amigável:** `/endometriose/` (`endometriose/index.html`)
- **Objetivo estratégico:** Apresentar os exames de imagem especializados na investigação e mapeamento da endometriose, esclarecer o papel da ultrassonografia direcionada e da ressonância magnética de pelve, e orientar a paciente ao agendamento pelo WhatsApp.
- **Palavra-chave principal:** `Exames para Endometriose em Salvador`
- **Palavras-chave secundárias:**
  1. `Ultrassom para Endometriose em Salvador`
  2. `Mapeamento de Endometriose`
  3. `Mapeamento de Endometriose em Salvador`
  4. `Ressonância Magnética de Pelve para Endometriose`
  5. `Diagnóstico por Imagem da Endometriose`
  6. `Radiologista especialista em Endometriose`
  7. `Ultrassonografia para pesquisa de endometriose`
- **Variações semânticas:** Pesquisa e mapeamento de endometriose por ultrassom; avaliação da extensão da endometriose por ressonância magnética; exame de imagem para investigação de dores pélvicas e cólicas intensas.
- **Intenção de busca predominante:** Investigação Diagnóstica Especializada e Comercial Local.
- **Público-alvo:** Mulheres com suspeita ou diagnóstico de endometriose; mulheres com cólicas intensas e dores pélvicas persistentes; ginecologistas e cirurgiões ginecológicos.
- **Serviços relacionados:**
  - *Ultrassom para Pesquisa e Mapeamento de Endometriose* (`ultrassom-mapeamento-endometriose`)
  - *Ressonância Magnética de Pelve para Endometriose* (`ressonancia-magnetica-endometriose`)
- **Estratégia de conversão:** Acolhimento à paciente sintomática ou em pré-operatório, explicação clara da finalidade de cada modalidade de imagem e direcionamento direto ao WhatsApp para verificação de preparo, local (clínica vs. hospital, conforme disponibilidade) e agendamento.
- **Relação temática com as demais páginas:** Conecta-se clinicamente à página `/saude-ginecologica-reprodutiva/` (pois endometriose é causa frequente de investigação de infertilidade feminina) e à página `/segunda-leitura-de-laudos/` (para pacientes que já possuem exames prévios e necessitam de revisão especializada).

---

### 4.3 Página 3 — Saúde Mamária

- **Nome da página:** Saúde Mamária
- **URL amigável:** `/saude-mamaria/` (`saude-mamaria/index.html`)
- **Objetivo estratégico:** Apresentar os exames de imagem dedicados à avaliação das mamas — ultrassonografia e ressonância magnética mamária — detalhando indicações conforme solicitação médica e acolhimento individualizado.
- **Palavra-chave principal:** `Exames de Imagem das Mamas em Salvador`
- **Palavras-chave secundárias:**
  1. `Ultrassom de Mama em Salvador`
  2. `Ressonância Magnética das Mamas em Salvador`
  3. `Diagnóstico por Imagem da Mama`
  4. `Radiologia Mamária`
  5. `Ultrassonografia mamária em Salvador`
  6. `Ressonância magnética mamária`
- **Variações semânticas:** Avaliação ultrassonográfica das mamas; exame complementar de imagem mamária; acompanhamento de alterações mamárias por imagem.
- **Intenção de busca predominante:** Investigação Diagnóstica e Agendamento Local.
- **Público-alvo:** Mulheres que necessitam de exames de imagem das mamas; pacientes com alterações mamárias em acompanhamento; mastologistas e ginecologistas.
- **Serviços relacionados:**
  - *Ultrassom de Mama* (`ultrassom-de-mama`)
  - *Ressonância Magnética das Mamas* (`ressonancia-magnetica-mamas`)
- **Estratégia de conversão:** Clareza sobre o caráter individualizado de cada exame de mama, redução de ansiedade por meio de linguagem serena e encaminhamento ético para o WhatsApp para orientações de agendamento e confirmação de local.
- **Relação temática com as demais páginas:** Conecta-se à Home (`/`) como um dos pilares de Radiologia da Mulher e à página `/segunda-leitura-de-laudos/` nos casos de achados inconclusivos ou necessidade de revisão de exames mamários anteriores.

---

### 4.4 Página 4 — Saúde Ginecológica e Reprodutiva

- **Nome da página:** Saúde Ginecológica e Reprodutiva
- **URL amigável:** `/saude-ginecologica-reprodutiva/` (`saude-ginecologica-reprodutiva/index.html`)
- **Objetivo estratégico:** Apresentar a atuação diagnóstica por imagem voltada à saúde ginecológica e reprodutiva feminina, abrangendo avaliação da infertilidade feminina, histerorressonância e avaliação de tumores ginecológicos.
- **Palavra-chave principal:** `Diagnóstico por Imagem Ginecológica em Salvador`
- **Palavras-chave secundárias:**
  1. `Avaliação por Imagem da Infertilidade Feminina`
  2. `Histerorressonância em Salvador`
  3. `Exames de Imagem para Infertilidade`
  4. `Diagnóstico por Imagem de Tumores Ginecológicos`
  5. `Ressonância Magnética Ginecológica`
  6. `Imagem do útero e tubas uterinas`
- **Variações semânticas:** Investigação por imagem da fertilidade feminina; avaliação de alterações anatômicas uterinas e tubárias; caracterização e acompanhamento por imagem de tumores ginecológicos.
- **Intenção de busca predominante:** Investigação Diagnóstica Complexa e Informacional Especializada.
- **Público-alvo:** Mulheres em investigação de infertilidade; pacientes em investigação ou acompanhamento de alterações e tumores ginecológicos; especialistas em reprodução humana, ginecologistas e oncologistas.
- **Serviços relacionados:**
  - *Avaliação por Imagem da Infertilidade Feminina* (`avaliacao-infertilidade-feminina`)
  - *Histerorressonância* (`histerorressonancia`)
  - *Avaliação por Imagem de Tumores Ginecológicos* (`tumores-ginecológicos`)
- **Estratégia de conversão:** Comunicação rigorosa, sensível e cientificamente fundamentada (especialmente relevante em contextos de fertilidade e oncologia ginecológica), orientando contato via WhatsApp para verificação de protocolo e agendamento.
- **Relação temática com as demais páginas:** Relaciona-se diretamente com `/endometriose/` (pela sobreposição clínica entre endometriose pélvica e infertilidade) e com `/segunda-leitura-de-laudos/` (muito demandada para estadiamento, caracterização tumoral ou reavaliação em reprodução assistida).

---

### 4.5 Página 5 — Segunda Leitura de Laudos

- **Nome da página:** Segunda Leitura de Laudos
- **URL amigável:** `/segunda-leitura-de-laudos/` (`segunda-leitura-de-laudos/index.html`)
- **Objetivo estratégico:** Explicar o funcionamento da avaliação complementar especializada de exames de imagem da saúde da mulher — considerando imagens originais, achados prévios e história clínica — e orientar pacientes que buscam uma segunda opinião qualificada.
- **Palavra-chave principal:** `Segunda Leitura de Laudos em Salvador`
- **Palavras-chave secundárias:**
  1. `Segunda Opinião em Exames de Imagem`
  2. `Segunda Leitura de Ressonância Magnética`
  3. `Revisão de Exames de Imagem`
  4. `Segunda Opinião em Radiologia da Mulher`
  5. `Avaliação complementar de exames de imagem`
- **Variações semânticas:** Releitura especializada de laudo radiológico; segunda análise das imagens originais; revisão de ressonância magnética ou ultrassonografia ginecológica e mamária.
- **Intenção de busca predominante:** Informacional de Decisão e Comercial Especializada (paciente ou médico buscando confirmação ou aprofundamento de diagnóstico já realizado).
- **Público-alvo:** Mulheres que necessitam de segunda opinião sobre exames de imagem (endometriose, mamas, infertilidade ou tumores ginecológicos); médicos assistentes que solicitam revisão criteriosa das imagens originais.
- **Serviços relacionados:**
  - *Segunda Leitura de Laudos e Exames de Imagem* (`segunda-leitura-de-laudos`)
- **Estratégia de conversão:** Explicação transparente do valor clínico da correlação entre imagens originais e história clínica, orientando a paciente a entrar em contato via WhatsApp para verificar os documentos necessários e agendar a avaliação.
- **Relação temática com as demais páginas:** Funciona como **página transversal complementar** para todas as demais áreas (`/endometriose/`, `/saude-mamaria/` e `/saude-ginecologica-reprodutiva/`), pois exames dessas três áreas frequentemente motivam pedidos de segunda leitura.

---

### 4.6 Matriz Anticanibalização

| Página | Foco Exclusivo de Ranqueamento | Termos que NÃO Deve Disputar como Foco Principal |
| :--- | :--- | :--- |
| Home (`/`) | `Radiologista em Salvador`, `Diagnóstico por Imagem da Mulher`, marca pessoal | Termos específicos de exames isolados (`Histerorressonância`, `Ultrassom de Mama`, `Segunda Leitura`) |
| Endometriose (`/endometriose/`) | `Exames para Endometriose em Salvador`, mapeamento/ultrassom/RM de endometriose | `Radiologista em Salvador` genérico; infertilidade sem vínculo com endometriose |
| Saúde Mamária (`/saude-mamaria/`) | `Exames de Imagem das Mamas em Salvador`, ultrassom e RM das mamas | Termos pélvicos/ginecológicos |
| Saúde Ginecológica e Reprodutiva (`/saude-ginecologica-reprodutiva/`) | `Diagnóstico por Imagem Ginecológica em Salvador`, infertilidade, histerorressonância, tumores ginecológicos | `Mapeamento de endometriose` como termo primário |
| Segunda Leitura de Laudos (`/segunda-leitura-de-laudos/`) | `Segunda Leitura de Laudos em Salvador`, `Segunda Opinião em Exames de Imagem` | Busca primária de realização inicial de ultrassom/RM |

---

## 5. Arquitetura das Seções por Página

> **Aviso de Dependência Documental:** Para a Home (`/`), o arquivo `projeto.yaml` define explicitamente a Hero, a âncora `#areas-de-atuacao`, os locais de atuação, diferenciais, formação (bloqueada até validação) e as 7 perguntas da `faq_home`. Contudo, como os documentos de textos finais (`/03-copy/`) ainda não foram disponibilizados, a sequência abaixo para a Home e para as 4 páginas internas reflete estritamente os blocos já mapeados no briefing e **deverá ser confirmada/ajustada à ordem exata dos textos aprovados** assim que forem consolidados.

### 5.1 Home (`/`)

| Ordem | Nome da Seção | ID / Âncora | Palavra-Chave Trabalhada | Intenção Estratégica | Objetivo de SEO e Conversão | Destino dos CTAs |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Hero Institucional | `#inicio` | `Radiologista em Salvador` / `Radiologia e Diagnóstico por Imagem da Mulher em Salvador` | Apresentação imediata de autoridade, especialidade e localização | Fixar H1 principal, CRM/RQE e direcionar para agendamento ou navegação | Principal: WhatsApp (`Agende seu exame`); Secundário: `#areas-de-atuacao` (`Conheça minhas áreas de atuação`) |
| 2 | Áreas de Atuação / Especialidades | `#areas-de-atuacao` | `Diagnóstico por Imagem da Mulher`, áreas temáticas | Navegação temática e distribuição de autoridade | Interlinkar para as 4 páginas internas com textos-âncora descritivos | Links para `/endometriose/`, `/saude-mamaria/`, `/saude-ginecologica-reprodutiva/` e `/segunda-leitura-de-laudos/` |
| 3 | Sobre a Médica e Diferenciais *(sujeito ao texto institucional aprovado)* | `#sobre` | `Radiologia da Mulher em Salvador` | Construção de confiança, acolhimento e E-E-A-T | Reforçar diferenciais éticos e abordagem humanizada *(não publicar currículo de `formacao_profissional` sem validação)* | CTA secundário para WhatsApp (`Agende seu atendimento` / `Entre em contato`) |
| 4 | Locais de Atendimento e Atuação Hospitalar | `#locais-de-atendimento` | `Radiologista em Alphaville Salvador`, `Alpha Clínica de Imagem` | Posicionamento geográfico e transparência logística | Consolidar NAP local (clínica em Alphaville I) e diferenciar atuação em RM nos 4 hospitais | WhatsApp para confirmação de disponibilidade e agendamento |
| 5 | Perguntas Frequentes (FAQ) | `#faq` | Long tails locais e dúvidas de atendimento | Esclarecimento objetivo (AEO/GEO) | Capturar dúvidas frequentes de paciente e apoiar schema `FAQPage` | Links internos contextuais + WhatsApp na resposta de agendamento |
| 6 | Chamada Final e Rodapé Global | `#contato` / `<footer>` | Consistência de marca e NAP | Encerramento de jornada e acesso contínuo | Garantir acesso a WhatsApp, redes sociais, links de todas as páginas e identificação CRM/RQE | WhatsApp (`https://wa.me/5571984214495`), links internos e política de privacidade (futura) |

### 5.2 Endometriose (`/endometriose/`) — *Estrutura preliminar condicionada a `/03-copy/`*

| Ordem | Nome da Seção | ID / Âncora | Palavra-Chave Trabalhada | Intenção Estratégica | Objetivo de SEO e Conversão | Destino dos CTAs |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Hero da Página *(sem repetir CRM/RQE)* | `#hero-endometriose` | `Exames para Endometriose em Salvador` | Acolhimento e clareza imediata sobre o tema da página | Posicionar H1 do cluster de endometriose | WhatsApp (`Agende seu exame`) / âncora para exames |
| 2 | Conteúdo Principal — Investigação por Imagem | `#investigacao-endometriose` | `Diagnóstico por Imagem da Endometriose` | Educar com linguagem acessível e fundamentada | Reforçar relevância semântica do tema conforme texto aprovado | Links contextuais internos (ex.: `/saude-ginecologica-reprodutiva/`) |
| 3 | Exames Realizados (Ultrassom e Ressonância Magnética) | `#exames-endometriose` | `Ultrassom para Endometriose em Salvador`, `Mapeamento de Endometriose`, `Ressonância Magnética de Pelve para Endometriose` | Detalhar os dois serviços do cluster | Cobrir variações de modalidade diagnóstica sem canibalizar a Home | WhatsApp para informações de preparo, local e agendamento |
| 4 | Orientações de Atendimento / Próximos Passos | `#agendamento-endometriose` | `Radiologista especialista em Endometriose` | Facilitar decisão da paciente e encaminhamento médico | Conversão ética com confirmação de local/disponibilidade | WhatsApp oficial + link para `/segunda-leitura-de-laudos/` quando aplicável |

### 5.3 Saúde Mamária (`/saude-mamaria/`) — *Estrutura preliminar condicionada a `/03-copy/`*

| Ordem | Nome da Seção | ID / Âncora | Palavra-Chave Trabalhada | Intenção Estratégica | Objetivo de SEO e Conversão | Destino dos CTAs |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Hero da Página *(sem repetir CRM/RQE)* | `#hero-saude-mamaria` | `Exames de Imagem das Mamas em Salvador` | Apresentar foco em saúde mamária com acolhimento | Posicionar H1 do cluster mamário | WhatsApp (`Agende seu exame`) |
| 2 | Conteúdo Principal — Avaliação Mamária | `#avaliacao-mamaria` | `Diagnóstico por Imagem da Mama`, `Radiologia Mamária` | Explicar o papel da imagem conforme indicação clínica | Construir autoridade e confiança YMYL conforme texto aprovado | — |
| 3 | Exames Realizados (Ultrassom de Mama e RM das Mamas) | `#exames-mama` | `Ultrassom de Mama em Salvador`, `Ressonância Magnética das Mamas em Salvador` | Diferenciar indicações de ultrassonografia e ressonância | Cobrir buscas específicas por exame mamário | WhatsApp para confirmação de disponibilidade e agendamento |
| 4 | Orientações de Atendimento / Próximos Passos | `#agendamento-mama` | `Exames de Imagem das Mamas em Salvador` | Orientar agendamento individualizado | Converter via WhatsApp sem promessas de resultado | WhatsApp oficial + link contextual para `/segunda-leitura-de-laudos/` |

### 5.4 Saúde Ginecológica e Reprodutiva (`/saude-ginecologica-reprodutiva/`) — *Estrutura preliminar condicionada a `/03-copy/`*

| Ordem | Nome da Seção | ID / Âncora | Palavra-Chave Trabalhada | Intenção Estratégica | Objetivo de SEO e Conversão | Destino dos CTAs |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Hero da Página *(sem repetir CRM/RQE)* | `#hero-ginecologica` | `Diagnóstico por Imagem Ginecológica em Salvador` | Apresentar a abrangência ginecológica e reprodutiva | Posicionar H1 da página | WhatsApp (`Agende seu exame`) |
| 2 | Infertilidade Feminina e Histerorressonância | `#infertilidade-histerorressonancia` | `Avaliação por Imagem da Infertilidade Feminina`, `Histerorressonância em Salvador` | Esclarecer investigação anatômica do útero e tubas uterinas | Responder a buscas de reprodução humana e histerorressonância | Link contextual para `/endometriose/` + WhatsApp |
| 3 | Avaliação por Imagem de Tumores Ginecológicos | `#tumores-ginecologicos` | `Diagnóstico por Imagem de Tumores Ginecológicos`, `Ressonância Magnética Ginecológica` | Informar com rigor científico e sensibilidade | Fortalecer autoridade para pacientes e médicos solicitantes | WhatsApp + link contextual para `/segunda-leitura-de-laudos/` |
| 4 | Orientações de Atendimento / Próximos Passos | `#agendamento-ginecologica` | `Exames de Imagem para Infertilidade` | Orientar contato para confirmação de protocolo | Conversão ética pelo WhatsApp | WhatsApp oficial |

### 5.5 Segunda Leitura de Laudos (`/segunda-leitura-de-laudos/`) — *Estrutura preliminar condicionada a `/03-copy/`*

| Ordem | Nome da Seção | ID / Âncora | Palavra-Chave Trabalhada | Intenção Estratégica | Objetivo de SEO e Conversão | Destino dos CTAs |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Hero da Página *(sem repetir CRM/RQE)* | `#hero-segunda-leitura` | `Segunda Leitura de Laudos em Salvador` | Esclarecer imediatamente a proposta de revisão especializada | Posicionar H1 do cluster de segunda opinião | WhatsApp (`Agende seu atendimento`) |
| 2 | Como Funciona a Avaliação Complementar | `#como-funciona-segunda-leitura` | `Segunda Opinião em Exames de Imagem`, `Revisão de Exames de Imagem` | Explicar análise das imagens originais, achados anteriores e história clínica | Responder dúvidas práticas para AEO/GEO conforme texto aprovado | Links contextuais para as áreas relacionadas (`/endometriose/`, `/saude-mamaria/`, `/saude-ginecologica-reprodutiva/`) |
| 3 | Indicações e Áreas Abrangidas | `#indicacoes-segunda-leitura` | `Segunda Leitura de Ressonância Magnética`, `Segunda Opinião em Radiologia da Mulher` | Mostrar conexão com exames de saúde da mulher | Reforçar contexto semântico com todo o portfólio clínico | Links para as 3 páginas clínicas |
| 4 | Orientações para Solicitação | `#agendamento-segunda-leitura` | `Segunda Leitura de Laudos em Salvador` | Conduzir à solicitação de avaliação | Conversão via WhatsApp para orientações de envio/agendamento | WhatsApp oficial |

---

## 6. Estrutura de Headings (Hierarquia Semântica)

O site contará com **exatamente 5 tags `<h1>`** no total — uma única por página. Os títulos de seção (`<h2>`) e subtítulos (`<h3>`) das páginas internas deverão respeitar integralmente os títulos dos documentos aprovados assim que inseridos em `/03-copy/`.

### 6.1 Mapeamento de Headings por Página

#### Home (`/`)
- **H1 (aprovado no briefing — preservar integralmente):** `Radiologia e Diagnóstico por Imagem da Mulher em Salvador`
- **H2 (estruturais previstos conforme `projeto.yaml`):**
  - Áreas de Atuação em Diagnóstico por Imagem
    - **H3:** Endometriose *(link/card)*
    - **H3:** Saúde Mamária *(link/card)*
    - **H3:** Saúde Ginecológica e Reprodutiva *(link/card)*
    - **H3:** Segunda Leitura de Laudos *(link/card)*
  - Sobre a Dra. Rafaela Argones *(condicionado ao texto institucional aprovado; currículo detalhado somente após validação)*
  - Diferenciais do Atendimento *(opcionalmente integrado à seção institucional conforme copy)*
  - Locais de Atendimento e Atuação Hospitalar
    - **H3:** Alpha Clínica de Imagem — Alphaville I
    - **H3:** Atuação Hospitalar em Ressonância Magnética
  - Perguntas Frequentes
    - **H3:** Cada pergunta da `faq_home` *(ou elemento semântico compatível com acordeão acessível)*

#### Endometriose (`/endometriose/`)
- **H1 (baseado na `palavra_chave_principal` do briefing):** `Exames para Endometriose em Salvador` *(validar contra o título aprovado em `/03-copy/`)*
- **H2 (preliminares — subordinados ao texto aprovado):**
  - Investigação por Imagem da Endometriose
  - Exames Utilizados na Avaliação da Endometriose
    - **H3:** Ultrassom para Pesquisa e Mapeamento de Endometriose
    - **H3:** Ressonância Magnética de Pelve para Endometriose
  - Atendimento e Agendamento

#### Saúde Mamária (`/saude-mamaria/`)
- **H1 (baseado na `palavra_chave_principal` do briefing):** `Exames de Imagem das Mamas em Salvador` *(validar contra o título aprovado em `/03-copy/`)*
- **H2 (preliminares — subordinados ao texto aprovado):**
  - Avaliação Especializada da Saúde Mamária
  - Exames de Imagem das Mamas
    - **H3:** Ultrassom de Mama
    - **H3:** Ressonância Magnética das Mamas
  - Atendimento e Agendamento

#### Saúde Ginecológica e Reprodutiva (`/saude-ginecologica-reprodutiva/`)
- **H1 (baseado na `palavra_chave_principal` do briefing):** `Diagnóstico por Imagem Ginecológica em Salvador` *(validar contra o título aprovado em `/03-copy/`)*
- **H2 (preliminares — subordinados ao texto aprovado):**
  - Saúde Ginecológica e Reprodutiva Feminina
  - Principais Avaliações por Imagem
    - **H3:** Avaliação por Imagem da Infertilidade Feminina
    - **H3:** Histerorressonância
    - **H3:** Avaliação por Imagem de Tumores Ginecológicos
  - Atendimento e Agendamento

#### Segunda Leitura de Laudos (`/segunda-leitura-de-laudos/`)
- **H1 (baseado na `palavra_chave_principal` do briefing):** `Segunda Leitura de Laudos em Salvador` *(validar contra o título aprovado em `/03-copy/`)*
- **H2 (preliminares — subordinados ao texto aprovado):**
  - O que é a Segunda Leitura de Laudos e Exames de Imagem
  - Como Funciona a Avaliação Complementar
  - Como Solicitar a Segunda Leitura

### 6.2 Oportunidades de Melhoria nos Títulos (Separadas para Aprovação)

- **Preservado:** O H1 da Home (`Radiologia e Diagnóstico por Imagem da Mulher em Salvador`) já equilibra perfeitamente especialidade, público feminino e localização sem excessos.
- **Sugestão para validação após leitura de `/03-copy/`:** Caso os textos aprovados das páginas internas utilizem títulos mais conceituais sem menção ao termo clínico principal ou à cidade, avaliar manter o título editorial no subtítulo visual e adotar os H1 acima (baseados em `paginas[].seo.palavra_chave_principal` do briefing), evitando repetir `"em Salvador"` em excesso nos `H2` e `H3` subsequentes.

---

## 7. Análise e Estratégia de Perguntas Frequentes — FAQ

### 7.1 Mapeamento das FAQs Aprovadas da Home (`faq_home`)

Todas as **7 perguntas e respostas** aprovadas em `projeto.yaml` estão preservadas integralmente em quantidade, ordem e conteúdo:

| # | Pergunta Aprovada (Verbatim) | Intenção de Busca | Palavra-Chave Relacionada | Relevância SEO Local | Contribuição AEO / GEO | Link Interno Contextualizado Recomendado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | *"Onde a Dra. Rafaela Argones atende em Salvador?"* | Navegacional / Local | `Radiologista em Salvador`, `Radiologista em Alphaville Salvador` | **Muito Alta** — consolida Alpha Clínica de Imagem, Alphaville I e os 4 hospitais | Resposta direta que associa entidade médica + clínica + bairro + hospitais | Âncora `#locais-de-atendimento` na Home |
| 2 | *"Quais são as especialidades e áreas de atuação da Dra. Rafaela Argones?"* | Informacional / Autoridade | `Diagnóstico por Imagem da Mulher`, `Radiologia da Mulher em Salvador` | **Média-Alta** — contextualiza atuação especializada | Lista clara de entidades clínicas para recuperação por IAs generativas | Links para `/endometriose/`, `/saude-ginecologica-reprodutiva/`, `/saude-mamaria/` e `/segunda-leitura-de-laudos/` |
| 3 | *"Onde fazer ultrassom para pesquisa de endometriose em Salvador?"* | Investigação Diagnóstica + Local | `Ultrassom para Endometriose em Salvador` | **Muito Alta** — conecta exame específico à Alpha Clínica de Imagem em Alphaville I | Responde diretamente à pergunta clássica de onde realizar o exame | Link para `/endometriose/` |
| 4 | *"Em quais hospitais a Dra. Rafaela realiza ressonância magnética?"* | Local / Logística | `Ressonância Magnética para Endometriose` / RM em Salvador | **Alta** — nomeia Aliança Star, Cardiopulmonar, São Rafael e Aeroporto com ressalva de confirmação | Esclarece vínculo hospitalar sem gerar falsa promessa de disponibilidade universal | Link contextual para `/endometriose/` e `/saude-ginecologica-reprodutiva/` |
| 5 | *"A Dra. Rafaela realiza segunda leitura de laudos?"* | Decisão / Serviço Específico | `Segunda Leitura de Laudos`, `Segunda Opinião em Exames de Imagem` | **Média** — reforça serviço diferenciado | Explica em uma frase os critérios da revisão (imagens originais + achados + história clínica) | Link para `/segunda-leitura-de-laudos/` |
| 6 | *"O atendimento é particular ou por convênio?"* | Comercial / Pré-agendamento | `Agendamento de exame Dra. Rafaela Argones` | **Média** — orienta fluxo real de atendimento local | Evita respostas evasivas e direciona corretamente ao canal oficial | CTA para WhatsApp (`https://wa.me/5571984214495`) |
| 7 | *"Como agendar um exame com a Dra. Rafaela Argones?"* | Conversão / Agendamento | `Agende seu exame` | **Alta** — exibe telefone/WhatsApp `(71) 98421-4495` em formato legível | Fornece instrução acionável e número oficial verificável | Link clicável para `https://wa.me/5571984214495` |

### 7.2 FAQs das Páginas Internas — Pendência e Sugestões para Aprovação Posterior

- **Situação atual:** Não há FAQs definidas em `projeto.yaml` para as quatro páginas internas, e os arquivos de `/03-copy/` ainda não foram inseridos.
- **Sugestões para aprovação futura (sem afirmação de volume de pesquisa e sem geração de copy definitivo):**
  - **Em `/endometriose/`:** Diferença prática de indicação entre ultrassom com mapeamento e ressonância magnética de pelve; necessidade de preparo prévio (orientando confirmação no agendamento); relação entre sintomas e solicitação médica.
  - **Em `/saude-mamaria/`:** Quando a ressonância magnética das mamas é solicitada como exame complementar ao ultrassom ou mamografia; necessidade de levar exames anteriores.
  - **Em `/saude-ginecologica-reprodutiva/`:** O que avalia a histerorressonância (útero e tubas uterinas); papel dos exames de imagem na investigação da infertilidade feminina e na caracterização de alterações ginecológicas.
  - **Em `/segunda-leitura-de-laudos/`:** Quais materiais são necessários para uma segunda leitura (imagens originais, laudos prévios e resumo/história clínica) e se é possível revisar exames feitos em outros serviços.

---

## 8. Estratégia de Interlinkagem Interna

A interlinkagem segue o modelo **Hub-and-Spoke Integrado**, garantindo profundidade máxima de 2 cliques a partir da Home e conexões clínicas naturais entre especialidades.

| Página de Origem | Seção de Origem | Página de Destino | Âncora de Destino | Texto-Âncora Recomendado | Objetivo Estratégico |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Todas as páginas | Menu Principal (Header) | Home / 4 Páginas Internas | — | `Início`, `Endometriose`, `Saúde Mamária`, `Saúde Ginecológica e Reprodutiva`, `Segunda Leitura de Laudos` | Navegação global consistente e rastreabilidade direta |
| Todas as páginas | Rodapé Global (Footer) | Home / 4 Páginas Internas | — | Nomes oficiais das 5 páginas | Distribuir link equity e garantir acesso rápido em qualquer página |
| Páginas Internas | Breadcrumbs | Home -> Página Atual | — | `Início` > `[Nome da Página]` | Reforçar hierarquia semântica e `BreadcrumbList` |
| Home (`/`) | Hero (`cta_secundario`) | Home (`/`) | `#areas-de-atuacao` | `Conheça minhas áreas de atuação` | Guiar a usuária para os clusters sem forçar saída imediata da Hero |
| Home (`/`) | Áreas de Atuação (`#areas-de-atuacao`) | Endometriose | — | `Endometriose` / `Saiba mais sobre exames para endometriose` | Transferir autoridade para o cluster de endometriose |
| Home (`/`) | Áreas de Atuação (`#areas-de-atuacao`) | Saúde Mamária | — | `Saúde Mamária` / `Conheça os exames de imagem das mamas` | Transferir autoridade para o cluster mamário |
| Home (`/`) | Áreas de Atuação (`#areas-de-atuacao`) | Saúde Ginecológica e Reprodutiva | — | `Saúde Ginecológica e Reprodutiva` / `Saiba mais sobre diagnóstico ginecológico` | Transferir autoridade para infertilidade, histerorressonância e tumores |
| Home (`/`) | Áreas de Atuação (`#areas-de-atuacao`) | Segunda Leitura de Laudos | — | `Segunda Leitura de Laudos` / `Entenda como funciona a segunda leitura` | Transferir autoridade para o serviço de segunda opinião |
| Home (`/`) | FAQ (`#faq`) — Pergunta 3 | Endometriose | — | `pesquisa e mapeamento de endometriose` | Capturar leitor interessado em ultrassom de endometriose |
| Home (`/`) | FAQ (`#faq`) — Pergunta 5 | Segunda Leitura de Laudos | — | `segunda leitura de laudos e exames de imagem` | Conduzir paciente interessada em revisão de exames |
| Endometriose (`/endometriose/`) | Conteúdo / Exames | Saúde Ginecológica e Reprodutiva | `#infertilidade-histerorressonancia` *(se aplicável)* | `avaliação por imagem da infertilidade feminina` | Relacionar clinicamente endometriose e fertilidade |
| Saúde Ginecológica e Reprodutiva | Conteúdo de Infertilidade | Endometriose | — | `investigação e mapeamento da endometriose` | Conectar causas pélvicas ligadas à infertilidade |
| Endometriose / Saúde Mamária / Saúde Ginecológica | Orientações Finais | Segunda Leitura de Laudos | — | `segunda leitura de exames de imagem` | Oferecer alternativa ética para quem já possui exame realizado |
| Segunda Leitura de Laudos | Indicações / Áreas Abrangidas | Endometriose, Saúde Mamária, Saúde Ginecológica | — | Nomes das respectivas áreas clínicas | Reforçar quais especialidades podem passar por revisão |

---

## 9. Estratégia de SEO Local

### 9.1 Consistência Obrigatória de NAP e Dados Institucionais

Os dados abaixo devem aparecer de forma **idêntica** no site, nos dados estruturados e no Perfil da Empresa no Google:

- **Profissional:** Dra. Rafaela Argones
- **Especialidade:** Radiologia e Diagnóstico por Imagem | Diagnóstico por Imagem da Mulher
- **Registro Profissional:** CRM-BA 18659 | RQE 10528
- **Clínica de Atuação Principal:** Alpha Clínica de Imagem *(Proprietária e médica radiologista)*
- **Endereço Completo:** Avenida Luís Viana Filho, 7416, Edifício Alpha Medical Center, sala 504, Alphaville I, Salvador - BA, CEP 41730-101
- **Telefone / WhatsApp Oficial:** `(71) 98421-4495` / `+55 71 98421-4495` (`https://wa.me/5571984214495`)
- **Horário de Atendimento:** Segunda a sexta-feira, das 08h às 18h, mediante agendamento prévio.
- **Área Geográfica Atendida:** Alphaville I, Salvador, Região Metropolitana de Salvador e demais cidades da Bahia.
- **Redes Sociais Confirmadas:**
  - Instagram: `https://www.instagram.com/rafaelaargones/`
  - LinkedIn: `https://br.linkedin.com/in/rafaela-argones-23643147`
  - Facebook: *não informado no briefing (não criar link fictício)*

### 9.2 Separação Clara: Clínica Própria vs. Atuação Hospitalar

Para evitar desinformação médica e problemas de NAP no Google:

1. **Alpha Clínica de Imagem (Alphaville I, Salvador – BA):** Sede clínica própria da médica, onde constam endereço comercial completo, horário de funcionamento e atendimento clínico/ultrassonográfico conforme disponibilidade.
2. **Hospitais de Atuação em Ressonância Magnética (Salvador – BA):**
   - Hospital Aliança Star
   - Hospital Cardiopulmonar
   - Hospital São Rafael
   - Hospital Aeroporto
   - *Regra editorial rígida:* Nunca utilizar endereços dos hospitais como se fossem sedes próprias da médica, e sempre informar que a disponibilidade de cada exame e protocolo deve ser confirmada pelo WhatsApp oficial.

### 9.3 Integração Estratégica com o Perfil da Empresa no Google (Google Business Profile)

- Vincular o domínio oficial do site (assim que definido) ao Perfil da Empresa no Google da Dra. Rafaela Argones / Alpha Clínica de Imagem.
- Manter exatamente o mesmo endereço (`Edifício Alpha Medical Center, sala 504, Alphaville I`), telefone `(71) 98421-4495`, horário (`Seg-Sex, 08h às 18h`) e categoria principal médica (Radiologista / Centro de Diagnóstico por Imagem, conforme perfil cadastrado).
- Inserir o `google_maps_iframe` oficial na Home (seção de locais de atendimento) após fornecimento do código oficial — **sem inventar coordenadas ou links de mapa**.
- Conectar os links de redes sociais confirmados (`Instagram` e `LinkedIn`) via `sameAs` nos dados estruturados para consolidação da entidade local.

---

## 10. SEO Semântico e Autoridade Temática

### 10.1 Mapa de Entidades Semânticas e Relações

```text
[Entidade Central: Dra. Rafaela Argones (Médica Radiologista - CRM-BA 18659 / RQE 10528)]
   ├── Especialidade Principal: Radiologia e Diagnóstico por Imagem / Diagnóstico por Imagem da Mulher
   ├── Entidade Clínica Local: Alpha Clínica de Imagem (Alphaville I, Salvador - BA)
   ├── Entidades Hospitalares (RM): Hospital Aliança Star | Hospital Cardiopulmonar | Hospital São Rafael | Hospital Aeroporto
   └── Clusters Temáticos (4 Páginas Internas)
         ├── Cluster 1: Endometriose
         │      ├── Ultrassom para Pesquisa e Mapeamento de Endometriose
         │      └── Ressonância Magnética de Pelve para Endometriose
         ├── Cluster 2: Saúde Mamária
         │      ├── Ultrassom de Mama
         │      └── Ressonância Magnética das Mamas
         ├── Cluster 3: Saúde Ginecológica e Reprodutiva
         │      ├── Avaliação por Imagem da Infertilidade Feminina
         │      ├── Histerorressonância
         │      └── Avaliação por Imagem de Tumores Ginecológicos
         └── Cluster 4: Segunda Leitura de Laudos
                └── Segunda Leitura de Laudos e Exames de Imagem (transversal à saúde da mulher)
```

### 10.2 Fortalecimento de Autoridade do Domínio e Conflitos Potenciais

- **Cobertura completa de intenção:** A combinação de uma Home institucional forte com 4 páginas dedicadas evita páginas genéricas de "Serviços" vazias e constrói densidade semântica ao redor de *Diagnóstico por Imagem da Mulher em Salvador*.
- **Conflito potencial 1 (Endometriose vs. Infertilidade):** Endometriose frequentemente aparece em buscas de infertilidade feminina. **Solução:** Manter o mapeamento e os exames específicos de endometriose em `/endometriose/`, e abordar a infertilidade anatômica/reprodutiva e a histerorressonância em `/saude-ginecologica-reprodutiva/`, conectando-as por link interno contextualizado.
- **Conflito potencial 2 (Home vs. Páginas Internas):** A Home cita todos os serviços na seção `#areas-de-atuacao`. **Solução:** Manter descrições concisas na Home (apenas resumo introdutório) e aprofundar indicações e exames exclusivamente nas respectivas URLs internas.

---

## 11. GEO — Generative Engine Optimization

Para maximizar a clareza com que mecanismos de busca generativa e assistentes de IA interpretam e sintetizam o site *(sem prometer citações ou posicionamentos)*:

1. **Definição Inequívoca de Entidades:** Apresentar de forma explícita quem é a profissional (`Dra. Rafaela Argones`), sua qualificação oficial (`CRM-BA 18659 | RQE 10528`), sua área de dedicação (`Diagnóstico por Imagem da Mulher`), sua clínica (`Alpha Clínica de Imagem`, em `Alphaville I, Salvador – BA`) e os hospitais onde atua em Ressonância Magnética.
2. **Associação Direta Serviço <-> Página <-> Localização:** Cada página interna deve deixar explícito o escopo clínico dos exames ali descritos e a orientação verificável de agendamento pelo WhatsApp `(71) 98421-4495`.
3. **Estrutura Semântica Previsível:** Blocos bem delimitados com headings descritivos, listas de serviços claras e ausência de jargões promocionais vazios facilitam a extração factual sem distorções.
4. **Precisão Factual nos Vínculos Hospitalares:** Declarar explicitamente que a atuação hospitalar refere-se à Ressonância Magnética e que a disponibilidade de protocolos deve ser confirmada no agendamento, prevenindo alucinações ou inferências incorretas por sistemas de IA.
5. **Consistência entre Texto Visível e Dados Estruturados:** Toda informação presente em metadados e futuramente em Schema deve espelhar exatamente o conteúdo visível da página.

---

## 12. AEO — Answer Engine Optimization

Para favorecer a interpretação direta por mecanismos de resposta e trechos em destaque:

- **Respostas Diretas em Bloco Único:** As 7 perguntas da `faq_home` já estão redigidas de forma direta, concisa e factual (1 a 3 frases objetivas), ideais para extração por mecanismos de resposta.
- **Mapeamento Claro de "Qual exame serve para quê":** Nas páginas internas, utilizar subtítulos (`H2`/`H3`) que identifiquem exatamente o nome do exame (ex.: *Ultrassom para Pesquisa e Mapeamento de Endometriose*, *Histerorressonância*, *Segunda Leitura de Laudos e Exames de Imagem*) seguidos da explicação direta de sua finalidade clínica conforme textos aprovados.
- **Clareza Logística para Perguntas de "Onde" e "Como":** Manter endereço completo, bairro (`Alphaville I`), cidade (`Salvador – BA`), horário de atendimento e canal WhatsApp em texto HTML real (não apenas em imagens ou iframes).
- **Preservação dos Textos Aprovados:** Melhorias de microestrutura (como destaque visual de perguntas ou listas) devem ocorrer na marcação semântica e no layout, sem reescrever o conteúdo aprovado pela médica.

---

## 13. E-E-A-T e Confiabilidade Médica (Categoria YMYL)

Como site médico enquadrado na categoria **YMYL (Your Money or Your Life)**, o projeto adota pilares rigorosos de confiabilidade — entendidos como boas práticas editoriais e técnicas, e não como uma pontuação numérica ou garantia de ranqueamento:

- **Experiência (Experience):** Evidenciada pela atuação clínica dedicada ao diagnóstico por imagem da mulher, experiência na Alpha Clínica de Imagem e atuação hospitalar em Ressonância Magnética em quatro grandes hospitais de Salvador *(sem inventar casos clínicos ou depoimentos)*.
- **Especialização (Expertise):** Comprovada pelo título e registro oficial (`CRM-BA 18659 | RQE 10528`) exibidos na Hero da Home e no rodapé de todas as páginas. Os 8 itens de `formacao_profissional` permanecem **retidos até validação formal pela médica** (`publicar_antes_da_validacao: false`).
- **Autoridade (Authoritativeness):** Construída por meio de conteúdo cientificamente fundamentado, abordagem especializada por área clínica, vínculos verificáveis com a Alpha Clínica de Imagem e hospitais informados, além de perfis profissionais oficiais (`Instagram` e `LinkedIn`).
- **Confiabilidade (Trustworthiness):**
  - Linguagem ética, acessível e sem promessas de cura ou resultados diagnósticos.
  - Transparência sobre confirmação de disponibilidade de exames e convênios via WhatsApp oficial.
  - Presença de Política de Privacidade auxiliar no rodapé e ausência de formulários de coleta de dados sensíveis no site.
  - Ausência de avaliações fictícias ou depoimentos não autorizados (`exibir_secao: false`).

---

## 14. Metadados Individuais por Página

> **Placeholder de Domínio:** Como o domínio definitivo ainda não foi informado em `projeto.yaml`, todas as URLs absolutas utilizam `https://[DOMINIO_OFICIAL]`.

### 14.1 Home (`/`)

- **URL amigável:** `/` (`index.html`)
- **Palavra-chave principal:** `Radiologista em Salvador`
- **Canonical individual:** `https://[DOMINIO_OFICIAL]/`
- **SEO Title (original do briefing):** `Dra. Rafaela Argones | Radiologista em Salvador` *(46 caracteres)*
- **Meta Description (original do briefing):** `Radiologia e diagnóstico por imagem da mulher em Salvador. Avaliação especializada em endometriose, saúde mamária, infertilidade feminina e segunda leitura de laudos.` *(171 caracteres)*
- **Open Graph Title:** `Dra. Rafaela Argones | Radiologista em Salvador`
- **Open Graph Description:** `Radiologia e diagnóstico por imagem da mulher em Salvador. Avaliação especializada em endometriose, saúde mamária, infertilidade feminina e segunda leitura de laudos.`
- **Sugestão de melhoria (separada para aprovação):** A `Meta Description` original possui 171 caracteres e pode sofrer truncamento próximo a 155–160 caracteres em alguns resultados de busca. *Sugestão alternativa (155 caracteres):* `"Radiologia e diagnóstico por imagem da mulher em Salvador. Endometriose, saúde mamária, infertilidade feminina e segunda leitura de laudos."`

### 14.2 Endometriose (`/endometriose/`)

- **URL amigável:** `/endometriose/` (`endometriose/index.html`)
- **Palavra-chave principal:** `Exames para Endometriose em Salvador`
- **Canonical individual:** `https://[DOMINIO_OFICIAL]/endometriose/`
- **SEO Title (original do briefing):** `Exames para Endometriose em Salvador | Dra. Rafaela Argones` *(59 caracteres)*
- **Meta Description (original do briefing):** `Avaliação especializada por imagem da endometriose em Salvador, com ultrassonografia para pesquisa e mapeamento e ressonância magnética de pelve.` *(146 caracteres)*
- **Open Graph Title:** `Exames para Endometriose em Salvador | Dra. Rafaela Argones`
- **Open Graph Description:** `Avaliação especializada por imagem da endometriose em Salvador, com ultrassonografia para pesquisa e mapeamento e ressonância magnética de pelve.`
- **Avaliação:** Tamanho excelente tanto no Title quanto na Meta Description; manter original.

### 14.3 Saúde Mamária (`/saude-mamaria/`)

- **URL amigável:** `/saude-mamaria/` (`saude-mamaria/index.html`)
- **Palavra-chave principal:** `Exames de Imagem das Mamas em Salvador`
- **Canonical individual:** `https://[DOMINIO_OFICIAL]/saude-mamaria/`
- **SEO Title (original do briefing):** `Exames de Imagem das Mamas em Salvador | Dra. Rafaela Argones` *(61 caracteres)*
- **Meta Description (original do briefing):** `Avaliação especializada por imagem da saúde mamária em Salvador, com ultrassonografia e ressonância magnética das mamas, conforme indicação médica.` *(150 caracteres)*
- **Open Graph Title:** `Exames de Imagem das Mamas em Salvador | Dra. Rafaela Argones`
- **Open Graph Description:** `Avaliação especializada por imagem da saúde mamária em Salvador, com ultrassonografia e ressonância magnética das mamas, conforme indicação médica.`
- **Avaliação:** Adequado e dentro da faixa ideal; manter original.

### 14.4 Saúde Ginecológica e Reprodutiva (`/saude-ginecologica-reprodutiva/`)

- **URL amigável:** `/saude-ginecologica-reprodutiva/` (`saude-ginecologica-reprodutiva/index.html`)
- **Palavra-chave principal:** `Diagnóstico por Imagem Ginecológica em Salvador`
- **Canonical individual:** `https://[DOMINIO_OFICIAL]/saude-ginecologica-reprodutiva/`
- **SEO Title (original do briefing):** `Saúde Ginecológica e Reprodutiva em Salvador | Dra. Rafaela Argones` *(66 caracteres)*
- **Meta Description (original do briefing):** `Diagnóstico por imagem da saúde ginecológica e reprodutiva em Salvador, com avaliação da infertilidade feminina, histerorressonância e tumores ginecológicos.` *(159 caracteres)*
- **Open Graph Title:** `Saúde Ginecológica e Reprodutiva em Salvador | Dra. Rafaela Argones`
- **Open Graph Description:** `Diagnóstico por imagem da saúde ginecológica e reprodutiva em Salvador, com avaliação da infertilidade feminina, histerorressonância e tumores ginecológicos.`
- **Sugestão de melhoria (separada para aprovação):** O `SEO Title` original tem 66 caracteres (levemente acima dos ~60 caracteres de referência) e não inicia exatamente com a palavra-chave principal (`Diagnóstico por Imagem Ginecológica em Salvador`). *Manter como está ou avaliar após aprovação:* `"Diagnóstico por Imagem Ginecológica em Salvador | Dra. Rafaela Argones"` (70 caracteres) ou `"Saúde Ginecológica e Reprodutiva | Dra. Rafaela Argones"` se priorizar concisão.

### 14.5 Segunda Leitura de Laudos (`/segunda-leitura-de-laudos/`)

- **URL amigável:** `/segunda-leitura-de-laudos/` (`segunda-leitura-de-laudos/index.html`)
- **Palavra-chave principal:** `Segunda Leitura de Laudos em Salvador`
- **Canonical individual:** `https://[DOMINIO_OFICIAL]/segunda-leitura-de-laudos/`
- **SEO Title (original do briefing):** `Segunda Leitura de Laudos em Salvador | Dra. Rafaela Argones` *(60 caracteres)*
- **Meta Description (original do briefing):** `Segunda leitura especializada de laudos e exames de imagem relacionados à saúde da mulher, considerando as imagens originais e a história clínica.` *(147 caracteres)*
- **Open Graph Title:** `Segunda Leitura de Laudos em Salvador | Dra. Rafaela Argones`
- **Open Graph Description:** `Segunda leitura especializada de laudos e exames de imagem relacionados à saúde da mulher, considerando as imagens originais e a história clínica.`
- **Avaliação:** Tamanho ideal e alinhamento exato à palavra-chave principal; manter original.

### 14.6 Diretrizes para Imagem de Compartilhamento (Open Graph / Social)

- Utilizar proporção padrão **1200 x 630 px** (formato JPG ou PNG otimizado, leve e nítido).
- Usar foto profissional aprovada da Dra. Rafaela Argones (ou composição editorial limpa com a marca `/assets/img/logo.png`, conforme identidade visual a ser definida em `/06-assets-cliente/`).
- Evitar excesso de texto sobre a imagem, mantendo o tom editorial médico sofisticado e minimalista.
- Definir `og:image:alt` descritivo em cada página e URL absoluta baseada em `https://[DOMINIO_OFICIAL]`.

---

## 15. Arquitetura de Dados Estruturados (Schema Markup)

> **Nota:** Esta seção define o planejamento estrutural e semântico das entidades. Nenhum código JSON-LD é gerado nesta etapa. Não devem ser incluídos `aggregateRating` ou `review`, pois não existem avaliações configuradas (`possui_avaliacoes_google: false`). A aplicação de dados estruturados organiza a leitura semântica sem garantir exibição de resultados enriquecidos no Google.

### 15.1 Matriz de Schemas Recomendados

| Tipo de Schema | Página(s) Correspondente(s) | Finalidade | Propriedades Necessárias |
| :--- | :--- | :--- | :--- |
| **`Physician`** *(e/ou extensão de `Person`)* | Home (`/`) como entidade principal referenciada nas internas | Identificar a **Dra. Rafaela Argones** como médica radiologista, diferenciando-a da clínica | `@id`, `name`, `description`, `medicalSpecialty` (Radiology / Diagnostic Imaging), `identifier` (`CRM-BA 18659`, `RQE 10528`), `telephone`, `url`, `image`, `sameAs` (Instagram e LinkedIn), `worksFor` / `affiliation` (ligação com a clínica e hospitais), `areaServed` (Salvador, Região Metropolitana, Bahia) |
| **`MedicalClinic`** | Home (`/`) — entidade vinculada | Representar a **Alpha Clínica de Imagem** como estabelecimento físico distinto da pessoa física da médica | `@id`, `name` (`Alpha Clínica de Imagem`), `url`, `telephone`, `address` (`PostalAddress` completo em Alphaville I, CEP 41730-101), `openingHoursSpecification` (Seg–Sex, 08:00–18:00), `geo` *(somente se coordenadas confirmadas)* |
| **`WebSite`** | Home (`/`) | Identificar o domínio institucional e seu idioma/publicador | `@id`, `name`, `url`, `inLanguage` (`pt-BR`), `publisher` (referência à entidade `Physician`) |
| **`WebPage` / `MedicalWebPage`** | Home (`WebPage`) e 4 Páginas Internas (`MedicalWebPage`) | Classificar cada URL como página médica informativa específica, indicando autoria/revisão médica | `@id`, `url`, `name`, `description`, `inLanguage` (`pt-BR`), `isPartOf` (`WebSite`), `about` / `mainEntity` (serviços/condições da página), `author` / `reviewedBy` (referência à entidade `Physician` após validação médica) |
| **`BreadcrumbList`** | Todas as páginas internas (`/endometriose/`, `/saude-mamaria/`, `/saude-ginecologica-reprodutiva/`, `/segunda-leitura-de-laudos/`) | Representar a trilha hierárquica (`Início` -> `Página Atual`) | `itemListElement` com `ListItem` (`position`, `name`, `item` com URL absoluta) |
| **`FAQPage`** | Home (`/`) *(e páginas internas apenas se passarem a ter FAQ visível aprovada)* | Estruturar exclusivamente as 7 perguntas e respostas visíveis da `faq_home` | `mainEntity` como array de `Question` (`name` + `acceptedAnswer` do tipo `Answer` com `text` idêntico ao conteúdo visível) |

### 15.2 Relação Entre Entidades e Pendências de Confirmação

- **Separação Clínica vs. Médica:** A entidade `Physician` (`Dra. Rafaela Argones`) possui vínculo de proprietária/médica com a `MedicalClinic` (`Alpha Clínica de Imagem`) e vínculo de atuação em Ressonância Magnética com os 4 hospitais (`Hospital`), sem fundir o endereço dos hospitais ao endereço principal da clínica.
- **Informações pendentes para preenchimento completo futuro:**
  1. Domínio definitivo (`[DOMINIO_OFICIAL]`) para compor `@id`, `url` e `item`.
  2. Caminhos finais das imagens (`logo` e foto profissional).
  3. Validação médica do currículo para eventual inclusão de `alumniOf` ou `memberOf` (CBR/UFBA/etc. — **não incluir antes da validação**).
  4. Coordenadas geográficas oficiais ou link de mapa oficial (`hasMap` / `geo`).
  5. Confirmação se haverá FAQs visíveis nas páginas internas para habilitar `FAQPage` nelas.

---

## 16. Arquitetura SEO Técnica

*(Planejamento conceitual — sem geração de código HTML, XML ou TXT nesta etapa).*

### 16.1 Estrutura de URLs e Arquivos

Cada página opera de forma autônoma em sua URL amigável, utilizando estrutura de diretórios limpos (sem parâmetros de query e sem dependência de âncoras da Home para existir):

- `/` -> `index.html`
- `/endometriose/` -> `endometriose/index.html`
- `/saude-mamaria/` -> `saude-mamaria/index.html`
- `/saude-ginecologica-reprodutiva/` -> `saude-ginecologica-reprodutiva/index.html`
- `/segunda-leitura-de-laudos/` -> `segunda-leitura-de-laudos/index.html`
- **Documento auxiliar futuro:** `/politica-de-privacidade/` (ou página legal equivalente prevista no `footer.politica_privacidade: true`), tratada apenas como página institucional/legal, sem ser transformada em página comercial de serviços.

### 16.2 Rastreamento, Indexação e Prevenção de Duplicidade

- **Sitemap XML (`sitemap.xml`):** Deverá listar exclusivamente as 5 URLs canônicas principais com `https://[DOMINIO_OFICIAL]/...` (e política de privacidade apenas se desejado como página institucional), mantendo consistência de barra final (`/`).
- **Robots.txt (`robots.txt`):** Deverá permitir rastreamento integral das páginas públicas e referenciar a URL absoluta do `sitemap.xml`.
- **Canonical Individual:** Cada página deverá apontar sua `<link rel="canonical">` auto-referenciada para sua própria URL absoluta com protocolo HTTPS e padrão único de domínio (com ou sem `www`, definido na hospedagem).
- **Indexação:** Todas as 5 páginas principais devem estar configuradas para indexação (`index, follow`), sem bloqueios acidentais e sem redirecionamento forçado para âncoras.
- **Prevenção de Conteúdo Duplicado:** Garantir redirecionamento HTTP -> HTTPS e canonicalização de host (`www` vs. não-`www`) e trailing slash (`/pagina/` vs. `/pagina`) na camada de servidor/hospedagem (ex.: Netlify, quando definido).

### 16.3 Desempenho, Semântica, Acessibilidade e Search Console

- **Navegação Mobile-First e Menu Integrado:** Menu principal claro no desktop e menu mobile acessível, garantindo que todas as 5 páginas sejam alcançáveis por links `<a href>` rastreáveis (sem navegação dependente apenas de JavaScript).
- **Breadcrumbs:** Presentes no topo do conteúdo das 4 páginas internas, refletindo a arquitetura de dois níveis (`Início > Área de Atuação`).
- **HTML Semântico e Acessibilidade:** Uso rigoroso de `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, ordem lógica de headings (`H1` -> `H2` -> `H3`), contraste adequado (a validar com a paleta final), foco visível e atributos `aria-*` em acordeões de FAQ e menu mobile.
- **Core Web Vitals e Mídia:** Otimização de imagens (formatos modernos como WebP/AVIF com fallback quando necessário, dimensões explícitas `width`/`height` para evitar CLS, carregamento `lazy` abaixo da dobra e prioridade para a imagem principal da dobra), fontes otimizadas e CSS/JS enxutos.
- **Textos Alternativos (`alt`):** Todas as imagens (logo `/assets/img/logo.png`, foto profissional da médica, eventuais imagens de ambiente) devem receber `alt` descritivo, natural e sem keyword stuffing.
- **Google Search Console (Integração Futura):** Após definição do domínio e publicação, verificar a propriedade do domínio, submeter o `sitemap.xml`, inspecionar as 5 URLs individuais e monitorar cobertura de indexação, Core Web Vitals e consultas locais.

---

## 17. Estratégia de Conversão Ética pelo WhatsApp

O fluxo de conversão foi desenhado para atender às necessidades emocionais e clínicas da paciente sem utilizar formulários ou linguagem apelativa:

- **Canal Único Oficial:** `https://wa.me/5571984214495` (WhatsApp oficial `(71) 98421-4495`).
- **Botão Flutuante Global:** Ativo em todas as páginas (`whatsapp_flutuante: true`), garantindo acesso contínuo sem obstruir a leitura em telas móveis.
- **Ausência de Formulários:** `formularios: false` — elimina fricção e evita tráfego de dados clínicos sensíveis por formulários web.

### Fluxo de Jornada por Página

1. **Acolhimento e Identificação Imediata (Topo / Hero):**
   - A paciente confirma que está diante de uma médica especialista em Saúde da Mulher em Salvador.
   - CTAs disponíveis: `Agende seu exame` (WhatsApp) e, na Home, `Conheça minhas áreas de atuação` (`#areas-de-atuacao`).
2. **Clareza Clínica e Autoridade (Corpo da Página):**
   - Explicação acessível dos exames específicos da página, alinhada às diretrizes médicas (sem promessas de cura ou resultados).
3. **Redução de Dúvidas Práticas (Locais e FAQ):**
   - Clareza sobre atendimento na Alpha Clínica de Imagem (Alphaville I) e atuação hospitalar em Ressonância Magnética (com recomendação de confirmar disponibilidade no agendamento).
4. **Encerramento Acolhedor (CTA Final / Rodapé):**
   - Chamadas suaves (`Agende seu atendimento`, `Entre em contato`, `Agende seu exame`) direcionando ao WhatsApp oficial.

---

## 18. Mapa Estratégico Final

### 18.1 Tabela Consolidada do Site Multipage

| Página | URL | Palavra-Chave Principal | Intenção de Busca | Serviços Relacionados | H1 | Objetivo Estratégico | Principais Links Internos | Objetivo de Conversão |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Home** | `/` | `Radiologista em Salvador` | Comercial Local / Autoridade | Visão geral dos 8 serviços | `Radiologia e Diagnóstico por Imagem da Mulher em Salvador` | Consolidar autoridade médica e distribuir tráfego para as 4 áreas | `#areas-de-atuacao` -> 4 páginas internas; FAQ -> `/endometriose/`, `/segunda-leitura-de-laudos/` | Agendamento via WhatsApp (`Agende seu exame`) ou navegação para área desejada |
| **Endometriose** | `/endometriose/` | `Exames para Endometriose em Salvador` | Investigação Diagnóstica + Local | Ultrassom para Pesquisa e Mapeamento de Endometriose; RM de Pelve para Endometriose | `Exames para Endometriose em Salvador` *(validar com `/03-copy/`)* | Posicionar a médica como referência em imagem de endometriose | Breadcrumb -> Home; Link -> `/saude-ginecologica-reprodutiva/`; Link -> `/segunda-leitura-de-laudos/` | Contato via WhatsApp para preparo, disponibilidade e agendamento |
| **Saúde Mamária** | `/saude-mamaria/` | `Exames de Imagem das Mamas em Salvador` | Investigação Diagnóstica + Local | Ultrassom de Mama; Ressonância Magnética das Mamas | `Exames de Imagem das Mamas em Salvador` *(validar com `/03-copy/`)* | Apresentar exames mamários com acolhimento e clareza de indicações | Breadcrumb -> Home; Link -> `/segunda-leitura-de-laudos/` | Agendamento e orientação de atendimento via WhatsApp |
| **Saúde Ginecológica e Reprodutiva** | `/saude-ginecologica-reprodutiva/` | `Diagnóstico por Imagem Ginecológica em Salvador` | Investigação Diagnóstica Especializada | Avaliação da Infertilidade Feminina; Histerorressonância; Tumores Ginecológicos | `Diagnóstico por Imagem Ginecológica em Salvador` *(validar com `/03-copy/`)* | Cobrir buscas de infertilidade, histerorressonância e tumores ginecológicos | Breadcrumb -> Home; Link -> `/endometriose/`; Link -> `/segunda-leitura-de-laudos/` | Contato via WhatsApp para confirmação de protocolo e agendamento |
| **Segunda Leitura de Laudos** | `/segunda-leitura-de-laudos/` | `Segunda Leitura de Laudos em Salvador` | Decisão / Segunda Opinião | Segunda Leitura de Laudos e Exames de Imagem | `Segunda Leitura de Laudos em Salvador` *(validar com `/03-copy/`)* | Explicar a revisão especializada baseada em imagens originais e história clínica | Breadcrumb -> Home; Links -> `/endometriose/`, `/saude-mamaria/`, `/saude-ginecologica-reprodutiva/` | Contato via WhatsApp para orientações de envio e solicitação de segunda leitura |

### 18.2 Hierarquia Geral e Árvore de Navegação

```text
https://[DOMINIO_OFICIAL]/  (Home — index.html)
├── /endometriose/                     (endometriose/index.html)
├── /saude-mamaria/                    (saude-mamaria/index.html)
├── /saude-ginecologica-reprodutiva/   (saude-ginecologica-reprodutiva/index.html)
├── /segunda-leitura-de-laudos/        (segunda-leitura-de-laudos/index.html)
└── /politica-de-privacidade/          (documento auxiliar legal — previsto no rodapé)
```

### 18.3 Síntese da Distribuição Temática e Fluxo de Conversão

- **Distribuição de Autoridade:** Home concentra termos amplos de especialidade e localidade (`Radiologista em Salvador`, `Diagnóstico por Imagem da Mulher`); páginas internas concentram termos específicos de condições e exames sem sobreposição.
- **Fluxo de Conversão Unificado:** `Descoberta Orgânica / IA -> Acolhimento + Clareza Clínica -> Validação de Autoridade (CRM/RQE e Locais) -> Esclarecimento de Dúvidas -> WhatsApp Oficial (https://wa.me/5571984214495)`.

### 18.4 Pendências de Validação (Consolidado do Briefing + Repositório)

1. Disponibilizar os documentos de textos institucionais e das 5 páginas aprovados em `/03-copy/` *(consolidar os textos finais das cinco páginas)*.
2. Disponibilizar logo (`/assets/img/logo.png`) e fotos profissionais em `/06-assets-cliente/`.
3. Validar a formação e trajetória profissional com a médica (`formacao_profissional.publicar_antes_da_validacao: false`).
4. Validar os conteúdos médicos finais antes da publicação.
5. Confirmar os locais exatos de realização de cada exame e protocolo (clínica vs. cada hospital).
6. Definir os códigos exatos da paleta de cores a partir da identidade visual.
7. Inserir o iframe oficial do Google Maps (`google_maps_iframe`) e confirmar se haverá URL oficial do Facebook.
8. Definir domínio definitivo, hospedagem, repositório GitHub e projeto Netlify.
9. Adicionar avaliações do Google apenas posteriormente, quando disponíveis.

### 18.5 Checklist de Implementação Futura (Etapas Seguintes)

- [ ] Receber e armazenar os textos aprovados das 5 páginas em `/03-copy/`.
- [ ] Conferir se os H1/H2/H3 planejados estão 100% alinhados aos textos aprovados, sem alterar o texto aprovado.
- [ ] Receber logo e imagens em `/06-assets-cliente/` e definir `alt` descritivos e dimensões otimizadas.
- [ ] Confirmar validação do currículo pela médica antes de incluí-lo no blueprint/copy final.
- [ ] Definir domínio oficial para substituir `[DOMINIO_OFICIAL]` em canonicals, Open Graph, Schema, `sitemap.xml` e `robots.txt`.
- [ ] Construir o blueprint visual (`/05-blueprint/`) preservando a ordem exata das seções aprovadas e o menu global integrado.
- [ ] Implementar HTML semântico, breadcrumbs nas 4 páginas internas, links internos contextualizados e botão flutuante do WhatsApp.
- [ ] Implementar dados estruturados (`Physician`, `MedicalClinic`, `WebSite`, `WebPage`/`MedicalWebPage`, `BreadcrumbList` e `FAQPage` onde aplicável) após validação final do conteúdo visível.
- [ ] Configurar `sitemap.xml`, `robots.txt`, canonicals individuais, política de privacidade auxiliar e verificação no Google Search Console após deploy.
