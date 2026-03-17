/** 制限解除時刻のデフォルト値 */
const DEFAULT_END_HOUR = 16;

/**
 * Shortsタブを閉じるべきか判定
 * @param {number} currentHour 現在の時
 * @param {number} endHour 制限解除時刻
 * @param {boolean} alwaysBlock 常にブロックするか
 */
const shouldCloseShorts = (currentHour, endHour, alwaysBlock) => {
  if (alwaysBlock) return true;
  return currentHour < endHour;
};

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!changeInfo.url || !changeInfo.url.includes("youtube.com/shorts/")) return;

  chrome.storage.sync.get({ endHour: DEFAULT_END_HOUR, alwaysBlock: false }, (items) => {
    const now = new Date();
    const currentHour = now.getHours();

    if (shouldCloseShorts(currentHour, items.endHour, items.alwaysBlock)) {
      console.log("Shutting out YouTube Shorts (Time-restricted):", changeInfo.url);
      chrome.tabs.remove(tabId);
    }
  });
});
