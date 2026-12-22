# 🥭 Mango

![GitHub repo size](https://img.shields.io/github/repo-size/StephanieCaroll/mango?style=for-the-badge)
![GitHub forks](https://img.shields.io/github/forks/StephanieCaroll/mango?style=for-the-badge)
![GitHub issues](https://img.shields.io/github/issues/StephanieCaroll/mango?style=for-the-badge)
![GitHub pull requests](https://img.shields.io/github/issues-pr/StephanieCaroll/mango?style=for-the-badge)
![GitHub language count](https://img.shields.io/github/languages/count/StephanieCaroll/mango?style=for-the-badge)
![Ionic](https://img.shields.io/badge/Ionic-3880FF?style=for-the-badge&logo=ionic&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)

<img src="https://api.microlink.io/?url=https://https://mango-ochre.vercel.app//&screenshot=true&waitFor=300000&meta=false&embed=screenshot.url" width="1200" alt="Demonstração do Mango">

> **O Mango** é uma aplicação para conhecer frutas e analisar o estado delas por foto, desenvolvida com **Angular 22** (Standalone Components), **Ionic 9** e **Firebase**.

## ✨ Sobre o Projeto

O usuário fotografa uma fruta e a inteligência artificial informa se ela parece verde, madura ou passada, com orientações de consumo e conservação. O app também traz um catálogo de frutas com informações nutricionais.

> ⚠️ A análise é baseada apenas na aparência e não garante a segurança do alimento.

### Principais Tecnologias
- **Frameworks**: Angular 22, Ionic 9 e Capacitor 9.
- **Arquitetura**: Standalone Components (sem NgModules).
- **Backend**: Firebase Authentication, Cloud Firestore e App Check.
- **Inteligência Artificial**: Gemini, por meio do Firebase AI Logic.
- **Gerenciamento**: Service dedicado para análise e histórico **(FruitService)**.
- **Estilização**: SCSS global e customizado por componente.

---

### Funcionalidades
- ✅ **Análise por foto**: Estado da fruta, consumo, conservação, duração e receita.
- ✅ **Contestação**: Se a IA errar, o usuário informa a fruta certa e a foto é analisada de novo.
- ✅ **Catálogo de frutas**: Busca, benefícios, dicas e tabela nutricional.
- ✅ **Histórico**: Consulta e exclusão de análises, com confirmação.
- ✅ **Autenticação**: E-mail e senha (com verificação) ou conta Google.
- ✅ **Perfil e Configurações**: Alteração de nome e senha, e exclusão da conta.
- ✅ **Navegação protegida**: Rotas com **AuthGuard** (auth.guard.ts).
- ✅ **Layout responsivo**: Celular, tablet e computador.

---

## 💻 Pré-requisitos

Antes de começar, verifique se você atendeu aos seguintes requisitos:

- Você instalou uma versão de `Node.js` compatível com o Angular 22, além do `npm`.
- Você possui o `Ionic CLI` e o `Firebase CLI` instalados globalmente.
- Você tem um projeto criado no [Firebase](https://console.firebase.google.com).
- Você tem um editor de código (recomendado: `VS Code`).

---

## 🚀 Instalando o Mango

Para instalar o Mango, siga estas etapas:

Linux, macOS e Windows:

# Clone o repositório
```bash
git clone https://github.com/StephanieCaroll/mango
```
# Entre no diretório
```bash
cd mango
```
# Instale as dependências
```bash
npm install
```

## 🔧 Configurando o Firebase

1. Ative o **Authentication** (E-mail/senha e Google) e crie o banco **Firestore**.
2. Ative o **AI Logic** com a **Gemini Developer API**.
3. Em **App Check**, registre o app web com **reCAPTCHA Enterprise** e coloque a chave de site em `src/app/core/firebase.ts`.
4. Crie os arquivos `src/environments/environment.ts` e `environment.prod.ts`, que não vão para o GitHub:

```ts
export const environment = {
  production: false, // true no environment.prod.ts
  firebase: {
    apiKey: 'SUA_API_KEY',
    authDomain: 'SEU_PROJETO.firebaseapp.com',
    projectId: 'SEU_PROJETO',
    appId: 'SEU_APP_ID',
  },
  appCheckDebugToken: '', // deixe vazio no environment.prod.ts
};
```

5. Publique as regras do banco:

```bash
firebase use SEU_PROJETO
firebase deploy --only firestore:rules
```

## ☕ Usando o Mango
Para iniciar o aplicativo no navegador (ambiente de desenvolvimento), execute:
```bash
ionic serve
```
Acesse http://localhost:8100 no seu navegador.

No primeiro acesso, copie o **App Check debug token** que aparece no Console (F12) e cadastre em **App Check > Gerenciar tokens de depuração**. Nunca envie esse token para o GitHub.

## 👥 Colaboradores
Agradecemos às seguintes pessoas que contribuíram para este projeto:

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/StephanieCaroll" title="Stephanie Caroline">
        <img src="https://github.com/StephanieCaroll.png" width="100px;" alt="Foto da Stephanie"/><br>
        <sub><b>Stephanie Caroline</b></sub>
      </a>
    </td>
  </tr>
</table>

## 📫 Contribuindo para o Mango

Para contribuir com o *Mango*, siga estas etapas:

1. Bifurque este repositório.
2. Crie um branch:
   ```bash
   git checkout -b minha-feature
   ```
3. Faça suas alterações e confirme-as:
   ```bash
   git commit -m 'feat: nova funcionalidade'
   ```
4. Envie para o branch:
   ```bash
   git push origin minha-feature
   ```
5. Crie a solicitação de pull.

Como alternativa, consulte a documentação oficial do GitHub sobre pull requests.

## 🤝 Contribuições

Sinta-se à vontade para contribuir com este projeto!

💡 Sugira novas funcionalidades e melhorias.
🐛 Relate bugs ou problemas encontrados.
📚 Compartilhe recursos ou ideias para o design.