export const kinds = { role: 'Role', project: 'Project', award: 'Award', education: 'Education' };

export type Entry = {
  kind: keyof typeof kinds;
  time: string;
  title: string;
  org: string;
  text: string;
  links?: { url: string; label: string }[];
};

export const entries: Entry[] = [
  {
    kind: 'role', time: '2025 – Present', title: 'Chief Technology Officer', org: 'Skillsetter, Vancouver, BC',
    text: "Set the technical vision and lead the engineering team day to day as its team lead. Work with product to define the technical side and help shape what we build. Own SOC 2 and GDPR compliance, drive AI strategy, and support every other department on anything technical.",
    links: [{ url: 'https://skillsetter.com', label: 'skillsetter.com' }],
  },
  {
    kind: 'role', time: '2024 – 2025', title: 'Principal Software Engineer & Team Lead', org: 'Skillsetter, Vancouver, BC',
    text: "Led technical strategy and development of the core Ruby on Rails application and its APIs. Built AI features on OpenAI, AWS Bedrock, Google Gemini and ElevenLabs, real-time video with WebRTC, and LMS integrations with Blackboard and Canvas. Ran the AWS infrastructure.",
    links: [{ url: 'https://skillsetter.com', label: 'skillsetter.com' }],
  },
  {
    kind: 'role', time: '2016 – 2024', title: 'Senior Software Engineer', org: 'Skillsetter, Vancouver, BC',
    text: "Built the platform from the ground up: full-stack Ruby on Rails, an AWS architecture that scaled, and engineering practices that grew with the company.",
    links: [{ url: 'https://skillsetter.com', label: 'skillsetter.com' }],
  },
  {
    kind: 'role', time: '2016 – 2018', title: 'Senior Software Engineer', org: 'Noomii, Vancouver, BC',
    text: "Built and maintained a coaching marketplace in Ruby on Rails on AWS. Integrated Intercom and Stripe, upgraded the platform from Ruby 1.9 to 2.4, and documented legacy systems by reverse engineering them.",
    links: [{ url: 'https://www.noomii.com', label: 'noomii.com' }],
  },
  {
    kind: 'role', time: '2014 – 2015', title: 'Tech Lead Software Engineer', org: 'Inspira Tecnologia, São Paulo, Brazil',
    text: "Led Android and Ruby teams across web and mobile projects as tech lead and Scrum Master. Designed APIs and mobile apps, and advised startups on technical and business strategy.",
    links: [{ url: 'https://www.inspira.com.br/', label: 'inspira.com.br' }],
  },
  {
    kind: 'role', time: '2013 – 2014', title: 'Chief Technology Officer', org: 'Jazz, São Paulo, Brazil',
    text: "Led projects with a multidisciplinary team and designed the company's innovation process, from UX research to architecture and technology choices. Mentored developers in the Android Jam Program and created the career plan for technology, design and management.",
  },
  {
    kind: 'role', time: '2013', title: 'Chief Technology Officer & Co-founder', org: 'Doog™, Brazil',
    text: "Co-founded a B2B startup for geolocation tracking of sales teams and products. Led technology, product design and the development team, building Android apps and a Ruby on Rails backend. Handled investor relations and sat on the board.",
  },
  {
    kind: 'role', time: '2012 – 2013', title: 'Software Engineer Consultant', org: 'Brasil RFID / Inovacode Solutions, São Paulo, Brazil',
    text: "Built an RFID system with an Android app and a Ruby on Rails backend. Ran feasibility studies, migrated a legacy system to a new architecture, and designed the integration API.",
    links: [{ url: 'https://www.inovacode.com.br/', label: 'inovacode.com.br' }],
  },
  {
    kind: 'award', time: '2012', title: 'Interaction South America', org: 'IxDA / Agência Click',
    text: "Second place in Best Mobile Applications, Innovation and Usability category. Recognized across Latin America.",
    links: [{ url: 'https://ixda.org/initiatives/interaction-latin-america/', label: 'ixda.org' }],
  },
  {
    kind: 'project', time: '2011', title: 'Inverse Maxi', org: 'CESAR, shipped product',
    text: "One of the first smart fridges in Brazil. Customized Android OS and built the layer that lets the built-in tablet control the fridge, from prototype through mass production.",
    links: [{ url: 'https://www.youtube.com/watch?v=G34Dra2v85c', label: 'Watch the demo' }],
  },
  {
    kind: 'project', time: '2011', title: 'Positivo Ypy', org: 'CESAR, shipped product',
    text: "Customized Android OS and built apps for one of Brazil's first consumer tablets, used by hundreds of thousands of people.",
    links: [{ url: 'https://www.positivotecnologia.com.br', label: 'positivotecnologia.com.br' }],
  },
  {
    kind: 'role', time: '2011 – 2013', title: 'Systems Engineer', org: 'CESAR, Sorocaba, Brazil',
    text: "Built mobile, embedded, web and interactive TV systems. Shaped backlogs with product owners, ran UX research (focus groups, interviews, prototyping), and led Android OS customizations for specific products.",
    links: [{ url: 'https://www.cesar.org.br', label: 'cesar.org.br' }],
  },
  {
    kind: 'education', time: '2011 – 2012', title: 'M.Sc. Computer Science (incomplete)', org: 'Universidade Federal de São Carlos (UFSCar)',
    text: "Research on compilers and programming languages, focused on macro systems in Cyan for generating domain-specific languages.",
    links: [{ url: 'https://cyan-lang.org/', label: 'cyan-lang.org' }],
  },
  {
    kind: 'education', time: '2008 – 2011', title: 'B.Sc. Computer Science', org: 'Universidade Federal de São Carlos (UFSCar), Sorocaba',
    text: "A computer science degree with a focus on sustainability. Did research on databases (OLAP systems) and later on compilers. Staff organizer of SeCoT, the campus computing week, for three editions. It brought international speakers and became a reference event in the region.",
    links: [
      { url: 'https://www.prograd.ufscar.br/pt-br/cursos/cursos-oferecidos/ciencia-da-computacao/sorocaba', label: 'About the course' },
      { url: 'https://secot.com.br/', label: 'secot.com.br' },
    ],
  },
  {
    kind: 'education', time: '2006', title: 'Tech Instructor', org: 'Microlins Franchising',
    text: "Taught computer architecture, programming (PHP, JavaScript) and frontend development (HTML, CSS).",
  },
];
