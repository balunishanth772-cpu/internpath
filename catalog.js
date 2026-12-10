const INTERNSHALA_CATALOG = [
  // Web Development & Full Stack
  { title: 'Web Development Intern', category: 'Web Development', slug: 'web-development' },
  { title: 'Frontend Development Intern', category: 'Web Development', slug: 'front-end-development' },
  { title: 'React.js Development Intern', category: 'Web Development', slug: 'react-js-development' },
  { title: 'Next.js Development Intern', category: 'Web Development', slug: 'web-development' },
  { title: 'Angular Development Intern', category: 'Web Development', slug: 'angular-js-development' },
  { title: 'Vue.js Development Intern', category: 'Web Development', slug: 'web-development' },
  { title: 'WordPress Development Intern', category: 'Web Development', slug: 'wordpress-development' },
  { title: 'Shopify Development Intern', category: 'Web Development', slug: 'web-development' },
  { title: 'Backend Development Intern', category: 'Web Development', slug: 'backend-development' },
  { title: 'Node.js Development Intern', category: 'Web Development', slug: 'node-js-development' },
  { title: 'PHP Development Intern', category: 'Web Development', slug: 'php-development' },
  { title: 'Laravel Development Intern', category: 'Web Development', slug: 'web-development' },
  { title: 'Full Stack Development Intern', category: 'Full Stack Development', slug: 'full-stack-development' },
  { title: 'MERN Stack Development Intern', category: 'Full Stack Development', slug: 'full-stack-development' },
  { title: 'MEAN Stack Development Intern', category: 'Full Stack Development', slug: 'full-stack-development' },
  { title: 'Django Full Stack Intern', category: 'Full Stack Development', slug: 'full-stack-development' },

  // Python & Java
  { title: 'Python Development Intern', category: 'Python Development', slug: 'python-development' },
  { title: 'Django Development Intern', category: 'Python Development', slug: 'python-development' },
  { title: 'Flask / FastAPI Development Intern', category: 'Python Development', slug: 'python-development' },
  { title: 'Python Automation Intern', category: 'Python Development', slug: 'python-development' },
  { title: 'Java Development Intern', category: 'Java Development', slug: 'java-development' },
  { title: 'Spring Boot Development Intern', category: 'Java Development', slug: 'java-development' },
  { title: 'Software Development Engineering (SDE) Intern', category: 'Java Development', slug: 'software-development' },
  { title: 'C++ / DSA Software Intern', category: 'Java Development', slug: 'software-development' },
  { title: '.NET / C# Development Intern', category: 'Java Development', slug: 'asp-net-development' },

  // Mobile Development
  { title: 'Android App Development Intern', category: 'Android Development', slug: 'android-app-development' },
  { title: 'Kotlin Android Intern', category: 'Android Development', slug: 'android-app-development' },
  { title: 'Flutter App Development Intern', category: 'Flutter Development', slug: 'flutter-development' },
  { title: 'React Native Development Intern', category: 'Android Development', slug: 'mobile-app-development' },
  { title: 'iOS App Development Intern', category: 'Android Development', slug: 'ios-app-development' },

  // AI, ML, Data Science & Analytics
  { title: 'Data Science Intern', category: 'Data Science', slug: 'data-science' },
  { title: 'Data Analytics Intern', category: 'Data Analytics', slug: 'data-analytics' },
  { title: 'Business Analytics Intern', category: 'Data Analytics', slug: 'business-analytics' },
  { title: 'Power BI / Tableau Analytics Intern', category: 'Data Analytics', slug: 'data-analytics' },
  { title: 'SQL & Database Analytics Intern', category: 'Data Analytics', slug: 'data-analytics' },
  { title: 'Machine Learning Intern', category: 'Machine Learning', slug: 'machine-learning' },
  { title: 'Deep Learning Intern', category: 'Machine Learning', slug: 'machine-learning' },
  { title: 'Artificial Intelligence (AI) Intern', category: 'Artificial Intelligence', slug: 'artificial-intelligence' },
  { title: 'Generative AI & LLM Intern', category: 'Artificial Intelligence', slug: 'artificial-intelligence' },
  { title: 'Prompt Engineering Intern', category: 'Artificial Intelligence', slug: 'artificial-intelligence' },
  { title: 'Computer Vision Intern', category: 'Artificial Intelligence', slug: 'artificial-intelligence' },
  { title: 'Natural Language Processing (NLP) Intern', category: 'Artificial Intelligence', slug: 'artificial-intelligence' },

  // Cloud, DevOps, Cybersecurity & QA
  { title: 'Cloud Computing Intern', category: 'Cloud Computing', slug: 'cloud-computing' },
  { title: 'AWS Cloud Engineering Intern', category: 'Cloud Computing', slug: 'cloud-computing' },
  { title: 'DevOps Engineering Intern', category: 'Cloud Computing', slug: 'devops' },
  { title: 'Docker & Kubernetes Intern', category: 'Cloud Computing', slug: 'devops' },
  { title: 'Cybersecurity Intern', category: 'Cybersecurity', slug: 'cyber-security' },
  { title: 'Ethical Hacking & VAPT Intern', category: 'Cybersecurity', slug: 'cyber-security' },
  { title: 'Network & Security Operations Intern', category: 'Cybersecurity', slug: 'cyber-security' },
  { title: 'Software Testing (QA) Intern', category: 'Software Testing', slug: 'software-testing' },
  { title: 'Manual & Automation Testing (Selenium) Intern', category: 'Software Testing', slug: 'software-testing' },
  { title: 'API Testing Intern', category: 'Software Testing', slug: 'software-testing' },

  // UI/UX & Design
  { title: 'UI/UX Design Intern', category: 'UI/UX Design', slug: 'ui-ux-design' },
  { title: 'Product Design Intern', category: 'UI/UX Design', slug: 'ui-ux-design' },
  { title: 'Figma Prototyping Intern', category: 'UI/UX Design', slug: 'ui-ux-design' },
  { title: 'Graphic Design Intern', category: 'UI/UX Design', slug: 'graphic-design' },
  { title: 'Motion Graphics & Video Editing Intern', category: 'UI/UX Design', slug: 'video-making-editing' },

  // Digital Marketing & Content
  { title: 'Digital Marketing Intern', category: 'Digital Marketing', slug: 'digital-marketing' },
  { title: 'Social Media Marketing Intern', category: 'Digital Marketing', slug: 'social-media-marketing' },
  { title: 'SEO & Performance Marketing Intern', category: 'Digital Marketing', slug: 'digital-marketing' },
  { title: 'Content Writing Intern', category: 'Digital Marketing', slug: 'content-writing' },
  { title: 'Copywriting & Brand Strategy Intern', category: 'Digital Marketing', slug: 'copywriting' },

  // Business, Management & Core Engineering
  { title: 'Product Management Intern', category: 'Other', slug: 'product-management' },
  { title: 'Business Development (Sales) Intern', category: 'Other', slug: 'business-development' },
  { title: 'Operations Management Intern', category: 'Other', slug: 'operations' },
  { title: 'Human Resources (HR) Intern', category: 'Other', slug: 'human-resources-hr' },
  { title: 'Finance & Accounting Intern', category: 'Other', slug: 'finance' },
  { title: 'Market Research Intern', category: 'Other', slug: 'market-research' },
  { title: 'Embedded Systems & IoT Intern', category: 'Other', slug: 'embedded-systems' },
  { title: 'Robotics & Arduino Intern', category: 'Other', slug: 'robotics' },
  { title: 'AutoCAD / SolidWorks Mechanical Intern', category: 'Other', slug: 'cad-design' },
  { title: 'VLSI & PCB Design Intern', category: 'Other', slug: 'electronics' },
  { title: 'Blockchain & Web3 Development Intern', category: 'Other', slug: 'blockchain-development' },
  { title: 'Game Development (Unity/Unreal) Intern', category: 'Other', slug: 'game-development' },
];

function getInternshalaCatalog() {
  return INTERNSHALA_CATALOG.map((item) => ({
    ...item,
    internshalaUrl: `https://internshala.com/internships/${item.slug}-internship/?keywords=${encodeURIComponent(
      item.title.replace(/\s+Intern$/i, '')
    )}`,
  }));
}

module.exports = {
  INTERNSHALA_CATALOG,
  getInternshalaCatalog,
};
