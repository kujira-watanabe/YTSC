/** 制限解除時刻のデフォルト値 */
const DEFAULT_END_HOUR = 16;

/** 現在の設定（ストレージから読み込み） */
let settings = { endHour: DEFAULT_END_HOUR, alwaysBlock: false };

/** 現在のMutationObserver参照（制限時間外は disconnect するため） */
let observer = null;

/** 設定をストレージから読み込む */
const loadSettings = () => {
  return new Promise((resolve) => {
    chrome.storage.sync.get({ endHour: DEFAULT_END_HOUR, alwaysBlock: false }, (items) => {
      settings = items;
      resolve(items);
    });
  });
};

/** 制限時間内かどうか */
const isRestrictedTime = () => {
  if (settings.alwaysBlock) return true;
  const now = new Date();
  return now.getHours() < settings.endHour;
};

/** YouTubeの「ショート / Shorts」を徹底的に隠す */
const hideShorts = () => {
  if (!isRestrictedTime()) return;

  // 1. ホーム画面のShorts棚
  document.querySelectorAll('ytd-rich-section-renderer').forEach(section => {
    const text = section.textContent || "";
    if (text.includes("ショート") || text.includes("Shorts")) {
      const header = section.querySelector('#rich-shelf-header, #title, #title-text');
      if (header && (header.innerText.includes("ショート") || header.innerText.includes("Shorts"))) {
        section.style.display = 'none';
      }
    }
  });

  // 2. サイドバーのShorts項目
  document.querySelectorAll('ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer').forEach(item => {
    const link = item.querySelector('a');
    if (link) {
      const href = link.getAttribute('href') || "";
      const title = link.getAttribute('title') || item.innerText || "";
      if (href === '/shorts/' || title.includes("ショート") || title.includes("Shorts")) {
        item.style.display = 'none';
      }
    }
  });

  // 3. 検索結果やおすすめ、チャンネルページの動画リスト
  const videoSelectors = [
    'ytd-video-renderer',
    'ytd-grid-video-renderer',
    'ytd-compact-video-renderer',
    'ytd-rich-item-renderer',
    'ytd-reel-item-renderer'
  ];

  videoSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(item => {
      if (item.querySelector('a[href*="/shorts/"]')) {
        item.style.display = 'none';
      }
    });
  });

  // 4. reels (棚の中の個別アイテム)
  document.querySelectorAll('ytd-reel-shelf-renderer').forEach(shelf => {
    shelf.style.display = 'none';
  });
};

/** 制限時間内のときのみObserverを開始、制限時間外なら停止 */
const updateObserverState = () => {
  if (!document.body) return;

  if (isRestrictedTime()) {
    if (!observer) {
      observer = new MutationObserver(hideShorts);
      observer.observe(document.body, { childList: true, subtree: true });
      hideShorts();
    }
  } else {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }
};

/** 初期化と設定変更の監視 */
const startObserving = async () => {
  await loadSettings();
  updateObserverState();

  if (!document.body) {
    setTimeout(startObserving, 100);
    return;
  }

  // 設定変更時：再読み込みしてObserverの起動/停止を切り替え
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'sync' && (changes.endHour || changes.alwaysBlock)) {
      loadSettings().then(updateObserverState);
    }
  });
};

startObserving();

window.addEventListener('yt-navigate-finish', () => {
  if (isRestrictedTime()) hideShorts();
});
window.addEventListener('load', () => {
  if (isRestrictedTime()) hideShorts();
});
