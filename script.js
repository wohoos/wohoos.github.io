// ===== 主题切换：皮卡丘黄 ⇄ 哆啦A梦蓝 =====
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeBtn');
  var saved = localStorage.getItem('mysite-theme');
  if (saved === 'blue') root.setAttribute('data-theme', 'blue');

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'blue' ? 'yellow' : 'blue';
      root.setAttribute('data-theme', next);
      localStorage.setItem('mysite-theme', next);
      say('pika', next === 'blue' ? '哆啦A梦，交给你啦！🔔' : '换我上场！⚡');
    });
  }
})();

// ===== 点一点皮卡丘 / 哆啦A梦，冒个对话气泡 =====
var bubbleTimer = null;
function say(who, text) {
  var bubble = document.getElementById('bubble');
  var el = document.getElementById(who);
  if (!bubble) return;

  bubble.textContent = text;
  bubble.classList.add('show');

  if (el) {
    el.classList.remove('wiggle');
    void el.getBoundingClientRect(); // 重新触发动画
    el.classList.add('wiggle');
  }

  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(function () {
    bubble.classList.remove('show');
  }, 1800);
}
