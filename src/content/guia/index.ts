import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";

/** Shape of every guide article module (src/content/guia/<slug>.tsx) */
export type GuiaArticle = {
  metadata: { title: string; description?: string };
  body: ReactNode;
};

export type GuiaArticleContent = Record<Locale, GuiaArticle>;

/**
 * The help library lives at /biblioteca-de-ayuda: the guides written here in TSX (src/content/guia/<slug>.tsx)
 * and the Markdown help articles (src/content/ayuda/<slug>), both at /biblioteca-de-ayuda/<slug>.
 * The categories, in this order, are the index, the sidebar and Anterior/Siguiente.
 */
export const GUIA_PATH = "/biblioteca-de-ayuda";

export const guiaPath = (slug: string) => `${GUIA_PATH}/${slug}`;

export type GuiaEntry = { slug: string; title: string; description: string };
export type GuiaCategory = { title: string; articles: GuiaEntry[] };

const es = {
  metadata: {
    title: "Biblioteca de ayuda — Saru Apps",
    description:
      "Todo lo que necesitas saber sobre Saru Apps: cómo funciona, planes, editor, notificaciones push, publicación y más.",
  },
  title: "Biblioteca de ayuda",
  subtitle:
    "Todo lo que necesitas saber para crear, personalizar y publicar la app móvil de tu tienda Tiendanube con Saru Apps.",
  layout: {
    sidebarLabel: "Artículos de la biblioteca",
    back: "Volver a la biblioteca de ayuda",
    navLabel: "Navegación entre artículos",
    prev: "Anterior",
    next: "Siguiente",
  },
  categories: [
    {
      title: "Primeros pasos",
      articles: [
        {
          slug: "que-es",
          title: "Qué es Saru Apps",
          description: "Conoce la plataforma, sus componentes y cómo funciona.",
        },
        {
          slug: "planes",
          title: "Planes y precios",
          description: "Compara los planes Starter, Growth, Scale y Enterprise.",
        },
        {
          slug: "registro",
          title: "Registro y onboarding",
          description: "Cómo crear tu cuenta y completar el proceso de configuración inicial.",
        },
        {
          slug: "tiendanube",
          title: "Conectar Tiendanube",
          description: "Vincula tu tienda para sincronizar productos automáticamente.",
        },
      ],
    },
    {
      title: "Tu app",
      articles: [
        {
          slug: "configurar",
          title: "Configurar la app",
          description: "Define el nombre, logo y colores de tu app.",
        },
        {
          slug: "editor",
          title: "Diseño",
          description: "Diseña las páginas de tu app con bloques que arrastras y ordenas.",
        },
        {
          slug: "productos",
          title: "Productos",
          description: "Los productos de tu tienda en el panel: se sincronizan solos desde Tiendanube y se editan allí.",
        },
        {
          slug: "notificaciones",
          title: "Notificaciones push",
          description: "Envía mensajes directos a los clientes que tienen tu app instalada.",
        },
        {
          slug: "analitica",
          title: "Analítica",
          description: "Ventas y pedidos desde la app, conversión, notificaciones, visitas y búsquedas.",
        },
        {
          slug: "app-nativa",
          title: "App nativa",
          description: "Detalles de la app React Native: pantallas, checkout y theming.",
        },
      ],
    },
    {
      title: "Publicar tu app",
      articles: [
        {
          slug: "publicar-tu-app",
          title: "Cómo publicar tu app",
          description: "El recorrido completo: qué haces tú, qué hacemos nosotros, cuánto cuesta y cuánto tarda.",
        },
        {
          slug: "numero-duns",
          title: "Número D-U-N-S",
          description: "Solo para empresas: cómo saber si ya lo tienes y cómo pedirlo gratis.",
        },
        {
          slug: "cuenta-de-apple",
          title: "Cuenta de Apple Developer",
          description: "Crea la cuenta con la que tu app sale en la App Store.",
        },
        {
          slug: "cuenta-de-google-play",
          title: "Cuenta de Google Play",
          description: "Crea la cuenta con la que tu app sale en Google Play.",
        },
        {
          slug: "credenciales",
          title: "Credenciales en Saru Apps",
          description: "Las claves de Apple, la invitación a Google Play y el proyecto de Firebase.",
        },
        {
          slug: "ficha-de-la-app",
          title: "Ficha de la app",
          description: "Nombre, descripción, ícono e identificador de tu app en las tiendas.",
        },
        {
          slug: "construir-y-publicar",
          title: "Construir, probar y publicar",
          description: "La versión de prueba, la revisión de las tiendas y qué pasa después.",
        },
      ],
    },
    {
      title: "Integraciones",
      articles: [
        {
          slug: "panel",
          title: "Panel en Tiendanube",
          description: "Accede a Saru Apps desde el panel de administración de Tiendanube.",
        },
        {
          slug: "conexiones-con-ia",
          title: "Conexiones con IA",
          description: "Maneja tu app desde Claude o ChatGPT: consultas, campañas y páginas en borrador.",
        },
      ],
    },
    {
      title: "Seguridad y preguntas frecuentes",
      articles: [
        {
          slug: "seguridad",
          title: "Seguridad y privacidad",
          description: "Autenticación, protección de datos y los pedidos de privacidad de Tiendanube (LGPD).",
        },
        {
          slug: "faq",
          title: "Preguntas frecuentes",
          description: "Respuestas a las preguntas más comunes sobre la plataforma.",
        },
      ],
    },
  ] as GuiaCategory[],
};

