/**
 * Portfolio content based on Akshita Selvakumar's uploaded resume.
 */

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const profile = {
  fullName: 'Akshita Selvakumar',
  name: 'Akshita Selvakumar',
  first: 'Akshita',
  email: 'akshita.selvakumar22@gmail.com',
  location: 'Bengaluru, Karnataka',
  timezone: 'Asia/Kolkata',
  links: {
    linkedin: 'https://www.linkedin.com/in/akshita-selvakumar',
    github: 'https://github.com/akshitaselvakumar22',
  },
  resume: asset('assets/Akshita_AnalystRole.pdf'),
  roles: ['UI/UX Designer', 'Product Designer', 'Product & AI Analyst', 'Design Thinking Practitioner'],
  availability: 'Open to full-time opportunities',
  interests: ['User Research', 'Product Strategy', 'AI-Powered Experiences'],
};

export const stats = [
  { value: 8.57, decimals: 2, suffix: '', label: 'CGPA, B.E. AI & ML' },
  { value: 12, decimals: 0, suffix: '', label: 'Technical events led' },
  { value: 3, decimals: 0, suffix: '', label: 'SIH editions presented' },
  { value: 1, decimals: 0, suffix: '', label: 'Patent filed' },
];

export const education = [
  {
    school: 'CMR Institute of Technology',
    place: 'Bengaluru',
    degree: 'B.E., Artificial Intelligence & Machine Learning',
    period: '2026',
    score: 'CGPA 8.57',
  },
  {
    school: 'New Horizon Pre University College',
    place: 'Bengaluru',
    degree: 'Class XII, Science',
    period: '2023',
    score: '75.83%',
  },
];

export type SkillCategory = { id: string; index: string; title: string; blurb: string; skills: string[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'design',
    index: '01',
    title: 'UI/UX & Design',
    blurb: 'From early research and problem framing to wireframes, prototypes, and usable journeys.',
    skills: ['Figma', 'Canva', 'Wireframing', 'Prototyping', 'User Research', 'User Journey Mapping', 'Usability Analysis', 'Design Thinking'],
  },
  {
    id: 'research',
    index: '02',
    title: 'Research & Analysis',
    blurb: 'Turning qualitative signals and quantitative data into clear product decisions.',
    skills: ['Secondary Research', 'Market Research', 'Data Analysis', 'Excel', 'Power BI', 'Tableau', 'KPI Tracking'],
  },
  {
    id: 'product',
    index: '03',
    title: 'Product & Strategy',
    blurb: 'Shaping AI-powered product ideas through coordination, prioritisation, and structured storytelling.',
    skills: ['Pitch Decks', 'Roadmapping', 'Agile/Scrum', 'Stakeholder Communication', 'Cross-Functional Teamwork', 'Project Coordination'],
  },
  {
    id: 'ai',
    index: '04',
    title: 'AI & Technology',
    blurb: 'An AI/ML foundation that helps me design practical, understandable experiences for intelligent products.',
    skills: ['Generative AI', 'Prompt Engineering', 'NLP', 'Python', 'SQL', 'APIs', 'React'],
  },
  {
    id: 'presentation',
    index: '05',
    title: 'Communication',
    blurb: 'Presenting ideas clearly through polished documents, technical pitches, and workshops.',
    skills: ['MS PowerPoint', 'MS Word', 'Pitch Deck Creation', 'Technical Presentations', 'Report Writing', 'Workshop Facilitation'],
  },
  {
    id: 'delivery',
    index: '06',
    title: 'Planning & Delivery',
    blurb: 'Organising people, schedules, and execution across events and cross-functional initiatives.',
    skills: ['Event Planning', 'Team Coordination', 'Documentation', 'Agile/Scrum', 'Leadership'],
  },
];

export const fundamentals = ['Design Thinking', 'User-Centered Design', 'Usability', 'Research', 'Prototyping', 'Product Strategy'];

