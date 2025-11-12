import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/main-layout/main-layout.component'),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home'),
        canActivate: [authGuard]
      },
      {
        path: 'stock',
        loadComponent: () => import('./pages/stock/stock'),
        canActivate: [authGuard]
      },
      {
        path: 'reactive',
        loadComponent: () => import('./pages/reactive-forms/reactive-forms'),
        canActivate: [authGuard]
      },
      {
        path: 'reactiveStock',
        loadComponent: () => import('./pages/reactive-stock/reactive-stock'),
        canActivate: [authGuard]
      },
      {
        path: 'user',
        loadChildren: () => import('./pages/user/user.routes'),
        canActivate: [authGuard, adminGuard]
      },
      {
        path: 'login',
        loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
      },
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
