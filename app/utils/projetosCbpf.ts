export interface ProjetoCbpf {
  nome: string
  resumo: string
  participacao: string
  stack: string[]
  imagem?: string
  /** Só para sites abertos ao público */
  link?: string
}

export interface GrupoCbpf {
  titulo: string
  descricao: string
  projetos: ProjetoCbpf[]
}

// Trabalho no CBPF. O código é da instituição, por isso não há link.
export const gruposCbpf: GrupoCbpf[] = [
  {
    titulo: 'Desenvolvi',
    descricao: 'Projetos que comecei do zero, com revisão da equipe.',
    projetos: [
      {
        nome: 'Speed',
        resumo: 'Medidor de qualidade da rede.',
        participacao:
          'Mede download, upload, latência, jitter e perda de pacotes, explica o resultado e guarda o histórico para relatórios.',
        stack: ['Nuxt', 'Go', 'PostgreSQL'],
        imagem: '/projetos/speed.jpg',
      },
      {
        nome: 'Tutorial de VPN',
        resumo: 'Guia de instalação passo a passo para cada sistema operacional.',
        participacao:
          'Fiz o guia e o painel em que a equipe edita passos, vídeos e arquivos, com histórico de alterações e acesso restrito.',
        stack: ['Nuxt', 'Go', 'PostgreSQL', 'S3', 'SSO'],
        imagem: '/projetos/vpn.jpg',
        link: 'https://cbpf.br/vpn',
      },
    ],
  },
  {
    titulo: 'Modernizei',
    descricao: 'Sistemas antigos que levei para a arquitetura atual da instituição.',
    projetos: [
      {
        nome: 'Intranet',
        resumo: 'Portal interno de documentos, normas e ramais.',
        participacao:
          'Refiz a gestão de documentos, migrei os dados de MongoDB para PostgreSQL e integrei o login único.',
        stack: ['Nuxt', 'Go', 'PostgreSQL', 'S3', 'SSO'],
        imagem: '/projetos/intranet.jpg',
      },
      {
        nome: 'Agenda RSDC',
        resumo: 'Agendamento de manutenções e visitas técnicas.',
        participacao:
          'Reestruturei o projeto legado, migrei o banco, integrei o login único e melhorei os relatórios em PDF.',
        stack: ['Nuxt', 'Go', 'PostgreSQL', 'SSO'],
        imagem: '/projetos/rsdc.jpg',
      },
      {
        nome: 'Agenda de Auditórios',
        resumo: 'Reserva de auditórios e espaços.',
        participacao:
          'Trabalhei no calendário com bloqueio de datas, na migração para PostgreSQL, no login único e nos testes do backend.',
        stack: ['Nuxt', 'Go', 'PostgreSQL', 'SSO'],
        imagem: '/projetos/auditorios.jpg',
        link: 'https://auditorios.cbpf.br',
      },
      {
        nome: 'Portal de Empreendedorismo',
        resumo: 'Site e inscrições de um treinamento de empreendedorismo para cientistas.',
        participacao:
          'Trabalhei na reestruturação do backend com PostgreSQL, na fila de envio das inscrições com Redis e na organização das páginas.',
        stack: ['Nuxt', 'Go', 'PostgreSQL', 'Redis'],
        imagem: '/projetos/portal.jpg',
      },
    ],
  },
  {
    titulo: 'Mantenho',
    descricao: 'O cuidado contínuo com o que já está no ar.',
    projetos: [
      {
        nome: 'Sites e sistemas publicados',
        resumo: 'Manutenção periódica dos projetos em Nuxt e Go.',
        participacao:
          'Atualizo as dependências, acompanho novas tecnologias e bibliotecas que possam atender a alguma necessidade e uso ferramentas de logs para encontrar e corrigir os bugs que afetam os usuários.',
        stack: ['Nuxt', 'Go', 'Bun', 'Logs'],
      },
      {
        nome: 'Portal gov.br e suporte',
        resumo: 'Apoio ao portal do CBPF no gov.br e a outros projetos da instituição.',
        participacao:
          'Faço o trabalho de suporte no portal e nos demais projetos do CBPF, junto com a equipe web.',
        stack: ['gov.br', 'Suporte'],
      },
    ],
  },
]
