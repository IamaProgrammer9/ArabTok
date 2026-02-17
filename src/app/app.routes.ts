import { Routes } from '@angular/router';
import { VideosPlayer } from './components/videos-player/videos-player';
import { SignIn } from './components/sign-in/sign-in';
import { SignUp } from './components/sign-up/sign-up';

export const routes: Routes = [
    { path: '', component: VideosPlayer },
    { path: 'signin', component: SignIn },
    { path: 'signup', component: SignUp },
];
