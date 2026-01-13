import { Routes } from '@angular/router';


export const routes: Routes = [
  {
    path: '',
    redirectTo: 'main',
    pathMatch: 'full',
  },
  
  {
    path: 'main',
    loadComponent: () => import('./pages/main/main.page').then( m => m.MainPage)
  },
  {
    path: 'listing',
    loadComponent: () => import('./pages/listing/listing.page').then( m => m.ListingPage)
  },
  {
    path: 'update',
    loadComponent: () => import('./pages/update/update.page').then( m => m.UpdatePage)
  },

  // {
  //   path: 'update/:id',
  //   loadComponent: () => import('./pages/update/update.page').then( m => m.UpdatePage)
  // }

];
