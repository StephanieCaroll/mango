import { Component, ViewEncapsulation } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouteReuseStrategy } from '@angular/router';
import { IonApp, IonRouterOutlet, IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';
import { logged } from './app/core/auth.guard';

@Component({
  selector: 'app-root',
  imports: [IonApp, IonRouterOutlet],
  template: '<ion-app><ion-router-outlet [animated]="false"></ion-router-outlet></ion-app>',
  encapsulation: ViewEncapsulation.None,
  styleUrl: './app/app.scss',
})
class Root {}

bootstrapApplication(Root, { providers: [
  { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
  provideIonicAngular(),
  provideRouter([
    { path: 'login', loadComponent: () => import('./app/features/login/login.page').then(m => m.LoginPage) },
    { path: 'home', title: 'Mango | Início', data: { tab: 'inicio' }, canActivate: [logged], loadComponent: () => import('./app/features/home/home.page').then(m => m.HomePage) },
    { path: 'historico', title: 'Mango | Histórico', data: { tab: 'historico' }, canActivate: [logged], loadComponent: () => import('./app/features/home/home.page').then(m => m.HomePage) },
    { path: 'perfil', title: 'Mango | Perfil', data: { tab: 'perfil' }, canActivate: [logged], loadComponent: () => import('./app/features/home/home.page').then(m => m.HomePage) },
    { path: 'configuracoes', title: 'Mango | Configurações', canActivate: [logged], loadComponent: () => import('./app/features/settings/settings.page').then(m => m.SettingsPage) },
    { path: 'alterar-senha', title: 'Mango | Alterar senha', canActivate: [logged], loadComponent: () => import('./app/features/settings/password.page').then(m => m.PasswordPage) },
    { path: '**', redirectTo: 'home' },
  ]),
] });