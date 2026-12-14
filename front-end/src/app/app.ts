import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './pages/home/home';
import { Footer } from './sharedComposent/footer/footer';
import { Header } from './sharedComposent/header/header';
import { ListConf } from './pages/list-conf/list-conf';
import { ListeAmis } from './pages/liste-amis/liste-amis';
import { Notifications } from './pages/notifications/notifications';
import { ProfilUtilisateur } from './pages/profil-utilisateur/profil-utilisateur';

@Component({
  selector: 'app-root',
  imports: [
    Home,
    Footer,
    Header,
    ListConf,
    ListeAmis,
    Notifications,
    ProfilUtilisateur,
    RouterOutlet,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('project');
}
