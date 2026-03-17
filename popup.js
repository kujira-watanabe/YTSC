/** 制限解除時刻のデフォルト値（16時） */
const DEFAULT_END_HOUR = 16;

/** 時刻選択肢の生成 */
const endHourSelect = document.getElementById('endHour');
for (let h = 0; h <= 23; h++) {
  const opt = document.createElement('option');
  opt.value = h;
  opt.textContent = `${h.toString().padStart(2, '0')}:00`;
  endHourSelect.appendChild(opt);
}

const alwaysBlockCheck = document.getElementById('alwaysBlock');
const saveBtn = document.getElementById('saveBtn');
const statusEl = document.getElementById('status');

/** 保存された設定を読み込んで表示 */
chrome.storage.sync.get({ endHour: DEFAULT_END_HOUR, alwaysBlock: false }, (items) => {
  endHourSelect.value = items.endHour;
  alwaysBlockCheck.checked = items.alwaysBlock;
  endHourSelect.disabled = items.alwaysBlock;
});

alwaysBlockCheck.addEventListener('change', () => {
  endHourSelect.disabled = alwaysBlockCheck.checked;
});

/** 保存ボタン */
saveBtn.addEventListener('click', async () => {
  saveBtn.disabled = true;
  statusEl.textContent = '保存中...';

  const endHour = parseInt(endHourSelect.value, 10);
  const alwaysBlock = alwaysBlockCheck.checked;

  await chrome.storage.sync.set({ endHour, alwaysBlock });

  statusEl.textContent = '保存しました';
  saveBtn.disabled = false;

  setTimeout(() => {
    statusEl.textContent = '';
  }, 2000);
});