const pt: typeof es = {
  metadata: {
    title: "Biblioteca de ajuda — Saru Apps",
    description:
      "Tudo o que você precisa saber sobre a Saru Apps: como funciona, planos, editor, notificações push, publicação e mais.",
  },
  title: "Biblioteca de ajuda",
  subtitle:
    "Tudo o que você precisa saber para criar, personalizar e publicar o app móvel da sua loja Nuvemshop com a Saru Apps.",
  layout: {
    sidebarLabel: "Artigos da biblioteca",
    back: "Voltar à biblioteca de ajuda",
    navLabel: "Navegação entre artigos",
    prev: "Anterior",
    next: "Próximo",
  },
  categories: [
    {
      title: "Primeiros passos",
      articles: [
        {
          slug: "que-es",
          title: "O que é a Saru Apps",
          description: "Conheça a plataforma, seus componentes e como ela funciona.",
        },
        {
          slug: "planes",
          title: "Planos e preços",
          description: "Compare os planos Starter, Growth, Scale e Enterprise.",
        },
        {
          slug: "registro",
          title: "Cadastro e onboarding",
          description: "Como criar sua conta e concluir o processo de configuração inicial.",
        },
        {
          slug: "tiendanube",
          title: "Conectar a Nuvemshop",
          description: "Vincule sua loja para sincronizar os produtos automaticamente.",
        },
      ],
    },
    {
      title: "Seu app",
      articles: [
        {
          slug: "configurar",
          title: "Configurar o app",
          description: "Defina o nome, o logo e as cores do seu app.",
        },
        {
          slug: "editor",
          title: "Design",
          description: "Crie as páginas do seu app com blocos que você arrasta e organiza.",
        },
        {
          slug: "productos",
          title: "Produtos",
          description: "Os produtos da sua loja no painel: sincronizam sozinhos com a Nuvemshop e são editados lá.",
        },
        {
          slug: "notificaciones",
          title: "Notificações push",
          description: "Envie mensagens diretas aos clientes que têm seu app instalado.",
        },
        {
          slug: "analitica",
          title: "Análises",
          description: "Vendas e pedidos pelo app, conversão, notificações, visitas e buscas.",
        },
        {
          slug: "app-nativa",
          title: "App nativo",
          description: "Detalhes do app em React Native: telas, checkout e theming.",
        },
      ],
    },
    {
      title: "Publicar o app",
      articles: [
        {
          slug: "publicar-tu-app",
          title: "Como publicar seu app",
          description: "O caminho completo: o que você faz, o que a gente faz, quanto custa e quanto tempo leva.",
        },
        {
          slug: "numero-duns",
          title: "Número D-U-N-S",
          description: "Só para empresas: como saber se você já tem e como solicitar grátis.",
        },
        {
          slug: "cuenta-de-apple",
          title: "Conta Apple Developer",
          description: "Crie a conta com que seu app sai na App Store.",
        },
        {
          slug: "cuenta-de-google-play",
          title: "Conta do Google Play",
          description: "Crie a conta com que seu app sai no Google Play.",
        },
        {
          slug: "credenciales",
          title: "Credenciais na Saru Apps",
          description: "As chaves da Apple, o convite no Google Play e o projeto do Firebase.",
        },
        {
          slug: "ficha-de-la-app",
          title: "Ficha do app",
          description: "Nome, descrição, ícone e identificador do seu app nas lojas.",
        },
        {
          slug: "construir-y-publicar",
          title: "Construir, testar e publicar",
          description: "A versão de teste, a revisão das lojas e o que acontece depois.",
        },
      ],
    },
    {
      title: "Integrações",
      articles: [
        {
          slug: "panel",
          title: "Painel na Nuvemshop",
          description: "Acesse a Saru Apps pelo painel de administração da Nuvemshop.",
        },
        {
          slug: "conexiones-con-ia",
          title: "Conexões com IA",
          description: "Gerencie seu app pelo Claude ou pelo ChatGPT: consultas, campanhas e páginas em rascunho.",
        },
      ],
    },
    {
      title: "Segurança e perguntas frequentes",
      articles: [
        {
          slug: "seguridad",
          title: "Segurança e privacidade",
          description: "Autenticação, proteção de dados e as solicitações de privacidade da Nuvemshop (LGPD).",
        },
        {
          slug: "faq",
          title: "Perguntas frequentes",
          description: "Respostas às perguntas mais comuns sobre a plataforma.",
        },
      ],
    },
  ],
};

export const guiaContent: Record<Locale, typeof es> = { es, pt };

/** Every article in reading order, across categories: Anterior/Siguiente follow it */
export const guiaArticles = (locale: Locale) => guiaContent[locale].categories.flatMap((category) => category.articles);
