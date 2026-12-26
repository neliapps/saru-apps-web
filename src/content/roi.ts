import type { Locale } from "@/i18n/config";

/* ─── The model (all in US dollars, like the plans) ─── */

export type PlanKey = "starter" | "growth" | "scale";

type Plan = {
  key: PlanKey;
  name: string;
  price: number;
  upToOrders: number;
  /** Campaign notifications a month */
  notifications: number;
  /** Recommended products in the cart, free shipping bar and the second abandoned cart reminder */
  growthFeatures: boolean;
  /** Campaigns segmented by purchases, cart, favorites and activity */
  segmented: boolean;
};

/**
 * Monthly prices as on the pricing page. The order ranges follow each plan's campaign notification limit with the
 * assumptions behind those limits: Starter fits stores up to ~500 orders a month.
 */
export const PLANS: Plan[] = [
  { key: "starter", name: "Starter", price: 49, upToOrders: 500, notifications: 1500, growthFeatures: false, segmented: false },
  { key: "growth", name: "Growth", price: 149, upToOrders: 3300, notifications: 10000, growthFeatures: true, segmented: false },
  { key: "scale", name: "Scale", price: 349, upToOrders: 13000, notifications: 40000, growthFeatures: true, segmented: true },
];

/** The merchant's own Apple (US$99 a year) and Google Play (US$25 once) accounts, per month over the first year */
export const STORE_FEES_PER_MONTH = (99 + 25) / 12;

/** An ROI worth recommending a plan for: the app returns at least twice its cost */
export const GOOD_ROI = 1;

/** Defaults the visitor can change under "Cómo lo calculamos"; the sources are in the texts below */
export const ASSUMPTIONS = { mobileShare: 0.78, adoption: 0.1, multiplier: 2 };

/** Campaigns, with the numbers behind the plan limits ("1.500 alcanza para 5 campañas a 300 clientes") */
const CAMPAIGNS = {
  /** A year of buyers who installed the app… */
  monthsOfBuyers: 12,
  /** …with notifications on */
  optIn: 0.6,
  perMonth: 5,
  ordersPerNotification: 0.002,
};

/** What the features of Growth and Scale add, from public studies, below what they publish */
const FEATURES = {
  /** Of app sales. Salesforce: +10.3 % ticket in visits with a recommendation click; half */
  recommendations: 0.05,
  /** Of app sales. Harvard (Ngwe): +9.4 % spent to reach free shipping, 6.4 % fewer purchases: +2.4 % */
  freeShippingBar: 0.02,
  /** Carts left per order placed (Baymard: 70 % of carts are abandoned) */
  abandonedPerOrder: 0.7 / 0.3,
  /** Of abandoned carts, recovered by the first reminder (Klaviyo 2024: 3.33 % placed order rate) */
  firstReminder: 0.0333,
  /** On top of what the first recovers (Omnisend: three messages bring 69 % more orders than one) */
  secondReminder: 0.4,
  /** Segmented campaigns convert this many times a broadcast (Localytics measured 5×, Airship 3×) */
  segmentation: 2,
};

export type RoiInputs = {
  sales: number;
  ticket: number;
  margin: number;
  mobileShare: number;
  adoption: number;
  multiplier: number;
  /** The plan the visitor picked; the recommended one otherwise */
  plan?: PlanKey | null;
};

/**
 * Extra sales = online sales × share sold on phones × phone customers who use the app × what they buy on top in the
 * app, plus what each plan's features sell: campaigns up to its limit, and in Growth and Scale recommended products,
 * the free shipping bar and the second cart reminder, and in Scale segmented campaigns. The breakdown stays here: the
 * page shows the total (the user's call, Dec 26, 2026). The profit is that times the margin, minus the plan and the
 * store accounts.
 */
