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
      github: 'https://github.com/amalguesmi455/CineMood.git',
      
    },
    {
      title: 'Made4You — Artisan Marketplace',
      description: 'Complete artisan marketplace with AI assistant for product recommendations, secure authentication, and integrated payment system.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop',
      technologies: ['Angular', 'Node.js', 'MongoDB', 'AI/ML'],
      github: 'https://gitlab.com/youssraarhouma/madeforyoufront.git',
      
    },

    {
      title: 'Parking Management System',
      description: 'Full-featured parking management application with real-time monitoring and automated payment processing.',
      image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=600&h=400&fit=crop',
      technologies: ['Node.js', 'MySQL', 'Docker', 'Jenkins'],
      github: '#',
      
    },
    {
      title: 'To Do List App',
      description: 'Task management application with complete CRUD operations and user authentication using Django framework.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop',
      technologies: ['Python', 'Django', 'MySQL', 'Docker'],
      github: '#',
      
    }

  ];
}
