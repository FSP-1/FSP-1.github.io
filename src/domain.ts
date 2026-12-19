import es from './i18n/es.json'
import en from './i18n/en.json'

export const locales = { es, en }
export type Language = keyof typeof locales
export type Copy = typeof es
export type Theme = 'dark' | 'light'
export type Mode = 'party' | 'retro' | ''

export const name = 'Franco Sergio Pereyra'
export const email = 'franco.pereyra.informatico@gmail.com'
export const github = 'https://github.com/FSP-1'
export const linkedin = 'https://www.linkedin.com/in/franco-sergio-pereyra-aa6064246/'
export const sections = ['inicio', 'sobre-mi', 'experiencia', 'proyectos', 'tecnologias', 'formacion', 'laboratorio', 'contacto']
export const cvPath = (language: Language) => `/documents/Franco-Sergio-Pereyra-CV-${language.toUpperCase()}.pdf`

export const projectData = [
  { id: 'almeriaruta', repo: 'AlmeriaRuta', category: 0, tech: ['Flutter', 'Dart', 'Python', 'Flask', 'MySQL', 'Nginx', 'ISO/IEC 25010'], art: 'almeriaruta' },
  { id: 'aws', repo: 'Infraestructura_FSP', category: 1, tech: ['AWS', 'Ansible', 'Linux', 'Docker', 'Nginx', 'Apache', 'MySQL', 'Nagios'] },
  { id: 'secure-it', repo: 'secure-it-platform-FSP', category: 2, tech: ['React', 'Java', 'Spring Boot', 'MySQL', 'Docker', 'Nginx', 'OWASP'] },
  { id: 'daymark', repo: 'Daymark', category: 3, tech: ['Flutter', 'Dart', 'SQLite'], art: 'daymark' },
  { id: 'onlytwo', repo: 'OnlyTwo', category: 3, tech: ['Flutter', 'Dart', 'Kotlin', 'Bluetooth', 'Wi-Fi Direct'], art: 'onlytwo' },
  { id: 'gizmolandia', repo: 'Gizmolandia', category: 0, tech: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'MySQL', 'WebSocket'] },
]

export const experienceTech = [
  ['Linux', 'Proxmox VE', 'vLLM', 'llama.cpp', 'MCP', 'Open WebUI', 'Microsoft Graph', 'Microsoft Entra ID', 'CUDA'],
  ['Linux', 'Ansible'],
]
export const grades = ['7.38', '8.08']
export const skillGroups = [
  ['React', 'Angular', 'TypeScript', 'JavaScript'],
  ['Java', 'Spring Boot', 'Python', 'Flask', 'Node.js', '.NET', 'REST API'],
  ['Flutter', 'Dart', 'Kotlin'],
  ['Linux', 'Windows Server', 'Proxmox VE', 'AWS', 'Azure', 'Nginx', 'Apache'],
  ['Docker', 'Ansible', 'GitHub Actions', 'Jenkins', 'Bash', 'Git'],
  ['MySQL', 'PostgreSQL', 'SQLite'],
  ['vLLM', 'llama.cpp', 'MCP', 'Open WebUI', 'Microsoft Graph'],
  ['SonarQube', 'Nagios', 'OWASP', 'ISO/IEC 25010', 'ISO/IEC 27001'],
]

export function filterProjects(category: number, tech: string) {
  return projectData.filter(project => (category === -1 || project.category === category) && (!tech || project.tech.includes(tech)))
}

export function readPreference<T extends string>(key: string, values: readonly T[], fallback: T): T {
  try {
    return values.find(value => value === localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

export function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // The current session still works when storage is disabled.
  }
}

export const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
export const commands = ['help', 'whoami', 'ls', 'projects', 'skills', 'experience', 'education', 'contact', 'github', 'clear', 'sudo', 'ls secrets']

export function terminalOutput(input: string, copy: Copy): string {
  switch (input) {
    case 'help': return commands.map((command, i) => `${command.padEnd(12)}${copy.lab.commands[i]}`).join('\n')
    case 'whoami': return `${name}\n${copy.hero.role} · ASIR`
    case 'ls': return copy.nav.join('  /  ')
    case 'projects': return copy.projects.items.map(item => item.title).join('\n')
    case 'skills': return skillGroups.map((group, i) => `${copy.skills.groups[i]} · ${group.join(', ')}`).join('\n')
    case 'experience': return copy.experience.items.map(item => `${item.title} · ${item.role}`).join('\n')
    case 'education': return copy.education.items.map(item => `${item.title} · ${item.place}`).join('\n')
    case 'contact': return email
    case 'github': return github
    case 'sudo': return copy.lab.sudo
    case 'ls secrets': return copy.lab.secret
    default: return copy.lab.unknown
  }
}