export type ProjectHighlight = { value: string; label: string };
export type ProjectImage = { src: string; alt: string; caption: string };
export type CaseStudySection = {
  projectType: string;
  role: string;
  tools: string[];
  overview: string;
  problem: string;
  research: {
    intro: string;
    activities: string[];
    observations: string[];
  };
  goals: string[];
  process: {
    title: string;
    description: string;
  }[];
  solution: {
    intro: string;
    features: string[];
  };
  skills: string[];
  takeaway: string;
};
export type Project = {
  id: string;
  index: string;
  title: string;
  year: string;
  kind: string;
  summary: string;
  stack: string[];
  contribution: string[];
  features: string[];
  highlights: ProjectHighlight[];
  github?: string;
  live?: string;
  motif: 'pulse' | 'runway' | 'mental';
  gallery?: ProjectImage[];
  caseStudy: CaseStudySection;
};

export const projects: Project[] = [
  {
    id: 'bengaluru-pulse',
    index: '01',
    title: 'Bengaluru Pulse',
    year: '2026',
    kind: 'Traffic Intelligence · UX · Product',
    summary:
      'A traffic intelligence platform that helps Bengaluru commuters understand route alternatives, traffic conditions, incidents, and weather.',
    stack: ['Figma', 'Google Maps', 'OpenStreetMap'],
    contribution: [
      'Conducted competitor analysis and translated commuter needs into clear route-comparison requirements.',
      'Organised route planning, traffic insights, incidents, weather, and travel modes into a clear map-based information architecture.',
      'Designed wireframes and a high-fidelity interface that explains route recommendations and makes complex traffic data easier to interpret.',
    ],
    features: ['Traffic forecasts', 'Congestion hotspot views', 'Commute recommendations', 'Interactive dashboard'],
    highlights: [
      { value: 'Map-led', label: 'Route planning experience' },
      { value: 'Clear', label: 'Traffic information hierarchy' },
      { value: 'Multiple', label: 'Route alternatives' },
      { value: 'Actionable', label: 'Commute recommendations' },
    ],
    motif: 'pulse',
    live: 'https://bengaluru-pulse-lite-chi.vercel.app/',
    gallery: [
      { src: asset('assets/case-studies/bengaluru-pulse/01-welcome.png'), alt: 'Bengaluru Pulse welcome and sign-in experience', caption: '01 · Welcome and sign-in' },
      { src: asset('assets/case-studies/bengaluru-pulse/02-create-account.png'), alt: 'Bengaluru Pulse create-account experience', caption: '02 · Account creation' },
      { src: asset('assets/case-studies/bengaluru-pulse/03-home.png'), alt: 'Bengaluru Pulse dashboard home view', caption: '03 · App home and city glance' },
      { src: asset('assets/case-studies/bengaluru-pulse/04-route-planning.png'), alt: 'Bengaluru Pulse route planning and map view', caption: '04 · Route planning and navigation' },
      { src: asset('assets/case-studies/bengaluru-pulse/05-live-traffic.png'), alt: 'Bengaluru Pulse live traffic dashboard', caption: '05 · Live traffic overview' },
      { src: asset('assets/case-studies/bengaluru-pulse/06-insights.png'), alt: 'Bengaluru Pulse traffic insight charts', caption: '06 · Insights and city trends' },
      { src: asset('assets/case-studies/bengaluru-pulse/07-about.png'), alt: 'Bengaluru Pulse about and system explanation screen', caption: '07 · Mission and how the system works' },
    ],
    caseStudy: {
      projectType: 'Traffic Intelligence Platform',
      role: 'Product Research & UI/UX Design',
      tools: ['Figma', 'Google Maps', 'OpenStreetMap'],
      overview: 'Bengaluru Pulse is a traffic intelligence platform designed to help commuters understand traffic conditions and make more informed travel decisions. The platform brings together route alternatives, traffic insights, road incidents and weather-related information to present a more understandable view of urban traffic.',
      problem: 'Commuters in Bengaluru regularly face unpredictable traffic conditions. Although navigation platforms provide route suggestions, understanding why a route is recommended and comparing available alternatives can still be challenging. The goal was to create an interface that presents traffic information clearly and helps users make informed route choices.',
      research: {
        intro: 'I explored existing navigation platforms and considered the challenges commuters face while planning their journeys.',
        activities: [
          'Reviewed existing navigation and traffic applications.',
          'Conducted competitor analysis of platforms such as Google Maps, Waze and Mappls.',
          'Explored the information commuters need before selecting a route.',
          'Identified opportunities to improve route comparison and information presentation.',
          'Considered how traffic conditions, incidents and weather could be communicated clearly.',
        ],
        observations: [
          'Users need a clear comparison of alternative routes.',
          'Important route information should be easy to understand.',
          'Traffic conditions should be presented in a structured way.',
          'Recommendations are more useful when users can understand the reasoning behind them.',
        ],
      },
      goals: ['Simplify traffic information and route comparison.', 'Present alternative routes clearly.', 'Improve the visibility of traffic conditions and incidents.', 'Organise complex information into an understandable dashboard.', 'Create an intuitive map-based user experience.'],
      process: [
        { title: 'Information Architecture', description: 'Organised platform features and information into clear sections, including route planning, traffic insights and user-related features.' },
        { title: 'User Flows', description: 'Structured the journey from accessing the platform to exploring traffic information and comparing route alternatives.' },
        { title: 'Wireframing', description: 'Created low-fidelity layouts to establish the placement of maps, route information, dashboard elements and navigation.' },
        { title: 'High-Fidelity UI Design', description: 'Designed the interface with a focus on map-based layouts, information hierarchy, readable data presentation and consistent visual elements.' },
        { title: 'Interaction Design & Prototyping', description: 'Planned screen interactions and navigation to demonstrate how users could explore routes and access traffic insights.' },
      ],
      solution: {
        intro: 'Bengaluru Pulse brings together map-based route planning and traffic information in an interface focused on making complex data easier to explore and interpret.',
        features: ['Map-based route planning', 'Multiple route alternatives', 'Different travel modes', 'Traffic insights and hotspot information', 'Road incident and weather-related information', 'Route explanations for recommendations'],
      },
      skills: ['Product Design', 'UX Research', 'Competitor Analysis', 'Information Architecture', 'User Flows', 'Dashboard Design', 'Data Visualisation', 'Map-Based UI Design', 'Interaction Design', 'Information Design', 'Product Thinking', 'Prototyping'],
      takeaway: 'This project helped me understand how to present complex information through a simple interface. It strengthened my approach to dashboard design, information hierarchy and product thinking, especially when working with data-heavy applications.',
    },
  },
  {
    id: 'runway21',
    index: '02',
    title: 'Runway21',
    year: '2026',
    kind: 'Website Design · UX · Brand',
    summary:
      'A restobar website concept that establishes a clear digital presence and helps visitors explore the brand and essential business information.',
    stack: ['Figma', 'Google Search', 'Google Maps'],
    contribution: [
      'Researched the business and evaluated comparable restaurant and restobar websites.',
      'Organised business, menu, atmosphere, location, and contact information into a clear website structure.',
      'Designed low-fidelity layouts, a high-fidelity responsive interface, and an interactive Figma prototype.',
    ],
    features: ['Clear content organisation', 'Visually engaging layouts', 'Consistent visual identity', 'Intuitive navigation'],
    highlights: [
      { value: 'Digital', label: 'Brand presence' },
      { value: 'Clear', label: 'Business information' },
      { value: 'Responsive', label: 'Website experience' },
      { value: 'Intuitive', label: 'Navigation' },
    ],
    motif: 'runway',
    gallery: [
      { src: asset('assets/case-studies/runway21/01-hero.png'), alt: 'Runway21 aviation-inspired homepage hero', caption: '01 · Homepage hero' },
      { src: asset('assets/case-studies/runway21/02-story.png'), alt: 'Runway21 boarding and brand story section', caption: '02 · Brand story' },
      { src: asset('assets/case-studies/runway21/03-feature.png'), alt: 'Runway21 weekly food feature section', caption: '03 · Featured flavours' },
      { src: asset('assets/case-studies/runway21/04-occasion.png'), alt: 'Runway21 group occasions section', caption: '04 · Group and occasion booking' },
      { src: asset('assets/case-studies/runway21/05-menu.png'), alt: 'Runway21 menu and food ordering page', caption: '05 · Menu experience' },
      { src: asset('assets/case-studies/runway21/06-history.png'), alt: 'Runway21 story and flight history section', caption: '06 · Story and history' },
      { src: asset('assets/case-studies/runway21/07-pillars.png'), alt: 'Runway21 brand pillars and opening information', caption: '07 · Brand pillars' },
    ],
    caseStudy: {
      projectType: 'Website Design',
      role: 'UX Researcher & UI/UX Designer',
      tools: ['Figma', 'Google Search', 'Google Maps'],
      overview: 'Runway21 is a restobar website design concept created to explore how a physical business can establish a clear and engaging digital presence. The project involved researching the business, understanding its digital presence and designing a website experience that allows visitors to explore the brand and access important information easily.',
      problem: 'Customers often search online before visiting a restaurant or restobar. Without a well-structured website, businesses may find it difficult to present their identity, communicate essential information and create a consistent online experience. The objective was to design a website that makes the business easier to discover and understand.',
      research: {
        intro: 'I started by exploring the business through Google Search and Google Maps to understand its presence, available information and customer-facing details.',
        activities: [
          'Explored the business’s existing online presence.',
          'Reviewed similar restaurant and restobar websites.',
          'Conducted competitor analysis to understand common website patterns.',
          'Identified the type of information visitors would expect to find.',
          'Considered how users navigate restaurant websites.',
        ],
        observations: [
          'Important business information should be easy to locate.',
          'Visual presentation plays an important role in communicating the brand.',
          'Navigation should be simple and straightforward.',
          'The website should provide a consistent experience across devices.',
        ],
      },
      goals: ['Establish a clear digital identity for the business.', 'Improve information accessibility.', 'Create simple and intuitive navigation.', 'Present the brand through a visually engaging interface.', 'Design a responsive website experience.'],
      process: [
        { title: 'Information Architecture', description: 'Organised the website content into meaningful sections to create a clear information hierarchy.' },
        { title: 'User Flow', description: 'Structured the navigation to help visitors move between important website sections without confusion.' },
        { title: 'Low-Fidelity Wireframes', description: 'Created basic wireframes to plan page layouts, content placement and navigation before moving into visual design.' },
        { title: 'High-Fidelity UI Design', description: 'Developed the visual interface in Figma, focusing on typography, colour, spacing, visual hierarchy and consistency.' },
        { title: 'Interactive Prototyping', description: 'Connected the designed screens to demonstrate navigation and interactions through a clickable Figma prototype.' },
      ],
      solution: {
        intro: 'The final concept presents a structured website experience that focuses on clear discovery and a consistent brand impression.',
        features: ['Clear content organisation', 'Visually engaging layouts', 'Consistent typography and colour usage', 'Intuitive navigation', 'Responsive interface considerations'],
      },
      skills: ['UX Research', 'Competitor Analysis', 'Information Architecture', 'User Flows', 'Low-Fidelity Wireframing', 'High-Fidelity UI Design', 'Visual Design', 'Interaction Design', 'Responsive Web Design', 'Figma Prototyping'],
      takeaway: 'This project helped me understand how research and visual design work together when creating a digital presence for a business. It also strengthened my understanding of information hierarchy, website navigation and user-centred design.',
    },
  },
  {
    id: 'mental-log',
    index: '03',
    title: 'Mental Log',
    year: '2026',
    kind: 'Mental Wellness · UX · AI',
    summary:
      'A calm mental wellness web application for assessments, personalised results, AI support, chat history, and user profiles.',
    stack: ['Figma', 'Next.js', 'React', 'Supabase', 'OpenAI API'],
    contribution: [
      'Mapped the platform’s core sections and structured complete journeys across registration, assessment, results, chat, and profile.',
      'Designed low-fidelity and high-fidelity experiences that prioritise readability, calm visual treatment, and clear navigation.',
      'Planned conversational interactions and information presentation for sensitive wellness experiences.',
    ],
    features: ['Mental wellness assessments', 'Assessment result presentation', 'AI chatbot support', 'Chat history'],
    highlights: [
      { value: 'Calm', label: 'Accessible interface' },
      { value: 'Clear', label: 'Assessment journeys' },
      { value: 'AI', label: 'Conversational support' },
      { value: 'Private', label: 'Personal profile' },
    ],
    motif: 'mental',
    caseStudy: {
      projectType: 'Mental Wellness Web Application',
      role: 'UX Research & UI/UX Design',
      tools: ['Figma', 'Next.js', 'React', 'Supabase', 'OpenAI API'],
      overview: 'Mental Log is a mental wellness platform designed to provide users with a simple digital space to explore self-assessment activities and access AI-based conversational support. The platform combines assessment features, personalised results, chat history and an AI chatbot within a structured web experience.',
      problem: 'Mental wellness platforms can sometimes feel overwhelming when users are presented with complicated interfaces or too much information. The objective was to create a calm and approachable experience where users can navigate assessments, understand their results and interact with an AI-based support feature.',
      research: {
        intro: 'I explored the requirements of a mental wellness platform and considered how users would interact with its different features.',
        activities: [
          'Explored the structure of existing mental wellness platforms.',
          'Identified the main user requirements and application features.',
          'Considered the importance of simple navigation and readable information.',
          'Planned how assessment results and chatbot interactions should be presented.',
          'Considered privacy and accessibility while structuring the experience.',
        ],
        observations: [
          'Users should be able to navigate the platform without confusion.',
          'Assessment questions should be presented clearly.',
          'Results should be easy to understand.',
          'Chat interactions should feel simple and approachable.',
          'The interface should avoid unnecessary visual complexity.',
        ],
      },
      goals: ['Create a calm and approachable interface.', 'Simplify the assessment process.', 'Present results in a clear and understandable format.', 'Provide easy access to AI-based chat support.', 'Maintain consistent navigation across the platform.', 'Consider readability, accessibility and responsive layouts.'],
      process: [
        { title: 'Information Architecture', description: 'Structured the platform into key sections, including Home, About, Login, Sign Up, Dashboard, Assessment, Results, Chatbot and Profile.' },
        { title: 'User Flows', description: 'Planned the main user journeys, from registration and login to completing assessments, viewing results and accessing chatbot conversations.' },
        { title: 'Low-Fidelity Wireframes', description: 'Created initial layouts to organise the content, forms, assessment sections and dashboard components.' },
        { title: 'High-Fidelity UI Design', description: 'Developed the visual interface with a focus on calm colours, readable typography, clear layouts and consistent UI components.' },
        { title: 'Interaction Design & Prototyping', description: 'Planned the interactions between assessments, results, chatbot conversations and profile sections to create a connected user experience.' },
      ],
      solution: {
        intro: 'Mental Log provides a structured experience through a clear, approachable interface. The platform is intended for wellness awareness and support, not medical diagnosis or treatment.',
        features: ['User registration and authentication', 'Mental wellness assessments', 'Assessment result presentation', 'AI-based chatbot interactions', 'Chat history', 'User profile management'],
      },
      skills: ['UX Research', 'Human-Centred Design', 'User-Centred Design', 'Information Architecture', 'User Flows', 'Wireframing', 'High-Fidelity UI Design', 'Conversational UI', 'Interaction Design', 'Interactive Prototyping', 'Usability Principles', 'Accessibility', 'Responsive Design'],
      takeaway: 'This project helped me understand how interface design can influence the way users interact with sensitive and personal topics. It strengthened my focus on clarity, readability, accessibility and creating a simple experience across multiple application features.',
    },
  },
];

