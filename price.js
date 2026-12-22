// حساب الطلب — لوحده عشان check.mjs يختبره من غير متصفح.
globalThis.priceOrder = function (b, { items, preset, size, option }) {
  const p = b.presets.find(x => x.id === preset);
  const opt = b.options?.find(x => x.id === option);
  const lines = [...items].map(id => {
    const it = b.items.find(x => x.id === id);
    return { item: it, price: p?.items.includes(id) ? 0 : it.price || 0 };
  });
  const base = items.size || p ? (p || b.base).price[size] : 0;
  const extra = base ? opt?.add || 0 : 0;
  return { preset: p, option: opt, lines, base, extra, total: base + extra + lines.reduce((s, l) => s + l.price, 0) };
};
