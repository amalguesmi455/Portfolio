import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type ProjectItem = {
  id: string;
  icon: string;
  title: string;
  description: string;
  images: string[];
  technologies: string[];
  repository: string;
  githubHref?: string;
  gitlabHref?: string;
  frontendHref?: string;
  backendHref?: string;
  repositoryLabel: string;
  repositoryType: 'github' | 'gitlab';
  details: string[];
};

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  projectPage = 1;
  readonly projectsPerPage = 2;
  expandedProjectTitle = '';
  selectedProjectPhoto: Record<string, number> = {};

  projects: ProjectItem[] = [
    {
      id: 'artia',
      icon: 'AI',
      title: 'ArtIA',
      description: 'Intelligent art platform for artwork analysis, collection management, and AI-assisted discovery.',
      images: ['artia1.png', 'artia2.png', 'artia3.png'],
      technologies: ['Angular', 'Node.js', 'MySQL', 'AI/ML'],
      repository: 'https://github.com/amalguesmi455',
      githubHref: 'https://github.com/amalguesmi455',
      gitlabHref: 'https://gitlab.com/',
      repositoryLabel: 'GitHub repository',
      repositoryType: 'github',
      details: ['AI-powered artwork interpretation', 'Angular dashboard and collection flows', 'REST APIs with Node.js backend']
    },
    {
      id: 'made4you',
      icon: 'M4',
      title: 'Made4You',
      description: 'Artisan marketplace with product management, cart, payment flow, vendor space, and an AI assistant.',
      images: ['m4u1.png', 'm4u4.png', 'm4u5.png', 'm4u6.png'],
      technologies: ['Angular', 'Node.js', 'MySQL', 'AI Assistant'],
      repository: 'https://gitlab.com/youssraarhouma/madeforyoufront.git',
      githubHref: 'https://github.com/amalguesmi455',
      gitlabHref: 'https://gitlab.com/youssraarhouma/madeforyoufront.git',
      repositoryLabel: 'GitLab repository',
      repositoryType: 'gitlab',
      details: ['Vendor and customer spaces', 'Marketplace catalog and checkout flow', 'AI assistant for product guidance']
    },
    {
      id: 'market-dashboard',
      icon: 'MK',
      title: 'Market Dashboard',
      description: 'Administrative marketplace interface with analytics, product monitoring, and operational views.',
      images: ['market1.png', 'market2.png', 'market3.png', 'market4.png'],
      technologies: ['Angular', 'Charts', 'REST APIs', 'MySQL'],
      repository: 'https://github.com/amalguesmi455',
      githubHref: 'https://github.com/amalguesmi455',
      gitlabHref: 'https://gitlab.com/',
      repositoryLabel: 'GitHub repository',
      repositoryType: 'github',
      details: ['Dashboard-oriented UI', 'Product and activity tracking', 'Responsive data presentation']
    },
    {
      id: 'cinemood',
      icon: 'CM',
      title: 'CineMood',
      description: 'Mood-based movie recommendation app with a responsive Angular interface and TMDB API integration.',
      images: ['cineMood.png', 'cineMood2.png', 'cineMood3.png', 'cineMood4.png'],
      technologies: ['Angular', 'TypeScript', 'TMDB API', 'Emotion AI'],
      repository: 'https://github.com/amalguesmi455/CineMood.git',
      githubHref: 'https://github.com/amalguesmi455/CineMood.git',
      gitlabHref: 'https://gitlab.com/',
      repositoryLabel: 'GitHub repository',
      repositoryType: 'github',
      details: ['Mood-driven recommendation flow', 'External movie API integration', 'Responsive Angular experience']
    },
    {
      id: 'synergologie',
      icon: 'CV',
      title: 'Synergologie',
      description: 'Micromovement analysis module using body landmarks and computer vision workflows.',
      images: ['synergologie.png'],
      technologies: ['Python', 'Mediapipe', 'Computer Vision', 'UML'],
      repository: 'https://gitlab.com/',
      githubHref: 'https://github.com/amalguesmi455',
      gitlabHref: 'https://gitlab.com/',
      repositoryLabel: 'GitLab repository',
      repositoryType: 'gitlab',
      details: ['Landmark extraction pipeline', 'Movement interpretation backend', 'Research-oriented analysis logic']
    },
    {
      id: 'job-ai',
      icon: 'JA',
      title: 'Job AI',
      description: 'AI-oriented job workflow concept for matching, analysis, and assisted candidate review.',
      images: ['jobai1.png'],
      technologies: ['AI', 'Angular', 'Automation', 'APIs'],
      repository: 'https://github.com/amalguesmi455',
      githubHref: 'https://github.com/amalguesmi455',
      gitlabHref: 'https://gitlab.com/',
      repositoryLabel: 'GitHub repository',
      repositoryType: 'github',
      details: ['AI-assisted matching logic', 'Clean candidate workflow screens', 'Built around practical automation']
    },
    {
      id: 'caloria',
      icon: 'CA',
      title: 'CalorIA',
      description: 'AI-powered nutrition project for calorie tracking, food insights, and guided health workflows.',
      images: [],
      technologies: ['Angular', 'Backend API', 'AI', 'Nutrition'],
      repository: 'https://gitlab.com/bbenamor.amira/caloria-frontend',
      githubHref: '',
      gitlabHref: '',
      frontendHref: 'https://gitlab.com/bbenamor.amira/caloria-frontend',
      backendHref: 'https://gitlab.com/bbenamor.amira/calorIA',
      repositoryLabel: 'GitLab repositories',
      repositoryType: 'gitlab',
      details: ['Frontend repository connected', 'Backend repository connected', 'Pictures can be added later without breaking the card']
    }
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

  setProjectPage(page: number): void {
    this.projectPage = Math.min(Math.max(page, 1), this.totalProjectPages);
    this.expandedProjectTitle = '';
  }

  toggleProjectDetails(projectId: string, event?: Event): void {
    event?.stopPropagation();
    this.expandedProjectTitle = this.expandedProjectTitle === projectId ? '' : projectId;
  }

  isProjectExpanded(projectId: string): boolean {
    return this.expandedProjectTitle === projectId;
  }

  getProjectImage(project: { title: string; images: string[] }): string {
    return project.images[this.getSelectedProjectPhotoIndex(project.title)];
  }

  getSelectedProjectPhotoIndex(projectTitle: string): number {
    return this.selectedProjectPhoto[projectTitle] ?? 0;
  }

  selectProjectPhoto(projectTitle: string, photoIndex: number): void {
    this.selectedProjectPhoto[projectTitle] = photoIndex;
  }

  getCarouselDuration(imageCount: number): string {
    return `${Math.max(imageCount, 1) * 2.8}s`;
  }
}
