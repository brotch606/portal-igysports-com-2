'use strict';

(function() {
  // Configuration data
  const CONFIG = Object.freeze({
    portalUrl: 'https://portal-igysports.com',
    brandName: '爱游戏体育',
    storageKey: 'siteHelperHintShown'
  });

  // Sample card dataset (simulated)
  const sampleCards = [
    { id: 1, category: '赛事', title: '每日竞猜' },
    { id: 2, category: '优惠', title: '新人礼包' },
    { id: 3, category: '直播', title: '精彩回放' }
  ];

  // Badge keywords for display
  const keywordBadges = [
    '爱游戏体育', '体育赛事', '实时比分', '竞猜预测',
    'VIP服务', '安全可靠', '极速体验', '多元玩法'
  ];

  // ----- Helper functions -----
  function createElement(tag, className, innerHTML) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (innerHTML) el.innerHTML = innerHTML;
    return el;
  }

  function generateCardHTML(card) {
    return `<div class="sh-card-item" data-card-id="${card.id}">
      <span class="sh-card-category">${escapeHTML(card.category)}</span>
      <h4 class="sh-card-title">${escapeHTML(card.title)}</h4>
    </div>`;
  }

  function generateBadgeHTML(keyword) {
    return `<span class="sh-badge">${escapeHTML(keyword)}</span>`;
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // ----- Main UI builder -----
  function buildHintCard() {
    const container = createElement('div', 'site-helper-overlay');
    container.setAttribute('role', 'dialog');
    container.setAttribute('aria-label', '站点提示');

    const card = createElement('div', 'site-helper-card');

    // Title
    const title = createElement('h2', 'sh-title', '欢迎来到 <strong>' + escapeHTML(CONFIG.brandName) + '</strong>');
    card.appendChild(title);

    // Access info
    const accessInfo = createElement('p', 'sh-access-info', '官方入口：<a href="' + escapeHTML(CONFIG.portalUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHTML(CONFIG.portalUrl) + '</a>');
    card.appendChild(accessInfo);

    // Cards section
    const cardsSection = createElement('div', 'sh-cards-wrapper');
    sampleCards.forEach(function(c) {
      cardsSection.innerHTML += generateCardHTML(c);
    });
    card.appendChild(cardsSection);

    // Badges section
    const badgesSection = createElement('div', 'sh-badges-wrapper');
    keywordBadges.forEach(function(kw) {
      badgesSection.innerHTML += generateBadgeHTML(kw);
    });
    card.appendChild(badgesSection);

    // Dismiss button
    const dismissBtn = createElement('button', 'sh-dismiss-btn', '我知道了');
    dismissBtn.addEventListener('click', function() {
      container.style.display = 'none';
      try {
        localStorage.setItem(CONFIG.storageKey, 'true');
      } catch (e) {
        // Storage not available
      }
    });
    card.appendChild(dismissBtn);

    container.appendChild(card);
    document.body.appendChild(container);
  }

  // ----- Initialization -----
  function init() {
    // Check if already dismissed
    try {
      if (localStorage.getItem(CONFIG.storageKey) === 'true') {
        return;
      }
    } catch (e) {
      // Storage not available, continue
    }

    // Wait for DOM ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', buildHintCard);
    } else {
      buildHintCard();
    }
  }

  init();
})();