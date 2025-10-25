import { Routes } from '@angular/router';
import { ChatDashboard } from './chat-dashboard/chat-dashboard';

export const routes: Routes = [
    {
        path: "",
        component: ChatDashboard
    },
    {
        path: "*",
        redirectTo: ''
    }
];