export function estimateRoi(i: RoiInputs) {
  const appShare = i.mobileShare * i.adoption;
  const extraSalesFor = (p: Plan, sales: number) => {
    const orders = i.ticket > 0 ? sales / i.ticket : 0;
    const appSales = sales * appShare * i.multiplier;
    const reachable = orders * appShare * CAMPAIGNS.monthsOfBuyers * CAMPAIGNS.optIn;
    const campaignOrders =
      Math.min(reachable * CAMPAIGNS.perMonth, p.notifications) *
      CAMPAIGNS.ordersPerNotification *
      (p.segmented ? FEATURES.segmentation : 1);
    let extra = sales * appShare * Math.max(i.multiplier - 1, 0) + campaignOrders * i.ticket;
    if (p.growthFeatures) {
      const recoveredOrders = (i.ticket > 0 ? appSales / i.ticket : 0) * FEATURES.abandonedPerOrder * FEATURES.firstReminder * FEATURES.secondReminder;
      extra += appSales * (FEATURES.recommendations + FEATURES.freeShippingBar) + recoveredOrders * i.ticket;
    }
    return extra;
  };
  const costOf = (p: Plan) => p.price + STORE_FEES_PER_MONTH;
  const roiOf = (p: Plan) => (extraSalesFor(p, i.sales) * i.margin - costOf(p)) / costOf(p);

  const orders = i.ticket > 0 ? i.sales / i.ticket : 0;
  // The most complete plan that still has a good ROI (the user's rule, Dec 26, 2026), never one smaller than the
  // store's volume needs; when none has a good ROI, the one its volume needs
  const fits = PLANS.findIndex((p) => orders <= p.upToOrders);
  const needed = fits === -1 ? PLANS.length - 1 : fits;
  const recommended = PLANS.slice(needed).reverse().find((p) => roiOf(p) >= GOOD_ROI) ?? PLANS[needed];
  const plan = PLANS.find((p) => p.key === i.plan) ?? recommended;

  const extraSales = extraSalesFor(plan, i.sales);
  const grossProfit = extraSales * i.margin;
  const cost = costOf(plan);
  const net = grossProfit - cost;
  // Below the notification limit every part grows with the sales, so a dollar of sales tells the break-even
  const perDollar = extraSalesFor(plan, 1) * i.margin;
  return {
    orders,
    recommended,
    plan,
    extraSales,
    extraOrders: i.ticket > 0 ? extraSales / i.ticket : 0,
    cost,
    net,
    roi: net / cost,
    /** Days of the app's extra profit that pay a month of it; only when it pays for itself */
    paybackDays: net > 0 ? Math.max(1, Math.ceil((cost / grossProfit) * 30)) : null,
    /** The online sales from which the app pays for itself */
    breakEvenSales: perDollar > 0 ? cost / perDollar : null,
    beyondScale: orders > PLANS[PLANS.length - 1].upToOrders,
  };
}

/* ─── Texts ─── */

const es = {
  label: "Calculadora de ROI",
  title: "¿Cuánto puede vender",
  accent: "tu app?",
  subtitle: "Carga los números de tu tienda: te mostramos cuánto suma la app, cuánto cuesta y en cuánto tiempo se paga.",
  inputs: {
    sales: { label: "Ventas online por mes", hint: "Lo que vende tu tienda online en un mes, en dólares." },
    ticket: { label: "Ticket promedio", hint: "Lo que gasta en promedio un cliente en cada compra." },
    margin: { label: "Margen de ganancia", hint: "Lo que te queda de cada venta después del costo del producto." },
    orders: (n: string) => `Unos ${n} pedidos por mes`,
  },
  results: {
    roi: "ROI esperado",
    extraSales: "Ventas extra por mes",
    extraOrders: "Pedidos extra por mes",
    net: "Ganancia neta por mes",
    payback: "Se paga en",
    days: (n: number) => (n === 1 ? "1 día" : `${n} días`),
    plan: "Plan",
    recommended: "recomendado",
    cost: (plan: string, price: string, fees: string, total: string) =>
      `Plan ${plan} ${price} + cuentas de Apple y Google ${fees} = ${total} por mes`,
    notYet: "Con tu volumen actual, la app todavía no se paga sola.",
    breakEven: (sales: string) => `Empieza a pagarse desde unos ${sales} de ventas online por mes.`,
    enterprise: "Con más de 13.000 pedidos por mes, Enterprise te da límites a medida.",
    note:
      "Es una estimación con valores promedio: el resultado real depende de tu tienda y de cómo uses la app. Estas cifras llegan cuando 1 de cada 10 clientes del celular usa la app, y eso suele tardar unos meses.",
  },
  how: {
    title: "Cómo lo calculamos",
    formula:
      "Ventas extra = ventas online × parte que se vende desde el celular × clientes del celular que usan la app × lo que compran de más en la app. Cada plan suma además lo que venden sus funciones: las campañas de notificaciones hasta su límite; en Growth y Scale, los productos recomendados, la barra de envío gratis y el segundo recordatorio de carrito; y en Scale, las notificaciones segmentadas. Para esas funciones usamos estudios públicos (Salesforce, Harvard, Omnisend, Klaviyo y Localytics), con valores más bajos que los que publican. La ganancia es el total por tu margen, menos el plan y las cuentas de Apple y Google.",
    source: "Ver la fuente",
    mobile: {
      label: "Ventas desde el celular",
      source: "Radar D2C de Tiendanube, octubre de 2026: 77,8 %.",
      href: "https://www.tiendanube.com/mx/radar-ecommerce-d2c/2026/octubre",
    },
    adoption: {
      label: "Clientes del celular que usan la app",
      source: "Un supuesto prudente de Saru Apps: 1 de cada 10 clientes del celular instala la app.",
      href: "",
    },
    multiplier: {
      label: "Cuánto más compran en la app",
      source: "Criteo midió que las apps convierten 3 veces más que la web móvil. Usamos 2.",
      href: "https://martech.org/apps-convert-better-for-retailers",
    },
    times: (n: string) => `${n} veces`,
    fees: "Apple cobra US$99 por año y Google US$25 una sola vez: unos US$10 por mes el primer año.",
    recommendation: "Te recomendamos el plan más completo con el que la app te devuelve al menos el doble de lo que cuesta. Puedes elegir otro.",
  },
  percent: (n: string) => `${n} %`,
};

