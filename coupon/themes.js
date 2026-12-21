(() => {
  const campaigns = new Map([
    ['FYRA-XMAS-2026', 'christmas']
  ]);
  const themes = {
    christmas: {
      artwork: '/coupon/christmas.svg',
      en: ['Merry Christmas', 'from Fyra', 'Claim your gift by December 31, 2026 (Singapore time). Limited to 50 accounts.', 'free AI credits'],
      'zh-Hans': ['圣诞快乐', 'Fyra 送你一份好礼', '请于 2026 年 12 月 31 日（新加坡时间）结束前领取，限前 50 个账户。', '次免费 AI 会话'],
      'zh-Hant': ['聖誕快樂', 'Fyra 送你一份好禮', '請於 2026 年 12 月 31 日（新加坡時間）結束前領取，限前 50 個帳戶。', '次免費 AI 使用額度']
    }
  };
  const theme = campaigns.get(new URLSearchParams(location.search).get('code')?.toUpperCase());
  if (!theme) return;
  const hero = document.querySelector('.promo-hero');
  const data = themes[theme];
  const [title, accent, details, label] = data[document.documentElement.lang] || data.en;
  hero.classList.add(theme);
  hero.after(hero.parentElement.querySelector('.cta-wrap'));
  const art = new Image();
  art.alt = '';
  art.src = data.artwork;
  hero.prepend(art);
  const em = document.createElement('em');
  em.textContent = accent;
  hero.querySelector('h1').replaceChildren(title, document.createElement('br'), em);
  hero.querySelector('.hero-sub').textContent = details;
  document.getElementById('promo-count-inline').nextSibling.textContent = '\u00a0' + label;
})();
