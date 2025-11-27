import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ResumeComponent } from './resume/resume.component';
import { ContactComponent } from './contact/contact.component';
import { ProjectsComponent } from './projects/projects.component';

export const routes: Routes = [



 {
    path: '',
    component: HomeComponent,
    title: 'Amal Guesmi - Full Stack Developer'
  },
  {
    path: 'resume',
    component: ResumeComponent,
    title: 'Resume - Amal Guesmi'
  },
  {
    path: 'projects',
    component: ProjectsComponent,
    title: 'Projects - Amal Guesmi'
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Contact - Amal Guesmi'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }

];
