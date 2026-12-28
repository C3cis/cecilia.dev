// Trilha de estudos, na ordem em que aparece — precisa bater com as props do Estudos.vue
export interface Estudo {
  titulo: string
  foco: string
  icone: string
  // true: estudando agora. false: próximo da fila.
  agora: boolean
}

export const estudos: Estudo[] = [
  {
    titulo: 'Go',
    foco: 'A linguagem que uso no back-end, estudada desde a base',
    icone: 'simple-icons:go',
    agora: true,
  },
  {
    titulo: 'Redes',
    foco: 'Fundamentos de redes na Cisco Networking Academy',
    icone: 'simple-icons:cisco',
    agora: true,
  },
  {
    titulo: 'Rocky Linux e Virtualização',
    foco: 'Servidores Linux e máquinas virtuais',
    icone: 'simple-icons:rockylinux',
    agora: false,
  },
  {
    titulo: 'AWS',
    foco: 'Base de computação em nuvem',
    icone: 'mdi:aws',
    agora: false,
  },
]
