export interface Projeto {
  titulo: string
  tipo: string
  resumo: string
  destaques: string[]
  stack: string[]
  linkGit: string
  imagem?: string
  /** Quadro com as camadas do sistema; com ele, a imagem abre pela setinha */
  estrutura?: { camada: string; funcao: string }[]
}

// Projetos com código aberto no meu GitHub
export const projetos: Projeto[] = [
  {
    titulo: 'Gestão de Equipamentos',
    tipo: 'Primeiro projeto de estudo',
    resumo:
      'Meu primeiro projeto full stack, feito com a orientação do meu mentor no CBPF. É um painel de equipamentos, funcionários, manutenções e pedidos. Não está finalizado: ele registra a minha evolução.',
    destaques: [
      'Dashboard com pedidos urgentes, equipamentos em manutenção e ausências',
      'API em Go com rotas de cadastro, listagem e exclusão',
      'Interface em português e inglês, com tema claro e escuro',
    ],
    stack: ['Go', 'Gin', 'MongoDB', 'Nuxt', 'TypeScript', 'Tailwind'],
    linkGit: 'https://github.com/C3cis/Projeto-Gestao-go',
    imagem: '/projetos/gestao.jpg',
  },
  {
    titulo: 'LIMS',
    tipo: 'Extensão SENAC',
    resumo:
      'Sistema web de gestão de laboratório: equipamentos, pedidos, manutenções, funcionários e relatórios. Começou como um sistema desktop em Java Swing e hoje está na terceira versão.',
    destaques: [
      'API REST em Spring Boot, documentada com Swagger',
      'Telas e permissões diferentes para gerente, operador, técnico e solicitante',
      'Regras de negócio, como impedir dois chamados abertos para a mesma unidade',
    ],
    stack: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'Thymeleaf', 'JavaScript'],
    linkGit: 'https://github.com/C3cis/projeto-lims-v3',
    imagem: '/projetos/lims.jpg',
    estrutura: [
      { camada: 'Interface', funcao: 'Thymeleaf e JavaScript' },
      { camada: 'API REST', funcao: 'Spring Boot' },
      { camada: 'Serviços', funcao: 'regras de negócio' },
      { camada: 'Dados', funcao: 'JPA e MySQL' },
    ],
  },
]
