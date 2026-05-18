import { AfterViewInit, Component, HostListener, inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommandItem, WorkspaceFile, WorkspaceService } from '../workspace.service';

type HomeProject = {
  id: string;
  num: string;
  name: string;
  icon: string;
  status: string;
  repoHref: string;
  githubHref?: string;
  gitlabHref?: string;
  frontendHref?: string;
  backendHref?: string;
  repoLabel: string;
  repoType: 'github' | 'gitlab';
  photos: string[];
  stack: string[];
  description: string;
  details: string[];
};

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  readonly workspace = inject(WorkspaceService);
  activeSkill = 'frontend';
  isMessageSent = false;
  isSending = false;
  projectPage = 1;
  readonly projectsPerPage = 2;
  expandedProjectName = '';
  selectedProjectPhoto: Record<string, number> = {};

  techDock = [
    { id: 'angular', icon: 'A', name: 'Angular', system: 'frontend', label: 'Component architecture' },
    { id: 'typescript', icon: 'TS', name: 'TypeScript', system: 'frontend', label: 'Typed application logic' },
    { id: 'node', icon: 'ND', name: 'Node.js', system: 'backend', label: 'API services' },
    { id: 'python', icon: 'PY', name: 'Python', system: 'backend', label: 'Automation and AI logic' },
    { id: 'mysql', icon: 'SQL', name: 'MySQL', system: 'database', label: 'Relational data model' },
    { id: 'docker', icon: 'DK', name: 'Docker', system: 'devops', label: 'Containerized delivery' },
    { id: 'ai', icon: 'AI', name: 'AI APIs', system: 'ai', label: 'Intelligent product features' }
  ];

  skillGroups = [
    {
      id: 'frontend',
      title: 'Frontend System',
      subtitle: '// Frontend system: components, state, interaction',
      skills: [
        { icon: 'A', name: 'Angular', level: 'Expert', tag: 'component runtime' },
        { icon: 'TS', name: 'TypeScript', level: 'Expert', tag: 'type safety' },
        { icon: 'JS', name: 'JavaScript', level: 'Expert', tag: 'browser logic' },
        { icon: 'H5', name: 'HTML5', level: 'Expert', tag: 'semantic UI' },
        { icon: 'CSS', name: 'CSS3', level: 'Advanced', tag: 'layout system' },
        { icon: 'BS', name: 'Bootstrap', level: 'Advanced', tag: 'rapid UI' },
        { icon: 'CH', name: 'Chart.js', level: 'Proficient', tag: 'data visuals' }
      ]
    },
    {
      id: 'backend',
      title: 'Backend System',
      subtitle: '// Backend system: services, contracts, APIs',
      skills: [
        { icon: 'N', name: 'Node.js', level: 'Expert', tag: 'services' },
        { icon: 'PY', name: 'Python', level: 'Expert', tag: 'automation' },
        { icon: 'PHP', name: 'PHP', level: 'Proficient', tag: 'server logic' },
        { icon: 'API', name: 'REST APIs', level: 'Expert', tag: 'contracts' },
        { icon: 'MS', name: 'Microservices', level: 'Advanced', tag: 'boundaries' }
      ]
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: '// Data system: models, queries, persistence',
      skills: [
        { icon: 'SQL', name: 'MySQL', level: 'Expert', tag: 'relational data' },
        { icon: 'MDB', name: 'MongoDB', level: 'Advanced', tag: 'document data' },
        { icon: 'DB', name: 'SQL', level: 'Expert', tag: 'query logic' }
      ]
    },
    {
      id: 'ai',
      title: 'AI / ML',
      subtitle: '// AI system: useful intelligence, not decoration',
      skills: [
        { icon: 'CV', name: 'Mediapipe', level: 'Expert', tag: 'computer vision' },
        { icon: 'AI', name: 'OpenAI API', level: 'Advanced', tag: 'language systems' },
        { icon: 'GQ', name: 'Groq API', level: 'Advanced', tag: 'fast inference' },
        { icon: 'ML', name: 'AI Integration', level: 'Advanced', tag: 'product logic' }
      ]
    },
    {
      id: 'devops',
      title: 'DevOps',
      subtitle: '// Dev tools system: build, test, deploy',
      skills: [
        { icon: 'DK', name: 'Docker', level: 'Advanced', tag: 'containers' },
        { icon: 'CI', name: 'CI/CD', level: 'Advanced', tag: 'delivery' },
        { icon: 'JK', name: 'Jenkins', level: 'Proficient', tag: 'pipelines' },
        { icon: 'GIT', name: 'Git', level: 'Expert', tag: 'versioning' },
        { icon: 'GH', name: 'GitHub', level: 'Expert', tag: 'collaboration' },
        { icon: 'GL', name: 'GitLab', level: 'Advanced', tag: 'repositories' }
      ]
    },
    {
      id: 'method',
      title: 'Methodology',
      subtitle: '// Process system: debug, test, improve',
      skills: [
        { icon: 'SCR', name: 'Agile/Scrum', level: 'Expert', tag: 'iteration' },
        { icon: 'UT', name: 'Unit Testing', level: 'Advanced', tag: 'quality checks' },
        { icon: 'OPS', name: 'DevOps', level: 'Advanced', tag: 'release flow' },
        { icon: 'UML', name: 'UML', level: 'Advanced', tag: 'modeling' }
      ]
    }
  ];

  experiences = [
    {
      date: '2020 - 2023',
      company: 'Umanlink Digital',
      status: 'SUCCESS',
      title: 'MIRAE - Backend Python Developer',
      description: 'Developed a micromovement analysis module with Mediapipe integration and landmark extraction. Designed the backend architecture for automated movement interpretation.',
      tags: ['Python', 'Mediapipe', 'UML', 'Computer Vision']
    },
    {
      date: '2021 - 2022',
      company: 'Umanlink Digital',
      status: 'DEBUG',
      title: 'QA Evaluation System',
      description: 'Built an AI-powered response generation, classification, and scoring system using Groq and OpenAI APIs with interactive dashboards.',
      tags: ['PHP', 'JavaScript', 'MySQL', 'Groq API', 'OpenAI API', 'Chart.js']
    },
    {
      date: '2022 - 2023',
      company: 'Umanlink Digital',
      status: 'SUCCESS',
      title: 'ArtIA - Intelligent Art Platform',
      description: 'Developed an intelligent platform for art analysis and collection management with Angular frontend, Node.js backend, REST APIs, and AI-powered features.',
      tags: ['Angular', 'Node.js', 'MySQL', 'AI/ML', 'REST APIs']
    },
    {
      date: '2019',
      company: 'Telecom Internship',
      status: 'INFO',
      title: 'Distributed Router with Secure Link',
      description: 'Designed and implemented a distributed router with secure communication using network virtualization and security tools.',
      tags: ['GNS3', 'PFSENSE', 'VMware', 'Kali Linux', 'Wireshark']
    }
  ];

  projects: HomeProject[] = [
    {
      id: 'caloria',
      num: '01',
      name: 'CalorIA',
      icon: 'CA',
      status: 'in-progress',
      repoHref: 'https://gitlab.com/bbenamor.amira/caloria-frontend',
      githubHref: '',
      gitlabHref: '',
      frontendHref: 'https://gitlab.com/bbenamor.amira/caloria-frontend',
      backendHref: 'https://gitlab.com/bbenamor.amira/calorIA',
      repoLabel: 'GitLab',
      repoType: 'gitlab',
      photos: ['caloria.png', 'caloria_login.png', 'caloria_register.png', 'caloria_patient.png', 'caloria_patient_scan.png'],
      stack: ['Angular', 'Backend API', 'AI', 'Nutrition'],
      description: 'AI-powered nutrition platform combining medical expertise and AI to offer personalised calorie tracking, food scanning, and guided health workflows.',
      details: ['AI-powered food scan with nutritional breakdown', 'Patient dashboard with body metrics and calendar', 'Login, registration, and role-based flows (Patient / Nutritionist)']
    },
    {
      id: 'artia',
      num: '02',
      name: 'ArtIA',
      icon: 'AI',
      status: 'optimized',
      repoHref: 'https://github.com/amalguesmi455',
      githubHref: 'https://github.com/amalguesmi455',
      gitlabHref: 'https://gitlab.com/',
      repoLabel: 'GitHub',
      repoType: 'github',
      photos: ['artia1.png', 'artia2.png', 'artia3.png'],
      stack: ['Angular', 'Node.js', 'MySQL', 'AI/ML'],
      description: 'Intelligent art platform for artwork analysis, collection management, and AI-assisted discovery.',
      details: ['AI-powered artwork interpretation', 'Angular dashboard and collection flows', 'REST APIs with Node.js backend']
    },
    {
      id: 'made4you',
      num: '03',
      name: 'Made4You',
      icon: 'M4',
      status: 'in-progress',
      repoHref: 'https://gitlab.com/youssraarhouma/madeforyoufront.git',
      githubHref: 'https://github.com/amalguesmi455',
      gitlabHref: 'https://gitlab.com/youssraarhouma/madeforyoufront.git',
      repoLabel: 'GitLab',
      repoType: 'gitlab',
      photos: ['m4u1.png', 'm4u4.png', 'm4u5.png', 'm4u6.png'],
      stack: ['Angular', 'Node.js', 'MySQL', 'AI Assistant'],
      description: 'Artisan marketplace with product management, cart, payments, vendor space, and AI recommendations.',
      details: ['Vendor and customer spaces', 'Marketplace catalog and checkout flow', 'AI assistant for product guidance']
    },
    {
      id: 'market-dashboard',
      num: '04',
      name: 'Market Dashboard',
      icon: 'MK',
      status: 'resolved',
      repoHref: 'https://github.com/amalguesmi455',
      githubHref: 'https://github.com/amalguesmi455',
      gitlabHref: 'https://gitlab.com/',
      repoLabel: 'GitHub',
      repoType: 'github',
      photos: ['market1.png', 'market2.png', 'market3.png', 'market4.png'],
      stack: ['Angular', 'Charts', 'REST APIs', 'MySQL'],
      description: 'Administrative marketplace interface with analytics, product monitoring, and operational views.',
      details: ['Dashboard-oriented UI', 'Product and activity tracking', 'Responsive data presentation']
    },
    {
      id: 'cinemood',
      num: '05',
      name: 'CineMood',
      icon: 'CM',
      status: 'optimized',
      repoHref: 'https://github.com/amalguesmi455/CineMood.git',
      githubHref: 'https://github.com/amalguesmi455/CineMood.git',
      gitlabHref: 'https://gitlab.com/',
      repoLabel: 'GitHub',
      repoType: 'github',
      photos: ['cineMood.png', 'cineMood2.png', 'cineMood3.png', 'cineMood4.png'],
      stack: ['Angular', 'TMDB API', 'Emotion AI'],
      description: 'Mood-based movie recommendation platform with a modern responsive Angular interface and TMDB API integration.',
      details: ['Mood-driven recommendation flow', 'External movie API integration', 'Responsive Angular experience']
    },
    {
      id: 'synergologie',
      num: '06',
      name: 'Synergologie',
      icon: 'CV',
      status: 'resolved',
      repoHref: 'https://gitlab.com/',
      githubHref: 'https://github.com/amalguesmi455',
      gitlabHref: 'https://gitlab.com/',
      repoLabel: 'GitLab',
      repoType: 'gitlab',
      photos: ['synergologie.png'],
      stack: ['Python', 'Mediapipe', 'Computer Vision', 'UML'],
      description: 'Micromovement analysis module using body landmarks and computer vision workflows.',
      details: ['Landmark extraction pipeline', 'Movement interpretation backend', 'Research-oriented analysis logic']
    },
    {
      id: 'job-ai',
      num: '07',
      name: 'Job AI',
      icon: 'JA',
      status: 'prototype',
      repoHref: 'https://github.com/amalguesmi455',
      githubHref: 'https://github.com/amalguesmi455',
      gitlabHref: 'https://gitlab.com/',
      repoLabel: 'GitHub',
      repoType: 'github',
      photos: ['jobai1.png'],
      stack: ['AI', 'Angular', 'Automation', 'APIs'],
      description: 'AI-oriented job workflow concept for matching, analysis, and assisted candidate review.',
      details: ['AI-assisted matching logic', 'Clean candidate workflow screens', 'Built around practical automation']
    }
  ];

  languages = [
    { name: 'Arabic', level: 'Native', width: 100 },
    { name: 'French', level: 'B2', width: 70 },
    { name: 'English', level: 'B1', width: 45 }
  ];

  get totalProjectPages(): number {
    return Math.ceil(this.projects.length / this.projectsPerPage);
  }

  get projectPages(): number[] {
    return Array.from({ length: this.totalProjectPages }, (_, index) => index + 1);
  }

  get paginatedProjects() {
    const start = (this.projectPage - 1) * this.projectsPerPage;
    return this.projects.slice(start, start + this.projectsPerPage);
  }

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
    this.workspace.log('DEBUG', `Skill system selected: ${skillId}`, 'skills.json');
  }

  selectTechSystem(tech: { name: string; system: string; label: string }): void {
    this.setActiveSkill(tech.system);
    this.workspace.log('INFO', `Inspecting ${tech.name}`, tech.label);
    this.scrollToSection('skills');
  }

  inspectSkill(skill: { name: string; tag: string }): void {
    this.workspace.log('DEBUG', `${skill.name} dependency inspected`, skill.tag);
  }

  inspectProject(project: { name: string }): void {
    this.workspace.log('INFO', `Project module focused: ${project.name}`, 'projects.md');
  }

  setProjectPage(page: number): void {
    this.projectPage = Math.min(Math.max(page, 1), this.totalProjectPages);
    this.expandedProjectName = '';
    this.workspace.log('INFO', `Projects page ${this.projectPage} selected`, 'projects.md');
  }

  toggleProjectDetails(projectId: string, event?: Event): void {
    event?.stopPropagation();
    this.expandedProjectName = this.expandedProjectName === projectId ? '' : projectId;
    this.workspace.log('DEBUG', `Project details toggled: ${projectId}`, 'projects.md');
  }

  isProjectExpanded(projectId: string): boolean {
    return this.expandedProjectName === projectId;
  }

  getProjectPhoto(project: { name: string; photos?: string[]; screenshot?: string }): string {
    return project.photos?.[this.getSelectedProjectPhotoIndex(project.name)] ?? project.screenshot ?? '';
  }

  getSelectedProjectPhotoIndex(projectName: string): number {
    return this.selectedProjectPhoto[projectName] ?? 0;
  }

  selectProjectPhoto(projectName: string, photoIndex: number): void {
    this.selectedProjectPhoto[projectName] = photoIndex;
    this.workspace.log('DEBUG', `Project photo selected: ${projectName} #${photoIndex + 1}`, 'projects.md');
  }

  getCarouselDuration(photoCount: number): string {
    return `${Math.max(photoCount, 1) * 2.8}s`;
  }

  getIconClass(name: string): string {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }

  handleFormSubmit(): void {
    this.isSending = true;
    this.isMessageSent = false;
    this.workspace.log('INFO', 'POST /contact request started', 'contact.http');

    setTimeout(() => {
      this.isSending = false;
      this.isMessageSent = true;
      this.workspace.log('SUCCESS', 'Contact request validated locally', 'contact.http');
    }, 900);
  }

  openWorkspaceFile(event: Event, file: WorkspaceFile): void {
    event.preventDefault();
    this.workspace.openFile(file, 'explorer');
    this.scrollToSection(file.sectionId);
  }

  switchWorkspaceTab(file: WorkspaceFile): void {
    this.workspace.switchTab(file);
    this.scrollToSection(file.sectionId);
  }

  runCommand(item: CommandItem): void {
    const file = this.workspace.runCommand(item);
    this.scrollToSection(file.sectionId);
  }

  updateCommandQuery(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.workspace.commandQuery.set(input.value);
  }

  trackByFileId(_: number, file: WorkspaceFile): string {
    return file.id;
  }

  trackByCommandId(_: number, item: CommandItem): string {
    return item.id;
  }

  getLogClass(level: string): string {
    return `terminal-${level.toLowerCase()}`;
  }

  @HostListener('window:keydown', ['$event'])
  handleShortcut(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'p') {
      event.preventDefault();
      this.workspace.toggleCommandPalette(true);
    }

    if (event.key === 'Escape' && this.workspace.commandPaletteOpen()) {
      this.workspace.toggleCommandPalette(false);
    }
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

  private scrollToSection(sectionId: string): void {
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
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

    this.workspace.setSection(activeSection.id);

    dots.forEach((dot) => {
      dot.classList.toggle('active', dot.getAttribute('href') === `#${activeSection.id}`);
    });
  }
}