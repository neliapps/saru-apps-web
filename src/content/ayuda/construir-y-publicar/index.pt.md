---
title: Como construir, testar e publicar seu app
slug: construir-y-publicar
url: /pt/biblioteca-de-ayuda/construir-y-publicar
category: Publicar o app
summary: Criar o app no App Store Connect, a versão de teste no seu celular, a revisão da Apple e do Google, e o que acontece depois.
updated: 2026-12-14
---

# Como construir, testar e publicar seu app

Faz parte do guia [Como publicar seu app](/pt/biblioteca-de-ayuda/publicar-tu-app). Antes, adicione suas [credenciais](/pt/biblioteca-de-ayuda/credenciales) e preencha a [ficha do app](/pt/biblioteca-de-ayuda/ficha-de-la-app).

Em **Publicar**, toque na etapa **Enviar e testar**: ali você vê se falta algo. Quando estiver tudo completo, faltam dois passos.

![Etapa de envio no painel](img/panel-enviar.png)

<a id="app-store-connect"></a>
## 1. Crie o app no App Store Connect

A Apple não permite que uma plataforma crie o app por você, então você mesmo faz esta etapa. Leva dois minutos, e no painel mostramos exatamente o que preencher:

1. Acesse [App Store Connect → Apps](https://appstoreconnect.apple.com/apps), toque em **+** e escolha **Novo app**.
2. **Plataforma**: iOS. **Nome**: o da sua ficha. **Idioma principal**: Português (Brasil).
3. **ID do pacote**: escolha o identificador do seu app. Nós já o registramos na sua conta, então ele aparece na lista. **SKU**: o mesmo identificador.
4. **Acesso de usuários**: Acesso total. Toque em **Criar**.
5. No painel, toque em **Já criei, verificar**. Confirmamos com a Apple que o app existe.

<!-- CAPTURA PENDENTE: App Store Connect > Apps > Novo app, com o formulário completo (plataforma, nome, idioma, ID do pacote, SKU). Requer uma conta Apple Developer. -->

> Se outro app da App Store já usa esse nome, a Apple pede outro. Você pode adicionar uma palavra, por exemplo "Loja Mora Moda", e usar o mesmo nome na ficha.

## 2. Toque em Construir meu app

Se você ainda não tem um plano ativo, nesta etapa você escolhe um. **A publicação não tem custo extra.**

Daqui em diante, é com a gente, e **avisamos você por e-mail a cada etapa**.

<a id="version-de-prueba"></a>
## A versão de teste

Em 2 a 5 dias úteis, enviamos a versão de teste para você instalar no seu celular antes que qualquer outra pessoa veja:

- **iPhone**: instale o app **TestFlight** pela App Store e abra o link que aparece no painel.
- **Android**: abra o link do painel no seu celular, aceite o convite e baixe o app pelo Google Play.

Se você publicar como pessoa física, com esta versão também começa o [teste fechado de 14 dias que o Google exige](/pt/biblioteca-de-ayuda/cuenta-de-google-play#prueba-cerrada-google).

Revise com calma: suas páginas, produtos, carrinho e notificações. Depois, em **Publicar**:

![Versão de teste pronta no painel](img/panel-estado.png)

- **Aprovar e enviar para revisão**, se estiver tudo certo.
- **Pedir alterações**, se quiser ajustar algo. Conte o que você quer mudar e enviamos uma versão nova.

> As mudanças de design e de páginas que você fizer no painel, e as de produtos na Nuvemshop, **aparecem na hora** no app, inclusive na versão de teste. Não precisa pedir uma versão nova por isso.

<a id="revision"></a>
## A revisão das lojas

Enviamos o app para a Apple e para o Google. No painel, você vê o status de cada loja.

| Loja | Tempo habitual |
|---|---|
| App Store | 1 a 3 dias |
| Google Play | De algumas horas a 7 dias (a primeira vez costuma demorar mais) |

Se uma loja rejeitar o app ou pedir uma alteração, **a gente resolve** e te conta o motivo no painel. Se precisarmos de algo seu (por exemplo, um dado da ficha), escrevemos para você.

Quando o app é aprovado, o status muda para **Publicado** e você recebe um e-mail. A partir daí, seus clientes podem baixá-lo.

<a id="despues"></a>
## Depois de publicar

- **Suas mudanças aparecem na hora.** Páginas, banners, produtos, cores e notificações são atualizados no app sem passar pelas lojas.
- **As melhorias do app ficam com a gente.** Quando adicionamos funções novas, atualizamos seu app sem que você precise fazer nada.
- **Renove sua conta da Apple todos os anos.** Se a assinatura vencer, a Apple tira o app da App Store até você renovar. Recomendamos ativar a renovação automática.
- **Não revogue as chaves da Apple nem remova nossos convites** no Google Play e no Firebase: precisamos deles para atualizar seu app.
- **Mudar o nome ou o ícone** exige uma versão nova nas lojas: escreva para a gente e nós preparamos.
