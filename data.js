/*
  DADOS DO PORTFÓLIO — edite só este arquivo para atualizar o site.

  Status: "concluido" | "desenvolvimento" | "piloto" | "prototipo" | "planejado"
  Para um projeto novo: copie um bloco de "projetos", troque o "id" (sem espaços
  nem acentos) e os textos. Campos vazios ("") ou listas vazias ficam escondidos.
  Repositório privado: deixe "link" vazio (o link daria erro 404 para visitantes).
*/
window.PORTFOLIO = {
  atualizado: "nov/2026",

  perfil: {
    nome: "Arthur Saraiva",
    nomeCompleto: "Arthur Saraiva de Souza",
    iniciais: "AS",
    titulo: ["Infraestrutura,", "Redes e", "Segurança"],   // a última linha ganha destaque
    cidade: "Fortaleza, CE",
    frase: "Cuido de rede, identidade e firewall no dia a dia e construo ferramentas que deixam a infraestrutura mais segura.",
    sobre: [
      "Trabalho com infraestrutura e segurança: suporte N1/N2, Active Directory e Google Workspace, rede UniFi e monitoramento de firewall Sophos. Quando uma tarefa se repete, escrevo um script para ela.",
      "Sou técnico em Redes de Computadores pelo SESI SENAI (1.200 h) e curso Engenharia de Software na UniAteneu. Meu foco é segurança da informação, com base sólida em redes.",
      "Fora do trabalho, construo ferramentas próprias: um gerador de configuração de rede com nota de hardening, uma plataforma de auditoria de e-mail e um diagnóstico de Windows que não muda nada sem confirmação."
    ]
  },

  contato: {
    email: "arthursaraiva.cybersec@gmail.com",
    linkedin: "https://www.linkedin.com/in/arthur-saraiva-de-souza-4b6a0b280",
    github: "https://github.com/ArthurCoding",
    curriculoPdf: "curriculo-arthur-saraiva.pdf"
  },

  // Faixa de áreas logo abaixo do topo
  areas: {
    chamada: "Infraestrutura com viés de segurança",
    itens: [
      { nome: "Redes", itens: ["TCP/IP", "VLAN", "UniFi", "VPN", "DNS", "DHCP"] },
      { nome: "Segurança", itens: ["Sophos Firewall", "EDR/XDR", "Hardening", "SPF/DMARC", "PingCastle"] },
      { nome: "Identidade", itens: ["Active Directory", "Group Policy", "Entra ID", "Google Workspace"] },
      { nome: "Automação", itens: ["Python", "PowerShell", "Batch", "SQL", "Git"] }
    ]
  },

  projetos: [
    {
      id: "netconfig-pro",
      nome: "NetConfig Pro",
      area: "Redes · Segurança",
      status: "desenvolvimento",
      resumo: "Plataforma web que valida a topologia e gera a configuração de equipamentos de seis fabricantes, com nota de hardening.",
      sobre: "Infraestrutura como código para redes. Você desenha a topologia, o sistema confere os erros e gera a configuração de cada fabricante. Nada é aplicado direto no equipamento: o resultado é revisado por uma pessoa antes.",
      capa: ["app/drivers/", "  mikrotik_routeros7", "  vyos", "  cisco_iosxe", "  fortios", "  panos", "  sophos_sfos"],
      destaques: [
        "Geradores para MikroTik RouterOS 7, VyOS, Cisco IOS XE, FortiOS, PAN-OS e Sophos SFOS",
        "Score de hardening por fabricante e relatório exportável do Auditor de Infraestrutura",
        "Isolamento entre VLANs gerado como regra de firewall; ACL da Cisco conferida no Batfish",
        "Topologias salvas com histórico e comparação; VLAN arrastada direto para a porta no diagrama",
        "Monitoramento de equipamentos por TCP a cada minuto, com histórico de falhas",
        "Script VyOS testado em VM e script MikroTik importado com sucesso no CHR"
      ],
      seguranca: [
        "Login com MFA, trilha de auditoria e limite de requisições",
        "Banco com usuário de mínimo privilégio, sem permissão para alterar a estrutura",
        "152 testes automáticos rodando no GitHub Actions a cada envio"
      ],
      stack: ["Python", "FastAPI", "PostgreSQL", "PgBouncer", "Docker", "nginx (TLS)", "JavaScript", "pytest", "GitHub Actions", "Batfish"],
      link: "",
      nota: "Repositório privado."
    },
    {
      id: "contraprova",
      nome: "Contraprova",
      area: "Segurança",
      status: "desenvolvimento",
      resumo: "Auditoria de e-mail e defesa: inventário de domínios, checagem de SPF e DMARC e achados acompanhados com evidência.",
      sobre: "Começou com uma pesquisa de oito projetos de segurança open source. O núcleo local em Python e SQLite já cadastra ativos, importa auditorias do checkdmarc e acompanha cada achado até uma decisão registrada.",
      capa: ["$ python -m platform_core report", "", "$ python -m platform_core \\", "    set-status 1 investigating \\", "    --reason 'Triagem iniciada'"],
      destaques: [
        "Inventário de ativos com responsável e criticidade",
        "Importação de auditorias de SPF e DMARC feitas com o checkdmarc",
        "Histórico das últimas coletas por domínio, com a evidência em JSON e o hash SHA-256",
        "Triagem com status e motivo registrado; um reteste inválido reabre o achado",
        "Console web local para operar o inventário e as auditorias"
      ],
      seguranca: [
        "Importação em uma transação só; resultado mais antigo que a última coleta é recusado",
        "O que ainda não é avaliado fica escrito: política DMARC, alinhamento e DKIM vêm depois"
      ],
      stack: ["Python", "SQLite", "checkdmarc", "sem dependências externas"],
      link: "",
      nota: "Repositório privado."
    },
    {
      id: "sentinela-pc",
      nome: "Sentinela PC",
      area: "Sistemas · Segurança",
      status: "piloto",
      resumo: "Diagnóstico e manutenção do Windows para PC fraco ou antigo, sem placebo: tudo roda em simulação até você confirmar.",
      sobre: "Feito para quem quer melhorar um computador sem gastar. A versão piloto cobre os programas que abrem com o Windows, o uso do disco e o que derruba o FPS nos jogos, na linha de comando e num app com interface.",
      capa: ["> sentinela inicializacao", "> sentinela inicializacao desativar utweb", "    # SIMULA", "> sentinela ... --aplicar", "    # aplica, com backup", "> sentinela desfazer <backup> --aplicar"],
      destaques: [
        "Inicialização: lista e desativa o que abre junto com o Windows",
        "Armazenamento: mostra onde está o espaço em disco, só leitura",
        "Modo Jogo: aponta o que derruba o FPS, só leitura",
        "Linha de comando e aplicativo com interface (WPF)"
      ],
      seguranca: [
        "Nada muda sem --aplicar: tudo roda em simulação por padrão",
        "Backup restaurável e linha no log de auditoria a cada alteração",
        "Sem administrador por padrão; sem telemetria, nuvem ou IA na execução",
        "Backups validados antes de restaurar: versão, tamanho e só as chaves permitidas"
      ],
      stack: ["C#", ".NET 10", "WPF", "xUnit", "licença MIT"],
      link: "https://github.com/ArthurCoding/sentinela-releases",
      linkRotulo: "Notas de versão",
      nota: ""
    },
    {
      id: "cirandinha",
      nome: "Cirandinha",
      area: "Automação · IA",
      status: "desenvolvimento",
      resumo: "Gerador de portfólios de creche: a educadora preenche as atividades e as fotos, e sai um documento Word no padrão ABNT.",
      sobre: "Feito para uma coordenadora de creche que passava horas montando os relatórios das crianças. Roda no navegador do notebook, sem instalar nada.",
      capa: ["portfolio-turma.docx", "  formatação ABNT", "  fotos da atividade", "  texto revisado pela educadora"],
      destaques: [
        "Exporta o portfólio em Word, já com a formatação ABNT",
        "A IA lê as fotos da atividade e sugere o texto, que a educadora revisa",
        "Fotos guardadas no próprio navegador (IndexedDB)",
        "Login e sincronização na nuvem"
      ],
      seguranca: [
        "Toda entrada da API é validada: tipos, tamanho máximo de 20 KB e métodos permitidos",
        "Código de acesso exigido antes de usar a IA",
        "Testes automáticos da API"
      ],
      stack: ["JavaScript", "Cloudflare Workers", "Workers AI", "Supabase", "IndexedDB"],
      link: "",
      nota: "Repositório privado. Publicação pendente."
    },
    {
      id: "paula-gourmet",
      nome: "Paula Gourmet",
      area: "App Android",
      status: "desenvolvimento",
      resumo: "App Android para a atendente de uma confeitaria registrar encomendas no balcão, sem caderno de papel.",
      sobre: "Caderno digital de pedidos para uma confeitaria de bolos caseiros: registra a encomenda em poucos toques e gera o comprovante para o cliente.",
      capa: ["Encomenda", "  sabor ...... atalho de 1 toque", "  quando .... data e horário", "  como ...... balcão | entrega", "  pagamento . PIX · sinal 50%"],
      destaques: [
        "Registro rápido: sabor com atalhos de 1 toque, observações, data, horário, balcão ou entrega",
        "Pagamento por PIX, dinheiro com troco, crédito, débito e sinal de 50%",
        "Lucro diário das entregas: taxa cobrada menos o valor pago ao motoboy",
        "Comprovante pronto para enviar ao cliente pelo WhatsApp"
      ],
      seguranca: [
        "100% offline e sem login: os dados ficam só no aparelho da loja",
        "Chave de assinatura e configurações locais fora do repositório",
        "Cada mudança entra por pull request e só vai para a main depois de compilar e passar nos testes"
      ],
      stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room (SQLite)", "MVVM"],
      link: "",
      nota: "Repositório privado."
    },
    {
      id: "stockmaster",
      nome: "StockMaster",
      area: "Automação",
      status: "concluido",
      resumo: "Automação RPA em Python que faz login num sistema web e cadastra cerca de 290 produtos a partir de uma planilha.",
      sobre: "O script simula um usuário: abre o navegador, faz login e registra os produtos de um CSV um a um, sem digitação manual. Feito a partir do Intensivão de Python da Hashtag Programação.",
      capa: ["codigo,marca,tipo,categoria,preco,custo", "...", "~290 linhas", "", "$env:HASHTAG_SENHA=\"...\"", "python codigo.py"],
      destaques: [
        "Lê a planilha com Pandas",
        "Preenche código, marca, tipo, categoria, preço, custo e observação de cada produto",
        "Script auxiliar mostra a posição do mouse para recalibrar os cliques"
      ],
      seguranca: [
        "E-mail e senha lidos de variáveis de ambiente: nada sensível no repositório",
        "Limite conhecido: os cliques dependem da resolução da tela"
      ],
      stack: ["Python", "PyAutoGUI", "Pandas"],
      link: "https://github.com/ArthurCoding/StockMaster",
      linkRotulo: "Ver no GitHub",
      nota: ""
    },
    {
      id: "freelance",
      nome: "Serviços freelance",
      area: "Web · Segurança · Automação",
      status: "concluido",
      resumo: "Demonstrações dos serviços que ofereço como freelancer: landing page, checkup de segurança de site e automação em PowerShell.",
      sobre: "Peças de portfólio com marcas e dados fictícios, feitas para mostrar a clientes o resultado de cada serviço antes de fechar o trabalho.",
      capa: ["$ ls portfolio-freelance/", "  taipa-reformas.html", "  checkup-seguranca.html", "  inventario-exemplo.html", "  Inventario-Rapido.ps1"],
      destaques: [
        "Landing page de empresa de reformas com cena 3D (Three.js) e orçamento pelo WhatsApp",
        "Relatório-modelo de checkup de segurança e LGPD, com achados por gravidade e plano de 30 dias",
        "Script de inventário de PC Windows que só lê o sistema e gera CSV e relatório HTML com alertas"
      ],
      seguranca: [
        "Checkup só com autorização por escrito do dono do site e sem teste ativo fora do escopo",
        "Script somente leitura, com opção que anonimiza nome do computador, usuário e número de série"
      ],
      stack: ["HTML", "CSS", "JavaScript", "Three.js", "GSAP", "PowerShell"],
      link: "https://arthurcoding.github.io/portfolio-freelance/",
      linkRotulo: "Ver demonstrações",
      nota: "Marcas, contatos e números fictícios."
    }
  ],

  experiencias: [
    {
      empresa: "Sistema Jangadeiro",
      cargo: "Estagiário de Infraestrutura e Segurança da Informação",
      inicio: "09/2026",
      fim: "atual",
      ferramentas: ["Active Directory", "Google Workspace", "UniFi", "Sophos", "PowerShell"],
      atividades: [
        "Suporte N1/N2 presencial e remoto (VNC, SSH) em Windows e Linux, com triagem no Service Desk",
        "Contas, grupos e permissões no Active Directory e no Google Workspace",
        "Gestão de switches e access points pelo UniFi Console",
        "Monitoramento do Sophos Firewall e do antivírus; auditoria do AD com PingCastle e Purple Knight",
        "Scripts em PowerShell, Python e Batch para diagnóstico de rede e chamados"
      ]
    },
    {
      empresa: "UniAteneu",
      cargo: "Estagiário de TI",
      inicio: "03/2026",
      fim: "09/2026",
      ferramentas: ["GLPI", "Hardware", "Rede LAN"],
      atividades: [
        "Suporte técnico N1 e manutenção preventiva e corretiva de hardware",
        "Padronização do inventário de ativos no GLPI",
        "Apoio à infraestrutura dos laboratórios e da rede LAN"
      ]
    },
    {
      empresa: "GN CAR",
      cargo: "Estagiário Administrativo e de Seguros (apoio a TI)",
      inicio: "05/2025",
      fim: "03/2026",
      ferramentas: ["Sistemas corporativos"],
      atividades: [
        "Operação de sistemas corporativos e tratamento de dados sensíveis",
        "Manutenção básica de estações de trabalho"
      ]
    },
    {
      empresa: "Felipe Carneiro Motors",
      cargo: "Estagiário de Vendas e Administrativo",
      inicio: "02/2025",
      fim: "05/2025",
      ferramentas: ["Scripts", "Chatbot"],
      atividades: [
        "Automação de processos com scripts e chatbot",
        "Gestão de inventário digital"
      ]
    }
  ],

  formacao: [
    { curso: "Engenharia de Software", tipo: "Bacharelado", instituicao: "UniAteneu", periodo: "em andamento · previsão 12/2028" },
    { curso: "Redes de Computadores · 1.200 h", tipo: "Técnico", instituicao: "SESI SENAI", periodo: "concluído em 2023.2" }
  ],

  // tipo: "certificado" (com avaliação) ou "curso" (participação)
  certificacoes: [
    { tipo: "certificado", nome: "Fundamentos de Redes", emissor: "Cisco Networking Academy", data: "11/2026" },
    { tipo: "certificado", nome: "Introdução à Cibersegurança", emissor: "Cisco Networking Academy", data: "09/2024" },
    { tipo: "certificado", nome: "Introdução ao Pentest na Prática", emissor: "DESEC Security", data: "" },
    { tipo: "curso", nome: "Cibersegurança na Era da IA", emissor: "EBAC", data: "" },
    { tipo: "curso", nome: "Imersão Agentes de IA na Prática", emissor: "Daxus", data: "" },
    { tipo: "curso", nome: "Hack to Learn", emissor: "Hacking Club", data: "" },
    { tipo: "curso", nome: "Programação em Python", emissor: "Fundação Bradesco", data: "" }
  ],

  /*
    MAPA DE ATUAÇÃO — cada equipamento da rede mostra as ferramentas e onde você usou.
    "onde" deve conter só experiência real.
  */
  topologia: {
    inicial: "firewall",
    nos: [
      { id: "internet", nome: "Internet", sigla: "WAN", ferramentas: [], onde: [] },
      { id: "firewall", nome: "Firewall", sigla: "FW",
        ferramentas: ["Sophos Firewall", "VPN"],
        onde: ["Monitoramento do Sophos Firewall no Sistema Jangadeiro", "Geradores de regras de firewall no NetConfig Pro"] },
      { id: "rede", nome: "Switches e APs", sigla: "LAN",
        ferramentas: ["UniFi Console", "VLAN", "TCP/IP", "DNS", "DHCP"],
        onde: [
          "Gestão de switches e access points pelo UniFi Console (Sistema Jangadeiro)",
          "Rede LAN dos laboratórios (UniAteneu)",
          "Técnico em Redes de Computadores, SESI SENAI (1.200 h)"
        ] },
      { id: "servidores", nome: "Servidores", sigla: "SRV",
        ferramentas: ["Windows Server", "Linux (Ubuntu)", "SSH"],
        onde: ["Suporte remoto por SSH e VNC em Windows e Linux (Sistema Jangadeiro)"] },
      { id: "identidade", nome: "Identidade", sigla: "IAM",
        ferramentas: ["Active Directory", "Group Policy", "Entra ID", "Google Workspace Admin", "PingCastle", "Purple Knight"],
        onde: [
          "Contas, grupos e permissões no AD e no Google Workspace (Sistema Jangadeiro)",
          "Auditoria do AD com PingCastle e Purple Knight (Sistema Jangadeiro)"
        ] },
      { id: "estacoes", nome: "Estações", sigla: "END",
        ferramentas: ["Sophos Central", "EDR/XDR", "Suporte N1/N2", "GLPI"],
        onde: [
          "Controle de antivírus e suporte N1/N2 (Sistema Jangadeiro)",
          "Manutenção de hardware e inventário no GLPI (UniAteneu)",
          "Diagnóstico de Windows no Sentinela PC"
        ] },
      { id: "automacao", nome: "Automação", sigla: "AUT",
        ferramentas: ["PowerShell", "Python", "Batch", "SQL", "Git"],
        onde: [
          "Scripts para diagnóstico de rede e chamados (Sistema Jangadeiro)",
          "Automação de processos com scripts e chatbot (Felipe Carneiro Motors)",
          "RPA de cadastro em massa no StockMaster"
        ] }
    ],
    links: [
      ["internet", "firewall"], ["firewall", "rede"], ["rede", "servidores"], ["rede", "estacoes"],
      ["servidores", "identidade"], ["automacao", "servidores", true], ["automacao", "estacoes", true]
    ]
  },

  /*
    IA COMO FERRAMENTA — uso com critério, não dependência.
  */
  ia: {
    resumo: "Uso IA todos os dias para ganhar velocidade em pesquisa, documentação e automação. Quem define o problema, confere o resultado e decide o que vai para produção sou eu.",
    fluxo: [
      { etapa: "Defino o problema", quem: "eu", texto: "Escopo, ambiente, o que pode e o que não pode mudar." },
      { etapa: "Acelero com IA", quem: "IA", texto: "Pesquisa, comparação de documentação e primeiro rascunho." },
      { etapa: "Verifico", quem: "eu", texto: "Documentação oficial, testes automáticos e laboratório antes de usar." },
      { etapa: "Aplico e respondo", quem: "eu", texto: "Só aplico o que entendo linha por linha. A responsabilidade é minha." }
    ],
    uso: [
      "Pesquisar e comparar documentação técnica",
      "Rascunhar scripts e código, que reviso e testo",
      "Documentar procedimentos e organizar estudos",
      "Dentro dos produtos, com revisão humana: no Cirandinha, a IA sugere o texto e a educadora decide"
    ],
    naoDelego: [
      "Mudança em produção sem revisão e teste",
      "Credenciais, senhas e dados internos de empresa",
      "Decisão de segurança: liberar acesso, abrir porta, mudar regra"
    ],
    formacao: ["Imersão Agentes de IA na Prática · Daxus", "Cibersegurança na Era da IA · EBAC"]
  }
};
