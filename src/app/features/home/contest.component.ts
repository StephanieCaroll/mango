import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Analysis, FruitService } from '../../core/fruit.service';

@Component({
  selector: 'app-contest',
  imports: [FormsModule],
  template: `
    @if (!open()) {
      <button class="link" (click)="open.set(true); msg.set('')">A IA errou? Contestar</button>
    } @else {
      <div class="box">
        <label>Qual é a fruta certa?<input maxlength="40" [(ngModel)]="fruit" placeholder="Ex.: goiaba"></label>
        <label>O que mais está errado? (opcional)<input maxlength="200" [(ngModel)]="comment" placeholder="Ex.: ela ainda está verde"></label>
        <button class="send" [disabled]="busy() || !fruit.trim()" (click)="send()">
          {{ busy() ? 'Enviando...' : photo() ? 'Enviar e analisar de novo' : 'Enviar contestação' }}
        </button>
        <button class="link dark" [disabled]="busy()" (click)="open.set(false)">Cancelar</button>
      </div>
    }
    @if (msg()) { <p role="status">{{ msg() }}</p> }
  `,
  styles: `
    :host{display:block;margin-top:14px}
    .box{background:#fff;color:#132319;border-radius:20px;padding:18px}
    label{display:block;font-weight:700;font-size:14px;margin-bottom:12px}
    input{display:block;width:100%;margin-top:6px;padding:13px;border:2px solid #dde4d4;border-radius:14px;background:#fff;color:#132319;font:inherit}
    button{width:100%;border:0;border-radius:14px;padding:13px;font:700 15px Figtree,sans-serif;cursor:pointer}
    .send{background:#103d2b;color:#fff} .send:disabled{opacity:.5}
    .link{background:none;color:#fff;text-decoration:underline;text-underline-offset:4px} .dark{color:#132319}
    p{margin:10px 0 0}
  `,
})
export class ContestComponent {
  private fruits = inject(FruitService);
  photo = input('');
  result = input<Analysis | null>(null);
  corrected = output<Analysis>();
  open = signal(false); busy = signal(false); msg = signal('');
  fruit = ''; comment = '';

  async send() {
    this.busy.set(true); this.msg.set('');
    const fruit = this.fruit.trim(), comment = this.comment.trim();
    try {
      // O registro não deve impedir a nova análise.
      await this.fruits.contest(this.result()?.fruta ?? '', fruit, comment).catch(console.error);
      const match = /^data:image\/(\w+);base64,(.+)$/.exec(this.photo());
      if (match) {
        const next = await this.fruits.analyze(match[2], match[1], `${fruit}. ${comment}`);
        if (next.ehFruta) this.corrected.emit(next);
        this.msg.set(next.ehFruta ? 'Analisamos de novo. Confira o resultado.' : 'A IA ainda não identificou uma fruta. Tente outra foto.');
      } else this.msg.set('Contestação enviada. Para analisar de novo, tire outra foto.');
      this.open.set(false); this.fruit = this.comment = '';
    } catch (e) {
      console.error(e);
      this.msg.set('Não foi possível analisar de novo. Tente mais tarde.');
    } finally { this.busy.set(false); }
  }
}