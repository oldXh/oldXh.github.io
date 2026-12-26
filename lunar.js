// 首页和黄历共用上海民用日期，生肖在农历正月初一换年。
function shanghaiLunarDate(date) {
  // 部分 ICU 版本把 2027 年正月初一推迟一天。该月从 2 月 6 日到 3 月 7 日。
  // https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2027.pdf
  const firstDay = Date.parse('2027-02-06T00:00:00+08:00');
  const day = Math.floor((date.getTime() - firstDay) / 86400000) + 1;
  if (day >= 1 && day <= 30) return { year: 2027, label: '农历 正月' + day };

  const calendar = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: 'long', day: 'numeric'
  });
  if (calendar.resolvedOptions().calendar !== 'chinese') return null;
  const parts = Object.fromEntries(calendar.formatToParts(date).map(p => [p.type, p.value]));
  const year = Number(parts.relatedYear || parts.year);
  if (!Number.isInteger(year) || !parts.month || !parts.day) return null;
  return { year, label: '农历 ' + parts.month + parts.day };
}
