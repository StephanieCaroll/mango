import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonInput, IonButton, IonSpinner, IonInputPasswordToggle } from '@ionic/angular';
import { Capacitor } from '@capacitor/core';
import { FirebaseAuthentication } from '@capacitor-firebase/authentication';
import * as fa from 'firebase/auth';
import { auth } from '../../core/firebase';

@Component({
  selector: 'app-login',
  imports: [FormsModule, IonContent, IonInput, IonButton, IonSpinner, IonInputPasswordToggle],
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
})
export class LoginPage {
  private router = inject(Router);
  signup = signal(false); busy = signal(false); msg = signal('');
  name = ''; email = ''; password = '';

  private async run(task: () => Promise<void>) {
    this.busy.set(true); this.msg.set('');
    try { await task(); }
    catch (e) {
      const m: Record<string, string> = {
        'auth/invalid-credential': 'E-mail ou senha incorretos.',
        'auth/email-already-in-use': 'Este e-mail já tem cadastro.',
        'auth/weak-password': 'Use uma senha com pelo menos 8 caracteres.',
        'auth/invalid-email': 'Digite um e-mail válido.',
        'auth/too-many-requests': 'Muitas tentativas. Aguarde alguns minutos.' };
      this.msg.set(m[(e as { code: string }).code] ?? 'Não foi possível concluir. Verifique a conexão e tente de novo.');
    } finally { this.busy.set(false); }
  }
  submit() {
    return this.run(async () => {
      const email = this.email.trim();
      if (this.signup()) {
        if (this.password.length < 8) throw { code: 'auth/weak-password' };
        const { user } = await fa.createUserWithEmailAndPassword(auth, email, this.password);
        await fa.updateProfile(user, { displayName: this.name.trim() });
        await fa.sendEmailVerification(user);
        await fa.signOut(auth);
        this.signup.set(false);
        this.msg.set('Enviamos um link de confirmação. Confirme o e-mail e entre.');
      } else {
        const { user } = await fa.signInWithEmailAndPassword(auth, email, this.password);
        if (!user.emailVerified) {
          await fa.sendEmailVerification(user);
          await fa.signOut(auth);
          this.msg.set('Confirme seu e-mail. Reenviamos o link.');
          return;
        }
        this.password = '';
        await this.router.navigateByUrl('/home', { replaceUrl: true });
      }
    });
  }
  google() {
    return this.run(async () => {
      if (Capacitor.isNativePlatform()) {
        const r = await FirebaseAuthentication.signInWithGoogle();
        await fa.signInWithCredential(auth, fa.GoogleAuthProvider.credential(r.credential?.idToken));
      } else await fa.signInWithPopup(auth, new fa.GoogleAuthProvider());
      await this.router.navigateByUrl('/home', { replaceUrl: true });
    });
  }
  reset() {
    return this.run(async () => {
      await fa.sendPasswordResetEmail(auth, this.email.trim());
      this.msg.set('Se o e-mail tiver cadastro, você receberá um link para criar outra senha.');
    });
  }
}