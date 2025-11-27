import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  projects = [
    {
      title: 'CineMood App',
      description: 'Web application that recommends movies based on user mood and emotions with advanced search system and TMDB API integration.',
      image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&h=400&fit=crop',
      technologies: ['Angular', 'TypeScript', 'TMDB API', 'Bootstrap'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Made4You — Artisan Marketplace',
      description: 'Complete artisan marketplace with AI assistant for product recommendations, secure authentication, and integrated payment system.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop',
      technologies: ['Angular', 'Node.js', 'MongoDB', 'AI/ML'],
      github: '#',
      demo: '#'
    },
    {
      title: 'ArtIA Platform',
      description: 'Intelligent platform for art analysis and management using AI/ML for automated artwork classification and evaluation.',
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&h=400&fit=crop',
      technologies: ['Angular', 'Node.js', 'MySQL', 'AI/ML'],
      github: '#',
      demo: '#'
    },
    {
      title: 'QA Evaluation System',
      description: 'Intelligent QA system to automate call analysis with AI-powered response generation and scoring capabilities.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      technologies: ['PHP', 'JavaScript', 'MySQL', 'OpenAI API'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Parking Management System',
      description: 'Full-featured parking management application with real-time monitoring and automated payment processing.',
      image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=600&h=400&fit=crop',
      technologies: ['Node.js', 'MySQL', 'Docker', 'Jenkins'],
      github: '#',
      demo: '#'
    },
    {
      title: 'To Do List App',
      description: 'Task management application with complete CRUD operations and user authentication using Django framework.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop',
      technologies: ['Python', 'Django', 'MySQL', 'Docker'],
      github: '#',
      demo: '#'
    }

  ];
}
