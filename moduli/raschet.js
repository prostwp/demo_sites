// Расчёт городка из блок-контейнеров. Все цены условные, меняются на странице. Проверка: node proverka.mjs
export const TIPY = {
  live: { n: 'Жилой', many: ['жилой', 'жилых', 'жилых'], c: '#1f5fbf' },
  chg: { n: 'Бытовка-раздевалка', many: ['бытовка', 'бытовки', 'бытовок'], c: '#1f5fbf' },
  san: { n: 'Санитарный', many: ['санитарный', 'санитарных', 'санитарных'], c: '#0f8f6b' },
  eat: { n: 'Кухня-столовая', many: ['столовая', 'столовые', 'столовых'], c: '#d99a00' },
  desk: { n: 'Штаб', many: ['штаб', 'штаба', 'штабов'], c: '#7d4a94' }
};
export const REGIONY = [['Москва и область', 50], ['Санкт-Петербург', 710], ['Казань', 820], ['Краснодар', 1350], ['Екатеринбург', 1800], ['Тюмень', 2100], ['Сургут', 2900], ['Новосибирск', 3400], ['Красноярск', 4100], ['Иркутск', 5200]];
export const CENY = {
  buy: { live: 290000, chg: 260000, san: 520000, eat: 380000, desk: 340000 },
  rent: 4, // аренда в месяц, % от цены модуля
  km: 90, min: 15000, // ₽ за км и минимум за рейс, в машине два модуля
  mont: 15000, dem: 10000, // за модуль
  back: 70, fall: 1.5, // выкуп: сколько % возвращаем сразу и на сколько меньше за каждый месяц
  per: { live: { live: 4, san: 15, eat: 25, desk: 50 }, chg: { chg: 8, san: 20, eat: 20, desk: 50 } } // человек на модуль
};
export function sostav(mode, people, c = CENY) { return Object.entries(c.per[mode]).map(([t, k]) => [t, Math.ceil(people / k)]); }
export function schet(mode, people, m, km, c = CENY) {
  const s = sostav(mode, people, c), N = s.reduce((a, [, n]) => a + n, 0), price = s.reduce((a, [t, n]) => a + n * c.buy[t], 0);
  const cars = Math.ceil(N / 2), road = cars * Math.max(c.min, km * c.km), mont = N * c.mont, dem = N * c.dem, share = Math.max(0, c.back - c.fall * m) / 100, rent = price * c.rent / 100 * m, ret = price * share;
  const v = { buy: { mod: price, road, mont, off: 0, ret: 0 }, rent: { mod: rent, road, mont, off: road + dem, ret: 0 }, back: { mod: price, road, mont, off: road + dem, ret: -ret } };
  for (const k in v) v[k].sum = v[k].mod + v[k].road + v[k].mont + v[k].off + v[k].ret;
  const best = Object.keys(v).reduce((a, b) => v[b].sum < v[a].sum ? b : a);
  return { s, N, cars, share, v, best };
}
// какой вариант выгоднее по месяцам: [[с какого месяца, вариант], …]
export function smeny(mode, people, km, max = 48, c = CENY) { const o = []; for (let m = 1; m <= max; m++) { const b = schet(mode, people, m, km, c).best; if (!o.length || o.at(-1)[1] !== b) o.push([m, b]); } return o; }
