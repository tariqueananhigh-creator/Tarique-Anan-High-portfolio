export type PageSlug = 'home' | 'about' | 'portfolio' | 'services' | 'contact';

export type PortfolioCategory =
  | 'All'
  | 'Social Media Design'
  | 'Social Media Marketing'
  | 'YouTube Thumbnail Design'
  | 'Banner Design'
  | 'Brand Identity'
  | 'Canva Graphics'
  | 'AI Content Creation'
  | 'AI Video Creation'
  | 'Short-Form Video Editing'
  | 'Digital Content Creation';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  description: string;
  image?: string;
  mockupType:
    | 'social-feed'
    | 'youtube-grid'
    | 'ai-video-frame'
    | 'brand-system'
    | 'restaurant-campaign'
    | 'fashion-carousel'
    | 'banner-suite'
    | 'digital-promo';
  projectType: 'Demo Concept' | 'Sample Concept';
  creativeObjective: string;
  toolsUsed: string[];
  projectUrl?: string;
  year: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export interface ToolGroup {
  id: 'design' | 'video-ai' | 'social' | 'office';
  label: string;
  subtitle: string;
  items: { name: string; role: string; logoKey: string }[];
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  logoKey: string;
  accent: 'gold' | 'violet';
}

export interface ConfigurableSocialLink {
  key: string;
  label: string;
  url: string;
  handle: string;
}

export const PORTRAIT_IMAGE =
  '/assets/aistudio/Neon_Tech_Business_Portrait-removebg-preview_ca9281a9.png';
export const HERO_STUDIO_IMAGE = '/src/assets/images/hero_creative_studio_1795855224244.jpg';

export const PAGE_SEO: Record<PageSlug, { title: string; description: string; path: string }> = {
  home: {
    title: 'Tarique Anan — Social Media Content Creator & Designer',
    description:
      'Luxury dark portfolio of Tarique Anan — Social Media Content Creator & Designer specializing in Canva graphics, social media visuals, YouTube thumbnails, AI content, and short-form video.',
    path: '/',
  },
  about: {
    title: 'About Tarique Anan — Background, Experience & Credentials',
    description:
      'Learn about Tarique Anan’s professional journey, work experience at Future Goal and Bright Academy, Best Teacher Award 2025, education, and Google Digital Marketing certification.',
    path: '/about',
  },
  portfolio: {
    title: 'Portfolio — Creative Demo Concepts & Visual Showcase | Tarique Anan',
    description:
      'Explore Tarique Anan’s interactive portfolio gallery featuring social media campaigns, YouTube thumbnails, banners, brand identity, AI video concepts, and Canva graphics.',
    path: '/portfolio',
  },
  services: {
    title: 'Services — Social Media Design, AI Content & Productivity | Tarique Anan',
    description:
      'Discover creative services offered by Tarique Anan: social media content design, marketing support, YouTube thumbnails, banners, Canva graphics, AI creation, video editing, and data entry.',
    path: '/services',
  },
  contact: {
    title: 'Contact Tarique Anan — Start a Creative Collaboration',
    description:
      'Connect with Tarique Anan for freelance, part-time, or full-time social media design, digital marketing support, and creative visual projects.',
    path: '/contact',
  },
};

