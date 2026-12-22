import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
import { auth } from '../../core/firebase';

@Component({
  selector: 'app-password',
  imports: [IonContent, FormsModule, RouterLink],
  styleUrl: './settings.scss',
  template: `<ion-content><main>
    <a class="back" routerLink="/perfil">Voltar</a>
    <h1>Alterar senha</h1>
    @if (hasPassword) {
      @for (f of fields; track f.key) {
        <label [for]="f.key">{{ f.label }}</label>
        <div class="password">
          <input [id]="f.key" [type]="visible[f.key] ? 'text' : 'password'" [autocomplete]="f.auto" [(ngModel)]="values[f.key]">
          <button type="button" class="eye" (click)="visible[f.key] = !visible[f.key]" [attr.aria-label]="(visible[f.key] ? 'Ocultar ' : 'Mostrar ') + f.label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>@if (visible[f.key]) { <path d="M4 4l16 16"/> }</svg>
          </button>
        </div>
      }
      <button [disabled]="busy()" (click)="save()">{{ busy() ? 'Salvando...' : 'Salvar nova senha' }}</button>
    } @else { <p>Sua conta entra pelo Google. A senha é alterada na sua Conta do Google.</p> }
    <p role="status">{{ msg() }}</p>
  </main></ion-content>`,
})
export class PasswordPage {
  readonly fields = [
    { key: 'current', label: 'Senha atual', auto: 'current-password' },
    { key: 'next', label: 'Nova senha', auto: 'new-password' },
    { key: 'repeat', label: 'Repita a nova senha', auto: 'new-password' },
  ] as const;
  values = { current: '', next: '', repeat: '' };
  visible = { current: false, next: false, repeat: false };
  busy = signal(false); msg = signal('');
  get hasPassword() { return auth.currentUser?.providerData.some(p => p.providerId === 'password'); }

  async save() {
    const user = auth.currentUser;
    if (!user?.email) return;
    if (this.values.next.length < 8) return this.msg.set('A nova senha precisa ter pelo menos 8 caracteres.');
    if (this.values.next !== this.values.repeat) return this.msg.set('As senhas novas não são iguais.');
    this.busy.set(true); this.msg.set('');
    try {
      await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, this.values.current));
      await updatePassword(user, this.values.next);
      this.values = { current: '', next: '', repeat: '' };
      this.msg.set('Senha alterada.');
    } catch (e) {
      const code = (e as { code?: string }).code;
      this.msg.set(code === 'auth/invalid-credential' || code === 'auth/wrong-password'
        ? 'A senha atual está incorreta.' : 'Não foi possível alterar a senha. Tente novamente.');
    } finally { this.busy.set(false); }
  }
}