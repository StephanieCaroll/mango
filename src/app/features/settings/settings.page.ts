import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { signOut } from 'firebase/auth';
import { auth } from '../../core/firebase';

@Component({
  selector: 'app-settings',
  imports: [IonContent, RouterLink],
  styleUrl: './settings.scss',
  template: `<ion-content><main>
    <a class="back" routerLink="/perfil">Voltar</a>
    <h1>Configurações</h1>
    <h2>Conta</h2>
    <section><p class="row">{{ email }}</p><a class="row" routerLink="/alterar-senha">Alterar senha</a></section>
    <h2>Sobre</h2>
    <section>
      <details><summary>Sobre o Mango</summary><p>Informações sobre frutas e análise de fotos com inteligência artificial.</p></details>
      <details><summary>Privacidade das fotos</summary><p>As fotos são enviadas ao Google para análise e, no plano gratuito, podem ser usadas para melhorar os produtos dele. O histórico guarda o texto do resultado, sem a foto.</p></details>
    </section>
    <button (click)="logout()">Sair da conta</button>
  </main></ion-content>`,
})
export class SettingsPage {
  private router = inject(Router);
  get email() { return auth.currentUser?.email; }
  async logout() { await signOut(auth); await this.router.navigateByUrl('/login', { replaceUrl: true }); }
}