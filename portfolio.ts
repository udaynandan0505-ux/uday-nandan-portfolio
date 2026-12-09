export const profile = {
  name: 'Akarapu Uday Nandan',
  title: 'Computer Science Engineering Student | Aspiring Software Engineer',
  college: 'Malla Reddy College of Engineering and Technology',
  degree: 'B.Tech in Computer Science and Engineering in AIML',
  graduation: '2028',
  cgpa: '8.81/10',
  email: 'udaynandan0505@gmail.com',
  linkedin: 'https://www.linkedin.com/in/akarapu-uday-nandan-5302b53b6?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  github: 'https://github.com/udaynandan0505-ux',
}

export const skillGroups = [
  { title: 'Programming languages', icon: '⌘', skills: ['Python', 'Java', 'C', 'C++'] },
  { title: 'Frontend development', icon: '◫', skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Angular'] },
  { title: 'Backend development', icon: '⌁', skills: ['Node.js'] },
  { title: 'Databases', icon: '▤', skills: ['SQL'] },
  { title: 'Tools', icon: '⌘', skills: ['GitHub'] },
  { title: 'Data visualization', icon: '▥', skills: ['Microsoft Power BI'] },
]

export type Project = {
  id: string; number: string; title: string; short: string; status: string; statusTone: string;
  problem: string; solution: string; features: string[]; stack: string[]; contribution: string;
  learnings: string; challenges: string; future: string; repo?: string; demo?: string; visual: string;
}
export const projects: Project[] = [
  {
    id: 'invenflow', number: '01', title: 'InvenFlow',
    short: 'An inventory management automation system focused on helping organize stock information and present inventory data through a clear, dashboard-oriented interface.',
    status: 'Project details to confirm', statusTone: 'amber',
    problem: 'Keeping inventory information organized and understanding stock levels can become time-consuming when records and updates are handled manually.',
    solution: 'InvenFlow is an inventory management automation project. Its goal is to make inventory information easier to manage and review through a web-based interface.',
    features: ['Inventory management workflow', 'Stock information organization', 'Dashboard and chart-based data presentation', 'Responsive web interface'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Chart.js'],
    contribution: 'Add the specific screens, workflows, and components you personally designed or implemented before publishing.',
    learnings: 'This project provides an opportunity to apply frontend development, responsive UI design, and data visualization concepts to an inventory-management use case.',
    challenges: 'Document the actual implementation challenges here, such as data organization, interface design, or chart integration, once confirmed.',
    future: 'Potential next steps include connecting persistent storage, adding role-based access, and expanding inventory reports if these are part of your roadmap.', visual: 'invoice'
  },
  {
    id: 'geovision-ai', number: '02', title: 'GeoVision AI',
    short: 'A satellite image analysis project exploring computer vision and vision-language models to work with and interpret geospatial imagery.',
    status: 'Project details to confirm', statusTone: 'amber',
    problem: 'Satellite imagery contains large amounts of visual information. Reviewing and interpreting that information can be complex without suitable image-analysis tools.',
    solution: 'GeoVision AI explores a Python-based workflow for satellite image analysis, combining image-processing tools with computer-vision and vision-language approaches.',
    features: ['Satellite image analysis focus', 'Computer vision and image-processing workflow', 'Vision-language model exploration', 'Interactive application interface using Streamlit'],
    stack: ['Python', 'Streamlit', 'OpenCV', 'NumPy', 'Pandas', 'PyDeck', 'Computer Vision', 'Vision-Language Models'],
    contribution: 'Add the exact modules, models, image-processing steps, and interface components you personally developed before publishing.',
    learnings: 'The project relates to Python-based image processing, working with numerical and tabular data, and exploring AI methods for visual information.',
    challenges: 'Record the actual challenges you encountered, such as image preprocessing, geospatial visualization, model integration, or data handling, where applicable.',
    future: 'Possible extensions may include additional imagery sources, richer geospatial visualization, and further evaluation of vision-language outputs, depending on the implemented scope.', visual: 'shield'
  },
  {
    id: 'mediscrib-ai', number: '03', title: 'MediScribe AI',
    short: 'A smart prescription assistant concept using OCR and AI-oriented language processing to help convert prescription text into more accessible digital information.',
    status: 'Project details to confirm', statusTone: 'amber',
    problem: 'Prescription information may be handwritten or presented in formats that are difficult to read, search, or reuse digitally.',
    solution: 'MediScribe AI explores a Python-based prescription-assistance workflow involving optical character recognition, natural language processing, and text-to-speech.',
    features: ['Prescription text extraction with OCR', 'AI and NLP-oriented text processing', 'Text-to-speech capability area', 'FastAPI-based service layer'],
    stack: ['Python', 'FastAPI', 'OCR', 'AI', 'Tesseract', 'NLP', 'Text-to-Speech'],
    contribution: 'Add the exact OCR pipeline, API endpoints, text-processing steps, and accessibility features you personally implemented before publishing.',
    learnings: 'The project brings together backend API development, OCR concepts, language processing, and speech-based accessibility technologies.',
    challenges: 'Document the real challenges you faced, such as OCR accuracy, text cleanup, API integration, or speech output, once confirmed.',
    future: 'Potential improvements could include stronger handling of varied prescription layouts, clearer uncertainty indicators, and additional accessibility options. Users should always verify prescription details with a qualified healthcare professional.', visual: 'attendance'
  }
]
