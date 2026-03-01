import { Routes } from '@angular/router';
import { Home } from './layout/home/home';
import { About } from './layout/about/about';
import { Skills } from './layout/skills/skills';
import { Projects } from './layout/projects/projects';
import { Contant } from './layout/contant/contant';
import { Layout } from './layout/layout';
import { Dashboard } from './dashboard/dashboard/dashboard';
import { Overview } from './dashboard/overview/overview';
import { CvLink } from './dashboard/cv-link/cv-link';
import { EditeAbout } from './dashboard/edite-about/edite-about';
import { EditeContact } from './dashboard/edite-contact/edite-contact';
import { EditeProjects } from './dashboard/edite-projects/edite-projects';
import { EditeSkills } from './dashboard/edite-skills/edite-skills';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'about', component: About },
      { path: 'skills', component: Skills },
      { path: 'projects', component: Projects },
      { path: 'contact', component: Contant },
    ],
  },
  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      { path: '', component: Overview },
      { path: 'cv-link', component: CvLink },
      { path: 'edit-about', component: EditeAbout },
      { path: 'edit-contact', component: EditeContact },
      { path: 'edit-projects', component: EditeProjects },
      { path: 'edit-skills', component: EditeSkills },
    ],
  },
  { path: '**', component: Notfound },
];
