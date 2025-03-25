import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '', loadComponent: () => import('./components/lista-supereroi/lista-supereroi.component').then(m => m.ListaSupereroiComponent)
    },
    {
        path: 'new', loadComponent: () => import('./components/crea-supereroe/crea-supereroe.component').then(m => m.CreaSupereroeComponent)
    },
    {
        path: ':id', loadComponent: () => import('./components/dettaglio-supereroe/dettaglio-supereroe.component').then(m => m.DettaglioSupereroeComponent)
    }
];
