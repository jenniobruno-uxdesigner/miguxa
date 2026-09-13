export const brl = (n: number) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** 3x sem juros a partir de R$ 90; abaixo disso, 2x */
export const installments = (n: number) => {
  const x = n >= 90 ? 3 : n >= 40 ? 2 : 1;
  return x > 1 ? `ou ${x}x de ${brl(n / x)} sem juros` : '';
};

export const pix = (n: number) => n * 0.95;

export const FREE_SHIPPING = 199;
export const COUPONS: Record<string, { pct: number; label: string }> = {
  XOXO10: { pct: 10, label: '10% do MSN' },
};

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
