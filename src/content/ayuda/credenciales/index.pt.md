---
title: Como adicionar suas credenciais na Saru Apps
slug: credenciales
url: /pt/biblioteca-de-ayuda/credenciales
category: Publicar o app
summary: As chaves da Apple, o convite no Google Play e o projeto do Firebase: o que nos permite construir e publicar seu app sem que você compartilhe senhas.
updated: 2026-12-14
---

# Como adicionar suas credenciais na Saru Apps

Faz parte do guia [Como publicar seu app](/pt/biblioteca-de-ayuda/publicar-tu-app). Antes, você precisa das suas contas [Apple Developer](/pt/biblioteca-de-ayuda/cuenta-de-apple) e do [Google Play](/pt/biblioteca-de-ayuda/cuenta-de-google-play).

São os acessos de que precisamos para construir, assinar e publicar seu app nas suas contas. Eles são adicionados no painel, em **Publicar → Requisitos**.

<a id="apple"></a>
## Apple

<a id="clave-api-apple"></a>
### 1. Crie a chave da API (para podermos publicar)

Com esta chave, podemos construir e enviar seu app **sem que você compartilhe sua senha**. Você pode revogá-la quando quiser.

1. Acesse o [App Store Connect](https://appstoreconnect.apple.com/) → **Usuários e acesso** → aba **Integrações** → **App Store Connect API**.
2. Na primeira vez, você precisa tocar em **Solicitar acesso** e aceitar os termos. Só o titular da conta pode fazer isso. A Apple costuma aprovar na hora.
3. Em **Chaves da equipe**, toque em **+** (Gerar chave de API).
4. Nome: `Saru Apps`. Acesso: **Administrador**. Toque em **Gerar**.
   - Precisa ser uma **chave da equipe** com acesso **Administrador**. As chaves "individuais" ou com outro acesso não permitem assinar o app.
5. Baixe o arquivo **.p8** (ele se chama `AuthKey_XXXXXXXXXX.p8`). **A Apple só deixa baixar uma vez**: guarde-o em um lugar seguro.
6. Anote o **Issuer ID**, que aparece acima da lista de chaves, e o **Key ID** da chave que você criou.

<!-- CAPTURA PENDENTE: App Store Connect > Usuários e acesso > Integrações > App Store Connect API, com o botão "+" e a coluna Key ID destacados. Requer uma conta Apple Developer. -->

<a id="clave-notificaciones-apple"></a>
### 2. Crie a chave de notificações (APNs)

As notificações push no iPhone precisam de uma chave separada.

1. Acesse [Certificates, Identifiers & Profiles → Keys](https://developer.apple.com/account/resources/authkeys/list) e toque em **+**.
2. Nome: `Notificacoes`. Marque **Apple Push Notifications service (APNs)** e toque em **Configure**: escolha o ambiente **Sandbox & Production** e o escopo **Team Scoped (All Topics)**. Salve.
3. Toque em **Continue** → **Register** → **Download**. De novo: o .p8 só pode ser baixado **uma vez**.
4. Anote o **Key ID** desta chave.

<!-- CAPTURA PENDENTE: developer.apple.com > Certificates, Identifiers & Profiles > Keys > Register a New Key, com "Apple Push Notifications service (APNs)" marcado. Requer uma conta Apple Developer. -->

### 3. Preencha os dados no painel

1. Encontre seu **Team ID** em [developer.apple.com/account](https://developer.apple.com/account) → **Membership details** (são 10 caracteres).
2. No painel, em **Publicar → Requisitos → Conta Apple Developer**, preencha o Team ID, o Issuer ID e os dois Key ID, e envie os dois arquivos .p8. Se os arquivos mantiverem o nome original (`AuthKey_XXXXXXXXXX.p8`), o Key ID é preenchido sozinho.
3. Toque em **Verificar com a Apple**. Testamos a chave com a Apple na hora e avisamos se faltar algo.

![Formulário de chaves da Apple no painel](img/panel-apple.png)

**Se a verificação falhar**

| Mensagem | O que fazer |
|---|---|
| "A Apple recusou a chave" | Confira o Issuer ID e se o arquivo .p8 corresponde ao Key ID que você digitou. |
| "A chave não tem acesso Admin" | Crie outra chave da equipe, desta vez com acesso **Administrador**, e envie. |
| "Você enviou a mesma chave duas vezes" | A de notificações é outra chave, criada em *Certificates, Identifiers & Profiles → Keys* (passo 2). |

Guardamos as chaves **criptografadas** e só as usamos para construir, assinar e enviar seu app.

<a id="google-play"></a>
## Google Play: convide a gente para a sua conta

Você não precisa criar o app no Play Console: a gente cria.

1. No Play Console, acesse **Usuários e permissões** → **Convidar novos usuários**.
2. Escreva o e-mail da **nossa equipe**. Ele aparece no painel, com um botão para copiar.
3. Em **Permissões da conta**, marque **Administrador**.
4. Toque em **Convidar usuário**.
5. Repita o mesmo com o e-mail de **publicação automática**, que também aparece no painel.

![E-mails para convidar no Google Play](img/panel-google.png)

<!-- CAPTURA PENDENTE: Play Console > Usuários e permissões > Convidar novos usuários, com o campo de e-mail e a permissão "Administrador". Requer uma conta do Google Play. -->

No painel, ative **Já criei a conta e convidei os dois e-mails**. Verificamos o acesso quando enviamos a primeira versão.

<a id="firebase"></a>
## Firebase: o projeto das notificações

O Firebase é o serviço do Google que usamos para enviar as **notificações push** do seu app. **É grátis.** O projeto fica no seu nome.

1. Acesse o [console do Firebase](https://console.firebase.google.com/) com sua conta Google (pode ser a mesma do Google Play).
2. Toque em **Criar um projeto** e dê a ele o nome da sua loja. O Google Analytics é opcional: você pode desativá-lo.
3. Quando o projeto estiver pronto, toque na engrenagem ⚙ → **Configurações do projeto** → aba **Usuários e permissões**.
4. Toque em **Adicionar membro**, escreva o e-mail da **nossa equipe** (está no painel) e escolha o papel **Proprietário**.
5. Volte para a aba **Geral** e copie o **ID do projeto** (por exemplo, `minha-loja-1a2b3`).
6. No painel, cole o ID em **Projeto do Firebase** e toque em **Salvar**.

![Projeto do Firebase no painel](img/panel-firebase.png)

<!-- CAPTURA PENDENTE: Firebase > Configurações do projeto > Usuários e permissões > Adicionar membro, com o papel "Proprietário". Requer login com uma conta Google. -->

Nós registramos seu app de iPhone e de Android no projeto e carregamos a chave de notificações da Apple. Você não precisa fazer mais nada.
