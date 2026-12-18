window.addEventListener('DOMContentLoaded', function () {
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    tg.setHeaderColor('#0B0F19');

    if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
      const user = tg.initDataUnsafe.user;
      document.getElementById('user-badge').innerText = user.username
        ? '@' + user.username
        : user.first_name;
      document.getElementById('ref-link').innerText =
        'https://t.me' + user.id;
    }
  }
});

let selectedPrice = 660;
let selectedTitle = '3 Месяца';

function switchTab(tabName) {
  ['home', 'plans', 'bonus', 'help'].forEach(function (t) {
    document.getElementById('tab-' + t).classList.add('hidden');
    document.getElementById('nav-' + t).classList.remove('active');
  });
  document.getElementById('tab-' + tabName).classList.remove('hidden');
  document.getElementById('nav-' + tabName).classList.add('active');
}

function selectPlan(el, price, title) {
  selectedPrice = price;
  selectedTitle = title;

  document.querySelectorAll('.plan-card').forEach(function (card) {
    card.classList.remove('plan-active');
    card.classList.add('glass-card');
    card.querySelector('.radio-dot').className = 'radio-dot';
  });

  el.classList.remove('glass-card');
  el.classList.add('plan-active');
  el.querySelector('.radio-dot').className = 'radio-dot radio-active';
  document.getElementById('pay-btn').innerText = 'Оплатить • ' + price + ' ₽';
}

function connectHapp() {
  const subUrl = 'https://example.com';
  window.location.href = 'happ://add/' + subUrl;
}

function payNow() {
  const tg = window.Telegram && window.Telegram.WebApp;
  const msg = 'Переход к оплате тарифа «' + selectedTitle + '» на сумму ' + selectedPrice + ' ₽';
  if (tg && tg.showAlert) {
    tg.showAlert(msg);
  } else {
    alert(msg);
  }
}

function copyRef() {
  const text = document.getElementById('ref-link').innerText.trim();
  navigator.clipboard.writeText(text);
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg && tg.showAlert) {
    tg.showAlert('Реферальная ссылка скопирована!');
  } else {
    alert('Реферальная ссылка скопирована!');
  }
}

function openSupport() {
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg && tg.openTelegramLink) {
    tg.openTelegramLink('https://t.me');
  } else {
    alert('Открытие чата поддержки...');
  }
}