const pt: typeof es = {
  label: "Calculadora de ROI",
  title: "Quanto o seu app",
  accent: "pode vender?",
  subtitle: "Coloque os números da sua loja: mostramos quanto o app soma, quanto custa e em quanto tempo ele se paga.",
  inputs: {
    sales: { label: "Vendas online por mês", hint: "O que a sua loja online vende em um mês, em dólares." },
    ticket: { label: "Ticket médio", hint: "O que um cliente gasta em média em cada compra." },
    margin: { label: "Margem de lucro", hint: "O que sobra de cada venda depois do custo do produto." },
    orders: (n: string) => `Cerca de ${n} pedidos por mês`,
  },
  results: {
    roi: "ROI esperado",
    extraSales: "Vendas extras por mês",
    extraOrders: "Pedidos extras por mês",
    net: "Lucro líquido por mês",
    payback: "Se paga em",
    days: (n: number) => (n === 1 ? "1 dia" : `${n} dias`),
    plan: "Plano",
    recommended: "recomendado",
    cost: (plan: string, price: string, fees: string, total: string) =>
      `Plano ${plan} ${price} + contas da Apple e do Google ${fees} = ${total} por mês`,
    notYet: "Com o seu volume atual, o app ainda não se paga sozinho.",
    breakEven: (sales: string) => `Ele começa a se pagar a partir de cerca de ${sales} em vendas online por mês.`,
    enterprise: "Com mais de 13.000 pedidos por mês, o Enterprise oferece limites sob medida.",
    note:
      "É uma estimativa com valores médios: o resultado real depende da sua loja e de como você usa o app. Esses números chegam quando 1 em cada 10 clientes do celular usa o app, o que costuma levar alguns meses.",
  },
  how: {
    title: "Como calculamos",
    formula:
      "Vendas extras = vendas online × parte vendida pelo celular × clientes do celular que usam o app × quanto compram a mais no app. Cada plano soma também o que as suas funções vendem: as campanhas de notificações até o seu limite; no Growth e no Scale, os produtos recomendados, a barra de frete grátis e o segundo lembrete de carrinho; e no Scale, as notificações segmentadas. Para essas funções usamos estudos públicos (Salesforce, Harvard, Omnisend, Klaviyo e Localytics), com valores mais baixos que os publicados. O lucro é o total vezes a sua margem, menos o plano e as contas da Apple e do Google.",
    source: "Ver a fonte",
    mobile: {
      label: "Vendas pelo celular",
      source: "Nuvemshop: o celular representa quase 80% das vendas das PMEs online.",
      href: "https://www.nuvemshop.com.br/blog/noticias/vendas-mobile/",
    },
    adoption: {
      label: "Clientes do celular que usam o app",
      source: "Uma suposição prudente da Saru Apps: 1 em cada 10 clientes do celular instala o app.",
      href: "",
    },
    multiplier: {
      label: "Quanto mais compram no app",
      source: "A Criteo mediu que os apps convertem 3 vezes mais que a web móvel. Usamos 2.",
      href: "https://martech.org/apps-convert-better-for-retailers",
    },
    times: (n: string) => `${n} vezes`,
    fees: "A Apple cobra US$99 por ano e o Google US$25 uma única vez: cerca de US$10 por mês no primeiro ano.",
    recommendation: "Recomendamos o plano mais completo com o qual o app devolve pelo menos o dobro do que custa. Você pode escolher outro.",
  },
  percent: (n: string) => `${n}%`,
};

export const roiContent: Record<Locale, typeof es> = { es, pt };
