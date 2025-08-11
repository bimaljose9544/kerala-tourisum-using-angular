import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { distinct } from 'rxjs';
import { District } from './pages/district/district';
import { Events } from './pages/events/events';

export const routes: Routes = [
    {
        path:"",
        component:Home,
    },
    {
        path:"district",
        component:District,
    },
    {
        path:"event",
        component:Events,
    }
];
