// WinFS F11 Bridge - content script
// ユーザースクリプト（ページ側）からのカスタムイベントを受けて、
// background (service worker) にウィンドウ状態の切り替えを依頼する。
(function () {
  'use strict';

  function mark() {
    document.documentElement.setAttribute('data-tm-winfs-ext', '1');
  }

  mark();
  window.addEventListener('tm-winfs-ping', mark);

  window.addEventListener('tm-winfs-f11-enter', function () {
    chrome.runtime.sendMessage({ type: 'winfs-f11', action: 'enter' });
  });

  window.addEventListener('tm-winfs-f11-exit', function () {
    chrome.runtime.sendMessage({ type: 'winfs-f11', action: 'exit' });
  });
})();