export const CV_DATA = {
  identity: {
    displayName: 'Tarique Anan',
    fullName: 'Tarique Anan High',
    role: 'Social Media Content Creator & Designer',
    location: 'Khulna, Bangladesh',
    phone: '+880 1723-511001',
    email: 'tariqueananhigh@gmail.com',
    availabilityStatus: 'Available for Freelance Projects',
    availabilityDetail: 'Available for full-time, part-time, and freelance opportunities',
    computerProficiency: 'Intermediate',
    links: {
      linkedin: 'https://www.linkedin.com/in/tarique-anan-high-a86224445',
      linkedinDisplay: 'linkedin.com/in/tarique-anan-high-a86224445',
      portfolio: 'https://sites.google.com/view/tariqueananhigh',
      portfolioDisplay: 'sites.google.com/view/tariqueananhigh',
      fiverr: 'https://www.fiverr.com/tariqueananhigh',
      fiverrDisplay: 'fiverr.com/tariqueananhigh',
      freelancer: 'https://www.freelancer.com/u/tariqueananhigh',
      freelancerDisplay: 'freelancer.com/u/tariqueananhigh',
    },
    // Configurable social links: set a URL string to display it on the Contact page.
    // Leave url as '' to keep unconfigured platforms hidden until Tarique adds his own links.
    configurableSocials: [
      {
        key: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/tarique-anan-high-a86224445',
        handle: 'tarique-anan-high-a86224445',
      },
      {
        key: 'fiverr',
        label: 'Fiverr',
        url: 'https://www.fiverr.com/tariqueananhigh',
        handle: 'fiverr.com/tariqueananhigh',
      },
      {
        key: 'freelancer',
        label: 'Freelancer',
        url: 'https://www.freelancer.com/u/tariqueananhigh',
        handle: 'freelancer.com/u/tariqueananhigh',
      },
      {
        key: 'googleworkspace',
        label: 'Google Sites',
        url: 'https://sites.google.com/view/tariqueananhigh',
        handle: 'sites.google.com/view/tariqueananhigh',
      },
      { key: 'facebook', label: 'Facebook', url: '', handle: '' },
      { key: 'instagram', label: 'Instagram', url: '', handle: '' },
      { key: 'behance', label: 'Behance', url: '', handle: '' },
      { key: 'dribbble', label: 'Dribbble', url: '', handle: '' },
      { key: 'youtube', label: 'YouTube', url: '', handle: '' },
    ] as ConfigurableSocialLink[],
  },
  profile:
    'Aspiring freelance Social Media Content Creator and Designer with practical skills in social media content creation, Canva-based graphic design, branded visual development, AI-powered image and video creation, and basic short-form video editing. Able to support businesses and personal brands with engaging social media visuals, content planning, platform setup and optimization. Brings creativity, attention to detail, clear communication and a commitment to learning and delivering quality work. Currently developing a professional portfolio through creative projects and continuous learning.',
  coreSkills: [
    'Canva Graphic Design',
    'Social Media Content Creation',
    'Social Media Graphic Design',
    'Social Media Post & Banner Design',
    'YouTube Thumbnail Design',
    'Brand Identity Design',
    'Social Media Account Creation & Optimization',
    'Digital Marketing',
    'AI-Powered Image & Video Creation',
    'AI Content Creation',
    'Basic Video Editing',
    'Digital Content Production',
    'Social Media Content Planning',
    'Typography & Color Theory',
  ],
  additionalTechnicalSkills: [
    'Social media account setup and optimization',
    'Social media page management',
    'Content scheduling and publishing',
    'Hashtag research',
    'Content calendar creation',
    'Basic SEO and keyword research',
    'Image editing and optimization',
    'Video formatting and exporting',
    'PDF to Word conversion',
    'Document formatting (Microsoft Word)',
    'Data entry and management',
    'Microsoft Excel organization',
    'Copy-paste tasks & online research',
  ],
  services: [
    {
      id: 'social-content-design',
      number: '01',
      title: 'Social Media Content Design',
      description:
        'Scroll-stopping visual posts, cohesive carousels, and campaign graphics crafted for brand consistency across Instagram, Facebook, and LinkedIn.',
      deliverables: [
        'Social media posts',
        'Carousel designs',
        'Promotional graphics',
        'Campaign visuals',
      ],
      logoKey: 'instagram',
      accent: 'gold',
    },
    {
      id: 'social-marketing-support',
      number: '02',
      title: 'Social Media Marketing Support',
      description:
        'Structured profile setup, content calendars, hashtag research, and organic optimization backed by Google Digital Marketing fundamentals.',
      deliverables: [
        'Content planning support',
        'Social media profile optimization',
        'Basic marketing strategy support',
        'Content organization',
      ],
      logoKey: 'meta',
      accent: 'violet',
    },
    {
      id: 'youtube-thumbnails',
      number: '03',
      title: 'YouTube Thumbnail Design',
      description:
        'Clear, high-contrast thumbnail concepts built around visual storytelling and readable hooks that stand out on mobile and desktop feeds.',
      deliverables: [
        'Engaging thumbnail concepts',
        'Visual storytelling',
        'Click-focused thumbnail design',
      ],
      logoKey: 'youtube',
      accent: 'gold',
    },
    {
      id: 'banner-cover-design',
      number: '04',
      title: 'Banner & Cover Design',
      description:
        'Clean, properly proportioned channel headers and cover art tailored to platform safe zones across desktop and mobile viewports.',
      deliverables: [
        'Facebook cover',
        'YouTube banner',
        'Social media banners',
        'Promotional banners',
      ],
      logoKey: 'linkedin',
      accent: 'violet',
    },
    {
      id: 'brand-canva-design',
      number: '05',
      title: 'Brand Identity & Canva Design',
      description:
        'Cohesive brand visuals, typography pairing, and editable Canva template systems that help small businesses publish faster.',
      deliverables: [
        'Logo concepts',
        'Brand visuals',
        'Brand consistency',
        'Canva-based design solutions',
      ],
      logoKey: 'canva',
      accent: 'gold',
    },
    {
      id: 'ai-content-creation',
      number: '06',
      title: 'AI Content Creation',
      description:
        'Prompt-directed visual ideation and AI-assisted asset production using Google Gemini, ChatGPT, and Claude for modern campaigns.',
      deliverables: [
        'AI image generation',
        'AI creative concepts',
        'AI-assisted content production',
      ],
      logoKey: 'gemini',
      accent: 'violet',
    },
    {
      id: 'ai-video-creation',
      number: '07',
      title: 'AI Video Creation',
      description:
        'Cinematic AI scene generation and storyboarding powered by Google Veo and Google Flow for short brand teasers and storytelling.',
      deliverables: [
        'AI-generated visual content',
        'AI storytelling video',
        'AI-assisted video production',
      ],
      logoKey: 'googleveo',
      accent: 'gold',
    },
    {
      id: 'short-form-video',
      number: '08',
      title: 'Short-Form Video Editing',
      description:
        'Crisp vertical cuts, clean caption pacing, and export formatting in CapCut for Reels, TikTok, and YouTube Shorts.',
      deliverables: [
        'Reels',
        'YouTube Shorts',
        'Social media clips',
        'Basic video editing',
      ],
      logoKey: 'capcut',
      accent: 'violet',
    },
    {
      id: 'data-entry-docs',
      number: '09',
      title: 'Data Entry & Document Formatting',
      description:
        'Accurate digital record organization, structured spreadsheets, clean document formatting, and reliable file conversion support.',
      deliverables: [
        'Data entry',
        'Microsoft Word formatting',
        'Microsoft Excel organization',
        'Copy-paste tasks & PDF to Word conversion',
      ],
      logoKey: 'msexcel',
      accent: 'gold',
    },
  ] as ServiceOffering[],
  experience: [
    {
      role: 'Teacher',
      organization: 'Bright Academy',
      period: 'January 2025 – September 2026',
      location: 'Khulna, Bangladesh',
      highlights: [
        'Taught students and explained academic concepts clearly and effectively.',
        'Prepared lessons and organized educational materials to support classroom learning.',
        'Guided students through academic activities and monitored their learning progress.',
        'Communicated with students to understand learning difficulties and provide support.',
        'Maintained classroom discipline and managed daily teaching activities.',
        'Evaluated student performance and provided constructive feedback.',
      ],
    },
    {
      role: 'Data Entry & Digital Marketing Assistant (Freelance)',
      organization: 'Future Goal',
      period: 'February 2023 – June 2025',
      location: 'Remote',
      highlights: [
        'Performed data entry and maintained organized digital records.',
        'Assisted with digital marketing activities and online promotional tasks.',
        'Collected, organized and managed information using digital tools.',
        'Supported administrative, data management and digital information tasks.',
        'Used online platforms and productivity tools to complete assigned work efficiently.',
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: "Bachelor's Degree in Islamic History and Culture",
      institution: 'Government Sundarban Adarsha College, Khulna, Bangladesh',
      period: 'June 2022 – December 2027 (Expected)',
      detail: 'Currently studying',
    },
    {
      degree: 'Higher Secondary Certificate (HSC) – Business Studies',
      institution: 'Haji Abdul Malek Islamia College, Khulna, Bangladesh',
      period: '2022',
      detail: 'GPA: 4.19 / 5.00',
    },
    {
      degree: 'Secondary School Certificate (SSC) – Humanities',
      institution: 'Ula Maikhali Jr High School, Dumuria, Khulna, Bangladesh',
      period: '2020',
      detail: 'GPA: 3.89 / 5.00',
    },
    {
      degree: 'Junior School Certificate (JSC)',
      institution: 'St. Joseph High School, Khulna, Bangladesh',
      period: '2017',
      detail: 'GPA: 3.50 / 5.00',
    },
    {
      degree: 'Primary School Certificate (PSC)',
      institution: 'St. Joseph High School, Khulna, Bangladesh',
      period: '2014',
      detail: 'GPA: 3.59 / 5.00',
    },
  ] as EducationItem[],
  certification: {
    title: 'Fundamentals of Digital Marketing',
    issuer: 'Google Skillshop',
    completed: '28 October 2026',
    verificationUrl:
      'https://skillshop.exceedlms.com/student/collection/1830706-fundamentals-of-digital-marketing',
  },
  award: {
    title: 'Best Teacher Award – 2025',
    issuer: 'Bright Academy',
    description: 'Recognized for outstanding teaching performance and contribution as a teacher.',
  },
  languages: [
    { name: 'Bangla', level: 'Native' },
    { name: 'English', level: 'Elementary' },
    { name: 'Hindi', level: 'Elementary' },
  ],
  strengths: [
    'Communication',
    'Time management',
    'Creative thinking',
    'Problem-solving',
    'Attention to detail',
    'Teamwork and collaboration',
    'Adaptability',
    'Client relationship management',
    'Active listening',
    'Self-motivation',
    'Willingness to learn',
    'Decision-making',
    'Patience and perseverance',
  ],
  toolGroups: [
    {
      id: 'design',
      label: 'Design & Brand Visuals',
      subtitle: 'Social graphics, typography, banner layouts & brand identity development',
      items: [
        { name: 'Canva', role: 'Post, Carousel & Banner Design', logoKey: 'canva' },
        { name: 'Adobe Photoshop', role: 'Retouching & Thumbnail Compositing', logoKey: 'photoshop' },
        { name: 'Adobe Illustrator', role: 'Vector Marks & Brand Identity', logoKey: 'illustrator' },
      ],
    },
    {
      id: 'video-ai',
      label: 'Video & AI Content',
      subtitle: 'Short-form editing, generative storyboarding & creative AI prompting',
      items: [
        { name: 'CapCut', role: 'Reels, TikTok & Shorts Editing', logoKey: 'capcut' },
        { name: 'Google Flow', role: 'AI Storyboard & Scene Direction', logoKey: 'googleflow' },
        { name: 'Google Veo', role: 'AI Video Generation', logoKey: 'googleveo' },
        { name: 'Google Gemini', role: 'Creative Strategy & Multimodal Prompts', logoKey: 'gemini' },
        { name: 'ChatGPT', role: 'Hooks, Captions & Content Calendars', logoKey: 'chatgpt' },
        { name: 'Claude', role: 'Brand Voice & Long-Form Copy', logoKey: 'claude' },
      ],
    },
    {
      id: 'social',
      label: 'Social & Marketing',
      subtitle: 'Channel setup, optimization, scheduling & analytics dashboards',
      items: [
        { name: 'Facebook', role: 'Page Setup & Community Posts', logoKey: 'facebook' },
        { name: 'Instagram', role: 'Grid Aesthetics & Reels Strategy', logoKey: 'instagram' },
        { name: 'YouTube', role: 'Thumbnails & Channel Optimization', logoKey: 'youtube' },
        { name: 'TikTok', role: 'Short-Form Hooks & Export Specs', logoKey: 'tiktok' },
        { name: 'LinkedIn', role: 'Executive Carousels & Banners', logoKey: 'linkedin' },
        { name: 'Pinterest', role: 'Visual Discovery Pins', logoKey: 'pinterest' },
        { name: 'Meta Business Suite', role: 'Cross-Channel Scheduling', logoKey: 'meta' },
        { name: 'YouTube Studio', role: 'CTR & Metadata Optimization', logoKey: 'youtubestudio' },
        { name: 'IG Pro Dashboard', role: 'Reach & Engagement Tracking', logoKey: 'instagram' },
        { name: 'TikTok Studio', role: 'Trend & Publish Workflow', logoKey: 'tiktok' },
      ],
    },
    {
      id: 'office',
      label: 'Office & Productivity',
      subtitle: 'Client documentation, structured data entry & campaign spreadsheets',
      items: [
        { name: 'Microsoft Word', role: 'Document Formatting & Proposals', logoKey: 'msword' },
        { name: 'Microsoft Excel', role: 'Data Management & Tracking', logoKey: 'msexcel' },
        { name: 'PowerPoint', role: 'Client Pitch Decks', logoKey: 'msppt' },
        { name: 'Google Workspace', role: 'Docs, Sheets, Slides, Drive & Forms', logoKey: 'googleworkspace' },
      ],
    },
  ] as ToolGroup[],
  // Easy-to-edit portfolio gallery array. Replace sample concepts with real client projects anytime.
  portfolioProjects: [
    {
      id: 'aurora-violet-social-campaign',
      title: 'Aurora & Violet Social Campaign Kit',
      category: 'Social Media Design',
      description:
        'A cohesive luxury product campaign concept crafted with Canva and Photoshop, pairing editorial serif headings with dark obsidian product framing for social feeds.',
      image: '/src/assets/images/work_social_campaign_1795855224798.jpg',
      mockupType: 'social-feed',
      projectType: 'Demo Concept',
      creativeObjective:
        'Demonstrate luxury visual consistency across Instagram carousels, feed posts, and promotional story layouts.',
      toolsUsed: ['Canva', 'Adobe Photoshop', 'Instagram', 'Meta Business Suite'],
      year: '2026',
      featured: true,
    },
    {
      id: 'youtube-thumbnail-collection',
      title: 'Creator Documentary YouTube Thumbnail Pack',
      category: 'YouTube Thumbnail Design',
      description:
        'High-contrast YouTube thumbnail sample compositions built for legibility at mobile scale, combining subject cutouts, rim lighting, and concise focal typography.',
      image: '/src/assets/images/work_youtube_thumbnails_1795855225395.jpg',
      mockupType: 'youtube-grid',
      projectType: 'Demo Concept',
      creativeObjective:
        'Showcase visual storytelling and attention-grabbing thumbnail hierarchy for international YouTube creators.',
      toolsUsed: ['Adobe Photoshop', 'Canva', 'YouTube Studio'],
      year: '2026',
      featured: true,
    },
    {
      id: 'nova-aeon-ai-video',
      title: 'Nova / Aeon AI Storytelling Video Concept',
      category: 'AI Video Creation',
      description:
        'End-to-end AI-assisted short-form video direction combining structured visual prompts in Google Flow and Google Veo with rhythmic editing in CapCut.',
      image: '/src/assets/images/work_ai_video_motion_1795855225336.jpg',
      mockupType: 'ai-video-frame',
      projectType: 'Demo Concept',
      creativeObjective:
        'Illustrate cinematic AI video generation workflows paired with vertical 9:16 social pacing.',
      toolsUsed: ['Google Veo', 'Google Flow', 'Google Gemini', 'CapCut'],
      year: '2026',
      featured: true,
    },
    {
      id: 'editorial-brand-identity-grid',
      title: 'Editorial Typography & Brand Grid System',
      category: 'Brand Identity',
      description:
        'Modular personal brand identity concept defining display-to-body font pairings, balanced layout grids, and cross-platform social banners.',
      image: '/src/assets/images/hero_creative_studio_1795855224244.jpg',
      mockupType: 'brand-system',
      projectType: 'Sample Concept',
      creativeObjective:
        'Establish a repeatable visual language for founders, educators, and digital creators.',
      toolsUsed: ['Adobe Illustrator', 'Canva', 'Claude', 'ChatGPT'],
      year: '2026',
      featured: false,
    },
    {
      id: 'restaurant-social-campaign',
      title: 'Saffron & Dusk Restaurant Social Campaign',
      category: 'Canva Graphics',
      description:
        'Editable Canva graphic suite created for hospitality promotions, featuring evening menu spotlight posts, story frames, and weekend offer cards.',
      mockupType: 'restaurant-campaign',
      projectType: 'Demo Concept',
      creativeObjective:
        'Equip small food & dining brands with appetizing social media templates they can update in minutes.',
      toolsUsed: ['Canva', 'Facebook', 'Instagram'],
      year: '2026',
      featured: false,
    },
    {
      id: 'modern-clothing-carousel',
      title: 'Atelier Monochrome Apparel Lookbook',
      category: 'Digital Content Creation',
      description:
        'Multi-slide fashion lookbook carousel concept designed with clean negative space, seasonal drop headlines, and swipe-friendly pacing.',
      mockupType: 'fashion-carousel',
      projectType: 'Sample Concept',
      creativeObjective:
        'Present modern apparel drops with an editorial lookbook feel suited for Instagram and Pinterest.',
      toolsUsed: ['Canva', 'Adobe Photoshop', 'Pinterest', 'Instagram'],
      year: '2026',
      featured: false,
    },
    {
      id: 'channel-banner-cover-suite',
      title: 'Cross-Platform Channel Banner & Cover Kit',
      category: 'Banner Design',
      description:
        'Safe-zone calibrated YouTube channel art, Facebook cover banners, and LinkedIn executive headers aligned to one unified visual identity.',
      mockupType: 'banner-suite',
      projectType: 'Demo Concept',
      creativeObjective:
        'Ensure creator and business profiles look cohesive on desktop monitors and mobile screens.',
      toolsUsed: ['Adobe Illustrator', 'Canva', 'YouTube', 'LinkedIn'],
      year: '2025',
      featured: false,
    },
    {
      id: 'content-marketing-calendar-system',
      title: '30-Day Social Marketing & Hashtag System',
      category: 'Social Media Marketing',
      description:
        'Structured content planning calendar pairing keyword & hashtag research with scheduled post slots across Instagram, TikTok, and Facebook.',
      mockupType: 'digital-promo',
      projectType: 'Sample Concept',
      creativeObjective:
        'Combine organized spreadsheet workflows with consistent organic social publishing.',
      toolsUsed: ['Google Sheets', 'Meta Business Suite', 'Google Gemini', 'TikTok Studio'],
      year: '2025',
      featured: false,
    },
    {
      id: 'ai-concept-visual-series',
      title: 'Generative Brand Moodboard & Prompt Library',
      category: 'AI Content Creation',
      description:
        'Curated prompt engineering workflow using Google Gemini and ChatGPT to rapidly prototype campaign art direction before Canva assembly.',
      mockupType: 'ai-video-frame',
      projectType: 'Demo Concept',
      creativeObjective:
        'Accelerate creative ideation and produce distinctive campaign moodboards for client pitches.',
      toolsUsed: ['Google Gemini', 'ChatGPT', 'Canva'],
      year: '2026',
      featured: false,
    },
    {
      id: 'short-form-reels-sprint',
      title: 'Vertical Reels & Shorts Kinetic Edit Pack',
      category: 'Short-Form Video Editing',
      description:
        'Beat-aligned short-form clip formatting in CapCut featuring crisp subtitle hierarchy, clean cuts, and vertical 9:16 safe-zone framing.',
      mockupType: 'youtube-grid',
      projectType: 'Sample Concept',
      creativeObjective:
        'Turn raw horizontal or mobile footage into polished Reels, TikToks, and YouTube Shorts.',
      toolsUsed: ['CapCut', 'TikTok Studio', 'YouTube Studio'],
      year: '2026',
      featured: false,
    },
  ] as PortfolioProject[],
};
