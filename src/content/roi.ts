import type { Locale } from "@/i18n/config";

/* ─── The model (all in US dollars, like the plans) ─── */

export type PlanKey = "starter" | "growth" | "scale";

/**
 * Monthly prices as on the pricing page. The order ranges follow each plan's campaign notification limit
 * (1.500 / 10.000 / 40.000) with the assumptions behind those limits: Starter fits stores up to ~500 orders a month.
 */
export const PLANS: { key: PlanKey; name: string; price: number; upToOrders: number }[] = [
  { key: "starter", name: "Starter", price: 49, upToOrders: 500 },
  { key: "growth", name: "Growth", price: 149, upToOrders: 3300 },
  { key: "scale", name: "Scale", price: 349, upToOrders: 13000 },
];

/** The merchant's own Apple (US$99 a year) and Google Play (US$25 once) accounts, per month over the first year */
export const STORE_FEES_PER_MONTH = (99 + 25) / 12;

/** An ROI worth recommending a plan for: the app returns at least twice its cost */
export const GOOD_ROI = 1;

/** Defaults the visitor can change under "Cómo lo calculamos"; the sources are in the texts below */
export const ASSUMPTIONS = { mobileShare: 0.78, adoption: 0.1, multiplier: 2 };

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
 * app. The profit is that times the margin, minus the plan and the store accounts.
 */
export function estimateRoi(i: RoiInputs) {
  const orders = i.ticket > 0 ? i.sales / i.ticket : 0;
  const uplift = i.mobileShare * i.adoption * Math.max(i.multiplier - 1, 0);
  const extraSales = i.sales * uplift;
  const grossProfit = extraSales * i.margin;
  const costOf = (p: (typeof PLANS)[number]) => p.price + STORE_FEES_PER_MONTH;
  // The most complete plan that still has a good ROI (the user's rule, Dec 26, 2026), never one smaller than the
  // store's volume needs; when none has a good ROI, the one its volume needs
  const fits = PLANS.findIndex((p) => orders <= p.upToOrders);
  const needed = fits === -1 ? PLANS.length - 1 : fits;
  const recommended =
    PLANS.slice(needed).reverse().find((p) => (grossProfit - costOf(p)) / costOf(p) >= GOOD_ROI) ?? PLANS[needed];
  const plan = PLANS.find((p) => p.key === i.plan) ?? recommended;
  const cost = costOf(plan);
  const net = grossProfit - cost;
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
    breakEvenSales: uplift * i.margin > 0 ? cost / (uplift * i.margin) : null,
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
      "Ventas extra = ventas online × parte que se vende desde el celular × clientes del celular que usan la app × lo que compran de más en la app. La ganancia es ese monto por tu margen, menos el plan y las cuentas de Apple y Google.",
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
      "Vendas extras = vendas online × parte vendida pelo celular × clientes do celular que usam o app × quanto compram a mais no app. O lucro é esse valor vezes a sua margem, menos o plano e as contas da Apple e do Google.",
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