export type TimelineItem = { period: string; title: string; org: string; place?: string; kind: string; points: string[] };

export const timeline: TimelineItem[] = [
  {
    period: '2026',
    title: 'President, Brain Bot',
    org: 'CMR Institute of Technology',
    place: 'Bengaluru',
    kind: 'Leadership',
    points: [
      'Planned and executed 12 technical and student-engagement events, including 2 inter-college events.',
      'Coordinated teams, schedules, participants, and communication across cross-functional initiatives.',
      'Delivered knowledge-sharing sessions on Agentic AI and Leadership & Management.',
    ],
  },
  {
    period: '2025',
    title: 'Design Team Head',
    org: 'Cybernauts',
    place: 'CMRIT',
    kind: 'Leadership',
    points: ['Led design team activities and contributed to student community initiatives.'],
  },
  {
    period: '2026',
    title: 'B.E., Artificial Intelligence & Machine Learning',
    org: 'CMR Institute of Technology',
    place: 'Bengaluru',
    kind: 'Education',
    points: ['Graduating 2026 · CGPA 8.57/10.', 'Developed a strong foundation in AI, machine learning, research, and product thinking.'],
  },
  {
    period: '2023',
    title: 'Class XII, Science',
    org: 'New Horizon Pre University College',
    place: 'Bengaluru',
    kind: 'Education',
    points: ['Scored 75.83%.'],
  },
];

