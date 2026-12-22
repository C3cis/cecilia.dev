export type SkillTab = 'frontend' | 'backend' | 'devops'

export interface Skill {
  name: string
  icone: string
  /** O que já fiz com a tecnologia, em uma frase curta */
  feito: string
  aprendendo?: boolean
}

export const skillsData: Record<SkillTab, Skill[]> = {
  frontend: [
    {
      name: 'Vue.js',
      icone: 'simple-icons:vuedotjs',
      feito: 'Componentes reutilizáveis nos sistemas do CBPF',
    },
    {
      name: 'Nuxt',
      icone: 'simple-icons:nuxt',
      feito: 'Do medidor de rede à intranet, e também este site',
    },
    {
      name: 'TypeScript',
      icone: 'simple-icons:typescript',
      feito: 'Tipagem das telas e dos dados que vêm da API',
    },
    {
      name: 'Tailwind CSS',
      icone: 'simple-icons:tailwindcss',
      feito: 'Telas que se adaptam do celular ao computador',
    },
    {
      name: 'HTML & CSS',
      icone: 'simple-icons:html5',
      feito: 'Estrutura das páginas e relatórios prontos para PDF',
    },
  ],
  backend: [
    {
      name: 'Go',
      icone: 'simple-icons:go',
      feito: 'APIs do medidor de rede, da VPN e da intranet',
    },
    { name: 'Gin', icone: 'simple-icons:gin', feito: 'Rotas das APIs que faço em Go' },
    {
      name: 'Java & Spring Boot',
      icone: 'simple-icons:springboot',
      feito: 'API do LIMS, com regras para cada perfil de acesso',
    },
    {
      name: 'PostgreSQL',
      icone: 'simple-icons:postgresql',
      feito: 'Migração de sistemas que usavam MongoDB',
    },
    {
      name: 'MySQL',
      icone: 'simple-icons:mysql',
      feito: 'Banco do LIMS, da versão desktop à versão web',
    },
    {
      name: 'MongoDB',
      icone: 'simple-icons:mongodb',
      feito: 'Banco do meu primeiro projeto full stack',
    },
  ],
  devops: [
    {
      name: 'Git',
      icone: 'simple-icons:git',
      feito: 'Versionamento e revisão de código com a equipe',
    },
    { name: 'Bun', icone: 'simple-icons:bun', feito: 'Pacotes e scripts dos projetos em Nuxt' },
    {
      name: 'S3',
      icone: 'simple-icons:amazons3',
      feito: 'Arquivos da intranet e do tutorial de VPN',
    },
    {
      name: 'SSO',
      icone: 'mdi:shield-key',
      feito: 'Login único, com acesso por grupos, nos sistemas internos',
      aprendendo: true,
    },
    {
      name: 'Redis',
      icone: 'simple-icons:redis',
      feito: 'Fila de inscrições do portal de empreendedorismo',
      aprendendo: true,
    },
    {
      name: 'Docker',
      icone: 'simple-icons:docker',
      feito: 'Fiz curso e sigo praticando',
      aprendendo: true,
    },
    {
      name: 'Linux',
      icone: 'simple-icons:linux',
      feito: 'Fiz curso e sigo praticando',
      aprendendo: true,
    },
  ],
}

export const tabs: { key: SkillTab; label: string }[] = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'devops', label: 'DevOps' },
]
