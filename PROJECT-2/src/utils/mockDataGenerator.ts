// Mock data generator for the Smart Internship Platform
export const generateMockData = () => {
  // Generate mock student profiles
  const students = Array.from({ length: 100 }, (_, i) => ({
    id: `STU${String(i + 1).padStart(3, '0')}`,
    name: generateRandomName(),
    email: `student${i + 1}@university.edu`,
    gpa: Math.random() * 1.5 + 2.5, // 2.5 to 4.0
    skills: generateRandomSkills(),
    parameters: generateStudentParameters(),
    diversity: generateDiversityProfile(),
    created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
  }));

  // Generate mock company projects
  const projects = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    company: generateRandomCompany(),
    title: generateRandomProjectTitle(),
    description: generateRandomDescription(),
    requirements: generateRandomRequirements(),
    skills_required: generateRandomSkills(),
    complexity: Math.floor(Math.random() * 10) + 1,
    duration: `${Math.floor(Math.random() * 8) + 4} weeks`,
    created_at: new Date(Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000)
  }));

  // Store in localStorage for demo purposes
  localStorage.setItem('mock_students', JSON.stringify(students));
  localStorage.setItem('mock_projects', JSON.stringify(projects));
  
  return { students, projects };
};

const generateRandomName = () => {
  const firstNames = [
    'Alex', 'Sarah', 'Michael', 'Emily', 'David', 'Jessica', 'James', 'Ashley',
    'Christopher', 'Amanda', 'Matthew', 'Stephanie', 'Joshua', 'Melissa', 'Daniel',
    'Nicole', 'Andrew', 'Elizabeth', 'Joseph', 'Helen', 'Marcus', 'Elena', 'Kevin',
    'Rachel', 'Brian', 'Laura', 'Steven', 'Kimberly', 'Thomas', 'Donna'
  ];
  
  const lastNames = [
    'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez',
    'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas',
    'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White',
    'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker'
  ];
  
  return `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
};

const generateRandomSkills = () => {
  const allSkills = [
    'Python', 'JavaScript', 'React', 'Node.js', 'Java', 'C++', 'SQL', 'MongoDB',
    'TensorFlow', 'PyTorch', 'Machine Learning', 'Data Science', 'AWS', 'Docker',
    'Kubernetes', 'Git', 'HTML', 'CSS', 'TypeScript', 'Angular', 'Vue.js',
    'Express.js', 'Django', 'Flask', 'Spring Boot', 'PostgreSQL', 'Redis',
    'GraphQL', 'REST APIs', 'Microservices', 'DevOps', 'CI/CD', 'Linux',
    'Bash', 'PowerShell', 'Terraform', 'Ansible', 'Jenkins', 'Azure', 'GCP'
  ];
  
  const numSkills = Math.floor(Math.random() * 8) + 3; // 3-10 skills
  const selectedSkills = [];
  
  for (let i = 0; i < numSkills; i++) {
    const skill = allSkills[Math.floor(Math.random() * allSkills.length)];
    if (!selectedSkills.includes(skill)) {
      selectedSkills.push(skill);
    }
  }
  
  return selectedSkills;
};

const generateStudentParameters = () => {
  return {
    academic: {
      gpa_weighted: Math.random() * 1.5 + 2.5,
      coursework_scores: Array.from({ length: 20 }, () => Math.random() * 40 + 60),
      attendance_rate: Math.random() * 20 + 80,
      trajectory_trend: Math.random() * 2 - 1 // -1 to 1
    },
    technical: {
      programming_proficiency: Math.random() * 3 + 7, // 7-10
      framework_experience: Math.random() * 5 + 3, // 3-8 years
      project_complexity: Math.random() * 4 + 6, // 6-10
      tool_mastery: Math.random() * 30 + 70 // 70-100%
    },
    behavioral: {
      github_activity: Math.random() * 30 + 70,
      learning_velocity: Math.random() * 25 + 75,
      consistency_score: Math.random() * 20 + 80,
      collaboration_index: Math.random() * 25 + 75
    },
    psychometric: {
      openness: Math.random() * 3 + 7,
      conscientiousness: Math.random() * 3 + 7,
      extraversion: Math.random() * 4 + 4,
      agreeableness: Math.random() * 3 + 7,
      neuroticism: Math.random() * 4 + 2
    }
  };
};

const generateDiversityProfile = () => {
  const genders = ['Male', 'Female', 'Non-binary'];
  const ethnicities = ['Asian', 'Caucasian', 'African American', 'Hispanic', 'Native American', 'Other'];
  const educationTiers = ['Tier 1', 'Tier 2', 'Tier 3'];
  
  return {
    gender: genders[Math.floor(Math.random() * genders.length)],
    ethnicity: ethnicities[Math.floor(Math.random() * ethnicities.length)],
    age: Math.floor(Math.random() * 8) + 20, // 20-27
    education_tier: educationTiers[Math.floor(Math.random() * educationTiers.length)],
    geographic_region: generateRandomRegion(),
    socioeconomic_background: Math.random() > 0.7 ? 'First-generation college' : 'Traditional'
  };
};

const generateRandomRegion = () => {
  const regions = [
    'Northeast', 'Southeast', 'Midwest', 'Southwest', 'West Coast',
    'Mountain West', 'Pacific Northwest', 'Great Lakes', 'Gulf Coast'
  ];
  return regions[Math.floor(Math.random() * regions.length)];
};

const generateRandomCompany = () => {
  const companies = [
    'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix', 'Tesla',
    'Uber', 'Airbnb', 'Spotify', 'Adobe', 'Salesforce', 'Oracle', 'IBM',
    'Intel', 'NVIDIA', 'AMD', 'Qualcomm', 'Cisco', 'VMware', 'Slack',
    'Zoom', 'Dropbox', 'Square', 'PayPal', 'eBay', 'Twitter', 'LinkedIn',
    'Snapchat', 'Pinterest', 'Reddit', 'Discord', 'Twitch', 'GitHub'
  ];
  return companies[Math.floor(Math.random() * companies.length)];
};

const generateRandomProjectTitle = () => {
  const adjectives = [
    'AI-Powered', 'Cloud-Based', 'Real-time', 'Scalable', 'Intelligent',
    'Advanced', 'Next-Generation', 'Innovative', 'Smart', 'Automated'
  ];
  
  const projects = [
    'Recommendation Engine', 'Data Pipeline', 'Mobile Application',
    'Web Dashboard', 'Analytics Platform', 'Machine Learning Model',
    'API Gateway', 'Microservice Architecture', 'DevOps Pipeline',
    'Security Framework', 'User Interface', 'Database System'
  ];
  
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const project = projects[Math.floor(Math.random() * projects.length)];
  
  return `${adjective} ${project}`;
};

const generateRandomDescription = () => {
  const descriptions = [
    'Build a cutting-edge system that leverages modern technologies to solve complex business problems.',
    'Develop an innovative solution that enhances user experience and drives business growth.',
    'Create a scalable platform that can handle high-volume data processing and real-time analytics.',
    'Design and implement a robust architecture that ensures high availability and performance.',
    'Build an intelligent system that uses machine learning to provide personalized recommendations.',
    'Develop a comprehensive solution that integrates multiple services and provides seamless user experience.',
    'Create a modern application that follows best practices and industry standards.',
    'Build a data-driven platform that provides actionable insights and business intelligence.'
  ];
  
  return descriptions[Math.floor(Math.random() * descriptions.length)];
};

const generateRandomRequirements = () => {
  const allRequirements = [
    'Strong programming skills', 'Database design experience', 'API development',
    'Frontend development', 'Backend development', 'Cloud platform experience',
    'Machine learning knowledge', 'Data analysis skills', 'Problem-solving abilities',
    'Team collaboration', 'Agile methodology', 'Version control (Git)',
    'Testing and debugging', 'Performance optimization', 'Security best practices',
    'Documentation skills', 'Communication skills', 'Project management'
  ];
  
  const numRequirements = Math.floor(Math.random() * 4) + 3; // 3-6 requirements
  const selectedRequirements = [];
  
  for (let i = 0; i < numRequirements; i++) {
    const requirement = allRequirements[Math.floor(Math.random() * allRequirements.length)];
    if (!selectedRequirements.includes(requirement)) {
      selectedRequirements.push(requirement);
    }
  }
  
  return selectedRequirements;
};
