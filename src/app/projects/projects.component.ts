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
      title: 'CineMood',
      description: 'Mood-based movie recommendation app with a responsive Angular interface and TMDB API integration.',
      image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=900&h=620&fit=crop',
      technologies: ['Angular', 'TypeScript', 'TMDB API', 'Emotion AI'],
      github: 'https://github.com/amalguesmi455/CineMood.git'
    },
    {
      title: 'Made4You',
      description: 'Artisan marketplace with product management, cart, payment flow, vendor space, and an AI assistant.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=900&h=620&fit=crop',
      technologies: ['Angular', 'Node.js', 'MongoDB', 'AI Assistant'],
      github: 'https://gitlab.com/youssraarhouma/madeforyoufront.git'
    },
    {
      title: 'Parking System',
      description: 'Parking management platform with backend services, database workflows, Docker, and CI/CD practices.',
      image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=900&h=620&fit=crop',
      technologies: ['Node.js', 'MySQL', 'Docker', 'Jenkins'],
      github: '#'
    },
    {
      title: 'Task Manager',
      description: 'Task management app with authentication, complete CRUD operations, search, and containerized deployment.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=900&h=620&fit=crop',
      technologies: ['Python', 'Django', 'MySQL', 'Docker'],
      github: '#'
    }
  ];
}
