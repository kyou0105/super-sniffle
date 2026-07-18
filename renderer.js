// renderer.js
// 画面上のテキストエリアの入力を監視し、localStorageへ自動保存します。

const editor = document.getElementById('editor');
const saveDot = document.getElementById('saveDot');
const saveText = document.getElementById('saveText');
const charCount = document.getElementById('charCount');
const lastSaved = document.getElementById('lastSaved');
const clearBtn = document.getElementById('clearBtn');

const STORAGE_KEY = 'simple-memo-content';
let saveTimeout = null;
let dotTimeout = null;

function formatTime(date) {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  const s = String(date.getSeconds()).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function updateCharCount() {
  charCount.textContent = `${editor.value.length} 文字`;
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, editor.value);
    const now = new Date();
    lastSaved.textContent = `最終保存: ${formatTime(now)}`;
    saveText.textContent = '保存済み';

    saveDot.classList.add('show');
    clearTimeout(dotTimeout);
    dotTimeout = setTimeout(() => saveDot.classList.remove('show'), 600);
  } catch (e) {
    saveText.textContent = '保存エラー';
    console.error('localStorage への保存に失敗しました:', e);
  }
}

function load() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved !== null) {
    editor.value = saved;
    updateCharCount();
    lastSaved.textContent = `最終保存: ${formatTime(new Date())}`;
  }
}

editor.addEventListener('input', () => {
  updateCharCount();
  saveText.textContent = '入力中…';
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(save, 400); // 400ms のデバウンス保存
});

clearBtn.addEventListener('click', () => {
  if (confirm('本当にすべての内容を削除しますか？この操作は取り消せません。')) {
    editor.value = '';
    updateCharCount();
    save();
    editor.focus();
  }
});

window.addEventListener('beforeunload', save);

load();
editor.focus();
