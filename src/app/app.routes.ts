import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/models/model-list.component').then(m => m.ModelListComponent) },
  { path: 'models/:id', loadComponent: () => import('./features/models/model-detail.component').then(m => m.ModelDetailComponent) },
  { path: 'rankings', loadComponent: () => import('./features/models/ranking.component').then(m => m.RankingComponent) },
  { path: '**', redirectTo: '' }
];
