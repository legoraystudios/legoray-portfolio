// Everything you are likely to edit lives in this file.

export interface Project {
  name: string
  description: string
  stack: string[]
  url?: string
}

export interface StackGroup {
  area: string
  tools: string[]
}

export const profile = {
  greeting: 'Raymond here!',
  role: 'Full-stack developer in Puerto Rico.',
  intro: 'I build web and mobile apps, always learning and taking every opportunity to grow.',
  about: [
    'I’m Raymond, also known online as Legoncio. I enjoy working across the whole product: modeling the data, writing the API and putting together the interface.',
    'Most of what I make runs on TypeScript and React or on .NET, and I’m comfortable setting up the Linux server it lives on.',
  ],
  email: 'hola@legoray.com',
  github: 'https://github.com/legoraystudios',
  linkedin: 'https://www.linkedin.com/in/raymond-negron-27360024a/',
}

// Put a PDF in /public and set this to its path, for example '/resume.pdf'.
// While it is null, the résumé button is not shown.
export const resumeUrl: string | null = null

export const stack: StackGroup[] = [
  { area: 'Frontend', tools: ['TypeScript', 'JavaScript', 'React'] },
  { area: 'Backend', tools: ['Node.js', 'C#', '.NET', 'PHP', 'Java', 'Python'] },
  { area: 'Mobile', tools: ['React Native', 'Expo'] },
  { area: 'Data', tools: ['MySQL', 'MariaDB'] },
  { area: 'Tooling', tools: ['Git', 'Docker', 'Linux', 'Nginx', 'Proxmox VE'] },
]

// Shown under the stack. Leave the list empty to hide the row.
export const certifications: string[] = ['AWS Certified Cloud Practitioner']

// The words that circle the astronaut.
export const orbit = ['TypeScript', 'React', 'Node.js', 'C#', '.NET', 'Python', 'Java', 'MySQL', 'Linux']

// The Projects section and its nav link appear once this list has an entry:
// { name: 'My app', description: 'What it does.', stack: ['React'], url: 'https://…' }
export const projects: Project[] = []
