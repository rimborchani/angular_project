import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConf } from './pages/list-conf/list-conf';
import { ProfilUtilisateur } from './pages/profil-utilisateur/profil-utilisateur';
import { ListeAmis } from './pages/liste-amis/liste-amis';
import { Notifications } from './pages/notifications/notifications';
import { Notfound } from './pages/notfound/notfound';
import { Detailconference } from './pages/detailconference/detailconference';
import { Organizers } from './pages/organizers/organizers';

export const routes: Routes = [
  {path:"home", component: Home},
  {path:"list-conf",component:ListConf},
  {path:'profil-utilisateur', component: ProfilUtilisateur},
  {path:"liste-amis",component:ListeAmis},
  {path:"notiications", component: Notifications},
  {path:"", redirectTo:"home", pathMatch:"full"},
  {path:"conference/:id", component: Detailconference},
  {path:'organizers', component: Organizers},
  {path:"**", component:Notfound},
];
