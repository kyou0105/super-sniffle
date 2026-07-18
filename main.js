// メインプロセス
// アプリのウィンドウを作成し、index.html を読み込みます。

const { app, BrowserWindow, nativeTheme } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    minWidth: 360,
    minHeight: 300,
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#1e1e1e' : '#fafafa',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    title: 'メモ帳'
  });

  win.loadFile('index.html');

  // OSのテーマ変更に追従してウィンドウ背景色も切り替える
  nativeTheme.on('updated', () => {
    win.setBackgroundColor(nativeTheme.shouldUseDarkColors ? '#1e1e1e' : '#fafafa');
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    // macOSでDockアイコンクリック時にウィンドウがなければ再生成
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  // macOS以外はウィンドウが全部閉じたらアプリも終了
  if (process.platform !== 'darwin') app.quit();
});
