export type tagsLinguagem =
  | 'Go'
  | 'Gin'
  | 'MongoDB'
  | 'React'
  | 'Vue'
  | 'TS'
  | 'JS'
  | 'Bun'
  | 'Java'
  | 'Spring Boot'
  | 'API'
  | 'PostgreSQL'
  | 'S3'
  | 'SSO'
  | 'MySQL'
  | 'Micro-serviço'
  | 'Nuxt'
  | 'Tailwind'

export interface Experiencia {
  categoria: string
  atual?: boolean
  titulo: string
  instituicao: string
  conteudo: string
  cidade: string
  dataInicio: string
  dataFim?: string
  tagsLinguagem: tagsLinguagem[]
}

export const experiencias: Experiencia[] = [
  {
    categoria: 'Bolsa de pesquisa',
    atual: true,
    titulo: 'Bolsista de Desenvolvimento Full Stack',
    instituicao: 'CBPF — Centro Brasileiro de Pesquisas Físicas',
    conteudo:
      'Bolsa de pesquisa pela FACC, com atuação na equipe web do CBPF. Desenvolvo sistemas web internos com Nuxt e Go, como um medidor de rede e um guia de instalação de VPN. Também modernizo sistemas antigos: já trabalhei em quatro deles, em tarefas como migração para PostgreSQL e integração com login único (SSO). No dia a dia, atualizo dependências, acompanho novas tecnologias, uso logs para encontrar e corrigir bugs e dou suporte ao portal gov.br e a outros projetos.',
    cidade: 'Rio de Janeiro, RJ',
    dataInicio: 'Abril 2026',
    dataFim: 'Presente',
    tagsLinguagem: ['Nuxt', 'Vue', 'TS', 'Go', 'Gin', 'PostgreSQL', 'S3', 'SSO', 'Bun'],
  },
  {
    categoria: 'Extensão',
    atual: true,
    titulo: 'LIMS: sistema de gestão de laboratório',
    instituicao: 'Faculdade SENAC — Sistemas de Informação',
    conteudo:
      'Projeto de extensão para controlar equipamentos, pedidos, fornecedores e manutenções de um laboratório. Começou como um sistema desktop em Java com Swing. A terceira versão é um sistema web, com API em Spring Boot e banco MySQL.',
    cidade: 'São Paulo, SP',
    dataInicio: 'Abril 2025',
    dataFim: 'Presente',
    tagsLinguagem: ['Java', 'MySQL', 'Spring Boot'],
  },
]