export type Recognition = { title: string; org: string; detail: string; kind: string; link?: string };

export const recognitions: Recognition[] = [
  {
    title: 'Patent Filed',
    org: 'AI-Based Smart Study Table',
    kind: 'Innovation',
    detail: 'Adaptive lighting, ambient audio, and screen-blocking features using sensors and user behaviour.',
  },
  {
    title: 'Smart India Hackathon',
    org: 'SIH 2023, 2024 & 2025',
    kind: 'National',
    detail: 'Researched problem statements and presented pitch solutions to national-level judging panels.',
  },
  {
    title: '1st Place',
    org: 'Poster Presentation of Ideas',
    kind: 'Award',
    detail: 'Eco Club, Department of Civil Engineering, CMRIT · 7 December 2023.',
  },
  {
    title: '1st Place',
    org: 'Meme-Hack 2025',
    kind: 'Award',
    detail: 'Created and presented a winning concept in a competitive event.',
  },
];

export type Certification = { issuer: string; name: string };

export const certifications: Certification[] = [
  { issuer: 'Deloitte', name: 'Data Analytics Job Simulation' },
  { issuer: 'IBM SkillsBuild', name: 'User Experience Design Fundamentals' },
  { issuer: 'Microsoft', name: 'Foundations of UX and Design Thinking' },
  { issuer: 'SAP', name: 'Discovering SAP Activate' },
  { issuer: 'SAP', name: 'Putting AI Ethics into Practice' },
  { issuer: 'SAP', name: 'SAP Activate: Agile Project Delivery' },
  { issuer: 'Cisco', name: 'Data Science Essentials with Python' },
];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function projectsUsing(skill: string): string[] {
  const s = skill.toLowerCase();
  return projects
    .filter((p) => p.stack.some((t) => t.toLowerCase() === s || (s === 'react' && t === 'React') || (s === 'figma' && t === 'Figma')))
    .map((p) => p.title);
}
