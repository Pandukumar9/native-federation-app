import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
    { path: '', component: Home },
    {
        path: 'csedept',
        loadComponent: () =>
            loadRemoteModule('csedept', './Component').then((m) => m.App),
    },
    {
        path: 'eeedept',
        loadComponent: () =>
            loadRemoteModule('eeedept', './Component').then((m) => m.App),
    },
    {
        path: '**',
        component: Home,
    },
];
