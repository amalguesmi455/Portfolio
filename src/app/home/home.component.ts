import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  activeSkill = 'frontend';
  isMessageSent = false;
  isSending = false;

  skillGroups = [
    {
      id: 'frontend',
      title: 'Frontend',
      subtitle: '// Building interfaces that delight',
      skills: [
        { icon: 'A', name: 'Angular', level: 'Expert' },
        { icon: 'TS', name: 'TypeScript', level: 'Expert' },
        { icon: 'JS', name: 'JavaScript', level: 'Expert' },
        { icon: 'H5', name: 'HTML5', level: 'Expert' },
        { icon: 'CSS', name: 'CSS3', level: 'Advanced' },
        { icon: 'BS', name: 'Bootstrap', level: 'Advanced' },
        { icon: 'CH', name: 'Chart.js', level: 'Proficient' }
      ]
    },
    {
      id: 'backend',
      title: 'Backend',
      subtitle: '// Powering APIs and services',
      skills: [
        { icon: 'N', name: 'Node.js', level: 'Expert' },
        { icon: 'PY', name: 'Python', level: 'Expert' },
        { icon: 'PHP', name: 'PHP', level: 'Proficient' },
        { icon: 'API', name: 'REST APIs', level: 'Expert' },
        { icon: 'MS', name: 'Microservices', level: 'Advanced' }
      ]
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: '// Structuring data intelligently',
      skills: [
        { icon: 'SQL', name: 'MySQL', level: 'Expert' },
        { icon: 'MDB', name: 'MongoDB', level: 'Advanced' },
        { icon: 'DB', name: 'SQL', level: 'Expert' }
      ]
    },
    {
      id: 'ai',
      title: 'AI / ML',
      subtitle: '// Infusing intelligence into systems',
      skills: [
        { icon: 'CV', name: 'Mediapipe', level: 'Expert' },
        { icon: 'AI', name: 'OpenAI API', level: 'Advanced' },
        { icon: 'GQ', name: 'Groq API', level: 'Advanced' },
        { icon: 'ML', name: 'AI Integration', level: 'Advanced' }
      ]
    },
    {
      id: 'devops',
      title: 'DevOps',
      subtitle: '// Shipping reliably, every time',
      skills: [
        { icon: 'DK', name: 'Docker', level: 'Advanced' },
        { icon: 'CI', name: 'CI/CD', level: 'Advanced' },
        { icon: 'JK', name: 'Jenkins', level: 'Proficient' },
        { icon: 'GIT', name: 'Git', level: 'Expert' },
        { icon: 'GH', name: 'GitHub', level: 'Expert' },
        { icon: 'GL', name: 'GitLab', level: 'Advanced' }
      ]
    },
    {
      id: 'method',
      title: 'Methodology',
      subtitle: '// Working smart, shipping clean',
      skills: [
        { icon: 'SCR', name: 'Agile/Scrum', level: 'Expert' },
        { icon: 'UT', name: 'Unit Testing', level: 'Advanced' },
        { icon: 'OPS', name: 'DevOps', level: 'Advanced' },
        { icon: 'UML', name: 'UML', level: 'Advanced' }
      ]
    }
  ];

  experiences = [
    {
      date: '2020 - 2023',
      company: 'Umanlink Digital',
      title: 'MIRAE - Backend Python Developer',
      description: 'Developed a micromovement analysis module with Mediapipe integration and landmark extraction. Designed the backend architecture for automated movement interpretation.',
      tags: ['Python', 'Mediapipe', 'UML', 'Computer Vision']
    },
    {
      date: 'Umanlink',
      company: 'AI / Full-Stack',
      title: 'QA Evaluation System',
      description: 'Built an AI-powered response generation, classification, and scoring system using Groq and OpenAI APIs with interactive dashboards.',
      tags: ['PHP', 'JavaScript', 'MySQL', 'Groq API', 'OpenAI API', 'Chart.js']
    },
    {
      date: 'Umanlink',
      company: 'Full-Stack Platform',
      title: 'ArtIA - Intelligent Art Platform',
      description: 'Developed an intelligent platform for art analysis and collection management with Angular frontend, Node.js backend, REST APIs, and AI-powered features.',
      tags: ['Angular', 'Node.js', 'MySQL', 'AI/ML', 'REST APIs']
    },
    {
      date: '2019',
      company: 'Telecom Internship',
      title: 'Distributed Router with Secure Link',
      description: 'Designed and implemented a distributed router with secure communication using network virtualization and security tools.',
      tags: ['GNS3', 'PFSENSE', 'VMware', 'Kali Linux', 'Wireshark']
    }
  ];

  projects = [
    {
      num: '01',
      name: 'CineMood',
      icon: 'CM',
      href: 'https://github.com/amalguesmi455/CineMood.git',
      stack: ['Angular', 'TMDB API', 'Emotion AI'],
      description: 'Mood-based movie recommendation platform with a modern responsive Angular interface and TMDB API integration.'
    },
    {
      num: '02',
      name: 'Made4You',
      icon: 'M4',
      href: 'https://gitlab.com/youssraarhouma/madeforyoufront.git',
      stack: ['Angular', 'Node.js', 'MySQL', 'AI Assistant'],
      description: 'Artisan marketplace with product management, cart, payments, vendor space, and AI recommendations.'
    },
    {
      num: '03',
      name: 'Auth App',
      icon: 'AU',
      href: '#contact',
      stack: ['PHP', 'MySQL', 'Docker', 'Jenkins'],
      description: 'Secure authentication application with CI/CD, containerized deployment, and automated builds.'
    },
    {
      num: '04',
      name: 'Smart Parking',
      icon: 'PK',
      href: '#contact',
      stack: ['Node.js', 'MySQL', 'Docker', 'Git'],
      description: 'Parking management system with REST API architecture, MySQL database, and Docker deployment.'
    },
    {
      num: '05',
      name: 'Task Manager',
      icon: 'TM',
      href: '#contact',
      stack: ['Python', 'MySQL', 'Docker', 'Git'],
      description: 'Task management application with authentication, search, CRUD functionality, and Docker support.'
    }
  ];

  languages = [
    { name: 'Arabic', level: 'Native', width: 100 },
    { name: 'French', level: 'B2', width: 70 },
    { name: 'English', level: 'B1', width: 45 }
  ];

  private cursor?: HTMLElement | null;
  private ring?: HTMLElement | null;
  private observer?: IntersectionObserver;
  private frameId = 0;
  private mouseX = 0;
  private mouseY = 0;
  private ringX = 0;
  private ringY = 0;

  ngAfterViewInit(): void {
    this.setupCursor();
    this.setupReveal();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frameId);
    this.observer?.disconnect();
    document.removeEventListener('mousemove', this.trackMouse);
    document.removeEventListener('scroll', this.updateActiveNav);
  }

  setActiveSkill(skillId: string): void {
    this.activeSkill = skillId;
  }

  handleFormSubmit(): void {
    this.isSending = true;
    this.isMessageSent = false;

    setTimeout(() => {
      this.isSending = false;
      this.isMessageSent = true;
    }, 900);
  }

  private setupCursor(): void {
    this.cursor = document.getElementById('cursor');
    this.ring = document.getElementById('cursorRing');

    if (!this.cursor || !this.ring || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    document.addEventListener('mousemove', this.trackMouse);
    this.animateRing();

    document.querySelectorAll('a, button, .project-row, .skill-card, .chip, .card-3d').forEach((el) => {
      el.addEventListener('mouseenter', () => this.setCursorActive(true));
      el.addEventListener('mouseleave', () => this.setCursorActive(false));
    });
  }

  private trackMouse = (event: MouseEvent): void => {
    this.mouseX = event.clientX;
    this.mouseY = event.clientY;

    if (this.cursor) {
      this.cursor.style.left = `${this.mouseX}px`;
      this.cursor.style.top = `${this.mouseY}px`;
    }
  };

  private animateRing(): void {
    this.ringX += (this.mouseX - this.ringX) * 0.12;
    this.ringY += (this.mouseY - this.ringY) * 0.12;

    if (this.ring) {
      this.ring.style.left = `${this.ringX}px`;
      this.ring.style.top = `${this.ringY}px`;
    }

    this.frameId = requestAnimationFrame(() => this.animateRing());
  }

  private setCursorActive(active: boolean): void {
    if (!this.cursor || !this.ring) {
      return;
    }

    this.cursor.style.transform = active ? 'translate(-50%,-50%) scale(2.5)' : 'translate(-50%,-50%) scale(1)';
    this.cursor.style.background = active ? 'rgba(0,122,204,0.55)' : 'var(--ng)';
    this.ring.style.width = active ? '60px' : '36px';
    this.ring.style.height = active ? '60px' : '36px';
  }

  private setupReveal(): void {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          this.observer?.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach((el) => this.observer?.observe(el));
    document.addEventListener('scroll', this.updateActiveNav, { passive: true });
    this.updateActiveNav();
  }

  private updateActiveNav = (): void => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
    const dots = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-dot'));
    const activeSection = sections
      .filter((section) => section.getBoundingClientRect().top <= 180)
      .pop() ?? sections[0];

    if (!activeSection) {
      return;
    }

    dots.forEach((dot) => {
      dot.classList.toggle('active', dot.getAttribute('href') === `#${activeSection.id}`);
    });
  }
}
