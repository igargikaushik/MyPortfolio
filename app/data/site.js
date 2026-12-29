// Images: put files in public/images/ and write the path as '/images/file.jpg'
const A = 'https://api.getlayers.ai/storage/v1/object/public/public/assets/lumora-e8b711fc68/hero'

export default {
  name: 'Gargi',                       
  watermark: '',                   
  seoTitle: 'igargikaushik|Portfolio',
  description: 'Portfolio of Gargi.',
  email: 'ggkaushik2004@gmail.com',                
  location: 'Delhi',
  tagline: 'From raw data to decisions.',

  hero: {
    role: 'Software Engineer',
    title: [ "hello,"," I'm gargi."],
    proof: 'Enthusiast',
    baseImage: `images/base.png`,         
    revealImage: `images/reveal3.png`,      
    toolsLabel: 'My stack',
    tools: ['Python', 'CSS', 'Java Script', 'Node', 'Nuxt', 'Tailwind CSS', 'Machine Learning', 'Sklearn', 'AI']
  },

  about: {
    photo: '',                             // 
    note: '',                   // below ph0to
    lead: 'I build software and ML models',
    rest: 'for real-world applications.'
  },

  work: [
    { name: 'AutoHire AI', category: 'Machine Learning', year: 2025, text: 'AI-driven multi-agent system for automated job screening, candidate matching, and email-notifier.', tags: ['Web Dev', 'Multimodel'], link: 'https://github.com/igargikaushik/autoHire_AI/blob/main/README.md', image: 'images/autohire.png' },
    { name: 'Drowsiness Monitoring System', category: 'Deep Learning', year: 2024, text: 'Detect signs of drowsiness in individuals, visualising eye formation, particularly aimed at applications like driver monitoring systems.', tags: ['Computer Vision', 'ML'], link: 'https://github.com/igargikaushik/real-time-drowsiness-detection-system', image: 'images/drowww.jpg' },
    { name: 'SumX', category: ' Development', year: 2025, text: 'What it is and what you did.', tags: ['JavaScript','Browser Extension'], link: 'https://github.com/igargikaushik/sumX', image: 'images/sumx-teal.png' },
    { name: 'Car Re-Identification', category: 'Neural Networks', year: 2024, text: 'Vehicle multiple identification System, searches the database for a specific vehicle using a photographed image.', tags: ['Python', 'Research'], link: 'https://github.com/igargikaushik/car_ReIdentification/blob/main/README.md', image: 'images/carId.png' }
  ], 



 services: [
  { title: 'Web development', text: 'Responsive apps and APIs with Vue, Nuxt.' },
  { title: 'Machine learning', text: 'Training and evaluating models with Python and scikit-learn.' },
  { title: 'Deep learning', text: 'Building neural networks for image and text tasks in PyTorch.' },
  { title: 'Data analysis', text: 'Cleaning, exploring and visualising data to find what matters.' }
],
  

  socials: [
    { label: 'GitHub', url: 'https://github.com/igargikaushik' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/igargikaushik/' },
    { label: 'Kaggle', url: 'https://www.kaggle.com/ggargik' },
  ]
}
