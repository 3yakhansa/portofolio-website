import { project } from './data.js'

export const projects = [
  {
    ...project,
    shots: [
      ['mockup', ' AI Mockup Generator: raw product photo to catalog photo'],
      ['summary', ' AI daily sales summary'],
    ],
  },
  {
    title: 'MBTI-Based Recommendation Website',
    role: 'My part: assessment flow logic and the test interface',
    points: [
      'Participants first take the free test at 16personalities.com.',
      'They select their MBTI type and see an initial result based on MBTI alone.',
      'They then enter their interests and receive the final evaluation.',
    ],
    shots: [
      ['test', 'Test interface: choosing an MBTI type'],
      ['result', 'Result dashboard (sample data)'],
    ],
    repo: 'https://github.com/ajivakuliah/KomasYoubrikmaihart',
    tags: ['HTML', 'CSS', 'JavaScript', 'Assessment Flow Logic', 'UI Development'],
  },
]
