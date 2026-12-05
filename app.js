/* ==========================================================================
   Conecta APS Rosa — Interactive Engine (M3 Expressive Behavior & Data)
   Zero server data collection • Local-only persistence • Full keyboard support
   ========================================================================== */

(function () {
  "use strict";

  const SVGS = window.ROSE_SVGS || {};

  /* ========================================================================
     1. DATA FROM THE PROJECT SPECIFICATION (Google Doc)
     ======================================================================== */
  const MODULES = [
    {
      num: "01",
      title: "Câncer de mama em mulheres jovens",
      category: "corpo",
      tag: "Corpo & Prevenção",
      short: "Conceito, particularidades da doença entre 18 e 39 anos e a importância da detecção precoce.",
      details: "Embora menos frequente em mulheres jovens, o câncer de mama pode ocorrer antes dos 40 anos e frequentemente apresenta características que exigem atenção rápida. Conhecer o tema reduz atrasos na busca por atendimento.",
      art: "bodyAwareness"
    },
    {
      num: "02",
      title: "Conheça seu corpo",
      category: "corpo",
      tag: "Corpo & Prevenção",
      short: "Ilustrações educativas e orientação sobre percepção das mudanças habituais das mamas.",
      details: "Estar atenta ao aspecto habitual das suas mamas no dia a dia ajuda a perceber qualquer mudança nova. Atenção: perceber o próprio corpo não substitui a avaliação clínica realizada por profissionais da UBS.",
      art: "bodyAwareness"
    },
    {
      num: "03",
      title: "Fatores de risco",
      category: "corpo",
      tag: "Corpo & Prevenção",
      short: "Histórico familiar, predisposição hereditária, hábitos de vida e conversa com a equipe da UBS.",
      details: "Fatores como histórico familiar de câncer de mama ou ovário em parentes jovens, predisposição genética hereditária e hábitos de vida devem ser conversados com a equipe da UBS para orientação individualizada.",
      art: "ubsCare"
    },
    {
      num: "04",
      title: "Sinais de alerta",
      category: "corpo",
      tag: "Corpo & Prevenção",
      short: "Nódulos, retrações, alterações de pele e mamilo, secreção espontânea e alterações axilares.",
      details: "Qualquer nódulo persistente, retração de pele, vermelhidão sem causa aparente, secreção espontânea pelo mamilo ou aumento de gânglios na axila deve motivar busca por avaliação clínica na UBS.",
      art: "signNodulo"
    },
    {
      num: "05",
      title: "Quando procurar a UBS",
      category: "sus",
      tag: "UBS, Exames & SUS",
      short: "Busca de atendimento diante de alterações mamárias, independentemente da idade.",
      details: "Você não precisa esperar uma idade específica para ser avaliada diante de um sintoma. A Unidade Básica de Saúde (UBS) é a porta de entrada acolhedora do SUS para escuta qualificada e exame clínico.",
      art: "ubsCare"
    },
    {
      num: "06",
      title: "Rastreamento e diagnóstico precoce",
      category: "sus",
      tag: "UBS, Exames & SUS",
      short: "Diferença entre investigação de sintomas e rastreamento de pessoas assintomáticas.",
      details: "Diagnóstico precoce é investigar prontamente quem tem sintomas ou alterações, em qualquer idade. Rastreamento é realizar exames periódicos em pessoas sem sintomas, seguindo as diretrizes oficiais vigentes.",
      art: "exams"
    },
    {
      num: "07",
      title: "Conheça seus exames",
      category: "sus",
      tag: "UBS, Exames & SUS",
      short: "Entenda a finalidade da mamografia, ultrassonografia e biópsia conforme indicação profissional.",
      details: "Cada exame tem um papel: a ultrassonografia é muito utilizada em mamas jovens mais densas, a mamografia complementa a investigação conforme indicação clínica, e a biópsia confirma ou descarta alterações celulares.",
      art: "exams"
    },
    {
      num: "08",
      title: "Minha jornada no SUS",
      category: "sus",
      tag: "UBS, Exames & SUS",
      short: "Fluxograma clicável do percurso: UBS, avaliação clínica, exames, especialista e acompanhamento.",
      details: "Entenda passo a passo como a rede pública se organiza para cuidar de você. O percurso pode variar conforme o protocolo e o fluxo do seu município.",
      art: "susJourney"
    },
    {
      num: "09",
      title: "Prepare-se para a consulta",
      category: "sus",
      tag: "UBS, Exames & SUS",
      short: "Checklist imprimível ou salvável localmente: início da alteração, histórico familiar e dúvidas.",
      details: "Anote quando a alteração surgiu, se houve mudanças ao longo do ciclo menstrual, exames anteriores e casos na família. Levar suas perguntas anotadas torna a consulta mais tranquila e objetiva.",
      art: "ubsCare"
    },
    {
      num: "10",
      title: "Cuidado integral",
      category: "cuidado",
      tag: "Cuidado, Direitos & Fertilidade",
      short: "Saúde emocional, sexualidade, apoio familiar e continuidade do cuidado após o diagnóstico.",
      details: "Cuidar da saúde vai muito além dos exames: envolve acolhimento emocional, saúde íntima, rede de apoio, diálogo aberto sobre fertilidade e vínculo contínuo com a equipe da Atenção Primária.",
      art: "ubsCare"
    },
    {
      num: "11",
      title: "Direitos da mulher com câncer",
      category: "cuidado",
      tag: "Cuidado, Direitos & Fertilidade",
      short: "Módulo independente sobre prazos legais (30 e 60 dias), reconstrução, FGTS, benefícios e apoio.",
      details: "Conheça a legislação federal e os canais oficiais (serviço social, INSS, Defensoria Pública) que garantem proteção e acesso oportuno durante a investigação e o tratamento.",
      art: "rights"
    },
    {
      num: "12",
      title: "Mitos e verdades",
      category: "cuidado",
      tag: "Cuidado, Direitos & Fertilidade",
      short: "Cards interativos que desmistificam crenças comuns com respostas comentadas e embasadas.",
      details: "Informação de qualidade combate o medo e a desinformação. Explore nossos cards clicáveis na seção Mitos e Verdades para esclarecer as dúvidas mais frequentes entre mulheres jovens.",
      art: "bodyAwareness"
    },
    {
      num: "13",
      title: "Fertilidade e preservação reprodutiva",
      category: "cuidado",
      tag: "Cuidado, Direitos & Fertilidade",
      short: "Módulo independente sobre impacto dos tratamentos, opções de preservação e perguntas à equipe.",
      details: "Converse com a equipe oncológica e de reprodução humana o quanto antes sobre como os tratamentos podem impactar a reserva ovariana e quais caminhos podem ser avaliados no seu caso.",
      art: "fertility"
    }
  ];

  const WARNING_SIGNS = [
    {
      title: "Nódulo ou caroço",
      desc: "Caroço perceptível na mama, geralmente indolor, endurecido ou persistente após o ciclo menstrual.",
      svg: "signNodulo"
    },
    {
      title: "Retração ou abaulamento",
      desc: "Afundamento, repuxamento da pele ou alteração visível no contorno habitual da mama.",
      svg: "signRetracao"
    },
    {
      title: "Alteração de pele",
      desc: "Vermelhidão persistente, inchaço ou textura parecida com casca de laranja.",
      svg: "signPele"
    },
    {
      title: "Secreção espontânea",
      desc: "Saída de líquido pelo mamilo sem apertar, principalmente se for em apenas uma mama ou com sangue.",
      svg: "signSecrecao"
    },
    {
      title: "Alteração axilar",
      desc: "Pequenos caroços ou inchaço persistente na região da axila ou próximo à clavícula.",
      svg: "signAxila"
    }
  ];

  const JOURNEY_STEPS = [
    {
      step: "1",
      title: "Acolhimento na UBS",
      subtitle: "Relato de sintomas e dúvidas",
      desc: "A Unidade Básica de Saúde (UBS) é a sua porta de entrada no SUS. Ao perceber qualquer alteração mamária ou ter dúvidas sobre histórico familiar, procure a recepção ou equipe de enfermagem para acolhimento.",
      note: "Você tem direito ao acolhimento diante de sintomas mamários em qualquer idade.",
      art: "ubsCare"
    },
    {
      step: "2",
      title: "Avaliação clínica",
      subtitle: "Histórico e exame conforme indicação",
      desc: "A médica ou o enfermeiro da APS ouvirá sua história clínica, histórico familiar e realizará o exame clínico das mamas para avaliar a necessidade de investigação complementar.",
      note: "Leve suas anotações e exames anteriores — eles ajudam muito na avaliação.",
      art: "bodyAwareness"
    },
    {
      step: "3",
      title: "Investigação diagnóstica",
      subtitle: "Exames quando indicados",
      desc: "Conforme a avaliação clínica, a equipe poderá solicitar exames de imagem (como ultrassonografia e/ou mamografia) e, se necessário, biópsia para esclarecimento seguro.",
      note: "Quando há hipótese principal de neoplasia maligna e solicitação fundamentada, a legislação prevê prazo de até 30 dias para exames diagnósticos.",
      art: "exams"
    },
    {
      step: "4",
      title: "Atenção especializada",
      subtitle: "Encaminhamento quando necessário",
      desc: "Nos casos em que for indicado acompanhamento com mastologia ou oncologia, a UBS realiza o encaminhamento regulado para o serviço especializado da rede SUS.",
      note: "A partir do diagnóstico confirmado em laudo patológico, a Lei 12.732/2012 prevê início do primeiro tratamento em até 60 dias.",
      art: "susJourney"
    },
    {
      step: "5",
      title: "Continuidade do cuidado",
      subtitle: "Acompanhamento pela APS",
      desc: "Mesmo durante ou após o atendimento especializado, a equipe da UBS continua acompanhando você de forma integral: saúde emocional, orientações, rede de apoio e retorno periódico.",
      note: "O percurso pode variar conforme protocolos oficiais e fluxos locais do seu município; este fluxograma não substitui avaliação individual.",
      art: "ubsCare"
    }
  ];

  const MYTHS = [
    {
      statement: "“Mulheres jovens (abaixo dos 40 anos) não desenvolvem câncer de mama.”",
      verdict: "MITO",
      isTruth: false,
      explanation: "Embora seja mais comum após os 50 anos, o câncer de mama pode acontecer em mulheres jovens. Por isso, qualquer sinal de alerta precisa ser avaliado na UBS independentemente da idade."
    },
    {
      statement: "“O autoexame substitui a avaliação clínica na UBS ou os exames indicados.”",
      verdict: "MITO",
      isTruth: false,
      explanation: "Conhecer o próprio corpo é importante para perceber mudanças habituais, mas não substitui o exame clínico por profissional de saúde nem os exames diagnósticos quando indicados."
    },
    {
      statement: "“Nem todo nódulo na mama é câncer, mas todo nódulo novo merece avaliação.”",
      verdict: "VERDADE",
      isTruth: true,
      explanation: "Em mulheres jovens, a maioria das alterações mamárias é benigna (como cistos e fibroadenomas). Ainda assim, somente a avaliação clínica e os exames adequados podem diferenciar com segurança."
    },
    {
      statement: "“Só devo procurar a UBS se o nódulo estiver doendo.”",
      verdict: "MITO",
      isTruth: false,
      explanation: "Na maioria das vezes, alterações suspeitas iniciais são indolores. Não espere sentir dor para procurar acolhimento na sua Unidade Básica de Saúde."
    }
  ];

  const RIGHTS = [
    {
      icon: "schedule",
      title: "Diagnóstico em até 30 dias",
      short: "Prazo legal para exames diagnósticos diante de hipótese principal de neoplasia maligna.",
      what: "Garante a realização dos exames necessários à elucidação diagnóstica no SUS no prazo de até 30 dias quando houver hipótese principal de neoplasia maligna e solicitação médica fundamentada.",
      who: "Pessoas atendidas no SUS com suspeita fundamentada registrada por profissional médico.",
      docs: "Documento de identidade, Cartão Nacional de Saúde (CNS) e pedido médico fundamentado.",
      steps: "Solicite o registro na UBS, acompanhe o agendamento na regulação municipal e, em caso de atraso, procure a Ouvidoria do SUS ou o serviço social.",
      channel: "UBS, Secretaria Municipal de Saúde e Ouvidoria do SUS (Disque 136).",
      law: "Lei nº 12.732/2012 (alterada pela Lei nº 13.896/2019)."
    },
    {
      icon: "event_available",
      title: "Primeiro tratamento em até 60 dias",
      short: "Prazo legal a partir do diagnóstico firmado em laudo patológico no SUS.",
      what: "Assegura o início do primeiro tratamento oncológico no SUS (cirurgia, quimioterapia ou radioterapia) em até 60 dias contados da assinatura do laudo patológico, ou prazo menor conforme necessidade terapêutica.",
      who: "Pacientes com diagnóstico de neoplasia maligna confirmado em laudo anatomopatológico.",
      docs: "Laudo patológico assinado, encaminhamento da rede, RG/CPF e Cartão SUS.",
      steps: "Com o laudo em mãos, confirme o encaminhamento para a unidade habilitada em oncologia (UNACON/CACON) e guarde o protocolo de regulação.",
      channel: "UBS, serviço social do hospital, Ouvidoria do SUS (136) e Defensoria Pública.",
      law: "Lei nº 12.732/2012."
    },
    {
      icon: "healing",
      title: "Reconstrução mamária",
      short: "Direito à cirurgia reparadora e acompanhamento após tratamento cirúrgico.",
      what: "Garante a cirurgia plástica reparadora da mama pelo SUS nos casos de mutilação decorrente de tratamento de câncer, podendo ser imediata quando houver condições técnicas, ou posterior.",
      who: "Mulheres submetidas a cirurgia oncológica mamária no SUS com indicação clínica.",
      docs: "Relatório médico/cirúrgico, exames e Cartão SUS.",
      steps: "Converse com a equipe de mastologia sobre o planejamento cirúrgico e solicite o registro no prontuário.",
      channel: "Serviço de mastologia/oncologia e UBS de referência.",
      law: "Lei nº 9.797/1999 e atualizações (Lei nº 12.802/2013 e Lei nº 13.770/2018)."
    },
    {
      icon: "account_balance_wallet",
      title: "FGTS e PIS/PASEP",
      short: "Possibilidade de saque conforme regras vigentes e elegibilidade.",
      what: "Permite solicitar o saque do saldo disponível do FGTS (e eventual acesso a valores de PIS/PASEP) em caso de neoplasia maligna da trabalhadora ou de dependente.",
      who: "Trabalhadoras com saldo em conta do FGTS e documentação médica exigida pelas normas vigentes.",
      docs: "Laudo médico atualizado com CID, exame anatomopatológico, RG, CPF e carteira de trabalho.",
      steps: "Verifique a lista atualizada de documentos no aplicativo FGTS ou agência da Caixa Econômica Federal.",
      channel: "App FGTS / Caixa Econômica Federal e Banco do Brasil (PASEP).",
      law: "Lei nº 8.036/1990 (art. 20) e normas vigentes da Caixa."
    },
    {
      icon: "work_history",
      title: "Benefícios previdenciários e assistenciais",
      short: "Afastamento laboral, auxílio por incapacidade e BPC conforme critérios.",
      what: "Possibilidade de requerer benefício por incapacidade temporária/permanente (INSS) ou Benefício de Prestação Continuada (BPC/LOAS), observando critérios de elegibilidade e perícia.",
      who: "Seguradas do INSS (com regras específicas de isenção de carência em casos elegíveis) ou pessoas em vulnerabilidade socioeconômica (BPC).",
      docs: "Atestados, laudos médicos detalhados, exames e documentos pessoais.",
      steps: "Agende o requerimento pelo portal/aplicativo Meu INSS ou telefone 135, com apoio do serviço social se precisar.",
      channel: "Meu INSS (gov.br/inss) e Central 135.",
      law: "Lei nº 8.213/1991 e Lei nº 8.742/1993 (LOAS)."
    },
    {
      icon: "receipt_long",
      title: "Isenção de Imposto de Renda",
      short: "Aplicável sobre rendimentos elegíveis (como aposentadoria/pensão), não sobre todo rendimento.",
      what: "Isenção de IR especificamente sobre proventos de aposentadoria, reforma ou pensão para pessoas com neoplasia maligna, mediante laudo oficial. Não se aplica a salários da ativa.",
      who: "Pessoas que recebem proventos elegíveis e possuem laudo médico pericial conforme exigência legal.",
      docs: "Laudo médico oficial emitido por serviço médico da União, Estados, DF ou Municípios e comprovantes de rendimentos.",
      steps: "Solicite o laudo no serviço oficial e protocole o pedido junto à fonte pagadora (ex.: INSS) ou Receita Federal.",
      channel: "Receita Federal e Meu INSS.",
      law: "Lei nº 7.713/1988 (art. 6º, XIV)."
    },
    {
      icon: "commute",
      title: "Tratamento Fora de Domicílio (TFD)",
      short: "Apoio para deslocamento quando o tratamento não está disponível no município.",
      what: "Auxílio destinado a viabilizar transporte (e, conforme critério local, ajuda de custo) para pacientes do SUS cujo tratamento indicado não existe em seu município de residência.",
      who: "Usuárias do SUS com encaminhamento médico formal pela rede pública, conforme regras estaduais e municipais.",
      docs: "Laudo TFD preenchido pelo médico, RG, CPF, comprovante de residência e Cartão SUS.",
      steps: "Procure o setor de TFD na Secretaria Municipal de Saúde antes da data da consulta/exame fora da cidade.",
      channel: "Secretaria Municipal de Saúde / Setor de TFD.",
      law: "Portaria SAS/MS nº 55/1999 e normas locais do SUS."
    },
    {
      icon: "support_agent",
      title: "Onde buscar ajuda",
      short: "UBS, serviço social, INSS, Defensoria Pública e canais oficiais.",
      what: "Rede de apoio institucional gratuita para orientar sobre documentos, prazos, benefícios e garantia de acesso à saúde.",
      who: "Qualquer usuária ou familiar em busca de orientação segura.",
      docs: "Leve sempre documentos pessoais, Cartão SUS, exames e protocolos de atendimento.",
      steps: "Comece conversando com o serviço social da UBS ou do hospital de referência; se houver negativa ou demora injustificada, acione a Ouvidoria do SUS ou a Defensoria Pública.",
      channel: "UBS • Ouvidoria SUS (136) • INSS (135) • Defensoria Pública.",
      law: "Constituição Federal (art. 196) e Lei Orgânica da Saúde (Lei nº 8.080/1990)."
    }
  ];

  const FERTILITY_TOPICS = [
    {
      title: "Quimioterapia, reserva ovariana e menopausa precoce",
      body: "Alguns medicamentos quimioterápicos podem reduzir temporária ou permanentemente a reserva ovariana, podendo levar à insuficiência ovariana ou menopausa precoce. O impacto varia conforme a idade, o tipo de medicamento e a dose."
    },
    {
      title: "Hormonioterapia e planejamento reprodutivo",
      body: "A hormonioterapia costuma ser utilizada por vários anos em tumores com receptores hormonais positivos e exige atenção ao planejamento reprodutivo. Nunca suspenda ou altere a medicação por conta própria; converse sempre com a equipe oncológica."
    },
    {
      title: "Congelamento de óvulos e embriões",
      body: "São as técnicas mais estabelecidas de preservação da fertilidade, realizadas antes do início da quimioterapia quando há janela clínica segura. Envolvem estimulação ovariana controlada, coleta e criopreservação, com limitações e critérios individuais."
    },
    {
      title: "Criopreservação de tecido ovariano",
      body: "Técnica de indicação individualizada, geralmente considerada quando não há tempo hábil para estimulação ovariana ou em situações clínicas específicas avaliadas por equipe especializada."
    },
    {
      title: "Supressão ovariana durante a quimioterapia",
      body: "O uso de medicações para supressão ovariana temporária pode oferecer possíveis benefícios na proteção da função ovariana em alguns perfis, mas apresenta limitações e não substitui técnicas estabelecidas de preservação como congelamento de óvulos/embriões."
    },
    {
      title: "Gestação após o câncer de mama",
      body: "A possibilidade e o momento seguro para uma gestação após o tratamento exigem avaliação individualizada conjunta da equipe oncológica e reprodutiva, considerando o tipo de tumor e o tempo de acompanhamento."
    },
    {
      title: "Predisposição genética hereditária e aconselhamento",
      body: "Em mulheres jovens ou com histórico familiar marcante, o aconselhamento genético ajuda a esclarecer riscos hereditários e apoiar decisões informadas sobre acompanhamento e planejamento familiar."
    },
    {
      title: "Sexualidade, libido, saúde íntima e acolhimento na APS",
      body: "Alterações hormonais e emocionais podem afetar libido, lubrificação e bem-estar íntimo. A equipe da UBS é um espaço seguro para conversar sobre qualidade de vida e cuidado integral sem julgamentos."
    },
    {
      title: "Encaminhamento precoce e disponibilidade no SUS",
      body: "Quanto mais cedo o assunto for conversado após o diagnóstico, maiores são as possibilidades de avaliação oportuna. A oferta de técnicas de reprodução humana assistida no SUS varia conforme o estado e o fluxo local."
    }
  ];

  const DEFAULT_QUESTIONS = [
    "Meu tratamento pode afetar minha fertilidade?",
    "Quais opções de preservação são adequadas ao meu caso?",
    "Posso ser encaminhada antes do início do tratamento?",
    "Como conciliar o planejamento reprodutivo com o tratamento oncológico?",
    "Quando surgiu minha alteração mamária e quais exames anteriores devo levar?"
  ];

  const QUIZ_QUESTIONS = [
    {
      q: "1. Uma mulher de 26 anos percebe um caroço indolor na mama. O que ela deve fazer?",
      options: [
        "Esperar completar 40 ou 50 anos para fazer exames de rotina.",
        "Procurar a Unidade Básica de Saúde (UBS) para acolhimento e avaliação clínica.",
        "Fazer apenas autoexame em casa por alguns meses para ver se some."
      ],
      correct: 1,
      feedback: "Correto! Diante de qualquer alteração mamária, a busca por avaliação clínica na UBS deve ocorrer independentemente da idade."
    },
    {
      q: "2. Sobre conhecer o próprio corpo e perceber alterações mamárias, qual afirmação está correta?",
      options: [
        "Perceber o corpo ajuda a notar mudanças habituais, mas não substitui avaliação clínica.",
        "O autoexame mensal substitui completamente consultas médicas e exames de imagem.",
        "Somente alterações dolorosas precisam ser avaliadas por profissionais."
      ],
      correct: 0,
      feedback: "Exato! Estar atenta ao próprio corpo fortalece a autonomia, mas a avaliação profissional na UBS continua indispensável."
    },
    {
      q: "3. Segundo a legislação federal (Lei 12.732/2012 e alterações), qual é o prazo legal no SUS para iniciar o primeiro tratamento oncológico após laudo patológico firmado?",
      options: [
        "Até 180 dias.",
        "Até 60 dias (ou prazo menor conforme necessidade terapêutica).",
        "Não existe prazo previsto em lei."
      ],
      correct: 1,
      feedback: "Muito bem! A Lei 12.732/2012 assegura início do primeiro tratamento no SUS em até 60 dias a partir do diagnóstico firmado em laudo patológico."
    },
    {
      q: "4. Sobre fertilidade e hormonioterapia no tratamento do câncer de mama:",
      options: [
        "A mulher pode suspender a hormonioterapia por conta própria quando desejar engravidar.",
        "O planejamento reprodutivo deve ser conversado com a equipe médica, nunca suspendendo medicações por conta própria.",
        "Não existe nenhuma conversa possível sobre preservação antes do tratamento."
      ],
      correct: 1,
      feedback: "Perfeito! Jamais se deve suspender medicações por conta própria. O ideal é conversar cedo com a equipe oncológica e reprodutiva."
    },
    {
      q: "5. Qual é o papel da Atenção Primária à Saúde (UBS) na jornada do cuidado no SUS?",
      options: [
        "Apenas entregar encaminhamentos e encerrar o vínculo com a paciente.",
        "Realizar acolhimento, avaliação clínica, coordenar encaminhamentos e manter a continuidade do cuidado.",
        "Substituir o hospital oncológico em todas as cirurgias e quimioterapias."
      ],
      correct: 1,
      feedback: "Isso mesmo! A APS acolhe, avalia, articula a rede especializada quando necessário e acompanha a mulher de forma contínua e integral."
    }
  ];

  /* ========================================================================
     2. MOUNT CUSTOM PINK VECTOR ILLUSTRATIONS & ROSES
     ======================================================================== */
  function mountIllustrations() {
    const brandSlot = document.getElementById("brand-logo-slot");
    if (brandSlot) brandSlot.innerHTML = SVGS.brandLogo || "";

    const heroSlot = document.getElementById("hero-svg-slot");
    if (heroSlot) heroSlot.innerHTML = SVGS.heroComposition || "";

    const rightsSlot = document.getElementById("highlight-rights-svg");
    if (rightsSlot) rightsSlot.innerHTML = SVGS.rights || "";

    const fertilitySlot = document.getElementById("highlight-fertility-svg");
    if (fertilitySlot) fertilitySlot.innerHTML = SVGS.fertility || "";

    // Floating delicate rose petals in hero
    const petalLayer = document.getElementById("petal-layer");
    if (petalLayer && SVGS.floatingPetal) {
      petalLayer.innerHTML = [1, 2, 3, 4]
        .map((n) => `<div class="floating-petal floating-petal--${n}">${SVGS.floatingPetal}</div>`)
        .join("");
    }

    // Rose dividers
    document.querySelectorAll("[data-rose-divider]").forEach((el) => {
      el.innerHTML = SVGS.roseDivider || "";
    });

    // Discreet modern botanical rose vines on page sides
    const leftVine = document.getElementById("side-vine-left");
    const rightVine = document.getElementById("side-vine-right");
    if (leftVine && SVGS.sideRoseVine) leftVine.innerHTML = SVGS.sideRoseVine;
    if (rightVine && SVGS.sideRoseVine) rightVine.innerHTML = SVGS.sideRoseVine;
  }

  /* ========================================================================
     3. THEME SWITCHER (M3 Light / Dark)
     ======================================================================== */
  function initTheme() {
    const root = document.documentElement;
    const btn = document.getElementById("theme-toggle-btn");
    const icon = document.getElementById("theme-icon");
    const saved = localStorage.getItem("conecta-aps-theme");

    if (saved === "dark") {
      root.setAttribute("data-theme", "dark");
      if (icon) icon.textContent = "light_mode";
    }

    if (btn) {
      btn.addEventListener("click", () => {
        const isDark = root.getAttribute("data-theme") === "dark";
        if (isDark) {
          root.removeAttribute("data-theme");
          localStorage.setItem("conecta-aps-theme", "light");
          if (icon) icon.textContent = "dark_mode";
          showSnackbar("Tema claro rosa ativado");
        } else {
          root.setAttribute("data-theme", "dark");
          localStorage.setItem("conecta-aps-theme", "dark");
          if (icon) icon.textContent = "light_mode";
          showSnackbar("Tema escuro vinho ativado");
        }
      });
    }
  }

  /* ========================================================================
     4. TOP APP BAR SCROLL + MOBILE NAVIGATION DRAWER
     ======================================================================== */
  function initNavigation() {
    const topBar = document.getElementById("top-app-bar");
    window.addEventListener("scroll", () => {
      if (topBar) topBar.classList.toggle("is-scrolled", window.scrollY > 12);
    }, { passive: true });

    const openBtn = document.getElementById("mobile-menu-open");
    const bottomMenuBtn = document.getElementById("mobile-bottom-menu-btn");
    const closeBtn = document.getElementById("mobile-menu-close");
    const drawer = document.getElementById("mobile-nav-drawer");
    const backdrop = document.getElementById("nav-drawer-backdrop");

    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      backdrop.setAttribute("aria-hidden", String(!open));
      if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
      if (open && closeBtn) closeBtn.focus();
      if (!open && openBtn) openBtn.focus();
    }

    if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
    if (bottomMenuBtn) bottomMenuBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });
  }

  /* ========================================================================
     5. M3 DIALOG & SNACKBAR HELPERS
     ======================================================================== */
  const dialogBackdrop = document.getElementById("m3-dialog-backdrop");
  const dialogEyebrow = document.getElementById("dialog-eyebrow");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");
  const dialogCloseBtn = document.getElementById("dialog-close-btn");
  const dialogOkBtn = document.getElementById("dialog-ok-btn");
  let lastFocusedEl = null;

  function openDialog({ eyebrow, title, html }) {
    lastFocusedEl = document.activeElement;
    dialogEyebrow.textContent = eyebrow || "";
    dialogTitle.textContent = title || "";
    dialogBody.innerHTML = html || "";
    dialogBackdrop.classList.add("is-open");
    dialogBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    dialogCloseBtn.focus();
  }

  function closeDialog() {
    dialogBackdrop.classList.remove("is-open");
    dialogBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (dialogCloseBtn) dialogCloseBtn.addEventListener("click", closeDialog);
  if (dialogOkBtn) dialogOkBtn.addEventListener("click", closeDialog);
  if (dialogBackdrop) {
    dialogBackdrop.addEventListener("click", (e) => {
      if (e.target === dialogBackdrop) closeDialog();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dialogBackdrop.classList.contains("is-open")) {
      closeDialog();
    }
  });

  let snackbarTimer = null;
  function showSnackbar(message) {
    const bar = document.getElementById("m3-snackbar");
    const txt = document.getElementById("snackbar-text");
    if (!bar || !txt) return;
    txt.textContent = message;
    bar.classList.add("is-visible");
    clearTimeout(snackbarTimer);
    snackbarTimer = setTimeout(() => bar.classList.remove("is-visible"), 3200);
  }

  function openUbsDialog() {
    openDialog({
      eyebrow: "Acolhimento na Atenção Primária (SUS)",
      title: "Quando procurar a UBS?",
      html: `
        <div style="max-width:220px;margin:0 auto 16px;">${SVGS.ubsCare || ""}</div>
        <p class="md-body-medium" style="margin-top:0;">
          Procure a sua <strong>Unidade Básica de Saúde (UBS)</strong> sempre que perceber qualquer alteração nas mamas ou axilas — <strong>independentemente da sua idade</strong> — ou quando tiver dúvidas sobre histórico familiar.
        </p>
        <ul style="padding-left:18px;color:var(--md-sys-color-on-surface-variant);line-height:1.65;">
          <li><strong>Acolhimento:</strong> você tem direito à escuta qualificada pela equipe de saúde.</li>
          <li><strong>Avaliação clínica:</strong> o profissional avalia os sintomas e indica os exames necessários.</li>
          <li><strong>Sem precisar esperar:</strong> não aguarde sentir dor ou atingir uma idade específica para investigar uma mudança nova.</li>
        </ul>
      `
    });
  }

  /* ========================================================================
     6. RENDER 13 EDUCATIONAL MODULES AS AUTOPLAY M3 EXPRESSIVE CAROUSEL
     ======================================================================== */
  const MODULE_ANCHORS = {
    "04": { href: "#sinais", label: "Ver sinais de alerta" },
    "08": { href: "#jornada-sus", label: "Explorar fluxograma do SUS" },
    "09": { href: "#fertilidade", label: "Abrir checklist da consulta" },
    "11": { href: "#direitos", label: "Ir para Direitos" },
    "12": { href: "#mitos", label: "Ver Mitos e Verdades" },
    "13": { href: "#fertilidade", label: "Ir para Fertilidade" }
  };

  let carouselList = MODULES;
  let carouselIndex = 0;
  let autoplayEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let autoplayHoverPaused = false;
  let autoplayStartTime = performance.now();
  let autoplayRafId = null;
  const AUTOPLAY_INTERVAL_MS = 4500;

  function updateCarouselUI() {
    const counter = document.getElementById("carousel-counter");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const dots = document.querySelectorAll("#carousel-dots .carousel-dot");
    const slides = document.querySelectorAll("#modules-carousel-track .module-slide");
    const total = carouselList.length;

    if (counter) {
      const currStr = String(carouselIndex + 1).padStart(2, "0");
      const totStr = String(total).padStart(2, "0");
      counter.textContent = `${currStr} / ${totStr}`;
    }
    if (prevBtn) prevBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;

    slides.forEach((s, i) => {
      s.classList.toggle("is-active", i === carouselIndex);
    });

    dots.forEach((dot, i) => {
      if (i === carouselIndex) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  function scrollToSlide(index, resetTimer = true) {
    const track = document.getElementById("modules-carousel-track");
    if (!track) return;
    const slides = track.querySelectorAll(".module-slide");
    if (!slides.length) return;
    const wrapped = ((index % slides.length) + slides.length) % slides.length;
    carouselIndex = wrapped;
    const target = slides[wrapped];
    if (target) {
      track.scrollTo({ left: target.offsetLeft - 4, behavior: "smooth" });
    }
    if (resetTimer) autoplayStartTime = performance.now();
    updateCarouselUI();
  }

  function tickAutoplay(now) {
    const fill = document.getElementById("carousel-autoplay-fill");
    if (autoplayEnabled && !autoplayHoverPaused && carouselList.length > 1) {
      const elapsed = now - autoplayStartTime;
      const pct = Math.min(100, (elapsed / AUTOPLAY_INTERVAL_MS) * 100);
      if (fill) fill.style.width = `${pct}%`;
      if (elapsed >= AUTOPLAY_INTERVAL_MS) {
        autoplayStartTime = now;
        scrollToSlide(carouselIndex + 1, false);
      }
    } else {
      autoplayStartTime = now;
      if (fill && !autoplayEnabled) fill.style.width = "0%";
    }
    autoplayRafId = requestAnimationFrame(tickAutoplay);
  }

  function renderModules(filter = "todos") {
    const track = document.getElementById("modules-carousel-track");
    const dotsWrap = document.getElementById("carousel-dots");
    if (!track) return;

    carouselList = filter === "todos" ? MODULES : MODULES.filter((m) => m.category === filter);
    carouselIndex = 0;
    autoplayStartTime = performance.now();

    track.innerHTML = carouselList
      .map((m, idx) => {
        const anchor = MODULE_ANCHORS[m.num];
        return `
        <article class="module-slide ${idx === 0 ? "is-active" : ""}" data-module-num="${m.num}">
          <div>
            <div class="module-card__top" style="margin-bottom:14px;">
              <span class="module-card__num">${m.num}</span>
              <span class="module-card__tag">${m.tag}</span>
            </div>
            <div class="module-slide__art">${SVGS[m.art] || ""}</div>
            <h3 class="md-title-large" style="margin:16px 0 8px;">${m.title}</h3>
            <p class="module-slide__summary">${m.short}</p>
            <p class="module-card__desc">${m.details}</p>
          </div>
          ${
            anchor
              ? `<a href="${anchor.href}" class="module-card__cta">
                   ${anchor.label}
                   <span class="material-symbols-rounded" aria-hidden="true" style="font-size:18px;">arrow_forward</span>
                 </a>`
              : ""
          }
        </article>
      `;
      })
      .join("");

    if (dotsWrap) {
      dotsWrap.innerHTML = carouselList
        .map(
          (m, i) => `
          <button type="button" class="carousel-dot" data-slide-idx="${i}" aria-label="Ir para módulo ${m.num}: ${m.title}" ${i === 0 ? 'aria-current="true"' : ""}></button>
        `
        )
        .join("");

      dotsWrap.querySelectorAll(".carousel-dot").forEach((dot) => {
        dot.addEventListener("click", () => scrollToSlide(Number(dot.dataset.slideIdx)));
      });
    }

    track.scrollTo({ left: 0, behavior: "auto" });
    updateCarouselUI();
  }

  function initModuleFilters() {
    const container = document.getElementById("module-filters");
    if (container) {
      container.querySelectorAll(".md-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          container.querySelectorAll(".md-chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
          chip.setAttribute("aria-pressed", "true");
          renderModules(chip.dataset.filter);
        });
      });
    }

    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const autoBtn = document.getElementById("carousel-autoplay-btn");
    const autoIcon = document.getElementById("carousel-autoplay-icon");
    const viewport = document.getElementById("modules-carousel-viewport");
    const track = document.getElementById("modules-carousel-track");

    if (prevBtn) prevBtn.addEventListener("click", () => scrollToSlide(carouselIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => scrollToSlide(carouselIndex + 1));

    if (autoBtn && autoIcon) {
      autoIcon.textContent = autoplayEnabled ? "pause" : "play_arrow";
      autoBtn.addEventListener("click", () => {
        autoplayEnabled = !autoplayEnabled;
        autoIcon.textContent = autoplayEnabled ? "pause" : "play_arrow";
        autoBtn.setAttribute("aria-label", autoplayEnabled ? "Pausar avanço automático" : "Retomar avanço automático");
        autoplayStartTime = performance.now();
      });
    }

    if (viewport) {
      viewport.addEventListener("mouseenter", () => { autoplayHoverPaused = true; });
      viewport.addEventListener("mouseleave", () => { autoplayHoverPaused = false; autoplayStartTime = performance.now(); });
      viewport.addEventListener("focusin", () => { autoplayHoverPaused = true; });
      viewport.addEventListener("focusout", () => { autoplayHoverPaused = false; autoplayStartTime = performance.now(); });
    }

    if (track) {
      let scrollTimer = null;
      track.addEventListener(
        "scroll",
        () => {
          clearTimeout(scrollTimer);
          scrollTimer = setTimeout(() => {
            const slides = Array.from(track.querySelectorAll(".module-slide"));
            if (!slides.length) return;
            let closestIdx = 0;
            let minDist = Infinity;
            slides.forEach((s, idx) => {
              const dist = Math.abs(s.offsetLeft - track.scrollLeft);
              if (dist < minDist) {
                minDist = dist;
                closestIdx = idx;
              }
            });
            if (closestIdx !== carouselIndex) {
              carouselIndex = closestIdx;
              autoplayStartTime = performance.now();
              updateCarouselUI();
            }
          }, 80);
        },
        { passive: true }
      );

      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          scrollToSlide(carouselIndex + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          scrollToSlide(carouselIndex - 1);
        }
      });
    }

    if (!autoplayRafId) {
      autoplayStartTime = performance.now();
      autoplayRafId = requestAnimationFrame(tickAutoplay);
    }
  }

  /* ========================================================================
     7. RENDER WARNING SIGNS (PINK VECTORS)
     ======================================================================== */
  function renderWarningSigns() {
    const grid = document.getElementById("signs-grid");
    if (!grid) return;

    grid.innerHTML = WARNING_SIGNS.map(
      (s) => `
      <article class="sign-card reveal is-visible">
        <div class="sign-card__svg">${SVGS[s.svg] || ""}</div>
        <div>
          <h3 class="md-title-medium" style="margin-bottom:4px;">${s.title}</h3>
          <p class="md-body-medium" style="margin:0;font-size:0.89rem;">${s.desc}</p>
        </div>
      </article>
    `
    ).join("");

    // Educational feedback when checking items (NEVER diagnoses or reassures)
    const checks = document.querySelectorAll(".sign-check");
    const box = document.getElementById("signs-guidance-box");
    checks.forEach((chk) => {
      chk.addEventListener("change", () => {
        const count = document.querySelectorAll(".sign-check:checked").length;
        if (!box) return;
        if (count > 0) {
          box.innerHTML = `
            <span class="material-symbols-rounded" aria-hidden="true" style="color:var(--md-sys-color-primary);flex-shrink:0;">medical_information</span>
            <span>Você marcou <strong>${count} observação(ões)</strong> para comentar na consulta. Este checklist não realiza diagnóstico — procure a equipe da sua UBS para avaliação clínica acolhedora.</span>
          `;
        } else {
          box.innerHTML = `
            <span class="material-symbols-rounded" aria-hidden="true" style="color:var(--md-sys-color-primary);flex-shrink:0;">health_and_safety</span>
            <span><strong>Importante:</strong> este checklist não calcula risco individual e não emite diagnóstico. Mesmo sem marcar itens, qualquer dúvida ou mudança persistente merece avaliação clínica na UBS, independentemente da idade.</span>
          `;
        }
      });
    });
  }

  /* ========================================================================
     8. INTERACTIVE SUS JOURNEY FLOWCHART (Section 10)
     ======================================================================== */
  function renderJourney() {
    const listEl = document.getElementById("journey-steps");
    if (!listEl) return;

    function selectStep(index, animate = true) {
      const item = JOURNEY_STEPS[index];
      listEl.querySelectorAll(".journey-step-btn").forEach((b, i) => {
        if (i === index) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
      });
      const inner = document.getElementById("journey-detail-inner");
      if (inner && animate) {
        inner.classList.remove("is-transitioning");
        void inner.offsetWidth;
        inner.classList.add("is-transitioning");
      }
      document.getElementById("journey-detail-svg").innerHTML = SVGS[item.art] || "";
      document.getElementById("journey-detail-step-label").textContent = `Etapa ${item.step} de ${JOURNEY_STEPS.length}`;
      document.getElementById("journey-detail-title").textContent = item.title;
      document.getElementById("journey-detail-desc").textContent = item.desc;
      document.getElementById("journey-detail-note").textContent = item.note;
    }

    listEl.innerHTML = JOURNEY_STEPS.map(
      (s, i) => `
      <div role="listitem">
        <button type="button" class="journey-step-btn" data-step-index="${i}">
          <span class="journey-step-num">${s.step}</span>
          <span>
            <strong style="display:block;font-size:1.02rem;">${s.title}</strong>
            <span style="font-size:0.86rem;opacity:0.85;">${s.subtitle}</span>
          </span>
        </button>
        ${i < JOURNEY_STEPS.length - 1 ? '<div class="journey-connector" aria-hidden="true"></div>' : ""}
      </div>
    `
    ).join("");

    listEl.querySelectorAll(".journey-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectStep(Number(btn.dataset.stepIndex)));
    });

    selectStep(0, false);
  }

  /* ========================================================================
     9. MITOS E VERDADES (Fixed-Height Color-Morphing Cards)
     ======================================================================== */
  function renderMyths() {
    const grid = document.getElementById("myths-grid");
    if (!grid) return;

    grid.innerHTML = MYTHS.map(
      (m, i) => `
      <button type="button" class="myth-card ${m.isTruth ? "is-truth" : "is-myth"} reveal is-visible" aria-expanded="false" data-myth-idx="${i}">
        <div class="myth-card__face myth-card__front">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
            <strong style="font-size:1.05rem;line-height:1.45;">${m.statement}</strong>
            <span class="material-symbols-rounded" aria-hidden="true" style="color:var(--md-sys-color-primary);flex-shrink:0;">touch_app</span>
          </div>
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;color:var(--md-sys-color-primary);font-weight:700;">
            Toque para revelar
            <span class="material-symbols-rounded" aria-hidden="true" style="font-size:17px;">auto_awesome</span>
          </span>
        </div>

        <div class="myth-card__face myth-card__back">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span class="badge-pill ${m.isTruth ? "badge-pill--truth" : "badge-pill--myth"}">
              <span class="material-symbols-rounded" aria-hidden="true" style="font-size:16px;">${m.isTruth ? "check_circle" : "cancel"}</span>
              ${m.verdict}
            </span>
            <span style="font-size:0.78rem;font-weight:600;opacity:0.78;">Toque para voltar</span>
          </div>
          <p style="margin:0;font-size:0.92rem;line-height:1.55;">${m.explanation}</p>
        </div>
      </button>
    `
    ).join("");

    grid.querySelectorAll(".myth-card").forEach((card) => {
      card.addEventListener("click", () => {
        const revealed = card.classList.toggle("is-revealed");
        card.setAttribute("aria-expanded", String(revealed));
      });
    });
  }

  /* ========================================================================
     10. DIREITOS DA MULHER COM CÂNCER (Searchable + Structured M3 Dialog)
     ======================================================================== */
  function renderRights(query = "") {
    const grid = document.getElementById("rights-grid");
    if (!grid) return;

    const q = query.trim().toLowerCase();
    const filtered = q
      ? RIGHTS.filter((r) => (r.title + " " + r.short + " " + r.what + " " + r.law).toLowerCase().includes(q))
      : RIGHTS;

    if (!filtered.length) {
      grid.innerHTML = `<p class="md-body-medium">Nenhum assunto encontrado para “${query}”. Tente termos como 30 dias, 60 dias, FGTS, INSS ou TFD.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (r, idx) => `
        <button type="button" class="right-card" data-right-title="${r.title}">
          <div>
            <div class="right-card__icon">
              <span class="material-symbols-rounded" aria-hidden="true">${r.icon}</span>
            </div>
            <h3 class="md-title-medium" style="margin:14px 0 6px;">${r.title}</h3>
            <p class="md-body-medium" style="margin:0;font-size:0.88rem;">${r.short}</p>
          </div>
          <span class="module-card__cta">
            Ver detalhes e base legal
            <span class="material-symbols-rounded" aria-hidden="true" style="font-size:18px;">arrow_forward</span>
          </span>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".right-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = RIGHTS.find((r) => r.title === btn.dataset.rightTitle);
        if (!item) return;
        openDialog({
          eyebrow: "Módulo 11 • Direitos da mulher com câncer",
          title: item.title,
          html: `
            <div style="display:flex;flex-direction:column;gap:12px;font-size:0.94rem;">
              <div><strong>O que é:</strong><br/>${item.what}</div>
              <div><strong>Quem pode solicitar:</strong><br/>${item.who}</div>
              <div><strong>Documentos comuns:</strong><br/>${item.docs}</div>
              <div><strong>Passo a passo:</strong><br/>${item.steps}</div>
              <div><strong>Canal oficial:</strong><br/>${item.channel}</div>
              <div><strong>Base legal de referência:</strong><br/>${item.law}</div>
              <div class="callout-box" style="margin-top:4px;">
                <span class="material-symbols-rounded" aria-hidden="true" style="color:var(--md-sys-color-primary);flex-shrink:0;">gavel</span>
                <span>Informações educativas sujeitas à elegibilidade individual e revisão normativa. Não prometem concessão automática de benefícios.</span>
              </div>
            </div>
          `
        });
      });
    });
  }

  /* ========================================================================
     11. FERTILIDADE EXCLUSIVE ACCORDION + LOCAL-ONLY CONSULTATION CHECKLIST
     ======================================================================== */
  function renderFertility() {
    const acc = document.getElementById("fertility-accordion");
    if (!acc) return;

    acc.innerHTML = FERTILITY_TOPICS.map(
      (t, i) => `
      <div class="accordion-item">
        <button type="button" class="accordion-trigger" aria-expanded="${i === 0 ? "true" : "false"}" aria-controls="fert-panel-${i}">
          <span>${t.title}</span>
          <span class="material-symbols-rounded" aria-hidden="true">expand_more</span>
        </button>
        <div class="accordion-content ${i === 0 ? "is-open" : ""}" id="fert-panel-${i}">
          <div class="accordion-content__inner">${t.body}</div>
        </div>
      </div>
    `
    ).join("");

    const triggers = acc.querySelectorAll(".accordion-trigger");
    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const wasOpen = trigger.getAttribute("aria-expanded") === "true";
        // Close all items first (exclusive accordion)
        triggers.forEach((t) => {
          t.setAttribute("aria-expanded", "false");
          const p = document.getElementById(t.getAttribute("aria-controls"));
          if (p) p.classList.remove("is-open");
        });
        // Open clicked item if it was closed
        if (!wasOpen) {
          trigger.setAttribute("aria-expanded", "true");
          const panel = document.getElementById(trigger.getAttribute("aria-controls"));
          if (panel) panel.classList.add("is-open");
        }
      });
    });
  }

  function initConsultationChecklist() {
    const container = document.getElementById("consultation-checklist");
    const addInput = document.getElementById("custom-question-input");
    const addBtn = document.getElementById("btn-add-question");
    const printBtn = document.getElementById("btn-print-checklist");
    const libPrintBtn = document.getElementById("btn-library-print");

    let items = DEFAULT_QUESTIONS.map((text, idx) => ({ text, checked: idx < 2 }));

    function draw() {
      if (!container) return;
      container.innerHTML = items
        .map(
          (item, idx) => `
          <label class="checklist-item">
            <input type="checkbox" data-q-idx="${idx}" ${item.checked ? "checked" : ""} />
            <span>${item.text}</span>
          </label>
        `
        )
        .join("");

      container.querySelectorAll("input[type='checkbox']").forEach((chk) => {
        chk.addEventListener("change", () => {
          items[Number(chk.dataset.qIdx)].checked = chk.checked;
        });
      });
    }

    draw();

    if (addBtn && addInput) {
      addBtn.addEventListener("click", () => {
        const val = addInput.value.trim();
        if (!val) return;
        items.push({ text: val, checked: true });
        addInput.value = "";
        draw();
        showSnackbar("Pergunta adicionada à lista para impressão");
      });
    }

    const doPrint = () => window.print();
    if (printBtn) printBtn.addEventListener("click", doPrint);
    if (libPrintBtn) libPrintBtn.addEventListener("click", doPrint);
  }

  /* ========================================================================
     12. CONFETTI & GLITTER CELEBRATION ENGINE + INTERACTIVE QUIZ
     ======================================================================== */
  function launchConfettiBurst(intensity = 65) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#85234F", "#F48FB1", "#FFD8E6", "#E06C9F", "#D8BAF4", "#F8C8DC", "#FFD700", "#FFFFFF"];
    const particles = Array.from({ length: intensity }, () => {
      const isGlitter = Math.random() > 0.48;
      return {
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * (0.35 + Math.random() * 0.25),
        vx: (Math.random() - 0.5) * 14,
        vy: -(6 + Math.random() * 11),
        size: isGlitter ? 3 + Math.random() * 3.5 : 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        isGlitter,
        life: 1
      };
    });

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.life -= 0.015;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.isGlitter) {
          // 4-point sparkling glitter star
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            ctx.lineTo(Math.cos(a) * p.size * 1.4, Math.sin(a) * p.size * 1.4);
            ctx.lineTo(Math.cos(a + Math.PI / 4) * (p.size * 0.45), Math.sin(a + Math.PI / 4) * (p.size * 0.45));
          }
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        }
        ctx.restore();
      });

      if (alive) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(frame);
  }

  function initQuiz() {
    const box = document.getElementById("quiz-box");
    if (!box) return;

    let current = 0;
    let score = 0;
    let answered = false;

    function render() {
      if (current >= QUIZ_QUESTIONS.length) {
        if (score >= 3) launchConfettiBurst(110);
        box.innerHTML = `
          <div class="quiz-stage-enter" style="text-align:center;">
            <span class="material-symbols-rounded" aria-hidden="true" style="font-size:54px;color:var(--md-sys-color-primary);">emoji_events</span>
            <h3 class="md-headline" style="margin:10px 0 8px;">Você concluiu o quiz!</h3>
            <p class="md-body-large" style="margin:0 auto 20px;">
              Você acertou <strong>${score} de ${QUIZ_QUESTIONS.length}</strong> perguntas. Continue explorando os módulos para fortalecer seu conhecimento sobre a saúde das mamas e seus direitos no SUS.
            </p>
            <button type="button" class="md-btn md-btn-filled" id="quiz-restart">
              <span class="material-symbols-rounded" aria-hidden="true">replay</span>
              Refazer quiz
            </button>
          </div>
        `;
        document.getElementById("quiz-restart").addEventListener("click", () => {
          current = 0;
          score = 0;
          answered = false;
          render();
        });
        return;
      }

      const item = QUIZ_QUESTIONS[current];
      const pct = Math.round(((current + (answered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100);

      box.innerHTML = `
        <div class="quiz-stage-enter">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.86rem;font-weight:700;color:var(--md-sys-color-primary);">
            <span>Pergunta ${current + 1} de ${QUIZ_QUESTIONS.length}</span>
            <span>Pontuação: ${score}</span>
          </div>
          <div class="m3-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
            <div class="m3-progress-fill" style="width:${pct}%"></div>
          </div>
          <h3 class="md-title-large" style="margin-bottom:8px;">${item.q}</h3>
          <div class="quiz-options">
            ${item.options
              .map(
                (opt, idx) => `
              <button type="button" class="quiz-option" data-opt="${idx}">
                <span class="material-symbols-rounded" aria-hidden="true" style="font-size:20px;">radio_button_unchecked</span>
                <span>${opt}</span>
              </button>
            `
              )
              .join("")}
          </div>
          <div id="quiz-feedback-slot"></div>
        </div>
      `;

      box.querySelectorAll(".quiz-option").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.opt);
          const isRight = chosen === item.correct;
          if (isRight) {
            score++;
            launchConfettiBurst(75);
          }

          box.querySelectorAll(".quiz-option").forEach((b, idx) => {
            b.disabled = true;
            const icon = b.querySelector(".material-symbols-rounded");
            if (idx === item.correct) {
              b.classList.add("is-correct");
              if (icon) icon.textContent = "check_circle";
            } else if (idx === chosen && !isRight) {
              b.classList.add("is-wrong");
              if (icon) icon.textContent = "cancel";
            }
          });

          const slot = document.getElementById("quiz-feedback-slot");
          slot.innerHTML = `
            <div class="quiz-feedback ${isRight ? "quiz-feedback--correct" : "quiz-feedback--wrong"}">
              <span class="material-symbols-rounded" aria-hidden="true" style="font-size:28px;flex-shrink:0;">${isRight ? "celebration" : "lightbulb"}</span>
              <div>
                <strong style="display:block;font-size:1.05rem;margin-bottom:4px;">${isRight ? "Parabéns! Resposta correta!" : "Boa tentativa — veja a orientação:"}</strong>
                <span>${item.feedback}</span>
              </div>
            </div>
            <button type="button" class="md-btn md-btn-filled" id="quiz-next">
              ${current < QUIZ_QUESTIONS.length - 1 ? "Próxima pergunta" : "Ver resultado final"}
              <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>
            </button>
          `;
          document.getElementById("quiz-next").addEventListener("click", () => {
            current++;
            answered = false;
            render();
          });
        });
      });
    }

    render();
  }

  /* ========================================================================
     13. RESPONSIVE SCROLL ANIMATIONS, PROGRESS BAR & SUBTLE PARALLAX
     ======================================================================== */
  function initScrollReveal() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll(".reveal");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      targets.forEach((el) => observer.observe(el));
    }

    const progressBar = document.getElementById("scroll-progress-bar");
    const leftVine = document.getElementById("side-vine-left");
    const rightVine = document.getElementById("side-vine-right");
    const navLinks = Array.from(document.querySelectorAll(".desktop-nav a"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    function onScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;

      if (!prefersReduced) {
        const shift = Math.sin(window.scrollY * 0.0025) * 18;
        if (leftVine) leftVine.style.transform = `translateY(calc(-50% + ${shift}px))`;
        if (rightVine) rightVine.style.transform = `translateY(calc(-50% - ${shift}px)) scaleX(-1)`;
      }

      // Highlight active desktop & mobile bottom nav link
      const scrollPos = window.scrollY + 140;
      let activeId = "inicio";
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) activeId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
      });
      document.querySelectorAll(".mobile-bottom-nav__item[data-bottom-nav]").forEach((item) => {
        item.classList.toggle("is-active", item.dataset.bottomNav === activeId);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ========================================================================
     INIT ALL
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    mountIllustrations();
    initTheme();
    initNavigation();
    renderModules("todos");
    initModuleFilters();
    renderWarningSigns();
    renderJourney();
    renderMyths();
    renderRights("");
    renderFertility();
    initConsultationChecklist();
    initQuiz();
    initScrollReveal();

    const btnUbs = document.getElementById("btn-quando-ubs");
    if (btnUbs) btnUbs.addEventListener("click", openUbsDialog);

    const btnSinaisUbs = document.getElementById("btn-sinais-ubs");
    if (btnSinaisUbs) btnSinaisUbs.addEventListener("click", openUbsDialog);

    const rightsSearch = document.getElementById("rights-search");
    if (rightsSearch) {
      rightsSearch.addEventListener("input", (e) => renderRights(e.target.value));
    }
  });
})();
