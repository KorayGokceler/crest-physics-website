export const en = {
  meta: {
    title: 'Crest Physics | Fast prediction. Solver-verified.',
    description:
      'Neural models trained on high-fidelity simulations. Explore designs quickly, then confirm the decisions that matter with the solver you already trust.',
  },
  skip: 'Skip to content',
  langLabel: 'Language',
  nav: { label: 'Main', approach: 'Approach', evidence: 'Evidence', security: 'Security', about: 'About', cta: 'Talk to an engineer' },
  hero: {
    eyebrow: 'Engineering simulation, accelerated',
    title: ['Fast prediction.', 'Solver-verified.'],
    body: 'We build neural models trained on high-fidelity simulations. Engineering teams explore designs at the speed of thought, then confirm the decisions that matter with the solver they already trust.',
    primary: 'Run a pilot on your unclassified model',
    secondary: 'Download the validation note',
  },
  figure: {
    alt: 'Illustration of an L-shaped part covered by a triangular mesh. The predicted field is strongest at the inner corner and fades with distance.',
    label: 'Figure',
    caption: '01 · Field on a meshed part',
    mesh: 'Mesh',
    field: 'Predicted field',
    statusLabel: 'Status',
    status: 'Illustrative',
  },
  evidence: {
    title: 'Evidence',
    lead: "We publish where each model works and where it doesn't.",
    items: [
      { label: 'First validation', value: '~0.2 dB', body: 'Our own full-wave solver against the Austin benchmark (VV). This is a solver result, not a model result.' },
      { label: 'Model performance', value: '[RESULT]', body: 'Error distribution on designs unseen in training, with version and date, failure cases included.' },
      { label: 'Speed', value: '[MEASUREMENT]', body: 'Measured against the reference solver on the same problem, with hardware and problem size stated.' },
    ],
  },
  approach: {
    title: 'Every design change means another night of simulation.',
    body: 'High-fidelity solvers are accurate, but each sweep takes hours, so teams test fewer variants than they should. Instead of solving the same physics from scratch every time, we build models that learn from the solutions.',
    steps: [
      { title: 'Geometry and mesh', body: 'You bring your model in the format you already use. Your existing simulation workflow stays as it is.' },
      { title: 'Neural prediction', body: 'Fields and quantities of interest are predicted across hundreds of design variants in one session.' },
      { title: 'Solver verification', body: "You confirm the cases you decide on with the full solver. We don't replace your solver. We replace the wait." },
    ],
  },
  timeline: {
    title: 'Where engineering stands today: simulation that learns the physics.',
    body: 'Every computing tool was born where the one before it reached its limit. Crest Physics works where that line stands today: models that prove their accuracy against classical solvers and bring their speed into the design loop.',
    items: [
      { when: '1620s', what: 'Slide rule' },
      { when: '1940s', what: 'Electronic computers' },
      { when: '1960s', what: 'Finite elements' },
      { when: 'Today', what: 'Solvers that learn physics' },
    ],
  },
  security: {
    eyebrow: 'Security and deployment',
    title: 'Your data stays on your site.',
    body: 'In defense and industrial programs, where the data lives matters before how fast the answer comes. We state plainly what we do today and what is still on the way.',
    rows: [
      { term: 'Deployment', detail: 'On-premises and air-gapped operation. [STATUS]' },
      { term: 'Pilot work', detail: 'Starts with unclassified or public geometries.' },
      { term: 'Sovereign stack', detail: 'Our own solvers and our own models, with no dependence on foreign licenses.' },
      { term: 'Certifications', detail: 'ISO 9001 and facility security clearance processes. [STATUS]' },
      { term: 'Known limits', detail: "We publish where each model works and where it doesn't." },
    ],
  },
  physics: {
    title: 'One method. Many physics.',
    items: [
      { stage: 'First product', title: 'Electromagnetics', body: 'Radar cross section and surface currents for defense platforms.' },
      { stage: 'In development', title: 'More electromagnetic problems', body: 'The same approach of solver, data and neural model. [SCOPE]' },
      { stage: 'Vision', title: 'Structural, thermal, fluid', body: 'The same speed and the same validation discipline across engineering simulation.' },
    ],
  },
  team: {
    eyebrow: 'Team',
    title: 'You talk directly to an engineer.',
    body: 'We are a small team. The person who built the model is in every meeting.',
    people: [
      { name: 'Koray [SURNAME]', role: 'Founder · [TITLE]', bio: '[Background in computational physics and machine learning, publications]' },
      { name: 'Gökhan Dükger', role: 'Founder · [TITLE]', bio: '[Expertise and background]' },
    ],
  },
  contact: {
    title: "Let's see it on your model.",
    body: 'We propose a pilot that starts with an unclassified model, with scope and duration agreed up front.',
    primary: 'Schedule a technical call',
    secondary: 'Validation note (PDF)',
    pending: 'Not available yet',
    points: [
      'Pilots start with unclassified or public geometries',
      'Scope and duration are agreed up front',
      'You talk directly to an engineer',
    ],
  },
  form: {
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email address',
    phone: 'Phone number',
    website: 'Company website',
    message: 'Message',
    warning: 'Please do not include classified or export-controlled information.',
    send: 'Send',
    sending: 'Sending…',
    success: 'Thank you. Your message has been sent.',
    error: 'Your message could not be sent. Please try again.',
    unavailable: 'This form is not active yet.',
  },
  footer: {
    company: '© 2026 [Company name] Ltd.',
    legal: '[Technopark address] · MERSİS [NO] · KEP [ADDRESS]',
    contact: 'Contact',
  },
};

export type Copy = typeof en;
