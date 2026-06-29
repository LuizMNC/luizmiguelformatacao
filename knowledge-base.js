/* ═══════════════════════════════════════════════════════
   KNOWLEDGE BASE — Luiz Miguel IA
   Base de conhecimento modular e expansível.
   Preparado para futura integração com APIs de LLM.
   ═══════════════════════════════════════════════════════ */

const KNOWLEDGE_BASE = {

  config: {
    name: 'Luiz Miguel IA',
    welcomeMessage: 'Olá! 👋 Eu sou o assistente virtual do Luiz Miguel. Estou aqui para tirar suas dúvidas sobre formatação de TCCs, relatórios de estágio e documentos acadêmicos para cursos técnicos. Como posso ajudar?',
    fallbackMessage: 'Desculpe, não consegui entender completamente sua pergunta. 😅 Para um atendimento mais detalhado, entre em contato diretamente com o Luiz Miguel pelo WhatsApp clicando no botão verde do site. Ele poderá ajudar você pessoalmente!',
    typingDelay: { min: 800, max: 2000 },
  },

  intents: [

    // ══════ SAUDAÇÕES ══════
    {
      id: 'greeting_hello',
      keywords: ['oi', 'olá', 'ola', 'hey', 'eai', 'e ai', 'fala', 'salve', 'bom dia', 'boa tarde', 'boa noite', 'hello', 'hi'],
      response: 'Olá! 😊 Seja bem-vindo(a)! Eu sou o assistente virtual do Luiz Miguel. Posso ajudar com dúvidas sobre formatação de TCCs, relatórios de estágio e documentos acadêmicos. O que gostaria de saber?'
    },
    {
      id: 'greeting_how_are_you',
      keywords: ['tudo bem', 'como vai', 'como voce esta', 'como está', 'beleza'],
      response: 'Tudo ótimo, obrigado por perguntar! 😊 Estou aqui pronto para ajudar. Tem alguma dúvida sobre nossos serviços de formatação?'
    },

    // ══════ IDENTIDADE DO ASSISTENTE ══════
    {
      id: 'identity_who',
      keywords: ['quem é você', 'quem e voce', 'o que você faz', 'o que voce faz', 'o que é isso', 'o que e isso', 'você é um robô', 'voce e um robo', 'é uma ia', 'e uma ia', 'é humano', 'e humano'],
      response: 'Eu sou o Luiz Miguel IA, o assistente virtual deste site! 🤖 Fui criado para tirar suas dúvidas sobre os serviços de formatação acadêmica do Luiz Miguel. Para atendimento personalizado, você pode falar diretamente com ele pelo WhatsApp.'
    },

    // ══════ SOBRE A EMPRESA ══════
    {
      id: 'about_who',
      keywords: ['quem é luiz', 'quem e luiz', 'sobre luiz', 'quem somos', 'sobre a empresa', 'sobre vocês', 'sobre voces', 'quem é o profissional', 'quem e o profissional'],
      response: 'O Luiz Miguel é Técnico em Mecânica formado pelo IFPA e graduando em Física pela UFPA. Ele é especialista em estruturação documental e formatação acadêmica, transformando rascunhos e anotações em documentos técnicos impecáveis, com total adequação às normas ABNT e aos manuais das escolas técnicas. 📐'
    },
    {
      id: 'about_mission',
      keywords: ['missão', 'missao', 'qual a missão', 'propósito', 'proposito', 'objetivo'],
      response: 'A missão do Luiz Miguel é garantir que nenhum estudante de curso técnico perca nota por causa de formatação. Ele cuida de todo o rigor técnico e estrutural do seu documento, para que você foque no conteúdo e entregue um trabalho nota 10! 🎯'
    },
    {
      id: 'about_differentials',
      keywords: ['diferencial', 'diferenciais', 'por que contratar', 'por que escolher', 'vantagem', 'vantagens', 'melhor que', 'por que vocês', 'por que voces'],
      response: 'Os principais diferenciais do Luiz Miguel são:\n\n✅ Especialização exclusiva em cursos técnicos\n✅ Adequação ao manual específico da sua escola\n✅ Entrega sempre dentro do prazo\n✅ Revisão inclusa sem custo adicional\n✅ Sigilo absoluto dos seus dados\n✅ Atendimento direto e humanizado pelo WhatsApp\n✅ Preço justo e transparente'
    },

    // ══════ SERVIÇOS ══════
    {
      id: 'service_general',
      keywords: ['serviços', 'servicos', 'o que faz', 'o que vocês fazem', 'o que voces fazem', 'que tipo de trabalho', 'quais serviços', 'quais servicos', 'trabalhos', 'tipo de formatação', 'tipo de formatacao'],
      response: 'O Luiz Miguel oferece formatação profissional para:\n\n📋 **Relatórios de Estágio Técnico** — Estruturação completa do seu relato de atividades práticas.\n🎓 **Trabalhos de Conclusão (TCC)** — Capa, sumário, listas, referências e formatação integral.\n📁 **Documentos de Rotina Acadêmica** — Fichas de atividade, relatórios parciais, projetos e diários de bordo.\n\nTudo adequado ao manual da sua escola técnica e às normas ABNT!'
    },
    {
      id: 'service_tcc',
      keywords: ['tcc', 'trabalho de conclusão', 'trabalho de conclusao', 'projeto final', 'monografia'],
      response: 'Para o TCC, o Luiz Miguel faz a formatação completa: capa, folha de rosto, resumo, abstract, sumário automático, listas de figuras e tabelas, referências bibliográficas no padrão ABNT e todos os elementos pré e pós-textuais. O documento fica pronto para impressão e defesa! 🎓'
    },
    {
      id: 'service_relatorio',
      keywords: ['relatório de estágio', 'relatorio de estagio', 'relatório', 'relatorio', 'estágio', 'estagio', 'estágio supervisionado', 'estagio supervisionado'],
      response: 'O serviço de formatação de Relatório de Estágio inclui toda a estruturação: sumário, introdução, desenvolvimento, atividades realizadas, conclusão e anexos — tudo no padrão exato exigido pela sua escola técnica. Você envia o rascunho e recebe pronto! 📋'
    },
    {
      id: 'service_fichas',
      keywords: ['ficha', 'fichas', 'ficha de atividade', 'relatório parcial', 'relatorio parcial', 'diário de bordo', 'diario de bordo', 'projeto integrador'],
      response: 'Sim! O Luiz Miguel também formata fichas de atividade, relatórios parciais, projetos integradores e diários de bordo. Qualquer documento de rotina acadêmica do seu curso técnico pode ser formatado com precisão e estética profissional. 📁'
    },
    {
      id: 'service_how',
      keywords: ['como funciona', 'como é o processo', 'como e o processo', 'como contratar', 'como começo', 'como comeco', 'como faço', 'como faco', 'quero contratar', 'como pedir'],
      response: 'O processo é super simples! São apenas 3 passos:\n\n1️⃣ **Envie seu material** — Mande o rascunho e o manual da sua escola pelo WhatsApp.\n2️⃣ **Estruturação** — O Luiz Miguel faz toda a adequação às normas.\n3️⃣ **Receba pronto** — Você recebe o arquivo em PDF e formato editável, pronto para impressão ou envio!\n\nQuer começar? É só clicar no botão de WhatsApp! 📲'
    },

    // ══════ PREÇOS ══════
    {
      id: 'price_general',
      keywords: ['preço', 'preco', 'valor', 'quanto custa', 'quanto é', 'quanto e', 'tabela de preço', 'tabela de preco', 'orçamento', 'orcamento', 'custo', 'investimento'],
      response: 'O valor depende do tipo de documento, da quantidade de páginas e da complexidade da formatação. Cada projeto é único! 💰\n\nPara receber um **orçamento personalizado e sem compromisso**, é só enviar os detalhes do seu trabalho pelo WhatsApp. O Luiz Miguel responde rapidinho! 📲'
    },
    {
      id: 'price_discount',
      keywords: ['desconto', 'promoção', 'promocao', 'mais barato', 'negociar', 'cupom'],
      response: 'O Luiz Miguel pratica preços justos e transparentes, que já refletem a qualidade do serviço. Dependendo do volume (vários documentos), pode haver condições especiais. Vale a pena conversar diretamente pelo WhatsApp para negociar! 😉'
    },

    // ══════ PAGAMENTO ══════
    {
      id: 'payment_methods',
      keywords: ['pagamento', 'pagar', 'pix', 'cartão', 'cartao', 'boleto', 'parcelamento', 'parcela', 'transferência', 'transferencia', 'forma de pagamento'],
      response: 'As formas de pagamento aceitas são:\n\n💳 **PIX** (instantâneo e sem taxas)\n🏦 **Transferência bancária**\n\nEm alguns casos, é possível combinar parcelamento. Tudo é alinhado de forma transparente antes do início do serviço!'
    },
    {
      id: 'payment_refund',
      keywords: ['reembolso', 'devolver', 'cancelar', 'cancelamento', 'devolução', 'devolucao', 'desistir'],
      response: 'Caso precise cancelar antes do início do trabalho, o reembolso é integral. Se o serviço já estiver em andamento, conversamos sobre a melhor solução. O Luiz Miguel sempre busca ser justo e transparente. Fale com ele pelo WhatsApp para mais detalhes. 🤝'
    },

    // ══════ PRAZOS ══════
    {
      id: 'deadline_general',
      keywords: ['prazo', 'demora', 'tempo', 'quanto tempo', 'quando fica pronto', 'urgente', 'urgência', 'urgencia', 'rápido', 'rapido', 'expressa', 'emergência', 'emergencia'],
      response: 'Os prazos médios são:\n\n📋 Relatórios de Estágio: **2 a 5 dias úteis**\n🎓 TCCs: **5 a 7 dias úteis**\n📁 Fichas e relatórios parciais: **1 a 3 dias úteis**\n\n⚡ **Prazos urgentes** podem ser negociados! Fale pelo WhatsApp para verificar disponibilidade.'
    },

    // ══════ ATENDIMENTO ══════
    {
      id: 'contact_whatsapp',
      keywords: ['whatsapp', 'contato', 'telefone', 'falar com', 'ligar', 'chamar', 'entrar em contato', 'número', 'numero', 'zap'],
      response: 'Para falar diretamente com o Luiz Miguel, é só clicar no botão verde "Fazer Orçamento no WhatsApp" aqui no site! 📲 Ele responde rápido e de forma humanizada. Pode mandar mensagem a qualquer hora!'
    },
    {
      id: 'contact_email',
      keywords: ['email', 'e-mail', 'correio', 'enviar email'],
      response: 'O canal principal de atendimento é o WhatsApp, por ser mais rápido e prático. Mas se preferir, pode perguntar pelo e-mail ao próprio Luiz Miguel durante a conversa no WhatsApp! 📧'
    },
    {
      id: 'contact_hours',
      keywords: ['horário', 'horario', 'hora de atendimento', 'funciona que horas', 'atende que horas', 'disponível', 'disponivel'],
      response: 'O Luiz Miguel atende de segunda a sábado, em horário comercial. Mensagens enviadas fora desse horário são respondidas no próximo dia útil. O tempo médio de resposta é de poucas horas! ⏰'
    },
    {
      id: 'contact_human',
      keywords: ['falar com humano', 'pessoa real', 'atendente', 'falar com alguém', 'falar com alguem', 'falar com o luiz', 'quero falar com', 'atendimento humano'],
      response: 'Claro! Para falar diretamente com o Luiz Miguel (pessoalmente), é só clicar no botão de WhatsApp aqui no site. Ele mesmo quem responde e cuida de cada projeto! 🙋‍♂️'
    },

    // ══════ NORMAS E QUALIDADE ══════
    {
      id: 'norms_abnt',
      keywords: ['abnt', 'norma', 'normas', 'nbr', 'regras de formatação', 'regras de formatacao', 'padrão', 'padrao', 'manual'],
      response: 'Sim! O Luiz Miguel domina as normas ABNT (NBR 14724, NBR 6023, NBR 10520, entre outras) e se adapta aos manuais internos de cada escola técnica. Se a sua instituição tem regras específicas, basta enviar o manual junto com o rascunho! 📏'
    },
    {
      id: 'quality_guarantee',
      keywords: ['garantia', 'qualidade', 'revisão', 'revisao', 'ajuste', 'correção', 'correcao', 'erro', 'refazer'],
      response: 'Sim, há garantia! Se o professor ou a banca solicitar ajustes de formatação dentro do escopo combinado, o Luiz Miguel revisa sem custo adicional. O compromisso é com a sua aprovação! ✅'
    },

    // ══════ SEGURANÇA E PRIVACIDADE ══════
    {
      id: 'privacy_general',
      keywords: ['sigilo', 'seguro', 'segurança', 'seguranca', 'privacidade', 'dados', 'confidencial', 'confidencialidade', 'lgpd', 'proteção', 'protecao'],
      response: 'O Luiz Miguel trabalha com sigilo absoluto. 🔒 Todos os seus dados, rascunhos, projetos e informações de empresas onde você estagiou são tratados com total confidencialidade. Nenhum material é compartilhado com terceiros, jamais.'
    },

    // ══════ DÚVIDAS TÉCNICAS ══════
    {
      id: 'tech_formats',
      keywords: ['formato', 'pdf', 'arquivo', 'extensão', 'extensao', 'editável', 'editavel', 'tipo de arquivo'],
      response: 'Você recebe o documento final em dois formatos: **PDF** (pronto para impressão) e **formato editável** (para caso precise fazer alguma alteração de conteúdo). Tudo limpo, organizado e pronto para uso! 📄'
    },
    {
      id: 'tech_mobile',
      keywords: ['celular', 'mobile', 'smartphone', 'iphone', 'android', 'tablet', 'pelo celular'],
      response: 'Sim! Você pode enviar seus arquivos e se comunicar com o Luiz Miguel diretamente pelo WhatsApp no celular. Todo o processo é feito de forma prática, sem precisar de computador da sua parte! 📱'
    },
    {
      id: 'tech_browser',
      keywords: ['navegador', 'chrome', 'firefox', 'safari', 'edge', 'compatível', 'compativel'],
      response: 'Este site funciona perfeitamente em todos os navegadores modernos: Chrome, Firefox, Safari, Edge e outros. Também funciona no celular! 🌐'
    },

    // ══════ AGRADECIMENTOS E DESPEDIDA ══════
    {
      id: 'thanks',
      keywords: ['obrigado', 'obrigada', 'valeu', 'agradeço', 'agradeco', 'thanks', 'muito obrigado', 'muito obrigada', 'grato', 'grata'],
      response: 'De nada! 😊 Fico feliz em ajudar. Se tiver mais alguma dúvida, é só perguntar. E quando estiver pronto(a), clique no botão de WhatsApp para falar com o Luiz Miguel! 💚'
    },
    {
      id: 'goodbye',
      keywords: ['tchau', 'até mais', 'ate mais', 'até logo', 'ate logo', 'falou', 'flw', 'bye', 'adeus'],
      response: 'Até mais! 👋 Foi um prazer ajudar. Quando precisar de formatação, o Luiz Miguel está à disposição. Tenha um ótimo dia! 🌟'
    },

    // ══════ CLIENTE INDECISO ══════
    {
      id: 'undecided',
      keywords: ['não sei', 'nao sei', 'indeciso', 'será que vale', 'sera que vale', 'preciso mesmo', 'compensa', 'vale a pena', 'tenho dúvida', 'tenho duvida'],
      response: 'Entendo sua dúvida! 🤔 Pense assim: quanto tempo você gastaria tentando formatar tudo sozinho(a)? E se a formatação for reprovada?\n\nCom o Luiz Miguel, você economiza tempo, evita estresse e garante a aprovação. E o melhor: o orçamento é sem compromisso! Que tal pedir uma cotação pelo WhatsApp? 📲'
    },

    // ══════ COMPARAÇÃO ══════
    {
      id: 'comparison',
      keywords: ['concorrente', 'outro', 'outra pessoa', 'mais barato em outro', 'comparar', 'diferente', 'melhor que outro'],
      response: 'O diferencial do Luiz Miguel é a especialização exclusiva em cursos técnicos. Ele conhece os manuais das escolas, sabe exatamente o que as bancas cobram e oferece revisão inclusa. Além disso, o atendimento é pessoal e direto — nada de plataformas impessoais. 🏆'
    },

    // ══════ DEMONSTRAÇÃO ══════
    {
      id: 'demo',
      keywords: ['exemplo', 'amostra', 'demonstração', 'demonstracao', 'ver antes', 'portfolio', 'portfólio'],
      response: 'Por questões de sigilo, o Luiz Miguel não divulga trabalhos de outros alunos. Mas você pode conversar com ele pelo WhatsApp para tirar todas as suas dúvidas e entender melhor a qualidade do serviço antes de contratar! 🤝'
    },

    // ══════ AJUDA GENÉRICA ══════
    {
      id: 'help',
      keywords: ['ajuda', 'help', 'pode me ajudar', 'preciso de ajuda', 'socorro', 'me ajude', 'não entendi', 'nao entendi', 'explica', 'explique', 'repita', 'repetir', 'pode repetir'],
      response: 'Claro, estou aqui para ajudar! 😊 Posso responder sobre:\n\n📋 Serviços oferecidos\n💰 Preços e orçamento\n⏰ Prazos de entrega\n📏 Normas ABNT\n🔒 Sigilo e segurança\n📲 Como contratar\n\nSobre o que gostaria de saber?'
    }
  ]
};
