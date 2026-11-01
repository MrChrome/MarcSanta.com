var timelineData = [
  {
    name: 'Clio High School',
    flyout: { src: 'images/flyouts/clio.jpg', caption: 'DJing a school dance' },
    years: '2000 - 2004',
    type: 'education',
    resume: false,
    grow: 4,
    bullets: [
      'High honors, 3.8 GPA.',
      'DJed several events such as Homecoming, Snowcoming, and Halloween Dances.'
    ]
  },
  {
    name: 'Kettering University',
    flyout: { src: 'images/flyouts/wkuf.jpg', caption: 'In the WKUF studio' },
    logo: 'images/kettering.png',
    years: '2004 - 2008',
    role: 'BS - Computer Science',
    type: 'education',
    grow: 4,
    bullets: [
      'President of WKUF-LP 94.3FM radio station.',
      'Computer Engineering Minor.'
    ]
  },
  {
    name: 'Frankenmuth Insurance',
    logo: 'images/frankenmuth.svg',
    years: '2005 - 2008',
    role: 'Intern',
    type: 'experience',
    bullets: [
      'Supported day-to-day IT operations for the home office.',
      'Wrote scripts to automate routine system administration tasks.',
      'Assisted the network team with equipment upgrades and installs.'
    ]
  },
  {
    name: 'Frankenmuth Insurance',
    logo: 'images/frankenmuth.svg',
    years: '2008 - 2010',
    role: 'Network Analyst',
    flyout: { src: 'images/flyouts/frankenmuth.jpg', caption: 'Building out the data center' },
    type: 'experience',
    grow: 2,
    bullets: [
      'Administrator of several business critical systems such as firewalls, Wi-Fi, VPN.',
      'Data center work including rack design, purchasing, equipment installation.'
    ]
  },
  {
    name: 'Michigan State University',
    flyout: { src: 'images/flyouts/msu.jpg', caption: 'Presenting research at MSU' },
    logo: 'images/msu.svg',
    years: '2010 - 2012',
    role: 'MS - Computer Science',
    type: 'education',
    grow: 3,
    bullets: [
      'Computer security research with advisor Dr. Alex X. Liu.',
      'Lead teaching assistant for EGR 100 course.',
      '\u25aa Taught multiple sections of labs for 35+ students.',
      '\u25aa Designed assignments that were used for a class enrolling more than 700 students.',
      '\u25aa Coordinated a team of 10 teaching assistants.'
    ]
  },
  {
    name: 'Urban Science',
    flyout: { src: 'images/flyouts/urbanscience.jpg', caption: 'At the office' },
    logo: 'images/urbanscience.svg',
    years: '2012 - Today',
    pdfYears: '2012 - Present',
    role: 'Senior Developer\nDevelopment Manager\nSenior Development Manager',
    type: 'experience',
    grow: 6,
    bullets: [
      'Manage three development teams with four products, 50+ million dollars in annual revenue.',
      'Responsible for application architecture, hiring, and training.',
      "Designed the company's HackerRank interview coding test."
    ],
    pdfSections: [
      {
        role: 'Senior Development Manager',
        years: '2022 - Present',
        bullets: [
          'Manage three development teams with four products, 50+ million dollars in annual revenue.',
          'Responsible for application architecture, hiring, and training.',
          "Designed the company's HackerRank interview coding test."
        ]
      },
      {
        role: 'Development Manager',
        years: '2016 - 2022',
        bullets: [
          'Core development manager of a business management solution and an online advertising solution.',
          'Recruit, train, and mentor a team of geographically dispersed developers.',
          'Advertising solution handles 1 million hits per hour during busy periods.',
          'Financial solution processes monthly financials for 20,000 auto dealers worldwide.'
        ]
      },
      {
        role: 'Developer',
        years: '2012 - 2016',
        bullets: [
          'Customized business management software for an automotive OEM client.',
          'Automated production of financial statements and other reports for automotive dealers.',
          'Technologies include C#, SQL Server, ASP.NET, and Angular.'
        ]
      }
    ]
  },
  {
    name: 'Peter Santa',
    photo: 'images/peter.jpg',
    years: '2023',
    type: 'personal',
    fork: true,
    forkDepth: 145,
    forkX: 34,
    forkColor: '#075985',
    grow: 4,
    bullets: ['Born 2023.'],
    birthDate: '2023-10-10',
    pronoun: 'He'
  },
  {
    name: 'Audrey Santa',
    photo: 'images/audrey.jpg',
    years: '2026',
    type: 'personal',
    fork: true,
    forkDepth: 65,
    forkColor: '#0c4a6e',
    last: true,
    grow: 2,
    bullets: ['Born 2026.'],
    birthDate: '2026-02-02',
    pronoun: 'She'
  }
];
