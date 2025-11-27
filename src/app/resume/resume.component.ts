import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resume.component.html',
  styleUrls: ['./resume.component.css']
})
export class ResumeComponent {
   profile = {
    name: 'Amal Guesmi',
    title: 'Full Stack Developer',
    description: 'Full Stack Developer with experience in Angular, Node.js, Python and AI integration. Proficient in RESTful APIs, microservices, CI/CD, and scalable frontend and backend development.',
    email: 'amalguesmi455@gmail.com',
    phone: '55 333 251',
    location: 'Tunis, Tunisia',
    linkedin: 'linkedin.com/in/amal-guesmi',
    initials: 'A|G'
  };

  interests = [
    { icon: '💻', label: 'Development' },
    { icon: '🤖', label: 'Artificial Intelligence' },
    { icon: '☁️', label: 'Cloud & DevOps' }
  ];

  experience = [
    {
      title: 'Synergology — Backend Python',
      company: 'UMANLINK DIGITAL SERVICES',
      period: '2023 - Present',
      location: 'Tunis',
      achievements: [
        'Developed a lip micro-movement analysis module for behavioral detection',
        'Integrated Mediapipe and landmark extraction',
        'Designed backend for automated movement interpretation'
      ],
      technologies: 'Python, Mediapipe, UML'
    },
    {
      title: 'QA Evaluation System — AI / Full-Stack',
      company: 'UMANLINK DIGITAL SERVICES',
      period: '2023',
      location: 'Tunis',
      achievements: [
        'Developed an intelligent QA evaluation system to automate call analysis',
        'Implemented response generation, classification and scoring via Groq API and OpenAI API'
      ],
      technologies: 'PHP, JavaScript, MySQL, AI/ML, Groq API, OpenAI API, Chart.js'
    },
    {
      title: 'ArtIA — Full-Stack',
      company: 'UMANLINK DIGITAL SERVICES',
      period: '2023',
      location: 'Tunis',
      achievements: [
        'Developed an intelligent platform for art analysis and management'
      ],
      technologies: 'Angular, Node.js, MySQL, AI/ML, REST APIs'
    },
    {
      title: 'Distributed Router Implementation - Internship',
      company: 'Telecom',
      period: '2019',
      location: 'Tunis',
      achievements: [
        'Design and implementation of a distributed router with secure connection'
      ],
      technologies: 'GNS3, PFSENSE, VMware, Sparta (Kali Linux), Wireshark'
    }
  ];

  education = [
    {
      degree: 'Software Engineering',
      school: 'TEK-UP',
      period: '2023 - Present',
      location: 'Tunisia'
    },
    {
      degree: 'Master of Research in Computer Science',
      school: 'Faculty of Sciences of Tunis (FST)',
      period: '2020',
      location: 'Tunisia'
    },
    {
      degree: 'Bachelor of Computer Science',
      school: 'Faculty of Sciences of Tunis (FST)',
      period: '2016 - 2019',
      location: 'Tunisia'
    }
  ];

  skills = {
    frontend: ['HTML5', 'CSS', 'JavaScript', 'Bootstrap', 'Angular'],
    backend: ['NodeJS', 'Java', 'Python', 'PHP', 'Spring Boot'],
    database: ['SQL', 'MySQL', 'MongoDB'],
    devops: ['Git', 'Docker', 'Jenkins']
  };

  projects = [
    {
      title: 'CineMood App',
      description: 'Web application that recommends movies based on user mood and emotions',
      features: [
        'Advanced search system with filters and categories',
        'Modern and responsive interface based on Angular',
        'TMDB API integration'
      ]
    },
    {
      title: 'Made4You — Artisan Marketplace',
      description: 'Complete artisan marketplace with AI assistant',
      features: [
        'Product management, cart, payment, seller space',
        'Node.js backend with secure authentication',
        'AI assistant for product recommendations',
        'Fluid Angular interface'
      ]
    },
    {
      title: 'PHP Authentication Application',
      description: 'Complete authentication system',
      features: ['PHP, MySQL, Docker, Jenkins, Git']
    },
    {
      title: 'Parking Management',
      description: 'Parking management application',
      features: ['NodeJS, MySQL, Docker, Jenkins, Git']
    },
    {
      title: 'To Do List App',
      description: 'Complete application with CRUD',
      features: ['Python, Django, MySQL, Git, Docker, Jenkins']
    }
  ];

  languages = [
    { name: 'Arabic', level: 'Native', flag: '🇹🇳' },
    { name: 'French', level: 'Professional', flag: '🇫🇷' },
    { name: 'English', level: 'Intermediate', flag: '🇬🇧' }
  ];
}