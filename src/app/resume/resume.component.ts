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
    phone: '+216 55 333 251',
    location: 'Tunis, Tunisia',
    linkedin: 'linkedin.com/in/amal-guesmi',
    initials: 'AG'
  };

  interests = [
    { icon: 'DEV', label: 'Development' },
    { icon: 'AI', label: 'Artificial Intelligence' },
    { icon: 'OPS', label: 'Cloud & DevOps' }
  ];

  experience = [
    {
      title: 'MIRAE - Backend Python Developer',
      company: 'Umanlink Digital Services',
      period: '2020 - 2023',
      achievements: [
        'Developed a micromovement analysis module for behavioral detection.',
        'Integrated Mediapipe and landmark extraction.',
        'Designed backend logic for automated movement interpretation.'
      ],
      technologies: 'Python, Mediapipe, UML'
    },
    {
      title: 'QA Evaluation System - AI / Full-Stack',
      company: 'Umanlink Digital Services',
      period: '2023',
      achievements: [
        'Developed an intelligent QA evaluation system to automate call analysis.',
        'Implemented response generation, classification and scoring with Groq and OpenAI APIs.'
      ],
      technologies: 'PHP, JavaScript, MySQL, Groq API, OpenAI API, Chart.js'
    },
    {
      title: 'ArtIA - Full-Stack Platform',
      company: 'Umanlink Digital Services',
      period: '2023',
      achievements: [
        'Developed an intelligent platform for art analysis and management.',
        'Connected Angular interfaces with Node.js services and AI-powered features.'
      ],
      technologies: 'Angular, Node.js, MySQL, AI/ML, REST APIs'
    },
    {
      title: 'Distributed Router with Secure Link',
      company: 'Telecom - Internship',
      period: '2019',
      achievements: [
        'Designed and implemented a distributed router with secure communication.',
        'Used network virtualization and security tools for simulation and testing.'
      ],
      technologies: 'GNS3, PFSENSE, VMware, Kali Linux, Wireshark'
    }
  ];

  education = [
    { degree: 'Software Engineering', school: 'TEK-UP University', period: '2023 - Present' },
    { degree: 'Research Master in Computer Science', school: 'Faculty of Sciences of Tunis (FST)', period: '2020' },
    { degree: "Bachelor's in Computer Science", school: 'Faculty of Sciences of Tunis (FST)', period: '2016 - 2019' }
  ];

  skills = {
    frontend: ['Angular', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Chart.js'],
    backend: ['Node.js', 'Python', 'PHP', 'REST APIs', 'Microservices'],
    database: ['MySQL', 'MongoDB', 'SQL'],
    ai: ['Mediapipe', 'OpenAI API', 'Groq API', 'AI Integration'],
    devops: ['Docker', 'CI/CD', 'Jenkins', 'Git', 'GitHub', 'GitLab']
  };

  languages = [
    { name: 'Arabic', level: 'Native' },
    { name: 'French', level: 'Professional' },
    { name: 'English', level: 'Intermediate' }
  ];
}
