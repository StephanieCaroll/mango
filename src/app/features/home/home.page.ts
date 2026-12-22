import { Component, inject, signal, OnDestroy, computed, ViewChild } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonButton, IonSpinner } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../core/firebase';
import { Analysis, FruitService } from '../../core/fruit.service';

interface Nutrients { kcal: number; carbs: number; fiber: number; protein: number; sugar: number; vitaminC: number; potassium: number; vitaminA: number; }
interface FruitInfo { name: string; emoji: string; color: string; family: string; description: string; benefits: string[]; tips: string[]; nutrients: Nutrients; }

const fruit = (name: string, emoji: string, color: string, family: string, description: string, benefits: string[], tips: string[], n: Nutrients): FruitInfo => ({ name, emoji, color, family, description, benefits, tips, nutrients: n });
const base = (kcal: number, carbs: number, fiber: number, protein: number, sugar: number, vitaminC: number, potassium: number, vitaminA = 3): Nutrients => ({ kcal, carbs, fiber, protein, sugar, vitaminC, potassium, vitaminA });

import { ContestComponent } from './contest.component';

@Component({
  selector: 'app-home',
  imports: [ContestComponent, DatePipe, IonContent, IonButton, IonSpinner],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage implements OnDestroy {
  private router = inject(Router);
  private fruits = inject(FruitService);
  readonly name = signal(auth.currentUser?.displayName || auth.currentUser?.email?.split('@')[0] || 'Pessoa');
  readonly email = auth.currentUser?.email || '';
  readonly avatar = auth.currentUser?.photoURL || '';
  readonly fruitsList: FruitInfo[] = [
    fruit('Abacate','🥑','#dcecc9','Fruta gordurosa','Cremoso e rico em gorduras monoinsaturadas, o abacate combina fibras e micronutrientes.', ['Gorduras monoinsaturadas contribuem para um padrão alimentar cardioprotetor.','Fornece fibras e potássio.','A gordura auxilia na absorção de vitaminas lipossolúveis.'], ['A polpa deve ceder levemente à pressão, sem afundar.','Depois de aberto, guarde com proteção contra o ar e refrigere.'],base(160,8.5,6.7,2,0.7,10,485,7)),
    fruit('Abacaxi','🍍','#f5df9b','Fruta tropical','Fruta suculenta de sabor ácido-doce, fonte de vitamina C e manganês.', ['Vitamina C participa da formação de colágeno.','Contém bromelina, conjunto de enzimas estudado por sua ação digestiva.','Contribui com água e fibras.'], ['Escolha fruto aromático na base e firme ao toque.','A cor externa, sozinha, não determina a doçura.'],base(50,13.1,1.4,0.5,9.9,48,109,3)),
    fruit('Acerola','🍒','#ef9a9a','Fruta tropical','Pequena fruta conhecida pela alta concentração de vitamina C.', ['Vitamina C contribui para a função imunológica normal.','Compostos fenólicos têm ação antioxidante.','Pode complementar a ingestão diária de vitamina C.'], ['Prefira frutos firmes e sem áreas mofadas.','É delicada: refrigere e consuma em pouco tempo.'],base(32,7.7,1.1,0.4,4.4,1677,146,38)),
    fruit('Ameixa','🟣','#dfc8e8','Fruta de caroço','A ameixa fresca oferece fibras, água e compostos fenólicos.', ['Fibras auxiliam o funcionamento intestinal.','Antocianinas presentes em variedades escuras são antioxidantes.','Fornece vitamina K em pequenas quantidades.'], ['Escolha frutos sem rachaduras e com leve maciez.','A ameixa seca é mais concentrada em açúcar e energia que a fresca.'],base(46,11.4,1.4,0.7,9.9,9.5,157,17)),
    fruit('Amora','🫐','#d9c4ec','Fruta vermelha','Frutinhas escuras com fibras, vitamina C e antocianinas.', ['Antocianinas ajudam a proteger as células contra o estresse oxidativo.','Boa fonte de fibras para o volume calórico.','Fornece vitamina K e manganês.'], ['Procure frutos inteiros, sem líquido acumulado na embalagem.','Lave apenas perto do consumo para evitar deterioração.'],base(43,9.6,5.3,1.4,4.9,21,162,11)),
    fruit('Banana','🍌','#f6e4a5','Fruta tropical','Fonte prática de carboidratos, potássio e vitamina B6.', ['Potássio participa do equilíbrio de fluidos e da função muscular.','Vitamina B6 participa do metabolismo energético.','A banana menos madura contém mais amido resistente.'], ['Pintinhas marrons indicam amadurecimento, não necessariamente estrago.','Pode ser congelada sem casca para vitaminas e preparações.'],base(89,22.8,2.6,1.1,12.2,8.7,358,3)),
    fruit('Cacau','🍫','#9b7653','Fruto do cacaueiro','A polpa do cacau é frutada; as sementes são usadas para produzir cacau e chocolate.', ['As sementes contêm flavanóis, cuja quantidade varia com o processamento.','O cacau em pó sem açúcar fornece magnésio e ferro.','A polpa fresca contém água e carboidratos.'], ['Não confunda polpa fresca com chocolate adoçado.','Produtos de cacau variam muito em açúcar e gordura.'],base(228,57,33,20,1.8,0,1524,0)),
    fruit('Caqui','🟠','#f2b56d','Fruta de clima subtropical','Doce e macio quando maduro, o caqui fornece fibras e carotenoides.', ['Betacaroteno contribui para a ingestão de provitamina A.','Fibras ajudam na saciedade.','Contém compostos antioxidantes.'], ['Variedades adstringentes devem amadurecer até ficarem bem macias.','Evite frutos com rachaduras profundas ou mofo.'],base(70,18.6,3.6,0.6,12.5,7.5,161,81)),
    fruit('Carambola','⭐','#d8e9a4','Fruta tropical','Fruta crocante e ácida-doce, rica em água e vitamina C.', ['Contribui com vitamina C e fibras.','Tem alto teor de água e poucas calorias.','Oferece variedade de compostos vegetais.'], ['Pessoas com doença renal devem evitar carambola devido a neurotoxinas naturais.','Escolha frutos amarelos, firmes e sem partes escuras.'],base(31,6.7,2.8,1,3.9,34.4,133,1)),
    fruit('Cereja','🍒','#e7a0a5','Fruta de caroço','Fruta pequena e doce, com fibras, potássio e polifenóis.', ['Antocianinas são compostos antioxidantes.','Fornece potássio e vitamina C.','Contém fibras.'], ['Prefira cerejas firmes, brilhantes e com cabos verdes.','Mantenha refrigerada e descarte as mofadas.'],base(63,16,2.1,1.1,12.8,7,222,3)),
    fruit('Coco','🥥','#e7d7b9','Fruta tropical','A água e a polpa do coco têm perfis nutricionais diferentes.', ['Água de coco contribui com hidratação e eletrólitos.','Polpa contém fibras e gorduras, sobretudo saturadas.','A água de coco fornece potássio.'], ['Água de coco não substitui água como bebida principal.','Após aberto, mantenha refrigerado e consuma rapidamente.'],base(354,15.2,9,3.3,6.2,3.3,356,0)),
    fruit('Damasco','🍑','#efb37e','Fruta de caroço','O damasco fresco tem água e carotenoides; o seco é mais concentrado.', ['Carotenoides podem ser convertidos em vitamina A.','Fornece fibras e potássio.','A versão seca é prática, mas concentra açúcares naturais.'], ['Escolha frutos alaranjados, sem áreas moles ou mofadas.','Compare porções ao consumir a versão desidratada.'],base(48,11.1,2,1.4,9.2,10,259,96)),
    fruit('Figo','🟣','#d8b2c9','Fruta mediterrânea','Figo fresco tem textura delicada, fibras e minerais.', ['Fibras favorecem a saúde intestinal.','Fornece potássio e cálcio em pequenas quantidades.','Contém polifenóis.'], ['Deve estar macio, mas não encharcado.','É perecível: refrigere e consuma logo.'],base(74,19.2,2.9,0.8,16.3,2,232,7)),
    fruit('Framboesa','🩷','#f2c4d4','Fruta vermelha','Fruta delicada com teor elevado de fibras para uma fruta pequena.', ['Fibras contribuem para o funcionamento intestinal.','Vitamina C participa da proteção antioxidante.','Contém elagitaninos e antocianinas.'], ['Escolha frutos secos e inteiros.','Lave delicadamente e consuma logo após higienizar.'],base(52,11.9,6.5,1.2,4.4,26.2,151,2)),
    fruit('Goiaba','🍈','#e9c5b6','Fruta tropical','A goiaba é especialmente rica em vitamina C e fibras.', ['Vitamina C participa da síntese de colágeno.','Fibras ajudam na saciedade e no trânsito intestinal.','Polpa rosada pode conter licopeno.'], ['Prefira frutos aromáticos e sem machucados.','Pode ser consumida com casca após higienização adequada.'],base(68,14.3,5.4,2.6,8.9,228,417,31)),
    fruit('Jabuticaba','🫐','#bba5d3','Fruta brasileira','A casca escura concentra antocianinas e a polpa é suculenta.', ['Antocianinas são compostos fenólicos antioxidantes.','Oferece fibras e vitamina C.','Valoriza a diversidade de frutas nativas brasileiras.'], ['Consuma fresca ou congele para conservar.','Evite frutos fermentados, rachados ou com mofo.'],base(58,15.3,2.3,0.6,12.6,16,130,2)),
    fruit('Kiwi','🥝','#b7d38b','Fruta de clima temperado','O kiwi combina vitamina C, fibras e vitamina K.', ['Vitamina C auxilia a absorção de ferro de origem vegetal.','Fibras contribuem para o funcionamento intestinal.','Contém vitamina K e potássio.'], ['Cede levemente à pressão quando maduro.','Pode amadurecer fora da geladeira e depois ser refrigerado.'],base(61,14.7,3,1.1,9,92.7,312,4)),
    fruit('Laranja','🍊','#f6bd75','Fruta cítrica','Fonte de vitamina C, água, folato e fibras quando consumida inteira.', ['Vitamina C auxilia a absorção do ferro não heme.','Hesperidina é um flavonoide presente em frutas cítricas.','A fruta inteira preserva mais fibras que o suco coado.'], ['Escolha laranjas firmes e pesadas para o tamanho.','Prefira a fruta inteira ao suco para aproveitar as fibras.'],base(47,11.8,2.4,0.9,9.4,53.2,181,11)),
    fruit('Limão','🍋','#e5e8a4','Fruta cítrica','Ácido e aromático, o limão é usado para temperar e preparar bebidas.', ['Fornece vitamina C.','Ajuda a realçar sabores com pouco sódio adicionado.','Casca contém óleos aromáticos e flavonoides.'], ['Casca lisa e brilhante costuma indicar boa hidratação.','Higienize bem antes de usar as raspas.'],base(29,9.3,2.8,1.1,2.5,53,138,1)),
    fruit('Maçã','🍎','#e9a7a2','Fruta de clima temperado','A maçã oferece fibras solúveis, especialmente pectina.', ['Pectina é uma fibra solúvel que auxilia a saúde intestinal.','Polifenóis estão concentrados também na casca.','É prática para lanches e combina com oleaginosas.'], ['Prefira firme, sem áreas afundadas.','Lave e consuma com casca para aproveitar mais fibras.'],base(52,13.8,2.4,0.3,10.4,4.6,107,3)),
    fruit('Mamão','🍈','#f4b38b','Fruta tropical','Polpa macia e rica em carotenoides, água e vitamina C.', ['Betacaroteno contribui para a ingestão de provitamina A.','Vitamina C auxilia a função imunológica normal.','Contém papaína, enzima natural da fruta.'], ['Casca amarelada e leve maciez indicam amadurecimento.','Depois de cortado, mantenha em recipiente fechado na geladeira.'],base(43,10.8,1.7,0.5,7.8,60.9,182,47)),
    fruit('Manga','🥭','#f3c26f','Fruta tropical','Manga madura oferece vitamina C, carotenoides e fibras.', ['Betacaroteno é precursor da vitamina A.','Vitamina C contribui para a proteção antioxidante.','Fibras auxiliam a saúde digestiva.'], ['Aroma doce e leve maciez são sinais de maturação.','A cor depende da variedade e não indica sozinha o ponto.'],base(60,15,1.6,0.8,13.7,36.4,168,54)),
    fruit('Maracujá','🟡','#e8d48d','Fruta tropical','Polpa aromática, com sementes comestíveis e fibras.', ['Sementes fornecem fibras.','Contém vitamina C e compostos fenólicos.','A polpa pode ser usada para reduzir a necessidade de açúcar em receitas.'], ['Casca enrugada pode indicar maturação, desde que sem mofo.','Refrigere a polpa em recipiente fechado.'],base(97,23.4,10.4,2.2,11.2,30,348,64)),
    fruit('Melancia','🍉','#eaa1a0','Fruta tropical','Muito rica em água, a melancia é refrescante e contém licopeno.', ['Licopeno é um carotenoide antioxidante.','Contribui para hidratação pelo alto teor de água.','Fornece citrulina em quantidades variáveis.'], ['Procure casca firme e mancha de contato amarelada.','Melancia cortada deve ficar refrigerada.'],base(30,7.6,0.4,0.6,6.2,8.1,112,28)),
    fruit('Melão','🍈','#e9df9c','Fruta de clima quente','Fruta hidratante que fornece vitamina C e potássio.', ['Alto teor de água contribui para hidratação.','Vitamina C participa da formação de colágeno.','Variedades alaranjadas fornecem carotenoides.'], ['Deve ter aroma suave e casca sem rachaduras.','Após cortar, refrigere em recipiente fechado.'],base(34,8.2,0.9,0.8,7.9,36.7,267,169)),
    fruit('Mexerica','🍊','#f4c17d','Fruta cítrica','Cítrica fácil de descascar, com vitamina C e flavonoides.', ['Vitamina C auxilia a absorção de ferro vegetal.','Contém flavanonas como a hesperidina.','Gomos oferecem fibras e água.'], ['Escolha frutos firmes e pesados.','A casca solta pode variar conforme a variedade.'],base(53,13.3,1.8,0.8,10.6,26.7,166,34)),
    fruit('Pera','🍐','#e4e5ad','Fruta de clima temperado','A pera tem textura suculenta e boa quantidade de fibras.', ['Fibras, incluindo pectina, apoiam a saúde intestinal.','Contém cobre e vitamina K em pequenas quantidades.','Pode compor lanches com iogurte natural.'], ['Amadurece de dentro para fora; pressione perto do cabinho.','Consuma com casca após higienizar.'],base(57,15.2,3.1,0.4,9.8,4.3,116,1)),
    fruit('Pêssego','🍑','#f1c0a1','Fruta de caroço','Fruta aromática com vitamina C, carotenoides e fibras.', ['Fornece vitamina C e potássio.','Carotenoides contribuem para a variedade de antioxidantes.','Tem alto teor de água.'], ['Prefira aroma agradável e leve maciez.','Evite frutos com machucados profundos.'],base(39,9.5,1.5,0.9,8.4,6.6,190,16)),
    fruit('Pitaya','🐉','#e8b4cf','Fruta tropical','Também chamada fruta-do-dragão, tem polpa suave e sementes pequenas.', ['Fornece fibras e magnésio.','Contém vitamina C em quantidade moderada.','As sementes oferecem gorduras insaturadas em pequenas quantidades.'], ['Escolha casca viva e firme, sem partes secas demais.','A polpa deve estar sem odor fermentado.'],base(57,13,3.1,1.2,7.7,4.3,116,1)),
    fruit('Romã','🔴','#e7a2a2','Fruta mediterrânea','Arilos suculentos e ricos em polifenóis.', ['Punicalaginas e antocianinas são polifenóis estudados.','Fornece fibras quando consumida com as sementes.','Contém potássio e vitamina K.'], ['Escolha frutos pesados e sem rachaduras.','Arilos podem ser guardados refrigerados em pote fechado.'],base(83,18.7,4,1.7,13.7,10.2,236,0)),
    fruit('Uva','🍇','#c9b2d9','Fruta de videira','Uvas fornecem água, carboidratos e polifenóis como o resveratrol.', ['Casca de uvas escuras contém antocianinas.','Polifenóis são estudados por seus efeitos antioxidantes.','É prática para lanches e saladas.'], ['Escolha cachos firmes e sem bagas murchas ou mofadas.','Lave em água corrente antes de consumir.'],base(69,18.1,0.9,0.7,15.5,3.2,191,3)),
  ].sort((a,b) => a.name.localeCompare(b.name, 'pt-BR'));

  tab = signal<'inicio' | 'historico' | 'perfil'>(inject(ActivatedRoute).snapshot.data['tab'] ?? 'inicio');
  view = signal<'home' | 'fruit'>('home');
  search = signal(''); historySearch = signal('');
  selectedFruit = signal<FruitInfo | null>(null); fruitTip = signal('');
  busy = signal(false); msg = signal(''); confirm = signal(false);
  result = signal<Analysis | null>(null); photo = signal(''); history = signal<Analysis[]>([]);
  profileName = signal(auth.currentUser?.displayName || auth.currentUser?.email?.split('@')[0] || '');
  readonly filteredFruits = computed(() => this.fruitsList.filter(f => f.name.toLocaleLowerCase('pt-BR').includes(this.search().trim().toLocaleLowerCase('pt-BR'))));
  readonly filteredHistory = computed(() => this.history().filter(h => `${h.fruta} ${h.estado}`.toLocaleLowerCase('pt-BR').includes(this.historySearch().trim().toLocaleLowerCase('pt-BR'))));
  private stop = this.fruits.watchHistory(items => this.history.set(items), () => this.msg.set('Não foi possível carregar o histórico. Verifique sua conexão.'));

  ngOnDestroy() { this.stop(); }
  @ViewChild(IonContent) private content?: IonContent;
  private toTop() { setTimeout(() => this.content?.scrollToTop(0)); }
  go(url: string) { this.msg.set(''); this.toTop(); return this.router.navigateByUrl(url, { replaceUrl: true }); }
  selectFruit(item: FruitInfo) {
    this.toTop();
    const options = item.tips;
    let next = options[Math.floor(Math.random() * options.length)];
    if (options.length > 1 && next === this.fruitTip()) next = options[(options.indexOf(next) + 1) % options.length];
    this.selectedFruit.set(item); this.fruitTip.set(next); this.view.set('fruit');
  }
  backToHome() { this.toTop(); this.view.set('home'); this.selectedFruit.set(null); }

  async analyze() {
    try {
      const p = await Camera.getPhoto({ resultType: CameraResultType.Base64, source: CameraSource.Prompt,
        quality: 82, width: 1280, promptLabelHeader: 'Escolha uma foto', promptLabelPhoto: 'Galeria',
        promptLabelPicture: 'Câmera', webUseInput: true });
      if (!p.base64String) throw new Error('Não foi possível ler a imagem escolhida.');
      this.photo.set(`data:image/${p.format};base64,${p.base64String}`);
      this.busy.set(true); this.msg.set(''); this.result.set(null);
      const r = await this.fruits.analyze(p.base64String, p.format);
      if (r.ehFruta) this.result.set(r); else this.msg.set('Não identifiquei uma fruta. Tente uma foto mais próxima, nítida e com boa iluminação.');
    } catch (e) {
      console.error(e);
      const error = e as { message?: string; code?: string };
      if (!/cancel/i.test(error.message || '')) {
        const code = error.code || '';
        this.msg.set(/429|quota/i.test(error.message || '') ? 'O limite gratuito de análises foi atingido. Tente mais tarde.'
                    : /app.?check|403/i.test(code + error.message) ? 'Análise bloqueada. Confira o App Check no console do Firebase.'
          : error.message?.includes('network') ? 'Sem conexão com a internet. Verifique sua rede.'
          : 'Não foi possível analisar a foto. Veja o erro no console do navegador.');
      }
    } finally { this.busy.set(false); }
  }
  open(item: Analysis) { this.result.set(item); this.photo.set(''); this.tab.set('inicio'); this.view.set('home'); }
  pendingDelete = signal<string | null>(null);
  async confirmRemove(id: string) {
    this.pendingDelete.set(null); this.msg.set('');
    try { await this.fruits.remove(id); }
    catch (e) { console.error(e); this.msg.set('Não foi possível apagar. Tente novamente.'); }
  }
  async saveProfile() {
    const user = auth.currentUser;
    if (!user) return;
    const clean = this.profileName().trim();
    if (!clean) { this.msg.set('Digite um nome para o perfil.'); return; }
    try { await updateProfile(user, { displayName: clean }); this.name.set(clean); this.msg.set('Perfil atualizado com sucesso.'); }
    catch { this.msg.set('Não foi possível atualizar o perfil.'); }
  }
  async logout() { await signOut(auth); await this.router.navigateByUrl('/login', { replaceUrl: true }); }
  async deleteAccount() {
    if (!this.confirm()) { this.confirm.set(true); this.msg.set('Toque novamente para confirmar a exclusão permanente da conta e do histórico.'); return; }
    try {
      await this.fruits.deleteAccount();
      await signOut(auth);
      await this.router.navigateByUrl('/login', { replaceUrl: true });
    } catch (e) {
      const error = e as { message?: string; code?: string };
      this.msg.set(error.code?.includes('failed-precondition') ? 'Por segurança, saia da conta, entre novamente e repita a exclusão.' : 'Não foi possível excluir a conta. Verifique sua conexão e tente novamente.');
    }
  }
}