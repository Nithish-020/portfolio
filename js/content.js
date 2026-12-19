// ─────────────────────────────────────────────────────────────
// ALL SITE CONTENT LIVES HERE. Edit this file only.
// Anything wrapped in [square brackets] is a placeholder: replace it.
// ─────────────────────────────────────────────────────────────

export default {
  name: 'Nithish',
  initials: 'N',
  role: '[Frontend / UI Engineer]',
  location: '[City, Country]',
  available: true, // shows the green "open to work" dot in the hero

  hero: {
    line1: "Hi, I'm Nithish.",
    line2: 'I build interfaces',
    line3: 'people want to poke.',
    sub: '[One sentence on what you do and who you do it for. Example: I turn complicated products into fast, clear, slightly delightful web interfaces.]',
  },

  about: {
    // Put your photo in /assets and set the path, e.g. 'assets/profile.jpg'.
    // Leave empty to show the initial badge instead.
    photo: '',
    paragraphs: [
      '[Short intro: who you are, how long you have been building for the web, and the kind of problems you like.]',
      '[What makes you different: the thing teammates rely on you for. Keep it concrete, not adjectives.]',
      '[A human detail: what you do away from the keyboard.]',
    ],
    stats: [
      { value: '[X]+', label: 'years building UI' },
      { value: '[X]', label: 'products shipped' },
      { value: '[X]', label: 'users reached' },
    ],
  },

  // level is 1–5. Be honest: a 3 next to a 5 makes the 5 believable.
  strengths: [
    { title: '[UI engineering]', level: 5, blurb: '[What you do with it and the result it produced.]' },
    { title: '[Motion & interaction]', level: 4, blurb: '[What you do with it and the result it produced.]' },
    { title: '[Design systems]', level: 4, blurb: '[What you do with it and the result it produced.]' },
    { title: '[Performance]', level: 4, blurb: '[What you do with it and the result it produced.]' },
    { title: '[Accessibility]', level: 3, blurb: '[What you do with it and the result it produced.]' },
    { title: '[3D / WebGL]', level: 3, blurb: '[What you do with it and the result it produced.]' },
  ],

  tools: ['[JavaScript]', '[TypeScript]', '[React]', '[CSS]', '[Three.js]', '[Figma]', '[Node.js]', '[Git]'],

  experience: [
    {
      period: '[20XX — Present]',
      role: '[Your current role]',
      company: '[Company]',
      points: [
        '[Outcome first: what changed because of your work, with a number if you have one.]',
        '[A second thing you owned end to end.]',
      ],
    },
    {
      period: '[20XX — 20XX]',
      role: '[Previous role]',
      company: '[Company]',
      points: [
        '[Outcome first: what changed because of your work.]',
        '[A second thing you owned end to end.]',
      ],
    },
    {
      period: '[20XX — 20XX]',
      role: '[Earlier role / internship]',
      company: '[Company]',
      points: ['[What you learned and shipped.]'],
    },
  ],

  // color: any CSS colour, used for the card cover.
  projects: [
    {
      title: '[Project one]',
      summary: '[What it is, who it is for, and the one hard thing you solved.]',
      tags: ['[Tech]', '[Tech]', '[Tech]'],
      color: '#c6ff4d',
      live: '',
      code: '',
    },
    {
      title: '[Project two]',
      summary: '[What it is, who it is for, and the one hard thing you solved.]',
      tags: ['[Tech]', '[Tech]'],
      color: '#ff6b4a',
      live: '',
      code: '',
    },
    {
      title: '[Project three]',
      summary: '[What it is, who it is for, and the one hard thing you solved.]',
      tags: ['[Tech]', '[Tech]'],
      color: '#8b7bff',
      live: '',
      code: '',
    },
    {
      title: '[Project four]',
      summary: '[What it is, who it is for, and the one hard thing you solved.]',
      tags: ['[Tech]', '[Tech]'],
      color: '#4dd8ff',
      live: '',
      code: '',
    },
  ],

  contact: {
    headline: 'Got something worth building?',
    sub: '[Say what you want to hear about: roles, freelance, collaborations.]',
    email: 'you@example.com',
    // Leave a url empty to hide that link.
    socials: [
      { label: 'GitHub', url: '' },
      { label: 'LinkedIn', url: '' },
      { label: 'X / Twitter', url: '' },
      { label: 'Résumé', url: '' },
    ],
  },
};
