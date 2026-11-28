"use strict";

// index.htmlのapp.js/style.css読み込み時の?v=番号と合わせて手動更新する
// (実際にこのapp.jsが読み込まれて実行された、という一番確実な証拠になる)
const APP_VERSION = 72;

// 新しい版が届いても、撮影中・写真選び中・入力中など使っている途中には読み込み直さない
// （読み込み直しで撮影した写真や入力中の内容が失われるのを防ぐ）。
// ホームを表示していて何もしていない時にだけ切り替える。初めて開いた時（前の版が無い時）は読み込み直さない
let swUpdateReady = false;
let swUpdateToasted = false;
function maybeApplyUpdate() {
  if (!swUpdateReady) return;
  const idle =
    document.visibilityState === "visible" &&
    loadingView.hidden &&
    !homeView.hidden &&
    photoProcessingOverlay.hidden &&
    sendOverlay.hidden &&
    photoChoiceSheet.hidden &&
    lightbox.hidden &&
    !hasPendingShot();
  if (idle) {
    swUpdateReady = false;
    location.reload();
  } else if (!swUpdateToasted) {
    swUpdateToasted = true;
    showSavedToast("新しい版が届きました。ホームに戻ると切り替わります");
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") maybeApplyUpdate();
});

if ("serviceWorker" in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) return;
    swUpdateReady = true;
    setTimeout(maybeApplyUpdate, 300);
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}

/* ---------- アイコン ---------- */

function strokeIcon(paths, size = 20, width = 2.2) {
  return (
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" ` +
    `stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}">` +
    paths +
    "</svg>"
  );
}

function fillIcon(paths, size = 20) {
  return `<svg viewBox="0 0 24 24" fill="currentColor" width="${size}" height="${size}">${paths}</svg>`;
}

const CAMERA_ICON_PATHS =
  '<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/>' +
  '<circle cx="12" cy="13" r="3.5"/>';
const CAMERA_ICON_SVG = strokeIcon(CAMERA_ICON_PATHS, 19);
const CAMERA_ICON_SVG_SMALL = strokeIcon(CAMERA_ICON_PATHS, 13, 2);

const GEAR_ICON_SVG = strokeIcon(
  '<circle cx="12" cy="12" r="3"/>' +
    '<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  19
);

const CALENDAR_ICON_SVG = strokeIcon(
  '<rect x="2.5" y="5" width="19" height="16" rx="2"/>' +
    '<line x1="16" y1="2.5" x2="16" y2="6.5"/>' +
    '<line x1="8" y1="2.5" x2="8" y2="6.5"/>' +
    '<line x1="2.5" y1="10" x2="21.5" y2="10"/>',
  19
);

const ROAD_ICON_SVG = fillIcon(
  '<path fill-rule="evenodd" d="M5 21 19 21 14 3 10 3Z ' +
    'M11.3 6h1.4v3h-1.4Z M11.1 10.3h1.8v3h-1.8Z M10.8 15.3h2.4v3.2h-2.4Z"/>',
  19
);

const LIST_ICON_SVG = strokeIcon(
  '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/>' +
    '<polyline points="14 3 14 8 19 8"/>' +
    '<line x1="8.5" y1="13" x2="15.5" y2="13"/>' +
    '<line x1="8.5" y1="17" x2="15.5" y2="17"/>',
  19
);

const SEND_ICON_SVG = strokeIcon(
  '<line x1="21" y1="3" x2="10.5" y2="13.5"/>' + '<polygon points="21 3 14 21 10.5 13.5 3 10 21 3"/>',
  19
);

const PLAY_ICON_SVG = fillIcon('<polygon points="6,4 20,12 6,20"/>', 19);

const HOME_ICON_SVG = strokeIcon(
  '<path d="M3 11.5 12 4l9 7.5"/>' +
    '<path d="M5.5 10v9a1 1 0 0 0 1 1H9.5a1 1 0 0 0 1-1v-4h3v4a1 1 0 0 0 1 1H17.5a1 1 0 0 0 1-1v-9"/>',
  19
);

const OPTIONS_ICON_SVG = strokeIcon(
  '<path d="M4 6h11"/><circle cx="17.5" cy="6" r="2"/>' +
    '<path d="M20 12H9"/><circle cx="6.5" cy="12" r="2"/>' +
    '<path d="M4 18h11"/><circle cx="17.5" cy="18" r="2"/>',
  19
);

const OTHER_ICON_SVG = strokeIcon(
  '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  19
);

const SUN_ICON_SVG = strokeIcon(
  '<circle cx="12" cy="12" r="4"/>' +
    '<line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/>' +
    '<line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/>' +
    '<line x1="4.6" y1="4.6" x2="6.3" y2="6.3"/><line x1="17.7" y1="17.7" x2="19.4" y2="19.4"/>' +
    '<line x1="4.6" y1="19.4" x2="6.3" y2="17.7"/><line x1="17.7" y1="6.3" x2="19.4" y2="4.6"/>',
  19
);

const MOON_ICON_SVG = strokeIcon(
  '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  19
);

const GAUGE_ICON_SVG = strokeIcon(
  '<path d="M4 16a8 8 0 0 1 16 0"/><line x1="12" y1="16" x2="15.3" y2="11.7"/>' +
    '<circle cx="12" cy="16" r="1.3" fill="currentColor" stroke="none"/>',
  20
);

const PAUSE_ICON_SVG = fillIcon(
  '<rect x="7" y="5" width="3.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="3.2" height="14" rx="1.2"/>',
  20
);

const CLOCK_ICON_SVG = strokeIcon(
  '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5l3.5 2"/>',
  19
);

const BACK_ICON_SVG = strokeIcon('<polyline points="15 6 9 12 15 18"/>', 19);

const COPY_ICON_SVG = strokeIcon(
  '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  15
);

const BELL_ICON_SVG = strokeIcon(
  '<path d="M6 8a6 6 0 0 1 12 0c0 4 1.5 5.5 1.5 5.5h-15S6 12 6 8Z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
  16
);

const BACKUP_EXPORT_ICON_SVG = strokeIcon(
  '<path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/><path d="M12 3v11"/><polyline points="7 10 12 15 17 10"/>',
  17
);

const BACKUP_IMPORT_ICON_SVG = strokeIcon(
  '<path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/><path d="M12 14V3"/><polyline points="7 8 12 3 17 8"/>',
  17
);

const GALLERY_ICON_SVG = strokeIcon(
  '<rect x="7" y="7" width="14" height="14" rx="2"/>' +
    '<path d="M7 11H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-3"/>' +
    '<circle cx="15" cy="11.5" r="1.3" fill="currentColor" stroke="none"/>' +
    '<path d="M10 21l3.5-3.5 2 2L20 15"/>',
  18
);

const MAP_PIN_ICON_SVG = strokeIcon(
  '<path d="M12 21s-7-6.5-7-11.5A7 7 0 0 1 19 9.5C19 14.5 12 21 12 21z"/>' + '<circle cx="12" cy="9.5" r="2.3"/>',
  18
);

const BOOK_ICON_SVG = strokeIcon(
  '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/>' + '<path d="M4 5.5v15"/>',
  18
);

const HELP_ICON_SVG = strokeIcon(
  '<circle cx="12" cy="12" r="9"/>' +
    '<path d="M9.5 9a2.5 2.5 0 0 1 4.8 1c0 1.5-2.3 1.8-2.3 3.5"/>' +
    '<circle cx="12" cy="17" r="0.6" fill="currentColor" stroke="none"/>',
  18
);

const LINK_ICON_SVG = strokeIcon(
  '<path d="M9.5 14.5 14.5 9.5"/>' +
    '<path d="M11 7.5 12.6 5.9a3.5 3.5 0 0 1 5 5L16 12.5"/>' +
    '<path d="M13 16.5 11.4 18.1a3.5 3.5 0 0 1-5-5L8 11.5"/>',
  18
);

/* ---------- お知らせ ---------- */
// 新しい項目を配列の先頭に追加していく(新しい順)
const ANNOUNCEMENTS = [
  { date: "2026-11-28", type: "fix", text: "バグ点検の指摘を修正しました（会社のメールで設定した人の名前の扱いを厳しくした、前から記録している端末は確認画面で止めない、記録を戻すときに中抜けだけの日を上書きしない ほか）" },
  { date: "2026-11-28", type: "feature", text: "初めて開いたときは、会社のメールで確認する画面だけが出るようにしました（確認が済むと、いつもの画面になります）。今お使いの方は、そのまま使えます" },
  { date: "2026-11-28", type: "feature", text: "スプレッドシート送信を、会社のメールで設定できるようにしました（その他 → スプレッドシート送信 → 会社のメールで設定する）。届いた確認番号を入れるだけで、設定リンクは要りません。機種変更やアプリを消したあとも、同じ手順で設定し直して「送ってある記録をアプリに戻す」で記録を戻せます。今の設定のままでも送れます" },
  { date: "2026-11-18", type: "fix", text: "バグ点検の指摘を修正しました（乗らなかった日に写真の読み取り結果が入ることがある・日付が分からなかった写真を続けて入れると二重になったり抜けたりする・乗らなかったの確認が空の日にも出る・読み取り結果がカレンダーにすぐ出ない ほか）" },
  { date: "2026-11-18", type: "fix", text: "オプション・その他の画面で、「基本設定」「データ管理」などの見出しを大きくし、まとまりごとに枠で囲んで見分けやすくしました" },
  { date: "2026-11-18", type: "feature", text: "ホームに「カレンダーでまとめて入力」を追加しました。期間を1画面で見て空いている日を埋められます。カメラで撮っておいたメーターの写真をまとめて選ぶと、撮った日時で日付に振り分けます（早い写真＝開始、遅い写真＝終了）。乗らなかった日は1タップで埋められます" },
  { date: "2026-11-15", type: "fix", text: "自動バックアップでは、あなた専用のスプレッドシートを書き換えないようにしました（先月分を送って印刷する前に、内容が今月の途中に変わらないように）。専用シートは「送信」ボタンで送ったときだけ変わります" },
  { date: "2026-10-25", type: "feature", text: "使い方ガイドに「月次送信の手順」（はじめの準備・毎月やること・困ったとき）を追加しました。その他 → スプレッドシート送信の「月次送信の手順を見る」からも開けます" },
  { date: "2026-10-25", type: "feature", text: "お知らせ一覧を「新機能」「修正」「すべて」のタブで切り替えられるようにしました（前回選んだタブを覚えます）" },
  { date: "2026-10-25", type: "fix", text: "バグ点検の指摘を修正しました（写真を消した直後に前の写真の数字が入ることがある・読み取りを切った状態で撮り直すと前の写真の数字が入る・前回の終了写真が二重に送られることがある）" },
  { date: "2026-10-25", type: "fix", text: "写真を削除したときや「前回の終了写真を使う」に差し替えたときは、前の写真の読み取りを取り消すようにしました（消した写真の数字が後から入らないように）" },
  { date: "2026-10-25", type: "fix", text: "写真の読み取り結果を、アプリを長く閉じていても受け取れるようにしました（3時間で諦めていたのを24時間に。期限が過ぎても一度は結果を見に行きます）" },
  { date: "2026-10-25", type: "fix", text: "バグ点検の指摘を修正しました（写真を続けて撮ると読み取りが抜けることがある・撮り直し前の写真の数字が入ることがある・前回の終了距離が写真の読み違いで置き換わる・自動バックアップが「送信済み」扱いになる・圏外で撮った写真が翌日送られない）" },
  { date: "2026-10-25", type: "fix", text: "写真から入った数字の案内は、「確認した」を押すか自分で打ち替えるまで残り、欄を空にすると消えるようにしました" },
  { date: "2026-10-25", type: "feature", text: "写真の読み取りで、写真の下に「送信中 → 送信済み・受け取り中 → 受け取りました」と進み具合が出るようにしました" },
  { date: "2026-10-25", type: "fix", text: "「前回の終了写真を使う」で入れた開始写真は、同じ写真が2枚届かないよう送らないようにしました" },
  { date: "2026-10-25", type: "fix", text: "写真の読み取りで「送るデータが大きすぎます」になるのを直しました。写真を撮ってすぐアプリを閉じても、次に開いたときに送られるようにしました" },
  { date: "2026-10-25", type: "feature", text: "オプションに「定休日」を追加しました。選んだ曜日は、記録を開いても前回の終了距離が開始距離に自動で入りません" },
  { date: "2026-10-25", type: "fix", text: "写真の読み取りで、電波が弱いと「写真を送れませんでした」になりやすかったのを直しました（待ち時間を延ばし、1回やり直すようにしました）" },
  { date: "2026-10-25", type: "feature", text: "設定に「写真から数字を読み取る（試験中）」を追加しました。有効にすると、メーター写真を撮ったあと数分で、読み取れた数字が始針・終針の欄に入ります（必ず写真と見比べてください）" },
  { date: "2026-10-25", type: "feature", text: "スプレッドシートへ送ったあと、その期間のメーター写真も裏で送るようにしました（写真から数字を読み取る仕組みの準備です。操作は変わりません）" },
  { date: "2026-10-23", type: "feature", text: "ホームの「今月分を送信」で、先月分がまだ送られていないときは「先月分・今月分のどちらを送るか」を聞くようにしました（20日を過ぎても先月分を送れます）" },
  { date: "2026-10-23", type: "feature", text: "スプレッドシートへ送るとき、送信中の画面と結果（送れた件数・専用シートを開くボタン）を表示するようにしました" },
  { date: "2026-10-22", type: "feature", text: "スプレッドシート送信を設定している端末では、「送信」ボタンで共有シート（Box）を出さず、そのままスプレッドシートへ送るようにしました。Box用は設定の「Box用ファイルを共有（予備）」から" },
  { date: "2026-10-16", type: "feature", text: "ホーム画面の「今月の走行距離」の下に、前月の合計を表示しました" },
  { date: "2026-10-16", type: "fix", text: "スプレッドシート送信で、送る期間を選べるようにしました（締めの直後に、前の期間の分を送れます）" },
  { date: "2026-10-07", type: "fix", text: "バグ点検の指摘を修正しました（写真の「あり」表示が消える可能性、保存に失敗したときの画面の動き、撮影の取り消し後の誤った案内など）" },
  { date: "2026-10-07", type: "feature", text: "スプレッドシートへ送ると、あなた専用のシートができます。内容を確認して、そこからPDFにして印刷できます（その他設定でメールアドレスを入れてください）" },
  { date: "2026-10-06", type: "fix", text: "ホーム画面に追加したアプリでも、設定リンクを貼り付けて送信の設定を入れられるようにしました" },
  { date: "2026-10-06", type: "feature", text: "その他設定に「スプレッドシート送信（試験中）」を追加しました。Boxへの送信は今まで通り使えます" },
  { date: "2026-10-04", type: "feature", text: "画面の色味を、あたたかいクリーム色と深い緑に変えました（ダークモードは緑がかった黒）" },
  { date: "2026-10-04", type: "feature", text: "その他設定に「写真の点検」を追加しました。「？」で見えない写真を数えて、消して撮り直せます" },
  { date: "2026-10-04", type: "fix", text: "写真が「？」になる・アプリが固まる・撮影中に落ちる不具合の対策をしました（写真の保存方法の変更、更新時に使用中は読み込み直さない、撮影中に落ちた時のお知らせ）" },
  { date: "2026-09-30", type: "feature", text: "その他設定からアプリのURLをコピー・共有できるようにしました" },
  { date: "2026-09-25", type: "fix", text: "写真の処理中に画面を閉じると記録が消えたり写真が壊れて表示されたりする不具合を修正しました" },
  { date: "2026-09-21", type: "fix", text: "前回の記録を長期間の休み明けでも確実に探せるよう、開始距離の引き継ぎ処理を改善しました" },
  { date: "2026-09-21", type: "feature", text: "使い方ガイドに実際の画面のスクリーンショットを追加しました" },
  { date: "2026-09-21", type: "feature", text: "ホーム画面右上からも使い方ガイドを開けるようにしました" },
  { date: "2026-09-21", type: "feature", text: "「使い方ガイド」「お知らせ」ページを追加しました" },
  { date: "2026-09-21", type: "feature", text: "記録詳細画面の戻るボタンに「記録一覧」の文字を追加しました" },
  { date: "2026-09-21", type: "fix", text: "土日などを挟むと開始距離・開始写真の引き継ぎが空になる不具合を修正しました" },
  { date: "2026-09-21", type: "fix", text: "中抜けのチェックが、写真保存など無関係な操作で消えてしまう不具合を修正しました" },
  { date: "2026-09-21", type: "feature", text: "開始写真に「前回の終了写真を使う」を追加しました" },
  { date: "2026-09-21", type: "feature", text: "行き先の履歴を1件ずつ削除できるようにしました" },
];

function fmtAnnounceDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return `${y}/${m}/${d}`;
}

function announceBadgeHtml(type) {
  return `<span class="announceTypeBadge ${type}">${type === "fix" ? "修正" : "機能"}</span>`;
}

function renderHomeAnnouncement() {
  const latest = ANNOUNCEMENTS[0];
  if (!latest) {
    homeAnnouncement.hidden = true;
    return;
  }
  homeAnnounceBadge.className = `announceTypeBadge ${latest.type}`;
  homeAnnounceBadge.textContent = latest.type === "fix" ? "修正" : "機能";
  homeAnnounceText.textContent = latest.text;
  homeAnnouncement.hidden = false;
}

const ANNOUNCE_FILTER_KEY = "koutsuu-kiroku-announce-filter";
const announceTabs = document.querySelectorAll(".announceTab");

// 「新機能」「修正」「すべて」の切り替え。前回選んだタブを覚えておく（初めては新機能）
function getAnnounceFilter() {
  let v = "feature";
  try {
    v = localStorage.getItem(ANNOUNCE_FILTER_KEY) || "feature";
  } catch (e) {}
  return ["feature", "fix", "all"].includes(v) ? v : "feature";
}

function renderAnnounceList() {
  const filter = getAnnounceFilter();
  for (const tab of announceTabs) {
    const f = tab.dataset.filter;
    const count = f === "all" ? ANNOUNCEMENTS.length : ANNOUNCEMENTS.filter((a) => a.type === f).length;
    tab.textContent = `${f === "feature" ? "新機能" : f === "fix" ? "修正" : "すべて"}（${count}）`;
    tab.classList.toggle("isActive", f === filter);
    tab.setAttribute("aria-selected", f === filter ? "true" : "false");
  }
  const items = filter === "all" ? ANNOUNCEMENTS : ANNOUNCEMENTS.filter((a) => a.type === filter);
  announceListBody.innerHTML = items.map(
    (a) =>
      `<div class="announceCard">` +
      `<div class="announceCardHead">${announceBadgeHtml(a.type)}<span class="announceDate">${fmtAnnounceDate(a.date)}</span></div>` +
      `<div class="announceCardText">${escapeHtml(a.text)}</div>` +
      `</div>`
  ).join("");
}

for (const tab of announceTabs) {
  tab.addEventListener("click", () => {
    try {
      localStorage.setItem(ANNOUNCE_FILTER_KEY, tab.dataset.filter);
    } catch (e) {}
    renderAnnounceList();
    announceView.scrollTop = 0;
    window.scrollTo(0, 0);
  });
}

function injectIcon(id, svg) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = svg;
}

const CAR_ICON_ASPECT = 39 / 67;

function carIconHtml(width) {
  const height = Math.round(width * CAR_ICON_ASPECT);
  return (
    `<span class="themedIcon" style="width:${width}px;height:${height}px;">` +
    `<img class="iconLight" src="car-icon.png" width="${width}" height="${height}" alt="">` +
    `<img class="iconDark" src="car-icon-dark.png" width="${width}" height="${height}" alt="">` +
    `</span>`
  );
}

function injectIcons() {
  injectIcon("openSettingsBtn", GEAR_ICON_SVG);
  injectIcon("settingsHomeBtn", HOME_ICON_SVG);
  injectIcon("detailHomeBtn", HOME_ICON_SVG);
  injectIcon("detailSettingsBtn", GEAR_ICON_SVG);
  injectIcon("detailListBtnIcon", BACK_ICON_SVG);
  injectIcon("homeFromListBtn", HOME_ICON_SVG);
  injectIcon("photoIconStart", CAMERA_ICON_SVG);
  injectIcon("photoIconEnd", CAMERA_ICON_SVG);
  injectIcon("destIcon", LIST_ICON_SVG);
  injectIcon("startIcon", GAUGE_ICON_SVG);
  injectIcon("endIcon", GAUGE_ICON_SVG);
  injectIcon("breakIcon", CLOCK_ICON_SVG);
  injectIcon("start2Icon", CLOCK_ICON_SVG);
  injectIcon("end2Icon", CLOCK_ICON_SVG);
  injectIcon("summaryIcon", ROAD_ICON_SVG);
  injectIcon("homeStatIconRoad", ROAD_ICON_SVG);
  injectIcon("homeStatIconCal", CALENDAR_ICON_SVG);
  injectIcon("homeStatIconCar", carIconHtml(28));
  injectIcon("homeMenuPlayIcon", PLAY_ICON_SVG);
  injectIcon("homeListIcon", LIST_ICON_SVG);
  injectIcon("homeSendIcon", SEND_ICON_SVG);
  injectIcon("homeCalendarIcon", CALENDAR_ICON_SVG);
  injectIcon("calPickIcon", GALLERY_ICON_SVG);
  injectIcon("homeFromCalendarBtn", HOME_ICON_SVG);
  injectIcon("tabIconHome1", HOME_ICON_SVG);
  injectIcon("tabIconVehicle1", carIconHtml(19));
  injectIcon("tabIconOptions1", OPTIONS_ICON_SVG);
  injectIcon("tabIconOther1", OTHER_ICON_SVG);
  injectIcon("tabIconHome2", HOME_ICON_SVG);
  injectIcon("tabIconVehicle2", carIconHtml(19));
  injectIcon("tabIconOptions2", OPTIONS_ICON_SVG);
  injectIcon("tabIconOther2", OTHER_ICON_SVG);
  injectIcon("exportIcon", SEND_ICON_SVG);
  injectIcon("copyIcon", COPY_ICON_SVG);
  injectIcon("backupExportIcon", BACKUP_EXPORT_ICON_SVG);
  injectIcon("checkPhotosIcon", CAMERA_ICON_SVG);
  injectIcon("backupImportIcon", BACKUP_IMPORT_ICON_SVG);
  injectIcon("saveOriginalIconStart", SEND_ICON_SVG);
  injectIcon("saveOriginalIconEnd", SEND_ICON_SVG);
  injectIcon("photoChoiceCameraIcon", CAMERA_ICON_SVG);
  injectIcon("photoChoiceLibraryIcon", GALLERY_ICON_SVG);
  injectIcon("optionsGeneralHeadingIcon", OPTIONS_ICON_SVG);
  injectIcon("optionsDestHeadingIcon", MAP_PIN_ICON_SVG);
  injectIcon("photoChoicePrevDayIcon", CLOCK_ICON_SVG);
  injectIcon("homeReminderIcon", BELL_ICON_SVG);
  injectIcon("otherGeneralHeadingIcon", OPTIONS_ICON_SVG);
  injectIcon("otherHelpHeadingIcon", HELP_ICON_SVG);
  injectIcon("otherDataHeadingIcon", BACKUP_EXPORT_ICON_SVG);
  injectIcon("otherShareHeadingIcon", LINK_ICON_SVG);
  injectIcon("otherSheetHeadingIcon", BACKUP_EXPORT_ICON_SVG);
  injectIcon("gasLinkIcon", LINK_ICON_SVG);
  injectIcon("gasTestIcon", LINK_ICON_SVG);
  injectIcon("gasSendIcon", SEND_ICON_SVG);
  injectIcon("gasBoxBackupIcon", SEND_ICON_SVG);
  injectIcon("copyAppUrlIcon", COPY_ICON_SVG);
  injectIcon("shareAppIcon", SEND_ICON_SVG);
  injectIcon("guideIcon", BOOK_ICON_SVG);
  injectIcon("homeGuideBtn", HELP_ICON_SVG);
  injectIcon("announceListIcon", BELL_ICON_SVG);
  injectIcon("announceBackIcon", BACK_ICON_SVG);
  injectIcon("guideBackIcon", BACK_ICON_SVG);
  updateThemeToggleIcon();
}

function getEffectiveTheme() {
  const t = getTheme();
  if (t === "light" || t === "dark") return t;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function updateThemeToggleIcon() {
  injectIcon("themeToggleBtn", getEffectiveTheme() === "dark" ? MOON_ICON_SVG : SUN_ICON_SVG);
}

/* ---------- IndexedDB ---------- */

const DB_NAME = "koutsuu-kiroku";
const DB_VERSION = 2; // v2: 写真の画像を records から images に分ける
const STORE = "records"; // key: "YYYY-MM-DD"。写真は hasPhotoStart / hasPhotoEnd の印だけ持つ
const IMAGE_STORE = "images"; // key: "YYYY-MM-DD|start" / "YYYY-MM-DD|end"、値は {id, blob}
// iPhone（WebKit）では、読み出した写真をそのまま保存し直すと画像データが消えて「？」になることがある。
// そのため画像は撮った・選んだ・消した時にだけ images へ書き、行き先や距離の保存では画像に触らない

const imageKey = (dateKey, slot) => `${dateKey}|${slot}`;

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "date" });
      }
      if (!db.objectStoreNames.contains(IMAGE_STORE)) {
        db.createObjectStore(IMAGE_STORE, { keyPath: "id" });
        // これまで records に入れていた写真を images に移す（1回だけ）
        const tx = req.transaction;
        const imgs = tx.objectStore(IMAGE_STORE);
        const cur = tx.objectStore(STORE).openCursor();
        cur.onsuccess = () => {
          const c = cur.result;
          if (!c) return;
          const rec = c.value;
          if (rec.photoStart || rec.photoEnd) {
            for (const [slot, field, flag] of [
              ["start", "photoStart", "hasPhotoStart"],
              ["end", "photoEnd", "hasPhotoEnd"],
            ]) {
              if (rec[field]) imgs.put({ id: imageKey(rec.date, slot), blob: rec[field] });
              rec[flag] = !!rec[field];
              delete rec[field];
            }
            c.update(rec);
          }
          c.continue();
        };
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      db.onversionchange = () => db.close(); // 別タブが新しい版を開けるよう、古い接続は閉じる
      resolve(db);
    };
    req.onerror = () => reject(req.error);
    // 古い版を開いたままの別タブ/別画面が残っていると、更新が進まず読み込み画面のまま固まる
    req.onblocked = () => {
      const t = document.getElementById("loadingText");
      if (t) t.textContent = "他に開いている走行距離メモのタブや画面を閉じてから、もう一度開いてください。";
    };
  });
}

let dbPromise = openDB();

// 記録に、images の画像(photoStart / photoEnd)を付けて返す（同じトランザクションの中で読む）
function attachRecordImages(tx, recs, done) {
  const imgs = tx.objectStore(IMAGE_STORE);
  const jobs = [];
  for (const rec of recs) {
    if (rec.hasPhotoStart) jobs.push([rec, "photoStart", imageKey(rec.date, "start")]);
    if (rec.hasPhotoEnd) jobs.push([rec, "photoEnd", imageKey(rec.date, "end")]);
  }
  let left = jobs.length;
  if (!left) return done(recs);
  for (const [rec, field, key] of jobs) {
    const r = imgs.get(key);
    r.onsuccess = () => {
      rec[field] = r.result ? r.result.blob : null;
      if (--left === 0) done(recs);
    };
    r.onerror = () => {
      rec[field] = null;
      if (--left === 0) done(recs);
    };
  }
}

// 既定では画像(photoStart / photoEnd)付きで返す。印(hasPhotoStart / hasPhotoEnd)だけで足りない場合以外は
// { images: false } にして、重い画像を読まない
async function getRecord(dateKey, { images = true } = {}) {
  const db = await dbPromise;
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE, IMAGE_STORE], "readonly");
    const req = tx.objectStore(STORE).get(dateKey);
    req.onsuccess = () => {
      const rec = req.result || null;
      if (!rec) return resolve(null);
      if (!images) return resolve(rec);
      attachRecordImages(tx, [rec], (r) => resolve(r[0]));
    };
    req.onerror = () => reject(req.error);
  });
}

// 一覧用。画像は付けず、写真があるかは hasPhotoStart / hasPhotoEnd で見る
async function getRecordsInRange(startKey, endKey) {
  const db = await dbPromise;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const range = IDBKeyRange.bound(startKey, endKey);
    const req = tx.objectStore(STORE).getAll(range);
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

async function getImage(dateKey, slot) {
  const db = await dbPromise;
  return new Promise((resolve, reject) => {
    const req = db.transaction(IMAGE_STORE, "readonly").objectStore(IMAGE_STORE).get(imageKey(dateKey, slot));
    req.onsuccess = () => resolve(req.result ? req.result.blob : null);
    req.onerror = () => reject(req.error);
  });
}

// バックアップ用。画像付きで全件返す
async function getAllRecords() {
  const db = await dbPromise;
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE, IMAGE_STORE], "readonly");
    const req = tx.objectStore(STORE).getAll();
    req.onsuccess = () => attachRecordImages(tx, req.result || [], resolve);
    req.onerror = () => reject(req.error);
  });
}

// record.photoStart / photoEnd は「今の写真(無ければ null)」。画像を書き換えるのは
// writeImages.start / .end が true の時だけで、それ以外は印(hasPhotoStart / hasPhotoEnd)だけを更新する
async function putRecord(record, writeImages = {}) {
  const { photoStart, photoEnd, ...meta } = record;
  const db = await dbPromise;
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE, IMAGE_STORE], "readwrite");
    const recs = tx.objectStore(STORE);
    const imgs = tx.objectStore(IMAGE_STORE);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error("transaction aborted"));
    // 画像を書き換えないスロットの「写真あり」の印は、今保存されている値のまま残す。
    // （画像が一時的に読めずに photoStart が null で渡されても、印だけ消えて写真が孤児になるのを防ぐ）
    const cur = recs.get(record.date);
    cur.onsuccess = () => {
      const old = cur.result || {};
      meta.hasPhotoStart = writeImages.start ? !!photoStart : !!old.hasPhotoStart;
      meta.hasPhotoEnd = writeImages.end ? !!photoEnd : !!old.hasPhotoEnd;
      recs.put(meta);
      for (const [slot, blob] of [
        ["start", photoStart],
        ["end", photoEnd],
      ]) {
        if (!writeImages[slot]) continue;
        if (blob) imgs.put({ id: imageKey(record.date, slot), blob });
        else imgs.delete(imageKey(record.date, slot));
      }
    };
  });
}

/* ---------- 日付・給与締め期間ユーティリティ ---------- */

const CUTOFF_DAY = 16; // 16日始まり〜翌月15日締め
const WEEKDAY_JP = ["日", "月", "火", "水", "木", "金", "土"];

function fmtKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function periodStartFor(refDate) {
  const y = refDate.getFullYear();
  const m = refDate.getMonth();
  const d = refDate.getDate();
  if (d >= CUTOFF_DAY) {
    return new Date(y, m, CUTOFF_DAY);
  }
  return new Date(y, m - 1, CUTOFF_DAY);
}

function periodEndFor(periodStart) {
  const end = new Date(periodStart.getFullYear(), periodStart.getMonth() + 1, CUTOFF_DAY - 1);
  return end;
}

function shiftPeriod(periodStart, deltaMonths) {
  return new Date(periodStart.getFullYear(), periodStart.getMonth() + deltaMonths, CUTOFF_DAY);
}

const QUICK_SEND_GRACE_DAYS = 4; // 16日〜19日は「前の期間をまだ送っていないかもしれない」猶予期間とみなす

function periodForQuickSend(today) {
  const currentPeriod = periodStartFor(today);
  const prevPeriod = shiftPeriod(currentPeriod, -1);
  const dayOfMonth = today.getDate();
  const inGraceWindow = dayOfMonth >= CUTOFF_DAY && dayOfMonth < CUTOFF_DAY + QUICK_SEND_GRACE_DAYS;
  // 猶予期間中でも、前の期間をすでに送信済みなら普通に今の期間を対象にする
  if (inGraceWindow && !getSentAt(fmtKey(prevPeriod))) {
    return prevPeriod;
  }
  return currentPeriod;
}

function periodStartForEndMonth(year, endMonthHuman) {
  // 「year年endMonthHuman月分」(=その月15日締め)の期間開始日を返す
  const d = new Date(year, endMonthHuman - 1, CUTOFF_DAY);
  d.setMonth(d.getMonth() - 1);
  return d;
}

function fmtPeriodTitle(start, end) {
  const f = (d) => `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
  return `${f(start)} ～ ${f(end)}`;
}

/* ---------- 画像の縮小（保存容量対策） ---------- */

function downscaleImage(file, maxDim = 1280, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round(height * (maxDim / width));
          width = maxDim;
        } else {
          width = Math.round(width * (maxDim / height));
          height = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          if (blob) resolve(blob);
          else reject(new Error("toBlob failed"));
        },
        "image/jpeg",
        quality
      );
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}

/* ---------- 状態 ---------- */

let currentPeriodStart = periodStartFor(new Date());
let currentDetailDate = null; // "YYYY-MM-DD"
let detailLoading = false; // openDetailの非同期読み込み中はsaveCurrentDetailを走らせない
let detailDirty = false; // ユーザーが実際に何か操作したか（何もしていない日を保存しないため）

/* ---------- 氏名 ---------- */

const NAME_KEY = "koutsuu-kiroku-name";

function getUserName() {
  try {
    return localStorage.getItem(NAME_KEY) || "";
  } catch (e) {
    return "";
  }
}

function setUserName(name) {
  try {
    localStorage.setItem(NAME_KEY, name);
  } catch (e) {
    /* ignore */
  }
}

/* ---------- 行き先の履歴（よく使う候補） ---------- */

const COMMUTE_LABEL = "通勤";
const DEST_HISTORY_KEY = "koutsuu-kiroku-dest-history";
const DEST_HISTORY_MAX_KEY = "koutsuu-kiroku-dest-history-max";
const DEST_HISTORY_MAX_DEFAULT = 8;
const DEST_PINNED_KEY = "koutsuu-kiroku-dest-pinned";
const DEST_PINNED_DEFAULT = ["土場"];

function getPinnedDest() {
  try {
    const raw = localStorage.getItem(DEST_PINNED_KEY);
    if (raw == null) return [...DEST_PINNED_DEFAULT]; // 未設定なら今までのデフォルトを引き継ぐ
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [...DEST_PINNED_DEFAULT];
  } catch (e) {
    return [...DEST_PINNED_DEFAULT];
  }
}

function setPinnedDest(list) {
  try {
    localStorage.setItem(DEST_PINNED_KEY, JSON.stringify(list));
  } catch (e) {
    /* ignore */
  }
}

function addPinnedDest(value) {
  const v = (value || "").trim();
  if (!v) return;
  const list = getPinnedDest();
  if (!list.includes(v)) {
    list.push(v);
    setPinnedDest(list);
  }
  // 通常の履歴側に同じ値が残っていると、デフォルト候補と重複して表示され続けるため取り除く
  try {
    const history = getDestHistory().filter((x) => x !== v);
    localStorage.setItem(DEST_HISTORY_KEY, JSON.stringify(history));
  } catch (e) {
    /* ignore */
  }
}

function removePinnedDest(value) {
  setPinnedDest(getPinnedDest().filter((x) => x !== value));
}

function getDestHistoryMax() {
  try {
    const v = parseInt(localStorage.getItem(DEST_HISTORY_MAX_KEY), 10);
    return Number.isFinite(v) && v > 0 ? v : DEST_HISTORY_MAX_DEFAULT;
  } catch (e) {
    return DEST_HISTORY_MAX_DEFAULT;
  }
}

function setDestHistoryMax(value) {
  try {
    localStorage.setItem(DEST_HISTORY_MAX_KEY, String(value));
  } catch (e) {
    /* ignore */
  }
}

function getDestHistory() {
  try {
    return JSON.parse(localStorage.getItem(DEST_HISTORY_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function addDestHistoryFromText(text) {
  // 「本社 → 現場A → 会社」のように矢印区切りで入力された場合、行き先全体を1件の履歴にせず
  // 矢印で区切られた地点ごとに履歴へ残す(チップから個別の地点を再利用しやすくするため)
  const parts = (text || "").split("→").map((s) => s.trim()).filter(Boolean);
  for (const part of parts) addDestHistory(part);
}

function addDestHistory(value) {
  const v = (value || "").trim();
  if (!v || getPinnedDest().includes(v) || v === COMMUTE_LABEL) return;
  try {
    let list = getDestHistory().filter((x) => x !== v);
    list.unshift(v);
    const max = getDestHistoryMax();
    if (list.length > max) list = list.slice(0, max);
    localStorage.setItem(DEST_HISTORY_KEY, JSON.stringify(list));
  } catch (e) {
    /* ignore */
  }
}

function removeDestHistory(value) {
  try {
    const list = getDestHistory().filter((x) => x !== value);
    localStorage.setItem(DEST_HISTORY_KEY, JSON.stringify(list));
  } catch (e) {
    /* ignore */
  }
}

function applyCommuteOnlyState() {
  const commuteOnly = commuteOnlyCheckbox.checked;
  destinationInput.disabled = commuteOnly;
  destHistoryChips.hidden = commuteOnly;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderDestHistoryChips() {
  const pinned = getPinnedDest();
  const chips = [...pinned, ...getDestHistory()];
  destHistoryChips.innerHTML = chips
    .map((v, i) => {
      const escaped = escapeHtml(v);
      if (i < pinned.length) {
        return `<button type="button" class="destChip pinned" data-value="${escaped}">${escaped}</button>`;
      }
      return (
        `<span class="destChip destChipHistory">` +
        `<button type="button" class="destChipLabel" data-value="${escaped}">${escaped}</button>` +
        `<button type="button" class="destChipRemove" data-value="${escaped}" aria-label="履歴から削除">✕</button>` +
        `</span>`
      );
    })
    .join("");
}

function renderPinnedDestList() {
  const list = getPinnedDest();
  pinnedDestList.innerHTML = list
    .map((v) => {
      const escaped = escapeHtml(v);
      return `<span class="pinnedDestItem">${escaped}<button type="button" class="pinnedDestRemove" data-value="${escaped}" aria-label="削除">✕</button></span>`;
    })
    .join("");
}

/* ---------- 元画像の保存設定 ---------- */

const SAVE_ORIGINAL_KEY = "koutsuu-kiroku-save-original";

function getSaveOriginalSetting() {
  try {
    return localStorage.getItem(SAVE_ORIGINAL_KEY) === "1";
  } catch (e) {
    return false;
  }
}

function setSaveOriginalSetting(value) {
  try {
    localStorage.setItem(SAVE_ORIGINAL_KEY, value ? "1" : "0");
  } catch (e) {
    /* ignore */
  }
}

function tryShareOriginal(file) {
  if (!navigator.share || !navigator.canShare || !navigator.canShare({ files: [file] })) return;
  navigator.share({ files: [file], title: "走行距離写真" }).catch(() => {
    /* ユーザーがキャンセルした場合など */
  });
}

/* ---------- 車両情報 ---------- */

const VEHICLE_KEYS = {
  vehicleYear: "koutsuu-kiroku-vehicle-year",
  vehicleModel: "koutsuu-kiroku-vehicle-model",
  engineDisplacement: "koutsuu-kiroku-engine-displacement",
};

function getVehicleInfo() {
  const info = {};
  for (const [field, key] of Object.entries(VEHICLE_KEYS)) {
    try {
      info[field] = localStorage.getItem(key) || "";
    } catch (e) {
      info[field] = "";
    }
  }
  return info;
}

function setVehicleField(field, value) {
  try {
    localStorage.setItem(VEHICLE_KEYS[field], value);
  } catch (e) {
    /* ignore */
  }
}

function buildVehicleYearOptions() {
  const currentReiwa = new Date().getFullYear() - 2018;
  const reiwaMax = currentReiwa + 6;
  const options = [];
  for (let r = reiwaMax; r >= 1; r--) {
    options.push(`令和${r}年式`);
  }
  for (let h = 31; h >= 1; h--) {
    options.push(`平成${h}年式`);
  }
  return options;
}

function populateVehicleYearSelect(currentValue) {
  const options = buildVehicleYearOptions();
  if (currentValue && !options.includes(currentValue)) {
    options.unshift(currentValue);
  }
  // バックアップから復元した値が入ることがあるので、HTMLとして解釈されないようにする
  vehicleYearInput.innerHTML =
    '<option value="">未選択</option>' +
    options.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
  vehicleYearInput.value = currentValue || "";
}

/* ---------- 自動バックアップ設定 ---------- */

const AUTO_BACKUP_KEY = "koutsuu-kiroku-auto-backup";
const AUTO_BACKUP_LAST_KEY = "koutsuu-kiroku-auto-backup-last";
const AUTO_BACKUP_INTERVAL_HOURS_KEY = "koutsuu-kiroku-auto-backup-interval-hours";
const AUTO_BACKUP_INTERVAL_HOURS_DEFAULT = 6;

function getAutoBackupSetting() {
  try {
    return localStorage.getItem(AUTO_BACKUP_KEY) === "1";
  } catch (e) {
    return false;
  }
}

function setAutoBackupSetting(value) {
  try {
    localStorage.setItem(AUTO_BACKUP_KEY, value ? "1" : "0");
  } catch (e) {
    /* ignore */
  }
}

function getAutoBackupIntervalHours() {
  try {
    const v = parseFloat(localStorage.getItem(AUTO_BACKUP_INTERVAL_HOURS_KEY));
    return Number.isFinite(v) && v > 0 ? v : AUTO_BACKUP_INTERVAL_HOURS_DEFAULT;
  } catch (e) {
    return AUTO_BACKUP_INTERVAL_HOURS_DEFAULT;
  }
}

function setAutoBackupIntervalHours(hours) {
  try {
    localStorage.setItem(AUTO_BACKUP_INTERVAL_HOURS_KEY, String(hours));
  } catch (e) {
    /* ignore */
  }
}

function getLastAutoBackupAt() {
  try {
    return parseInt(localStorage.getItem(AUTO_BACKUP_LAST_KEY) || "0", 10);
  } catch (e) {
    return 0;
  }
}

function setLastAutoBackupAt(timestamp) {
  try {
    localStorage.setItem(AUTO_BACKUP_LAST_KEY, String(timestamp));
  } catch (e) {
    /* ignore */
  }
}

/* ---------- ホームのリマインダー表示設定 ---------- */

/* ---------- 定休日 ----------
   定休日に当たる日の記録を開いても、「前回の終了距離」を開始距離に自動で入れない
   （休みの日に記録画面を覗いただけで数字が入り、記録したつもりのない日ができるのを防ぐ） */
const HOLIDAY_WEEKDAYS_KEY = "koutsuu-kiroku-holiday-weekdays"; // 曜日番号の配列 [0=日 … 6=土]

function getHolidayWeekdays() {
  try {
    const v = JSON.parse(localStorage.getItem(HOLIDAY_WEEKDAYS_KEY) || "[]");
    return Array.isArray(v) ? v.filter((n) => Number.isInteger(n) && n >= 0 && n <= 6) : [];
  } catch (e) {
    return [];
  }
}

function setHolidayWeekdays(days) {
  try {
    localStorage.setItem(HOLIDAY_WEEKDAYS_KEY, JSON.stringify(days));
  } catch (e) {
    /* ignore */
  }
}

function isHoliday(dateObj) {
  return getHolidayWeekdays().includes(dateObj.getDay());
}

function renderHolidayPicker() {
  const picked = getHolidayWeekdays();
  holidayWeekdays.innerHTML = "";
  WEEKDAY_JP.forEach((label, day) => {
    const lab = document.createElement("label");
    lab.className = "weekdayPick" + (day === 0 ? " isSun" : day === 6 ? " isSat" : "");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = picked.includes(day);
    cb.addEventListener("change", () => {
      const now = getHolidayWeekdays().filter((d) => d !== day);
      if (cb.checked) now.push(day);
      setHolidayWeekdays(now.sort());
      showSavedToast();
    });
    lab.appendChild(cb);
    lab.appendChild(document.createTextNode(label));
    holidayWeekdays.appendChild(lab);
  });
}

const SHOW_REMINDER_KEY = "koutsuu-kiroku-show-reminder";

function getShowReminderSetting() {
  try {
    const v = localStorage.getItem(SHOW_REMINDER_KEY);
    return v === null ? true : v === "1"; // 未設定時は今までどおり表示する
  } catch (e) {
    return true;
  }
}

function setShowReminderSetting(value) {
  try {
    localStorage.setItem(SHOW_REMINDER_KEY, value ? "1" : "0");
  } catch (e) {
    /* ignore */
  }
}

const SENT_LOG_KEY = "koutsuu-kiroku-sent-log";

function getSentLog() {
  try {
    return JSON.parse(localStorage.getItem(SENT_LOG_KEY) || "{}");
  } catch (e) {
    return {};
  }
}

function getSentAt(periodStartKey) {
  return getSentLog()[periodStartKey] || null;
}

function setSentAt(periodStartKey, timestamp) {
  try {
    const log = getSentLog();
    log[periodStartKey] = timestamp;
    localStorage.setItem(SENT_LOG_KEY, JSON.stringify(log));
  } catch (e) {
    /* ignore */
  }
}

/* ---------- テーマ設定 ---------- */

const THEME_KEY = "koutsuu-kiroku-theme";

function getTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || "system";
  } catch (e) {
    return "system";
  }
}

function applyTheme(theme) {
  if (theme === "light" || theme === "dark") {
    document.documentElement.setAttribute("data-theme", theme);
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

function setTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    /* ignore */
  }
  applyTheme(theme);
}

applyTheme(getTheme());

if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (getTheme() === "system") updateThemeToggleIcon();
  });
}

/* ---------- DOM参照 ---------- */

const loadingView = document.getElementById("loadingView");
const homeView = document.getElementById("homeView");
const goToListBtn = document.getElementById("goToListBtn");
const homeFromListBtn = document.getElementById("homeFromListBtn");
const homeStatToday = document.getElementById("homeStatToday");
const homeStatMonth = document.getElementById("homeStatMonth");
const homeStatPrev = document.getElementById("homeStatPrev");
const homeVehicleBtn = document.getElementById("homeVehicleBtn");
const homeVehicleSummary = document.getElementById("homeVehicleSummary");
const startTodayBtn = document.getElementById("startTodayBtn");
const homeExportBtn = document.getElementById("homeExportBtn");
const homeReminder = document.getElementById("homeReminder");
const homeReminderText = document.getElementById("homeReminderText");
const homeAnnouncement = document.getElementById("homeAnnouncement");
const homeAnnounceBadge = document.getElementById("homeAnnounceBadge");
const homeAnnounceText = document.getElementById("homeAnnounceText");
const announceView = document.getElementById("announceView");
const announceListBody = document.getElementById("announceListBody");
const announceBackBtn = document.getElementById("announceBackBtn");
const announceBackLabel = document.getElementById("announceBackLabel");
const openAnnounceFromOtherBtn = document.getElementById("openAnnounceFromOtherBtn");
const guideView = document.getElementById("guideView");
const guideBackBtn = document.getElementById("guideBackBtn");
const guideBackLabel = document.getElementById("guideBackLabel");
const openGuideBtn = document.getElementById("openGuideBtn");
const homeGuideBtn = document.getElementById("homeGuideBtn");
const listView = document.getElementById("listView");
const detailView = document.getElementById("detailView");
const settingsView = document.getElementById("settingsView");
const periodTitleEl = document.getElementById("periodTitle");
const sentStatusEl = document.getElementById("sentStatus");
const dayListEl = document.getElementById("dayList");
const prevPeriodBtn = document.getElementById("prevPeriod");
const nextPeriodBtn = document.getElementById("nextPeriod");
const periodLabelBtn = document.getElementById("periodLabelBtn");
const periodJumpPanel = document.getElementById("periodJumpPanel");
const jumpYearSelect = document.getElementById("jumpYearSelect");
const jumpMonthSelect = document.getElementById("jumpMonthSelect");
const jumpGoBtn = document.getElementById("jumpGoBtn");
const jumpTodayBtn = document.getElementById("jumpTodayBtn");
const openSettingsBtn = document.getElementById("openSettingsBtn");
const settingsHomeBtn = document.getElementById("settingsHomeBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const settingsSectionTitle = document.getElementById("settingsSectionTitle");
const nameInput = document.getElementById("nameInput");
const saveOriginalCheckbox = document.getElementById("saveOriginalCheckbox");
const themeSelect = document.getElementById("themeSelect");
const exportBtn = document.getElementById("exportBtn");
const exportHintText = document.getElementById("exportHintText");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const boxEmailInput = document.getElementById("boxEmailInput");
const gasLinkInput = document.getElementById("gasLinkInput");
const gasLinkApplyBtn = document.getElementById("gasLinkApplyBtn");
const gasPeriodSelect = document.getElementById("gasPeriodSelect");
const gasEmailInput = document.getElementById("gasEmailInput");
const gasPersonalLink = document.getElementById("gasPersonalLink");
const gasUrlInput = document.getElementById("gasUrlInput");
const gasTokenInput = document.getElementById("gasTokenInput");
const gasTestBtn = document.getElementById("gasTestBtn");
const gasSendBtn = document.getElementById("gasSendBtn");
const gasBoxBackupBtn = document.getElementById("gasBoxBackupBtn");
const ocrAutoCheckbox = document.getElementById("ocrAutoCheckbox");
const holidayWeekdays = document.getElementById("holidayWeekdays");
const ocrHintStart = document.getElementById("ocrHintStart");
const ocrHintEnd = document.getElementById("ocrHintEnd");
const photoStatusStart = document.getElementById("photoStatusStart");
const photoStatusEnd = document.getElementById("photoStatusEnd");
const gasStatusText = document.getElementById("gasStatusText");
const appUrlText = document.getElementById("appUrlText");
const copyAppUrlBtn = document.getElementById("copyAppUrlBtn");
const shareAppUrlBtn = document.getElementById("shareAppUrlBtn");
const vehicleYearInput = document.getElementById("vehicleYearInput");
const vehicleModelInput = document.getElementById("vehicleModelInput");
const engineDisplacementInput = document.getElementById("engineDisplacementInput");
const autoBackupCheckbox = document.getElementById("autoBackupCheckbox");
const autoBackupIntervalRow = document.getElementById("autoBackupIntervalRow");
const autoBackupIntervalSelect = document.getElementById("autoBackupIntervalSelect");
const showReminderCheckbox = document.getElementById("showReminderCheckbox");
const pinnedDestList = document.getElementById("pinnedDestList");
const pinnedDestInput = document.getElementById("pinnedDestInput");
const addPinnedDestBtn = document.getElementById("addPinnedDestBtn");
const destHistoryMaxInput = document.getElementById("destHistoryMaxInput");
const exportAllBtn = document.getElementById("exportAllBtn");
const importAllBtn = document.getElementById("importAllBtn");
const checkPhotosBtn = document.getElementById("checkPhotosBtn");
const importAllFileInput = document.getElementById("importAllFileInput");
const versionLabel = document.getElementById("versionLabel");
const warningBox = document.getElementById("warningBox");

const detailHomeBtn = document.getElementById("detailHomeBtn");
const calendarView = document.getElementById("calendarView");
const calGrid = document.getElementById("calGrid");
const calPeriodTitle = document.getElementById("calPeriodTitle");
const calSummary = document.getElementById("calSummary");
const calNotice = document.getElementById("calNotice");
const calPhotoInput = document.getElementById("calPhotoInput");
const calUnassignedBox = document.getElementById("calUnassignedBox");
const calUnassignedList = document.getElementById("calUnassignedList");
const detailCalBar = document.getElementById("detailCalBar");
const detailSettingsBtn = document.getElementById("detailSettingsBtn");
const detailListBtn = document.getElementById("detailListBtn");
const detailDateEl = document.getElementById("detailDate");
const photoBoxStart = document.getElementById("photoBoxStart");
const photoPreviewStart = document.getElementById("photoPreviewStart");
const photoPlaceholderStart = document.getElementById("photoPlaceholderStart");
const retakePhotoStartBtn = document.getElementById("retakePhotoStartBtn");
const removePhotoStartBtn = document.getElementById("removePhotoStartBtn");
const saveOriginalStartBtn = document.getElementById("saveOriginalStartBtn");
const photoBoxEnd = document.getElementById("photoBoxEnd");
const photoPreviewEnd = document.getElementById("photoPreviewEnd");
const photoPlaceholderEnd = document.getElementById("photoPlaceholderEnd");
const retakePhotoEndBtn = document.getElementById("retakePhotoEndBtn");
const removePhotoEndBtn = document.getElementById("removePhotoEndBtn");
const saveOriginalEndBtn = document.getElementById("saveOriginalEndBtn");
const photoInput = document.getElementById("photoInput");
const photoInputLibrary = document.getElementById("photoInputLibrary");
const photoChoiceSheet = document.getElementById("photoChoiceSheet");
const photoChoiceCameraBtn = document.getElementById("photoChoiceCameraBtn");
const photoChoiceLibraryBtn = document.getElementById("photoChoiceLibraryBtn");
const photoChoicePrevDayBtn = document.getElementById("photoChoicePrevDayBtn");
const photoChoiceCancelBtn = document.getElementById("photoChoiceCancelBtn");
const photoChoiceBackdrop = document.querySelector(".photoChoiceBackdrop");
const destinationInput = document.getElementById("destinationInput");
const destHistoryChips = document.getElementById("destHistoryChips");
const commuteOnlyCheckbox = document.getElementById("commuteOnlyCheckbox");
const startInput = document.getElementById("startInput");
const endInput = document.getElementById("endInput");
const breakCheckbox = document.getElementById("breakCheckbox");
const breakFieldRow = document.getElementById("breakFieldRow");
const start2Input = document.getElementById("start2Input");
const end2Input = document.getElementById("end2Input");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
const photoProcessingOverlay = document.getElementById("photoProcessingOverlay");
const sendOverlay = document.getElementById("sendOverlay");
const sendSpinner = document.getElementById("sendSpinner");
const sendResultIcon = document.getElementById("sendResultIcon");
const sendTitle = document.getElementById("sendTitle");
const sendDetail = document.getElementById("sendDetail");
const sendSheetLink = document.getElementById("sendSheetLink");
const sendCloseBtn = document.getElementById("sendCloseBtn");
const sendChoiceRow = document.getElementById("sendChoiceRow");
const sendChoicePrevBtn = document.getElementById("sendChoicePrevBtn");
const sendChoiceCurBtn = document.getElementById("sendChoiceCurBtn");
const sendChoiceCancelBtn = document.getElementById("sendChoiceCancelBtn");
const distanceSummaryValue = document.getElementById("distanceSummaryValue");
const distanceSummaryUnit = document.getElementById("distanceSummaryUnit");
const distanceSummaryExtra = document.getElementById("distanceSummaryExtra");
const saveToast = document.getElementById("saveToast");

let saveToastTimer = null;
function showSavedToast(message) {
  saveToast.textContent = message || "保存しました";
  saveToast.classList.add("show");
  clearTimeout(saveToastTimer);
  saveToastTimer = setTimeout(() => saveToast.classList.remove("show"), 1400);
}

/* ---------- ホーム画面描画 ---------- */

async function renderHome() {
  const today = new Date();
  const todayKey = fmtKey(today);
  const todayRec = await getRecord(todayKey, { images: false });
  const todayTotal = todayRec ? totalDistance(todayRec) : null;
  homeStatToday.textContent = todayTotal != null ? `${todayTotal.toFixed(1)} km` : "- km";

  const periodStart = periodStartFor(today);
  const periodEnd = periodEndFor(periodStart);
  const records = await getRecordsInRange(fmtKey(periodStart), fmtKey(periodEnd));

  let monthTotal = 0;
  for (const r of records) {
    const t = totalDistance(r);
    if (t != null) monthTotal += t;
  }
  homeStatMonth.textContent = `${monthTotal.toFixed(1)} km`;

  // 月（締め期間）が替わった直後でも、前の期間の合計を確認できるようにする
  const prevStart = shiftPeriod(periodStart, -1);
  const prevEnd = periodEndFor(prevStart);
  const prevRecords = await getRecordsInRange(fmtKey(prevStart), fmtKey(prevEnd));
  let prevTotal = 0;
  let prevAny = false;
  for (const r of prevRecords) {
    const t = totalDistance(r);
    if (t != null) {
      prevTotal += t;
      prevAny = true;
    }
  }
  homeStatPrev.textContent = prevAny ? `前月 ${prevTotal.toFixed(1)} km` : "前月 - km";
  homeStatPrev.title = `${prevStart.getMonth() + 1}/${prevStart.getDate()}〜${prevEnd.getMonth() + 1}/${prevEnd.getDate()} の合計`;

  const vehicleInfo = getVehicleInfo();
  homeVehicleSummary.textContent = vehicleInfo.vehicleModel
    ? `${vehicleInfo.vehicleModel}（${vehicleInfo.vehicleYear || "年式未設定"}）`
    : "年式・車種・排気量を設定";

  if (!getShowReminderSetting()) {
    homeReminder.hidden = true;
  } else {
    homeReminder.hidden = false;
    const daysLeft = daysUntilNextSixteenth(today);
    const urgent = daysLeft <= 3;
    if (daysLeft === 0) {
      homeReminderText.textContent = "本日が今月分の提出期限です。今すぐ送信しましょう";
    } else if (urgent) {
      homeReminderText.textContent = `提出期限（毎月16日）まであと ${daysLeft} 日。お早めに送信を`;
    } else {
      homeReminderText.textContent = `提出期限（毎月16日）まであと ${daysLeft} 日`;
    }
    homeReminder.classList.toggle("urgent", urgent);
  }

  renderHomeAnnouncement();
}

function daysUntilNextSixteenth(from) {
  const fromMid = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const deadline = new Date(from.getFullYear(), from.getMonth(), 16);
  if (deadline < fromMid) {
    deadline.setMonth(deadline.getMonth() + 1);
  }
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((deadline - fromMid) / msPerDay);
}

/* ---------- 一覧描画 ---------- */

function fmtSentAt(timestamp) {
  const d = new Date(timestamp);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

async function renderList() {
  const start = currentPeriodStart;
  const end = periodEndFor(start);
  periodTitleEl.textContent = fmtPeriodTitle(start, end);

  const sentAt = getSentAt(fmtKey(start));
  sentStatusEl.textContent = sentAt ? `✓ 送信済み（${fmtSentAt(sentAt)}）` : "未送信";
  sentStatusEl.classList.toggle("sent", !!sentAt);

  const records = await getRecordsInRange(fmtKey(start), fmtKey(end));
  const recordMap = new Map(records.map((r) => [r.date, r]));

  dayListEl.innerHTML = "";
  const days = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    days.push(new Date(d));
  }

  for (const d of days) {
    const key = fmtKey(d);
    const rec = recordMap.get(key);
    const row = document.createElement("div");
    row.className = "dayRow";

    const wd = d.getDay();
    const dateEl = document.createElement("div");
    dateEl.className = "dayDate" + (wd === 0 ? " sun" : wd === 6 ? " sat" : "");
    dateEl.innerHTML =
      `<div class="dayDateNum">${d.getMonth() + 1}/${d.getDate()}</div>` +
      `<div class="dayDateWd">(${WEEKDAY_JP[wd]})</div>`;

    const startPhotoOk = !!(rec && rec.hasPhotoStart);
    const endPhotoOk = !!(rec && rec.hasPhotoEnd);
    const thumb = document.createElement("div");
    thumb.className = "dayPhotoStatus";
    thumb.innerHTML =
      `<div class="photoStatusLine${startPhotoOk ? " ok" : ""}"><span class="photoStatusIcon">${CAMERA_ICON_SVG_SMALL}</span>開始</div>` +
      `<div class="photoStatusLine${endPhotoOk ? " ok" : ""}"><span class="photoStatusIcon">${CAMERA_ICON_SVG_SMALL}</span>終了</div>`;

    const info = document.createElement("div");
    info.className = "dayInfo";
    const memo = document.createElement("div");
    const memoText = rec && rec.destination ? rec.destination.split("\n")[0] : "未入力";
    memo.className = "dayMemo" + (rec && rec.destination ? "" : " empty");
    memo.textContent = memoText;
    info.appendChild(memo);

    const isBreakComplete =
      rec && rec.hasBreak && rec.start != null && rec.end != null && rec.start2 != null && rec.end2 != null;

    const dist = document.createElement("div");
    dist.className = "dayDistance";
    const startText = rec && rec.start != null ? rec.start : "－";
    const endText = rec && rec.end != null ? rec.end : "－";
    const seg1 = rec && rec.start != null && rec.end != null ? rec.end - rec.start : null;
    let distHtml = `<div class="distRow"><span class="distNum">${escapeHtml(startText)}</span> → <span class="distNum">${escapeHtml(endText)}</span></div>`;
    if (seg1 != null) {
      distHtml += `<div class="distKm">＝ ${seg1.toFixed(1)} km</div>`;
    }
    dist.innerHTML = distHtml;
    info.appendChild(dist);

    if (rec && rec.hasBreak) {
      const breakNote = document.createElement("div");
      breakNote.className = "dayBreakNote";
      if (isBreakComplete) {
        const breakKm = rec.start2 - rec.end;
        breakNote.textContent = `（${rec.start2} → ${rec.end2}　中抜け ${breakKm.toFixed(1)} km）`;
      } else {
        breakNote.textContent = "（中抜けあり）";
      }
      info.appendChild(breakNote);

      if (isBreakComplete) {
        const grandTotal = rec.end2 - rec.start;
        const totalLine = document.createElement("div");
        totalLine.className = "dayGrandTotal";
        totalLine.textContent = `総計 ${grandTotal.toFixed(1)} km`;
        info.appendChild(totalLine);
      }
    }

    row.appendChild(dateEl);
    row.appendChild(thumb);
    row.appendChild(info);
    row.addEventListener("click", () => openDetail(key));
    dayListEl.appendChild(row);
  }
}

/* ---------- 詳細画面 ---------- */

let currentPhotoStart = null;
let currentPhotoEnd = null;
let pendingSlot = null; // "start" | "end"
// 写真を変えた(撮った・選んだ・消した)スロット。保存の時、ここが true の画像だけ images に書く
const photoWrite = { start: false, end: false };
const photoBroken = { start: false, end: false }; // 画像が読み込めなかったスロット
const PHOTO_PLACEHOLDER_TEXT = "タップして撮影／選択";
const PHOTO_BROKEN_TEXT = "写真を読み込めません\nタップして撮り直し";
let originalPhotoStart = null; // 撮影直後の元画像（保存ボタン用、セッション内のみ）
let originalPhotoEnd = null;
let previousDayEnd = null; // 直近の記録日の最終メーター値(逆行チェック用。土日等で前日に記録が無くても遡って探す)
let previousDayEndPhoto = null; // 直近の記録日の終了写真(開始写真へのコピー用)
const MAX_PLAUSIBLE_DAILY_KM = 500; // 1日の走行距離としてこれを超える場合は入力ミスを疑う目安
const PREVIOUS_RECORD_LOOKBACK_DAYS = 14; // 休日を挟んでも遡って直近の記録を見つけるための上限日数

async function findLastRecordWithEnd(fromDateObj) {
  // 「前日」ではなく「終了距離(中抜け後の終了距離2のみのケースも含む)が入力されている
  // 直近の記録」を探す。土曜出勤→日曜休み→月曜出勤のように間に休日が挟まっても、
  // 月曜の開始距離に土曜の終了距離を引き継げるようにするため。
  // 1件ずつ遡ってIndexedDBを叩くと長期休み明けなどで最大14回の逐次読み取りになるため、
  // 期間をまとめて1回の読み取りで取得してから絞り込む
  const rangeEnd = new Date(fromDateObj);
  rangeEnd.setDate(rangeEnd.getDate() - 1);
  const rangeStart = new Date(fromDateObj);
  rangeStart.setDate(rangeStart.getDate() - PREVIOUS_RECORD_LOOKBACK_DAYS);
  const records = await getRecordsInRange(fmtKey(rangeStart), fmtKey(rangeEnd));
  const usable = records.filter((r) => r.end != null || (r.hasBreak && r.end2 != null));
  if (usable.length === 0) return null;
  usable.sort((a, b) => (a.date < b.date ? 1 : -1)); // 日付が新しい順
  return usable[0];
}

// from: "list"（記録一覧・ホーム）| "calendar"（まとめて入力）。戻る先と、カレンダー用の帯の表示を決める
let detailReturnTarget = "list";

async function openDetail(dateKey, { from = "list" } = {}) {
  detailReturnTarget = from;
  currentDetailDate = dateKey;
  detailLoading = true; // 読み込み完了までは、他の日付の保存処理がこのdateKeyに紛れ込まないようにする
  detailDirty = false;
  const [y, m, d] = dateKey.split("-").map(Number);
  const dateObj = new Date(y, m - 1, d);
  const wd = dateObj.getDay();
  detailDateEl.textContent = `${y}/${m}/${d}(${WEEKDAY_JP[wd]})`;

  try {
    const prevRec = await findLastRecordWithEnd(dateObj);
    if (currentDetailDate !== dateKey) return; // 待っている間に別の日が開かれた場合、この呼び出しは中断する
    previousDayEnd = prevRec ? (prevRec.hasBreak && prevRec.end2 != null ? prevRec.end2 : prevRec.end) : null;
    // 前の記録の終了写真は、一覧用の読み出しには含まれないので別に読む（読めなくても開始写真のコピーが出ないだけ）
    previousDayEndPhoto =
      prevRec && prevRec.hasPhotoEnd ? await getImage(prevRec.date, "end").catch(() => null) : null;
    if (currentDetailDate !== dateKey) return; // 同上

    const rec = await getRecord(dateKey);
    if (currentDetailDate !== dateKey) return; // 同上
    currentPhotoStart = rec && rec.photoStart ? rec.photoStart : null;
    currentPhotoEnd = rec && rec.photoEnd ? rec.photoEnd : null;
    photoWrite.start = false;
    photoWrite.end = false;
    originalPhotoStart = null;
    originalPhotoEnd = null;
    saveOriginalStartBtn.hidden = true;
    saveOriginalEndBtn.hidden = true;
    refreshPhotoPreview("start");
    refreshPhotoPreview("end");

    destinationInput.value = (rec && rec.destination) || "";
    commuteOnlyCheckbox.checked = destinationInput.value === COMMUTE_LABEL;
    preCommuteDestination = ""; // 前に開いていた日の行き先が別の日に紛れ込まないようにする
    applyCommuteOnlyState();
    renderDestHistoryChips();
    // 定休日は「前回の終了距離」を自動で入れない（開いただけで記録ができてしまうのを防ぐ）
    startInput.value =
      rec && rec.start != null ? rec.start : previousDayEnd != null && !isHoliday(dateObj) ? previousDayEnd : "";
    endInput.value = rec && rec.end != null ? rec.end : "";
    breakCheckbox.checked = !!(rec && rec.hasBreak);
    breakFieldRow.hidden = !breakCheckbox.checked;
    start2Input.value = rec && rec.start2 != null ? rec.start2 : "";
    end2Input.value = rec && rec.end2 != null ? rec.end2 : "";
    updateSummary();
    refreshOcrHints(dateKey);

    listView.hidden = true;
    calendarView.hidden = true;
    detailCalBar.hidden = from !== "calendar";
    detailListBtn.querySelector(".navBtnLabel").textContent = from === "calendar" ? "カレンダー" : "記録一覧";
    detailView.hidden = false;
  } catch (err) {
    console.error("openDetail failed", err);
    if (currentDetailDate === dateKey) {
      currentDetailDate = null;
      alert("記録の読み込みに失敗しました。もう一度お試しください。");
    }
  } finally {
    if (currentDetailDate === dateKey) detailLoading = false;
  }
}

function refreshPhotoPreview(slot) {
  const blob = slot === "start" ? currentPhotoStart : currentPhotoEnd;
  const img = slot === "start" ? photoPreviewStart : photoPreviewEnd;
  const placeholder = slot === "start" ? photoPlaceholderStart : photoPlaceholderEnd;
  const retakeBtn = slot === "start" ? retakePhotoStartBtn : retakePhotoEndBtn;
  const removeBtn = slot === "start" ? removePhotoStartBtn : removePhotoEndBtn;
  if (img.dataset.objectUrl) {
    URL.revokeObjectURL(img.dataset.objectUrl);
    delete img.dataset.objectUrl;
  }
  photoBroken[slot] = false;
  placeholder.textContent = PHOTO_PLACEHOLDER_TEXT;
  if (blob) {
    const url = URL.createObjectURL(blob);
    img.dataset.objectUrl = url;
    // 「？」の壊れた画像のまま残さず、読み込めないと分かる表示にして、タップで撮り直せるようにする
    img.onerror = () => {
      if (img.dataset.objectUrl !== url) return;
      photoBroken[slot] = true;
      img.hidden = true;
      placeholder.textContent = PHOTO_BROKEN_TEXT;
      placeholder.hidden = false;
    };
    img.src = url;
    img.hidden = false;
    placeholder.hidden = true;
    retakeBtn.hidden = false;
    removeBtn.hidden = false;
  } else {
    img.hidden = true;
    placeholder.hidden = false;
    retakeBtn.hidden = true;
    removeBtn.hidden = true;
  }
}

function requestPhotoCapture(slot) {
  pendingSlot = slot;
  photoChoicePrevDayBtn.hidden = !(slot === "start" && previousDayEndPhoto);
  photoChoiceSheet.hidden = false;
}

function closePhotoChoiceSheet() {
  photoChoiceSheet.hidden = true;
}

// 写真の縮小処理中に画面遷移されると、処理完了時の保存が古いデータで
// 他の変更を上書きしてしまう(読み込み→書き込みの間に割り込みが起きるため)。
// スピナーで画面全体の操作をブロックし、その割り込み自体を起こさせない
function showPhotoProcessing() {
  photoProcessingOverlay.hidden = false;
}

function hidePhotoProcessing() {
  photoProcessingOverlay.hidden = true;
}

function openLightbox(blob) {
  if (!blob) return;
  if (lightboxImg.dataset.objectUrl) {
    URL.revokeObjectURL(lightboxImg.dataset.objectUrl);
  }
  const url = URL.createObjectURL(blob);
  lightboxImg.dataset.objectUrl = url;
  lightboxImg.src = url;
  lightbox.hidden = false;
}

function totalDistance(rec) {
  let total = 0;
  let hasAny = false;
  if (rec.start != null && rec.end != null) {
    total += rec.end - rec.start;
    hasAny = true;
  }
  if (rec.hasBreak && rec.start2 != null && rec.end2 != null) {
    total += rec.end2 - rec.start2;
    hasAny = true;
  }
  return hasAny ? total : null;
}

function updateSummary() {
  updateWarnings();
  const rec = {
    start: startInput.value !== "" ? parseFloat(startInput.value) : null,
    end: endInput.value !== "" ? parseFloat(endInput.value) : null,
    hasBreak: breakCheckbox.checked,
    start2: start2Input.value !== "" ? parseFloat(start2Input.value) : null,
    end2: end2Input.value !== "" ? parseFloat(end2Input.value) : null,
  };
  const total = totalDistance(rec);
  if (total == null) {
    distanceSummaryValue.textContent = "-";
    distanceSummaryUnit.textContent = "";
    distanceSummaryExtra.textContent = "";
    return;
  }
  distanceSummaryValue.textContent = total.toFixed(1);
  distanceSummaryUnit.textContent = "km";
  if (rec.hasBreak && rec.start2 != null && rec.end2 != null && rec.start != null && rec.end != null) {
    const breakKm = (rec.start2 - rec.end).toFixed(1);
    const grandTotal = (rec.end2 - rec.start).toFixed(1);
    distanceSummaryExtra.textContent = `中抜け ${breakKm} km／総計 ${grandTotal} km`;
  } else {
    distanceSummaryExtra.textContent = "";
  }
}

function updateWarnings() {
  const start = startInput.value !== "" ? parseFloat(startInput.value) : null;
  const end = endInput.value !== "" ? parseFloat(endInput.value) : null;
  const hasBreak = breakCheckbox.checked;
  const start2 = start2Input.value !== "" ? parseFloat(start2Input.value) : null;
  const end2 = end2Input.value !== "" ? parseFloat(end2Input.value) : null;

  const messages = [];
  if (start != null && end != null && end < start) {
    messages.push("終針が始針より小さくなっています。");
  }
  if (hasBreak && start2 != null && end2 != null && end2 < start2) {
    messages.push("終了距離2が再開距離より小さくなっています。");
  }
  if (hasBreak && start2 != null && end != null && start2 < end) {
    messages.push("再開距離が終針より小さくなっています。");
  }
  if (start != null && previousDayEnd != null && start < previousDayEnd) {
    messages.push(`直近の記録の終針（${previousDayEnd}）より小さい値です。`);
  }
  if (start != null && end != null && end - start > MAX_PLAUSIBLE_DAILY_KM) {
    messages.push(`1日の走行距離が${MAX_PLAUSIBLE_DAILY_KM}kmを超えています。入力ミスがないか確認してください。`);
  }
  if (start != null && previousDayEnd != null && start - previousDayEnd > MAX_PLAUSIBLE_DAILY_KM) {
    messages.push(`直近の記録の終針（${previousDayEnd}）から${MAX_PLAUSIBLE_DAILY_KM}km以上離れています。入力ミスがないか確認してください。`);
  }
  if (hasBreak && start2 != null && end2 != null && end2 - start2 > MAX_PLAUSIBLE_DAILY_KM) {
    messages.push(`中抜け後の走行距離が${MAX_PLAUSIBLE_DAILY_KM}kmを超えています。入力ミスがないか確認してください。`);
  }

  if (messages.length > 0) {
    warningBox.textContent = "⚠ " + messages.join(" ");
    warningBox.hidden = false;
  } else {
    warningBox.hidden = true;
  }
}

/* ---------- 月次出力 ---------- */

const BOX_EMAIL_KEY = "koutsuu-kiroku-box-email";

function getBoxEmail() {
  try {
    return localStorage.getItem(BOX_EMAIL_KEY) || "";
  } catch (e) {
    return "";
  }
}

function setBoxEmail(value) {
  try {
    localStorage.setItem(BOX_EMAIL_KEY, value);
  } catch (e) {
    /* ignore */
  }
}

// Box送信(JSONファイル)とスプレッドシート送信で共通の、1期間分の送信データ
async function buildPeriodPayload(start, name) {
  const end = periodEndFor(start);
  const records = await getRecordsInRange(fmtKey(start), fmtKey(end));
  const vehicleInfo = getVehicleInfo();
  return {
    name,
    vehicleYear: vehicleInfo.vehicleYear,
    vehicleModel: vehicleInfo.vehicleModel,
    engineDisplacement: vehicleInfo.engineDisplacement,
    periodStart: fmtKey(start),
    periodEnd: fmtKey(end),
    records: records.map((r) => ({
      date: r.date,
      destination: r.destination || "",
      start: r.start,
      end: r.end,
      hasBreak: !!r.hasBreak,
      start2: r.start2,
      end2: r.end2,
    })),
  };
}

async function exportCurrentPeriod(options = {}) {
  const { skipConfirm = false, periodStart = currentPeriodStart, markSent = true, forceBox = false } = options;
  const start = periodStart;
  const end = periodEndFor(start);

  // スプレッドシート送信が設定済みなら、Box用の共有シートは出さずにそちらへ送る
  if (!forceBox && isGasConfigured()) {
    const ok = await submitPeriodToGas(start, { silent: !markSent });
    if (ok && markSent) {
      setSentAt(fmtKey(start), Date.now());
      renderList();
    }
    return;
  }

  const name = getUserName();
  if (!name) {
    // 自動バックアップは無言で諦める(ユーザー操作なしに割り込みアラートを出さないため)
    if (markSent) {
      alert("氏名が未設定です。設定画面で氏名を入力してから送信してください。");
    }
    return;
  }

  const payload = await buildPeriodPayload(start, name);

  if (!skipConfirm) {
    let filledDays = 0;
    let breakDays = 0;
    let totalKm = 0;
    for (const r of payload.records) {
      if (r.start != null && r.end != null) {
        filledDays++;
      }
      totalKm += totalDistance(r) || 0;
      if (r.hasBreak) breakDays++;
    }
    // payload.records はIndexedDBに一度でも保存された日だけ(=中身が空でも一度触ればずっと残る)なので、
    // 期間の実際の日数はカレンダー計算で出す(renderListの日付ループと同じ考え方)
    let totalDays = 0;
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) totalDays++;
    const summary =
      `以下の内容で送信します。\n\n` +
      `氏名: ${payload.name}\n` +
      `期間: ${payload.periodStart} 〜 ${payload.periodEnd}\n` +
      `入力済み: ${filledDays} / ${totalDays} 日\n` +
      `中抜けあり: ${breakDays} 日\n` +
      `合計走行距離: ${totalKm.toFixed(1)} km\n\n` +
      `送信してよろしいですか？`;
    if (!confirm(summary)) return;
  }

  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const fileNamePrefix = markSent ? "走行距離" : "走行距離_自動バックアップ";
  const fileName = `${fileNamePrefix}_${payload.name}_${payload.periodStart}.json`;
  const file = new File([blob], fileName, { type: "application/json" });

  if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: fileName });
      // 自動バックアップは保険的な送信であり、月次提出ボタンからの「送信済み」とは区別する
      // （自動送信だけで済ませたつもりが、正式な提出をし忘れる事態を防ぐため）
      if (markSent) {
        setSentAt(fmtKey(start), Date.now());
        renderList();
      }
      return;
    } catch (e) {
      /* ユーザーがキャンセルした場合など */
      return;
    }
  }
  if (markSent) {
    alert("この端末では共有機能が使えないため、ファイルを直接送信できません。");
  }
}

/* ---------- 全データのバックアップ/復元 ---------- */

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function dataUrlToBlob(dataUrl) {
  const res = await fetch(dataUrl);
  return res.blob();
}

async function exportAllDataBackup() {
  const records = await getAllRecords();
  const serializedRecords = [];
  for (const r of records) {
    serializedRecords.push({
      ...r,
      photoStart: r.photoStart ? await blobToDataUrl(r.photoStart) : null,
      photoEnd: r.photoEnd ? await blobToDataUrl(r.photoEnd) : null,
    });
  }

  const vehicleInfo = getVehicleInfo();
  const payload = {
    exportedAt: new Date().toISOString(),
    name: getUserName(),
    vehicleYear: vehicleInfo.vehicleYear,
    vehicleModel: vehicleInfo.vehicleModel,
    engineDisplacement: vehicleInfo.engineDisplacement,
    boxEmail: getBoxEmail(),
    theme: getTheme(),
    autoBackup: getAutoBackupSetting(),
    autoBackupIntervalHours: getAutoBackupIntervalHours(),
    showReminder: getShowReminderSetting(),
    saveOriginal: getSaveOriginalSetting(),
    destHistory: getDestHistory(),
    destHistoryMax: getDestHistoryMax(),
    pinnedDest: getPinnedDest(),
    sentLog: getSentLog(),
    records: serializedRecords,
  };

  const json = JSON.stringify(payload);
  const blob = new Blob([json], { type: "application/json" });
  const fileName = `走行距離_全データバックアップ_${new Date().toISOString().slice(0, 10)}.json`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

async function importAllDataBackup(file) {
  const text = await file.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch (e) {
    alert("ファイルの読み込みに失敗しました（JSON形式ではありません）。");
    return;
  }

  const records = payload.records || [];
  if (
    !confirm(
      `${records.length}件のデータを復元します。同じ日付のデータは上書きされます。続けますか？`
    )
  ) {
    return;
  }

  let restoredCount = 0;
  try {
    for (const r of records) {
      if (!r || !r.date) continue;
      const rec = { ...r };
      if (rec.photoStart) rec.photoStart = await dataUrlToBlob(rec.photoStart);
      if (rec.photoEnd) rec.photoEnd = await dataUrlToBlob(rec.photoEnd);
      await putRecord(rec, { start: true, end: true });
      restoredCount++;
    }
  } catch (e) {
    alert(`復元中にエラーが発生しました（${restoredCount}件まで復元済みです）。ファイルが壊れている可能性があります。`);
    return;
  }

  if (payload.name) setUserName(payload.name);
  if (payload.vehicleYear) setVehicleField("vehicleYear", payload.vehicleYear);
  if (payload.vehicleModel) setVehicleField("vehicleModel", payload.vehicleModel);
  if (payload.engineDisplacement) setVehicleField("engineDisplacement", payload.engineDisplacement);
  if (payload.boxEmail) setBoxEmail(payload.boxEmail);
  if (payload.theme) {
    setTheme(payload.theme);
    updateThemeToggleIcon();
  }
  if (typeof payload.autoBackup === "boolean") setAutoBackupSetting(payload.autoBackup);
  if (typeof payload.autoBackupIntervalHours === "number") {
    setAutoBackupIntervalHours(payload.autoBackupIntervalHours);
  }
  if (typeof payload.showReminder === "boolean") setShowReminderSetting(payload.showReminder);
  if (typeof payload.saveOriginal === "boolean") setSaveOriginalSetting(payload.saveOriginal);
  saveOriginalCheckbox.checked = getSaveOriginalSetting();

  if (Array.isArray(payload.destHistory)) {
    // 文字列以外の要素が混じっていると、後で行き先チップの描画時に例外が出て
    // 画面が開けなくなるため、復元時に取り除いておく
    const cleaned = payload.destHistory.filter((x) => typeof x === "string");
    try {
      localStorage.setItem(DEST_HISTORY_KEY, JSON.stringify(cleaned));
    } catch (e) {
      /* ignore */
    }
  }
  if (typeof payload.destHistoryMax === "number") setDestHistoryMax(payload.destHistoryMax);
  if (Array.isArray(payload.pinnedDest)) {
    setPinnedDest(payload.pinnedDest.filter((x) => typeof x === "string"));
  }

  if (payload.sentLog && typeof payload.sentLog === "object") {
    // 既存の送信済み記録を消してしまわないよう、日付ごとに新しい方のタイムスタンプを残す
    const merged = getSentLog();
    for (const [key, ts] of Object.entries(payload.sentLog)) {
      if (!merged[key] || ts > merged[key]) merged[key] = ts;
    }
    try {
      localStorage.setItem(SENT_LOG_KEY, JSON.stringify(merged));
    } catch (e) {
      /* ignore */
    }
  }

  // 設定画面を開いたまま復元した場合に表示が古いままにならないようにする
  if (!settingsView.hidden) loadSettingsFields();

  alert(`${restoredCount}件のデータを復元しました。`);
}

async function saveCurrentDetail(options = {}) {
  // 中抜けチェックを入れた直後、まだ数値を何も入力していない段階で
  // 写真保存やアプリのバックグラウンド化など「途中の自動保存」が挟まると、
  // 中抜けフラグだけを勝手に消してしまわないよう、既定では自己修復を行わない。
  // 実際に画面を閉じる操作(closeDetailToList/Home、設定へ移動)と、
  // チェックボックス自身の変更時だけ明示的に有効化する。
  const { skipBreakSelfHeal = true } = options;
  if (!currentDetailDate || detailLoading) return;
  if (!detailDirty) return; // 何も操作していない日は、前日分の引き継ぎ表示だけでレコードを作らない
  const s = startInput.value !== "" ? parseFloat(startInput.value) : null;
  const e = endInput.value !== "" ? parseFloat(endInput.value) : null;
  let hasBreak = breakCheckbox.checked;
  const s2 = hasBreak && start2Input.value !== "" ? parseFloat(start2Input.value) : null;
  const e2 = hasBreak && end2Input.value !== "" ? parseFloat(end2Input.value) : null;
  if (!skipBreakSelfHeal && s == null && e == null && s2 == null && e2 == null) {
    // 開始/終了/中抜けの数値が全て空なら、中抜けフラグだけが残らないようにする
    hasBreak = false;
    if (breakCheckbox.checked) breakCheckbox.checked = false;
  }
  // 写真は変えたスロットだけ images に書く（それ以外の保存で画像を書き直すと、iPhoneで壊れることがある）
  const writes = { start: photoWrite.start, end: photoWrite.end };
  const savedStart = currentPhotoStart;
  const savedEnd = currentPhotoEnd;
  await putRecord(
    {
      date: currentDetailDate,
      destination: destinationInput.value,
      start: s,
      end: e,
      hasBreak,
      start2: s2,
      end2: e2,
      photoStart: savedStart,
      photoEnd: savedEnd,
      updatedAt: Date.now(),
    },
    writes
  );
  // 保存している間に写真がまた変わっていたら、その分は次の保存で書く
  if (writes.start && currentPhotoStart === savedStart) photoWrite.start = false;
  if (writes.end && currentPhotoEnd === savedEnd) photoWrite.end = false;
}

// 保存失敗時に静かに握りつぶさず、必ずユーザーに知らせる(戻る/中抜け解除など「保存できて
// いる前提」で処理が続く箇所で、失敗に気づけないまま進んでしまうのを防ぐ)
async function saveDetailWithErrorAlert(options = {}) {
  try {
    await saveCurrentDetail(options);
    return true;
  } catch (err) {
    console.error("save failed", err);
    alert("保存に失敗しました。もう一度お試しください。");
    return false;
  }
}

async function closeDetailToList() {
  const saved = await saveDetailWithErrorAlert({ skipBreakSelfHeal: false });
  if (!saved) return; // 保存できていない可能性があるため、一覧には戻らない
  currentDetailDate = null;
  detailView.hidden = true;
  if (detailReturnTarget === "calendar") {
    calendarView.hidden = false;
    await renderCalendar();
  } else {
    listView.hidden = false;
    await renderList();
  }
  await maybeAutoBackup();
}

async function closeDetailToHome() {
  const saved = await saveDetailWithErrorAlert({ skipBreakSelfHeal: false });
  if (!saved) return; // 保存できていない可能性があるため、ホームには戻らない
  currentDetailDate = null;
  detailView.hidden = true;
  await showSection("home");
  await maybeAutoBackup();
}

async function maybeAutoBackup() {
  if (!getAutoBackupSetting()) return;
  const now = Date.now();
  const intervalMs = getAutoBackupIntervalHours() * 60 * 60 * 1000;
  if (now - getLastAutoBackupAt() < intervalMs) return;
  setLastAutoBackupAt(now); // キャンセルされても再送を連発しないよう先に記録
  await exportCurrentPeriod({ skipConfirm: true, periodStart: periodForQuickSend(new Date()), markSent: false });
}

/* ---------- スプレッドシート送信（試験） ----------
   GAS(Google Apps Script)の受け口に、1期間分のデータを送って「走行記録」シートへ反映する。
   合言葉はアプリのコード(公開リポジトリ)に入れず、各端末の設定(localStorage)に持つ。
   Box送信は残してある(こちらが定着するまでの予備) */
const GAS_URL_KEY = "koutsuu-kiroku-gas-url";
const GAS_TOKEN_KEY = "koutsuu-kiroku-gas-token";
// 人ごとの合言葉（会社のメールで本人確認して受け取る。2026-11-28〜）。受け口のURLはアプリに内蔵して、設定リンクを配らなくてよくする
const GAS_PTOKEN_KEY = "koutsuu-kiroku-gas-ptoken";
const GAS_PEMAIL_KEY = "koutsuu-kiroku-gas-pemail"; // 本人確認したメール（合言葉と組で使う）
const GAS_DEFAULT_URL = "https://script.google.com/macros/s/AKfycbwlMeOXzybBihYGkq-6P-Jpb5s2Bd0e_7GRUsoBm-0ARqZOdPHDIMfRNoX0VG5YCR0R/exec";
function getGasUrl() {
  return getLocal(GAS_URL_KEY) || GAS_DEFAULT_URL;
}
function hasPersonalToken() {
  return !!(getLocal(GAS_PTOKEN_KEY) && getLocal(GAS_PEMAIL_KEY));
}
const GAS_SENT_KEY = "koutsuu-kiroku-gas-sent";
const GAS_EMAIL_KEY = "koutsuu-kiroku-gas-email";
const GAS_PERSONAL_URL_KEY = "koutsuu-kiroku-gas-personal-url";
const GAS_PHOTO_UPLOADED_KEY = "koutsuu-kiroku-gas-photo-uploaded"; // 送った写真 {"日付|区分": 画像のバイト数}
const GAS_URL_PREFIX = "https://script.google.com/macros/s/";

function getLocal(key) {
  try {
    return localStorage.getItem(key) || "";
  } catch (e) {
    return "";
  }
}

// 保存できたかを true / false で返す（保存できないのに「設定を入れました」と表示しないため）
function setLocal(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (e) {
    return false;
  }
}

function loadGasFields() {
  refreshMailSetup();
  gasUrlInput.value = getLocal(GAS_URL_KEY);
  gasTokenInput.value = getLocal(GAS_TOKEN_KEY);
  gasEmailInput.value = getLocal(GAS_EMAIL_KEY);
  populateGasPeriodSelect();
  updateGasStatus();
  updateGasPersonalLink();
}

// 送る期間の選択肢（今の期間・前の期間・その前）。締めの直後(16〜25日)で、前の期間をまだ送っていなければ、前の期間を初期選択にする
function populateGasPeriodSelect() {
  const today = new Date();
  const cur = periodStartFor(today);
  const periods = [cur, shiftPeriod(cur, -1), shiftPeriod(cur, -2)];
  const labels = ["今の期間", "前の期間", "その前の期間"];
  let log = {};
  try {
    log = JSON.parse(getLocal(GAS_SENT_KEY) || "{}") || {};
  } catch (e) {}
  const keepValue = gasPeriodSelect.value;
  gasPeriodSelect.innerHTML = periods
    .map((p, i) => `<option value="${fmtKey(p)}">${labels[i]}（${p.getMonth() + 1}/${p.getDate()}〜${periodEndFor(p).getMonth() + 1}/${periodEndFor(p).getDate()}）</option>`)
    .join("");
  const prevKey = fmtKey(periods[1]);
  const d = today.getDate();
  const defaultKey = !log[prevKey] && d >= CUTOFF_DAY && d <= 25 ? prevKey : fmtKey(cur);
  gasPeriodSelect.value = keepValue && periods.some((p) => fmtKey(p) === keepValue) ? keepValue : defaultKey;
}

// 送信すると作られる「あなた専用のスプレッドシート」へのリンク
const GAS_PERSONAL_URL_PREFIX = "https://docs.google.com/";
function updateGasPersonalLink() {
  const url = getLocal(GAS_PERSONAL_URL_KEY);
  const ok = url.startsWith(GAS_PERSONAL_URL_PREFIX); // 想定外のアドレス(javascript: など)はリンクにしない
  gasPersonalLink.hidden = !ok;
  if (ok) gasPersonalLink.href = url;
}

function setGasStatus(text) {
  gasStatusText.textContent = text;
}

function updateGasStatus() {
  let log = {};
  try {
    log = JSON.parse(getLocal(GAS_SENT_KEY) || "{}");
  } catch (e) {}
  // 壊れた記録があっても、設定画面全体が止まらないようにする
  const entries = Object.entries(log || {}).filter(([, v]) => v && Number.isFinite(v.at));
  const latest = entries.sort((a, b) => b[1].at - a[1].at)[0];
  if (!latest) {
    setGasStatus(isGasConfigured() ? "設定済み（まだ送っていません）" : "未設定");
    return;
  }
  const d = new Date(latest[1].at);
  setGasStatus(`前回の送信: ${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}（${latest[0].slice(5).replace("-", "/")}始まりの期間）`);
}

// timeoutMs: 写真のように大きいものを送るときは長めにする（携帯回線で30秒だと間に合わないことがある）
async function gasRequest(action, extra = {}, { timeoutMs = 30000, open = false } = {}) {
  const url = getGasUrl();
  const token = getLocal(GAS_TOKEN_KEY);
  const auth = {};
  if (token) auth.token = token;
  if (hasPersonalToken()) {
    auth.personalToken = getLocal(GAS_PTOKEN_KEY);
    auth.email = getLocal(GAS_PEMAIL_KEY);
  }
  if (!open && !auth.token && !auth.personalToken) throw new Error("「会社のメールで設定する」で設定してください");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    // text/plain にすると事前確認(プリフライト)が要らず、GASが受け取れる
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...auth, action, appVersion: String(APP_VERSION), ...extra }),
      redirect: "follow",
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`通信エラー(${res.status})`);
    let data;
    try {
      data = await res.json();
    } catch (e) {
      throw new Error("返事を読み取れません（URLが違うかもしれません）");
    }
    if (!data.ok) throw new Error(data.error === "unauthorized" ? "合言葉が違います" : data.error || "送信に失敗しました");
    return data;
  } catch (e) {
    if (e.name === "AbortError") throw new Error("時間内に返事がありませんでした");
    if (e instanceof TypeError) throw new Error("通信できませんでした（電波やURLを確かめてください）");
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

// 設定リンク(…/#gas=<URLと合言葉>)を開いたら、受け口の設定を入れてアドレスから消す
let gasSetupFromLink = false;

// 設定リンク全体(https://…/#gas=…)・「#gas=…」・中身だけ、のどれでも読めるようにする
function parseGasSetup(text) {
  const t = String(text || "").trim();
  const m = t.match(/gas=([A-Za-z0-9_-]+)/) || t.match(/^([A-Za-z0-9_-]{40,})$/);
  if (!m) return null;
  try {
    const b64 = m[1].replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
    const cfg = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    if (typeof cfg.u === "string" && cfg.u.startsWith(GAS_URL_PREFIX) && /^[A-Za-z0-9]{16,}$/.test(cfg.t || "")) {
      return { url: cfg.u, token: cfg.t };
    }
  } catch (e) {
    /* 読めないリンクは無視する */
  }
  return null;
}

function applyGasSetupFromHash() {
  if (!/^#gas=/.test(location.hash)) return;
  const cfg = parseGasSetup(location.hash);
  if (cfg) {
    gasSetupFromLink = setLocal(GAS_URL_KEY, cfg.url) && setLocal(GAS_TOKEN_KEY, cfg.token);
  }
  history.replaceState(null, "", location.pathname + location.search);
}
applyGasSetupFromHash();

// iPhoneのホーム画面アプリはSafariと保存領域が別で、リンクを開いても設定が入らないため、貼り付けでも入れられるようにする
gasLinkApplyBtn.addEventListener("click", () => {
  const cfg = parseGasSetup(gasLinkInput.value);
  if (!cfg) {
    setGasStatus("× リンクを読み取れませんでした。受け取ったリンクを全部コピーして貼り付けてください");
    return;
  }
  if (!(setLocal(GAS_URL_KEY, cfg.url) && setLocal(GAS_TOKEN_KEY, cfg.token))) {
    setGasStatus("× この端末では設定を保存できませんでした（プライベートブラウズ等の可能性があります）");
    return;
  }
  gasLinkInput.value = "";
  loadGasFields();
  setGasStatus("✓ 設定を入れました。「接続テスト」で確かめてください");
});

gasUrlInput.addEventListener("blur", () => {
  setLocal(GAS_URL_KEY, gasUrlInput.value.trim());
  updateGasStatus();
});
gasTokenInput.addEventListener("blur", () => {
  setLocal(GAS_TOKEN_KEY, gasTokenInput.value.trim());
  updateGasStatus();
});
gasEmailInput.addEventListener("blur", () => {
  setLocal(GAS_EMAIL_KEY, gasEmailInput.value.trim());
});

gasTestBtn.addEventListener("click", async () => {
  setLocal(GAS_URL_KEY, gasUrlInput.value.trim());
  setLocal(GAS_TOKEN_KEY, gasTokenInput.value.trim());
  gasTestBtn.disabled = true;
  setGasStatus("接続を確かめています…");
  try {
    await gasRequest("ping");
    setGasStatus("✓ 接続できました（合言葉も正しいです）");
  } catch (e) {
    setGasStatus(`× 接続できませんでした: ${e.message}`);
  } finally {
    gasTestBtn.disabled = false;
  }
});

function isGasConfigured() {
  return !!getGasUrl() && (!!getLocal(GAS_TOKEN_KEY) || hasPersonalToken());
}

// 送信中〜結果の画面（送れたのか分からないまま元の画面に戻らないように、結果を見て閉じてもらう）
function showSendProgress(detail) {
  sendSpinner.hidden = false;
  sendResultIcon.hidden = true;
  sendTitle.textContent = "スプレッドシートへ送信中…";
  sendDetail.textContent = detail;
  sendSheetLink.hidden = true;
  sendCloseBtn.hidden = true;
  sendOverlay.classList.remove("isError");
  sendOverlay.hidden = false;
}

function showSendResult(ok, title, detail, sheetUrl) {
  sendSpinner.hidden = true;
  sendResultIcon.hidden = false;
  sendResultIcon.textContent = ok ? "✓" : "!";
  sendOverlay.classList.toggle("isError", !ok);
  sendTitle.textContent = title;
  sendDetail.textContent = detail;
  sendSheetLink.hidden = !sheetUrl;
  if (sheetUrl) sendSheetLink.href = sheetUrl;
  sendCloseBtn.hidden = false;
  sendOverlay.hidden = false;
  sendCloseBtn.focus();
}

sendCloseBtn.addEventListener("click", () => {
  sendOverlay.hidden = true;
  maybeApplyUpdate();
});

// 1期間分をスプレッドシートへ送る。送れたら true（キャンセル・失敗は false）。
// silent: 確認ダイアログも結果表示も出さない（自動バックアップ用）
async function submitPeriodToGas(start, { silent = false } = {}) {
  const name = getUserName();
  if (!name) {
    if (!silent) alert("氏名が未設定です。設定画面で氏名を入力してから送信してください。");
    return false;
  }
  try {
    const payload = await buildPeriodPayload(start, name);
    const filled = payload.records.filter((r) => r.start != null && r.end != null).length;
    if (
      !silent &&
      !confirm(
        `${payload.periodStart} 〜 ${payload.periodEnd} の記録（入力済み ${filled}日）を、スプレッドシートへ送ります。
同じ日付は上書きされます。よろしいですか？`
      )
    ) {
      return false;
    }
    const periodLabel = `${payload.periodStart.slice(5).replace("-", "/")}〜${payload.periodEnd.slice(5).replace("-", "/")}`;
    if (!silent) {
      setGasStatus("送信中…");
      showSendProgress(`${periodLabel}（入力済み ${filled}日）\n初めての送信は、専用シートを作るため少し時間がかかります`);
    }
    const email = getLocal(GAS_EMAIL_KEY);
    // auto: 自動バックアップ。GAS は走行記録シートにだけ入れ、専用シートは書き換えない
    const res = await gasRequest("submitPeriod", { ...payload, email, auto: silent });
    // 自動バックアップ（silent）は「提出した」扱いにしない（先月分の確認や送る期間の初期値がずれるため）
    if (!silent) {
      let log = {};
      try {
        log = JSON.parse(getLocal(GAS_SENT_KEY) || "{}");
      } catch (e) {}
      log[payload.periodStart] = { at: Date.now(), added: res.added, updated: res.updated, removed: res.removed };
      setLocal(GAS_SENT_KEY, JSON.stringify(log));
    }
    updateGasStatus();
    if (res.personal && typeof res.personal.url === "string" && res.personal.url.startsWith(GAS_PERSONAL_URL_PREFIX)) {
      setLocal(GAS_PERSONAL_URL_KEY, res.personal.url);
      updateGasPersonalLink();
      if (res.personal.error) setGasStatus(`${gasStatusText.textContent}
${res.personal.error}`);
    } else if (res.personal && res.personal.pending) {
      setGasStatus(`${gasStatusText.textContent}
${res.personal.pending}`);
    } else if (res.personal && res.personal.skipped) {
      setGasStatus(`${gasStatusText.textContent}
メールアドレス（@kk35.jp）を入れると、あなた専用のシートが作られます`);
    } else if (res.personal && res.personal.error) {
      setGasStatus(`${gasStatusText.textContent}
専用シートの更新に失敗しました: ${res.personal.error}`);
    }
    if (!silent && Array.isArray(res.incompleteDays) && res.incompleteDays.length) {
      const days = res.incompleteDays.map((d) => String(d).slice(5).replace("-", "/")).join("、");
      setGasStatus(`${gasStatusText.textContent}
※ 始針か終針が空の日は、専用シートに入りません: ${days}`);
    }
    if (!silent) {
      const notes = [`${periodLabel}（入力済み ${filled}日）`, `追加${res.added}・更新${res.updated}・削除${res.removed}`];
      if (res.personal && res.personal.pending) notes.push(res.personal.pending);
      if (res.personal && res.personal.error) notes.push(`専用シートの更新に失敗しました: ${res.personal.error}`);
      if (Array.isArray(res.incompleteDays) && res.incompleteDays.length) {
        notes.push(`※ 始針か終針が空の日は専用シートに入りません: ${res.incompleteDays.map((d) => String(d).slice(5).replace("-", "/")).join("、")}`);
      }
      showSendResult(true, "送信しました", notes.join("\n"), getLocal(GAS_PERSONAL_URL_KEY));
    }
    // 記録が送れたら、その期間のメーター写真を裏で1枚ずつ送る（結果画面は待たせない）
    uploadPeriodPhotos(payload, name, email);
    return true;
  } catch (e) {
    setGasStatus(`× 送れませんでした: ${e.message}`);
    if (!silent) showSendResult(false, "送れませんでした", `${e.message}\n電波のよい所で、もう一度送ってください`);
    return false;
  }
}

/* ---------- メーター写真の送信（読み取り用のデータ集め） ----------
   記録の送信が済んだあと、その期間の写真を幅1280pxに縮めて1枚ずつ GAS に預ける。
   送った写真は端末に覚えておき（日付|区分 → バイト数）、同じ写真は二度送らない。
   写真を撮り直すとバイト数が変わるので、そのときだけ送り直す */
const PHOTO_UPLOAD_MAX_WIDTH = 1280;

function getUploadedPhotos() {
  try {
    return JSON.parse(getLocal(GAS_PHOTO_UPLOADED_KEY) || "{}") || {};
  } catch (e) {
    return {};
  }
}

// JPEG に縮めて base64（data: の前置きなし）で返す。GAS が受け取れる大きさ（base64 で 650KB）に
// 収まるまで、画質 → 幅 の順に落とす（iPhone の細かい写真は 1280px でも 700KB を超えることがある）
const PHOTO_UPLOAD_MAX_B64 = 650000;

async function shrinkPhotoForUpload(blob) {
  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("写真を読み込めません"));
      el.src = url;
    });
    const tries = [
      [PHOTO_UPLOAD_MAX_WIDTH, 0.8],
      [PHOTO_UPLOAD_MAX_WIDTH, 0.7],
      [PHOTO_UPLOAD_MAX_WIDTH, 0.6],
      [1024, 0.7],
      [896, 0.7],
      [768, 0.65],
    ];
    let last = "";
    for (const [maxW, quality] of tries) {
      const scale = Math.min(1, maxW / img.naturalWidth);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", quality);
      last = dataUrl.slice(dataUrl.indexOf(",") + 1);
      if (last.length <= PHOTO_UPLOAD_MAX_B64) break;
    }
    return last;
  } finally {
    URL.revokeObjectURL(url);
  }
}

let photoUploadRunning = false;

async function uploadPeriodPhotos(payload, name, email) {
  if (photoUploadRunning) return;
  photoUploadRunning = true;
  try {
    const uploaded = getUploadedPhotos();
    const jobs = [];
    const records = await getRecordsInRange(payload.periodStart, payload.periodEnd);
    for (const r of records) {
      if (r.hasPhotoStart) jobs.push({ date: r.date, slot: "start", value: r.start });
      if (r.hasPhotoEnd) jobs.push({ date: r.date, slot: "end", value: r.end });
    }
    let sent = 0;
    let failed = 0;
    let skipped = 0;
    for (let i = 0; i < jobs.length; i++) {
      const job = jobs[i];
      const key = `${job.date}|${job.slot}`;
      try {
        const blob = await getImage(job.date, job.slot);
        if (!blob) {
          skipped++;
          continue;
        }
        if (uploaded[key] === blob.size) {
          skipped++;
          continue;
        }
        setGasStatus(`写真を送っています ${i + 1}/${jobs.length}`);
        const image = await shrinkPhotoForUpload(blob);
        await gasRequest("uploadPhoto", { name, email, date: job.date, slot: job.slot, value: job.value, image }, { timeoutMs: 90000 });
        uploaded[key] = blob.size;
        setLocal(GAS_PHOTO_UPLOADED_KEY, JSON.stringify(uploaded));
        sent++;
      } catch (e) {
        console.warn("photo upload failed", key, e);
        failed++;
        if (e instanceof TypeError || /通信できません|時間内に返事/.test(e.message)) break; // 電波が無いときは続けない
      }
    }
    updateGasStatus();
    if (sent || failed) {
      setGasStatus(`${gasStatusText.textContent}\n写真: ${sent}枚を送りました${failed ? `（${failed}枚は送れず、次回に送ります）` : ""}`);
    }
  } finally {
    photoUploadRunning = false;
  }
}

/* ---------- 写真から数字を読み取る（試験中） ----------
   設定で有効にすると、メーター写真を撮った直後にその1枚を GAS へ預け、PC側の読み取り係が読んだ数字を
   20秒おきに取りに行く。数字が届いたら、欄が空ならそのまま入れて「要確認」と案内し、
   すでに別の数字が入っていれば上書きせずに「写真の数字」として並べて見せる */
const OCR_AUTO_KEY = "koutsuu-kiroku-ocr-auto";
const OCR_QUEUE_KEY = "koutsuu-kiroku-ocr-queue"; // {"日付|区分": {at, typed}} 送信待ちの写真
const OCR_PENDING_KEY = "koutsuu-kiroku-ocr-pending"; // {"日付|区分": {fileId, at}} 預けて読み取り待ち
const OCR_RESULT_KEY = "koutsuu-kiroku-ocr-result"; // {"日付|区分": {read, at}} 読めなかったときは read: null
const OCR_POLL_MS = 20000;
const OCR_GIVE_UP_MS = 24 * 60 * 60 * 1000; // 預けてから24時間たっても読まれなければ諦める（PCが止まっている等。昼間は1時間おきにしか読まないため）
const OCR_QUEUE_GIVE_UP_MS = 7 * 24 * 60 * 60 * 1000; // 送れないまま7日たった写真は送らない（圏外で撮って翌朝開く等は送る）

function getOcrAutoSetting() {
  return getLocal(OCR_AUTO_KEY) === "1";
}

function setOcrAutoSetting(value) {
  setLocal(OCR_AUTO_KEY, value ? "1" : "0");
}

function readJsonLocal(key) {
  try {
    return JSON.parse(getLocal(key) || "{}") || {};
  } catch (e) {
    return {};
  }
}

// withCheck: 「確認した」ボタンを付ける（人が見るまで案内を残し、押したら消す）
function showOcrHint(slot, text, cls, withCheck = false) {
  const el = slot === "start" ? ocrHintStart : ocrHintEnd;
  el.className = "ocrHint" + (cls ? ` ${cls}` : "");
  el.textContent = text || "";
  if (text && withCheck) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ocrCheckBtn";
    btn.textContent = "確認した";
    btn.addEventListener("click", (ev) => {
      ev.preventDefault();
      markOcrChecked(slot);
    });
    el.appendChild(btn);
  }
  el.hidden = !text;
}

// 読み取った数字を人が見たことにする（案内を消す）。欄を自分で打ち替えたときも同じ扱い
function markOcrChecked(slot) {
  if (!currentDetailDate) return;
  const key = `${currentDetailDate}|${slot}`;
  const results = readJsonLocal(OCR_RESULT_KEY);
  if (results[key]) {
    results[key].checked = true;
    setLocal(OCR_RESULT_KEY, JSON.stringify(results));
  }
  refreshOcrHints(currentDetailDate);
}

// 欄を人が触ったら：空にしたら案内を消す、数字を入れ直したら確認済みにする
for (const [slot, input] of [["start", startInput], ["end", endInput]]) {
  input.addEventListener("input", () => {
    if (!currentDetailDate) return;
    if (input.value !== "") markOcrChecked(slot);
    else refreshOcrHints(currentDetailDate);
  });
}

// 写真の下に出す進み具合（送信中 → 送信済み・数字を受け取り中 → 受け取り済み）
function showPhotoStatus(slot, text, cls) {
  const el = slot === "start" ? photoStatusStart : photoStatusEnd;
  el.className = "photoStatus" + (cls ? ` ${cls}` : "");
  el.textContent = text || "";
  el.hidden = !text;
}

// 開いている日の、読み取りの状態を欄の下に出す（openDetail から呼ぶ）
function refreshOcrHints(dateKey) {
  const queue = readJsonLocal(OCR_QUEUE_KEY);
  const pending = readJsonLocal(OCR_PENDING_KEY);
  const results = readJsonLocal(OCR_RESULT_KEY);
  for (const slot of ["start", "end"]) {
    const key = `${dateKey}|${slot}`;
    const input = slot === "start" ? startInput : endInput;
    if (queue[key] && ocrLastError[key]) {
      showPhotoStatus(slot, "送れませんでした（次に開いたときに送り直します）", "isError");
      showOcrHint(slot, `写真を送れませんでした: ${ocrLastError[key]}`, "isWaiting");
    } else if (queue[key]) {
      showPhotoStatus(slot, "写真を送信中…（閉じると次回に持ち越し）", "isBusy");
      showOcrHint(slot, "");
    } else if (pending[key]) {
      showPhotoStatus(slot, "送信済み・数字を受け取り中…（閉じてOK）", "isBusy");
      showOcrHint(slot, "読み取りには数分かかります", "isWaiting");
    } else if (results[key] && results[key].read == null && !results[key].checked) {
      showPhotoStatus(slot, "送信済み・数字は読めませんでした", "isError");
      showOcrHint(slot, "写真から数字を読み取れませんでした。手で入れてください", "isWaiting");
    } else if (results[key] && results[key].read != null && !results[key].checked && input.value !== "" && parseFloat(input.value) === results[key].read) {
      // 人が見るまで残す（「確認した」を押すか、欄を自分で打ち替えると消える）
      showPhotoStatus(slot, "数字を受け取りました", "isDone");
      showOcrHint(slot, "写真から読み取った数字です。写真と見比べてください", "", true);
    } else if (results[key] && results[key].read != null && !results[key].checked && input.value !== "") {
      showPhotoStatus(slot, "数字を受け取りました", "isDone");
      showOcrHint(slot, `写真の数字は ${results[key].read} と読めました（欄と違います）`, "isDiff", true);
    } else {
      // 確認済み・欄を空にした・結果なし → 何も出さない
      showPhotoStatus(slot, "");
      showOcrHint(slot, "");
    }
  }
}

// 写真を撮った直後に呼ぶ。設定が有効で、スプレッドシート送信が設定済みのときだけ動く。
// まず「送信待ち」に入れてから送る。撮ってすぐアプリを閉じても、次に開いたときに送られる
async function startOcrForSlot(dateKey, slot, blob) {
  if (!getOcrAutoSetting() || !isGasConfigured() || !blob) {
    cancelOcrForSlot(dateKey, slot); // 読み取りを切っていても、撮り直す前の写真の数字は入れない
    return;
  }
  const key = `${dateKey}|${slot}`;
  const input = slot === "start" ? startInput : endInput;
  const typed = currentDetailDate === dateKey && input.value !== "" ? parseFloat(input.value) : null;
  const queue = readJsonLocal(OCR_QUEUE_KEY);
  queue[key] = { at: Date.now(), typed };
  setLocal(OCR_QUEUE_KEY, JSON.stringify(queue));
  const results = readJsonLocal(OCR_RESULT_KEY);
  delete results[key];
  setLocal(OCR_RESULT_KEY, JSON.stringify(results));
  // 撮り直したときは、前の写真の読み取り待ちを捨てる（前の写真の数字が新しい写真の数字として入らないように）
  const pending = readJsonLocal(OCR_PENDING_KEY);
  if (pending[key]) {
    delete pending[key];
    setLocal(OCR_PENDING_KEY, JSON.stringify(pending));
  }
  if (currentDetailDate === dateKey) refreshOcrHints(dateKey);
  processOcrQueue();
}

// 写真を消したとき・前回の終了写真に差し替えたときに呼ぶ。その欄の送信待ち・読み取り待ち・結果をすべて捨てる
// （消した写真の数字があとから欄に入ったり、消した写真の案内が残ったりしないように）
function cancelOcrForSlot(dateKey, slot) {
  const key = `${dateKey}|${slot}`;
  for (const storeKey of [OCR_QUEUE_KEY, OCR_PENDING_KEY, OCR_RESULT_KEY]) {
    const map = readJsonLocal(storeKey);
    if (map[key]) {
      delete map[key];
      setLocal(storeKey, JSON.stringify(map));
    }
  }
  delete ocrLastError[key];
  if (currentDetailDate === dateKey) refreshOcrHints(dateKey);
}

let ocrQueueRunning = false;

// 送信待ちの写真を1枚ずつ GAS へ預ける（アプリを開いたとき・画面に戻ったときにも呼ぶ）
async function processOcrQueue() {
  if (ocrQueueRunning || !isGasConfigured() || document.visibilityState !== "visible") return;
  const queue = readJsonLocal(OCR_QUEUE_KEY);
  const keys = Object.keys(queue);
  if (!keys.length) return;
  const name = getUserName();
  if (!name) return;
  ocrQueueRunning = true;
  let stoppedByError = false;
  // 送っている間に撮られた写真（別の日・撮り直し）は、送信待ちに新しく入っている
  const isStillSameJob = (key, job) => {
    const latest = readJsonLocal(OCR_QUEUE_KEY)[key];
    return !!latest && !!job && latest.at === job.at;
  };
  try {
    for (const key of keys) {
      const job = queue[key];
      const [dateKey, slot] = key.split("|");
      // 保存し直されている最新の送信待ちを読み直して、この写真の分だけ消す（後から入った写真を消さない）
      const drop = () => {
        const latest = readJsonLocal(OCR_QUEUE_KEY);
        if (latest[key] && (!job || latest[key].at === job.at)) {
          delete latest[key];
          setLocal(OCR_QUEUE_KEY, JSON.stringify(latest));
        }
        if (currentDetailDate === dateKey) refreshOcrHints(dateKey);
      };
      if (!job || Date.now() - (job.at || 0) > OCR_QUEUE_GIVE_UP_MS) {
        drop();
        continue;
      }
      let blob;
      try {
        blob = await getImage(dateKey, slot);
      } catch (e) {
        blob = null;
      }
      if (!blob) {
        drop(); // 写真が消されていれば送るものが無い
        continue;
      }
      try {
        const image = await shrinkPhotoForUpload(blob);
        const body = { name, email: getLocal(GAS_EMAIL_KEY), date: dateKey, slot, value: job.typed, image };
        let res;
        try {
          res = await gasRequest("uploadPhoto", body, { timeoutMs: 90000 });
        } catch (e) {
          // 電波の揺れで1回落ちることがあるので、少し待って1回だけやり直す
          await new Promise((r) => setTimeout(r, 3000));
          res = await gasRequest("uploadPhoto", body, { timeoutMs: 90000 });
        }
        // 送っている間に撮り直されていたら、古い写真の読み取りは待たない（新しい写真が次に送られる）
        if (isStillSameJob(key, job)) {
          const pending = readJsonLocal(OCR_PENDING_KEY);
          pending[key] = { fileId: res.fileId, at: Date.now() };
          setLocal(OCR_PENDING_KEY, JSON.stringify(pending));
        }
        // 送信ボタンのときに同じ写真を送り直さないよう、送った印も付ける（差し替え・削除された写真の印は付けない）
        if (isStillSameJob(key, job)) {
          const uploaded = getUploadedPhotos();
          uploaded[key] = blob.size;
          setLocal(GAS_PHOTO_UPLOADED_KEY, JSON.stringify(uploaded));
        }
        drop();
      } catch (e) {
        console.warn("ocr upload failed", key, e);
        ocrLastError[key] = e.message;
        if (currentDetailDate === dateKey) refreshOcrHints(dateKey);
        if (/大きすぎ/.test(e.message)) {
          drop(); // 縮めても入らない写真はこれ以上やり直さない
          continue;
        }
        stoppedByError = true;
        break; // 通信の失敗は次の機会に（残りも同じ結果になりやすい）
      }
    }
  } finally {
    ocrQueueRunning = false;
    // 送っている間に新しく入った写真があれば、続けて送る
    if (!stoppedByError && Object.keys(readJsonLocal(OCR_QUEUE_KEY)).length) {
      setTimeout(processOcrQueue, 0);
    } else {
      pollOcrResults();
    }
  }
}

const ocrLastError = {}; // {"日付|区分": 直近の送信失敗の理由}（画面の案内用、保存はしない）

// 読み取り結果を欄や記録に入れる
async function applyOcrResult(dateKey, slot, read) {
  const key = `${dateKey}|${slot}`;
  const results = readJsonLocal(OCR_RESULT_KEY);
  results[key] = { read, at: Date.now() };
  setLocal(OCR_RESULT_KEY, JSON.stringify(results));
  if (read == null) {
    if (currentDetailDate === dateKey) refreshOcrHints(dateKey);
    return;
  }
  if (currentDetailDate === dateKey && !detailView.hidden && !detailLoading) {
    const input = slot === "start" ? startInput : endInput;
    // 欄が空のときだけ入れる。開始距離に「前回の終了距離」が入っている場合は、そちらの方が確かなので
    // 置き換えず、違えば「欄と違います」の案内で知らせる（読み違いで正しい数字を消さないため）
    if (input.value === "") {
      input.value = String(read);
      detailDirty = true;
      updateSummary();
      try {
        await saveCurrentDetail();
      } catch (e) {
        console.error("ocr save failed", e);
      }
    }
    refreshOcrHints(dateKey);
    return;
  }
  // 別の画面にいるときは、記録の欄が空ならそこへ入れる
  try {
    const rec = await getRecord(dateKey, { images: false });
    if (rec && !rec.noDrive && rec[slot] == null) {
      rec[slot] = read;
      await putRecord(rec);
      if (!listView.hidden) renderList();
      if (!homeView.hidden) renderHome();
      if (!calendarView.hidden) renderCalendar();
    }
  } catch (e) {
    console.error("ocr record update failed", e);
  }
}

let ocrPolling = false;

async function pollOcrResults() {
  if (ocrPolling || document.visibilityState !== "visible" || !isGasConfigured()) return;
  const pending = readJsonLocal(OCR_PENDING_KEY);
  const keys = Object.keys(pending);
  if (!keys.length) return;
  ocrPolling = true;
  try {
    for (const key of keys) {
      const job = pending[key];
      const [dateKey, slot] = key.split("|");
      // 待っている間に別の写真の読み取り待ちが入ることがあるので、最新を読み直して、この写真の分だけ消す
      // （撮り直しで別の写真に変わっていたら false）
      const removeIfSame = () => {
        const latest = readJsonLocal(OCR_PENDING_KEY);
        if (!latest[key] || (job && latest[key].fileId !== job.fileId)) return false;
        delete latest[key];
        setLocal(OCR_PENDING_KEY, JSON.stringify(latest));
        return true;
      };
      if (!job || !job.fileId) {
        removeIfSame();
        if (currentDetailDate === dateKey) refreshOcrHints(dateKey);
        continue;
      }
      let res;
      try {
        res = await gasRequest("photoResult", { fileId: job.fileId });
      } catch (e) {
        break; // 電波が無いときは次の機会に
      }
      if (res.state === "読取済" || res.state === "読取不可") {
        if (removeIfSame()) await applyOcrResult(dateKey, slot, res.state === "読取済" ? res.read : null);
      } else if (Date.now() - (job.at || 0) > OCR_GIVE_UP_MS) {
        // 期限を過ぎても、諦める前に一度は結果を見に行く（アプリを閉じている間に読み終わっていることがあるため）
        removeIfSame();
        if (currentDetailDate === dateKey) refreshOcrHints(dateKey);
      }
    }
  } finally {
    ocrPolling = false;
  }
}

setInterval(pollOcrResults, OCR_POLL_MS);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") processOcrQueue();
});
processOcrQueue(); // 起動時：撮ってすぐ閉じた写真が残っていれば送る

ocrAutoCheckbox.addEventListener("change", () => {
  setOcrAutoSetting(ocrAutoCheckbox.checked);
  showSavedToast();
});

gasSendBtn.addEventListener("click", async () => {
  setLocal(GAS_URL_KEY, gasUrlInput.value.trim());
  setLocal(GAS_TOKEN_KEY, gasTokenInput.value.trim());
  setLocal(GAS_EMAIL_KEY, gasEmailInput.value.trim());
  const [py, pm, pd] = gasPeriodSelect.value.split("-").map(Number);
  const start = new Date(py, pm - 1, pd); // 選んだ期間の開始日（16日）
  gasSendBtn.disabled = true;
  try {
    await submitPeriodToGas(start);
  } finally {
    gasSendBtn.disabled = false;
  }
});

// スプレッドシート送信が設定済みなら、Boxへの共有シートは出さない（設定画面の「予備」ボタンからだけ出す）
gasBoxBackupBtn.addEventListener("click", () => {
  const [py, pm, pd] = gasPeriodSelect.value.split("-").map(Number);
  exportCurrentPeriod({ forceBox: true, periodStart: new Date(py, pm - 1, pd) });
});

/* ---------- イベント ---------- */

prevPeriodBtn.addEventListener("click", () => {
  currentPeriodStart = shiftPeriod(currentPeriodStart, -1);
  renderList();
});

nextPeriodBtn.addEventListener("click", () => {
  currentPeriodStart = shiftPeriod(currentPeriodStart, 1);
  renderList();
});

periodLabelBtn.addEventListener("click", () => {
  if (!periodJumpPanel.hidden) {
    periodJumpPanel.hidden = true;
    return;
  }
  const periodEnd = periodEndFor(currentPeriodStart);
  const currentYear = periodEnd.getFullYear();
  const currentMonth = periodEnd.getMonth() + 1;

  jumpYearSelect.innerHTML = "";
  for (let y = currentYear - 3; y <= currentYear + 1; y++) {
    const opt = document.createElement("option");
    opt.value = String(y);
    opt.textContent = `${y}年`;
    if (y === currentYear) opt.selected = true;
    jumpYearSelect.appendChild(opt);
  }

  jumpMonthSelect.innerHTML = "";
  for (let m = 1; m <= 12; m++) {
    const opt = document.createElement("option");
    opt.value = String(m);
    opt.textContent = `${m}月分`;
    if (m === currentMonth) opt.selected = true;
    jumpMonthSelect.appendChild(opt);
  }

  periodJumpPanel.hidden = false;
});

jumpGoBtn.addEventListener("click", () => {
  const year = parseInt(jumpYearSelect.value, 10);
  const month = parseInt(jumpMonthSelect.value, 10);
  currentPeriodStart = periodStartForEndMonth(year, month);
  periodJumpPanel.hidden = true;
  renderList();
});

jumpTodayBtn.addEventListener("click", () => {
  currentPeriodStart = periodStartFor(new Date());
  periodJumpPanel.hidden = true;
  renderList();
});

nameInput.addEventListener("blur", () => {
  setUserName(nameInput.value.trim());
  showSavedToast();
});

const SETTINGS_SECTION_TITLES = {
  vehicle: "車両管理",
  options: "オプション",
  other: "その他",
};

function updateEmailHint() {
  const boxEmail = getBoxEmail();
  exportHintText.textContent = boxEmail ? `送信先: ${boxEmail}` : "送信先: 未設定";
}

function loadSettingsFields() {
  nameInput.value = getUserName();
  themeSelect.value = getTheme();
  boxEmailInput.value = getBoxEmail();
  updateEmailHint();
  loadGasFields();
  const vehicleInfo = getVehicleInfo();
  populateVehicleYearSelect(vehicleInfo.vehicleYear);
  vehicleModelInput.value = vehicleInfo.vehicleModel;
  engineDisplacementInput.value = vehicleInfo.engineDisplacement;
  autoBackupCheckbox.checked = getAutoBackupSetting();
  autoBackupIntervalSelect.value = String(getAutoBackupIntervalHours());
  autoBackupIntervalRow.hidden = !autoBackupCheckbox.checked;
  showReminderCheckbox.checked = getShowReminderSetting();
  ocrAutoCheckbox.checked = getOcrAutoSetting();
  renderHolidayPicker();
  renderPinnedDestList();
  const destHistoryMax = getDestHistoryMax();
  // プリセットにない値が既に保存されていた場合、無言で変更してしまわないよう選択肢を足しておく
  if (!Array.from(destHistoryMaxInput.options).some((o) => Number(o.value) === destHistoryMax)) {
    const opt = document.createElement("option");
    opt.value = String(destHistoryMax);
    opt.textContent = `${destHistoryMax}件`;
    destHistoryMaxInput.appendChild(opt);
  }
  destHistoryMaxInput.value = String(destHistoryMax);
}

const settingsPanels = document.querySelectorAll(".settingsPanel");
const bottomTabBtns = document.querySelectorAll(".bottomTabBtn");
const bottomTabsNavs = document.querySelectorAll(".bottomTabs");
const BOTTOM_TAB_ORDER = ["home", "vehicle", "options", "other"];

function setActiveBottomTab(target) {
  bottomTabBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === target);
  });
  const index = BOTTOM_TAB_ORDER.indexOf(target);
  if (index === -1) return;
  const leftPercent = ((index + 0.5) / BOTTOM_TAB_ORDER.length) * 100;
  bottomTabsNavs.forEach((nav) => {
    const indicator = nav.querySelector(".bottomTabIndicator");
    if (indicator) indicator.style.left = `${leftPercent}%`;
  });
}

async function showSection(target) {
  // 画面がhidden(display:none)のままインジケーターの位置を変えるとtransitionが効かず
  // 瞬間移動して見えるため、表示を切り替えた後・次のフレームで動かす
  if (target === "home") {
    settingsView.hidden = true;
    listView.hidden = true;
    calendarView.hidden = true;
    homeView.hidden = false;
    requestAnimationFrame(() => setActiveBottomTab(target));
    await renderHome();
    maybeApplyUpdate();
    return;
  }
  loadSettingsFields();
  settingsPanels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== target;
  });
  settingsSectionTitle.textContent = SETTINGS_SECTION_TITLES[target] || "";
  homeView.hidden = true;
  listView.hidden = true;
  calendarView.hidden = true;
  settingsView.hidden = false;
  requestAnimationFrame(() => setActiveBottomTab(target));
}

// 記録詳細画面(detailView)を開いたままお知らせ/ガイド画面に遷移するルートは今のところ無いが、
// 今後の機能追加で発生しても未保存の編集が失われたり画面が二重表示されたりしないようにする防御策
async function flushDetailIfOpen() {
  if (!detailView.hidden) {
    if (!(await saveDetailWithErrorAlert({ skipBreakSelfHeal: false }))) return false; // 保存できていないので、移動しない
    currentDetailDate = null;
    detailView.hidden = true;
  }
  return true;
}

let announceReturnTarget = "home"; // "home" | "other" — お知らせを閉じたときの戻り先

async function openAnnounceView(from) {
  if (!(await flushDetailIfOpen())) return;
  announceReturnTarget = from;
  announceBackLabel.textContent = from === "other" ? "その他" : "ホーム";
  renderAnnounceList();
  homeView.hidden = true;
  listView.hidden = true;
  settingsView.hidden = true;
  guideView.hidden = true;
  announceView.hidden = false;
}

function closeAnnounceView() {
  announceView.hidden = true;
  showSection(announceReturnTarget === "other" ? "other" : "home");
}

let guideReturnTarget = "other"; // "home" | "other" — ガイドを閉じたときの戻り先

async function openGuideView(from) {
  if (!(await flushDetailIfOpen())) return;
  guideReturnTarget = from;
  guideBackLabel.textContent = from === "home" ? "ホーム" : "その他";
  homeView.hidden = true;
  listView.hidden = true;
  settingsView.hidden = true;
  announceView.hidden = true;
  guideView.hidden = false;
}

function closeGuideView() {
  guideView.hidden = true;
  showSection(guideReturnTarget === "home" ? "home" : "other");
}

homeAnnouncement.addEventListener("click", () => openAnnounceView("home"));
openAnnounceFromOtherBtn.addEventListener("click", () => openAnnounceView("other"));
announceBackBtn.addEventListener("click", closeAnnounceView);
openGuideBtn.addEventListener("click", () => openGuideView("other"));
homeGuideBtn.addEventListener("click", () => openGuideView("home"));
// スプレッドシート送信の欄から、ガイドの「月次送信の手順」へ直接飛ぶ
document.getElementById("openMonthlyGuideBtn").addEventListener("click", async () => {
  await openGuideView("other");
  if (!guideView.hidden) document.getElementById("guideMonthly").scrollIntoView({ block: "start" });
});
guideBackBtn.addEventListener("click", closeGuideView);

bottomTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => showSection(btn.dataset.target));
});

openSettingsBtn.addEventListener("click", () => showSection("vehicle"));
homeVehicleBtn.addEventListener("click", () => showSection("vehicle"));
settingsHomeBtn.addEventListener("click", () => showSection("home"));

themeToggleBtn.addEventListener("click", () => {
  const next = getEffectiveTheme() === "dark" ? "light" : "dark";
  setTheme(next);
  themeSelect.value = next;
  updateThemeToggleIcon();
});

goToListBtn.addEventListener("click", async () => {
  currentPeriodStart = periodStartFor(new Date());
  homeView.hidden = true;
  listView.hidden = false;
  await renderList();
});

homeFromListBtn.addEventListener("click", async () => {
  listView.hidden = true;
  homeView.hidden = false;
  await renderHome();
});

startTodayBtn.addEventListener("click", async () => {
  currentPeriodStart = periodStartFor(new Date());
  homeView.hidden = true;
  await openDetail(fmtKey(new Date()));
  if (detailView.hidden) homeView.hidden = false; // 開けなかったときに、画面が真っ白のままにならないようにする
});

// 送信済みか（月次送信の記録か、スプレッドシートへ送った記録のどちらかがあれば送信済み）
function isPeriodSent(periodStartKey) {
  if (getSentAt(periodStartKey)) return true;
  try {
    const gasLog = JSON.parse(getLocal(GAS_SENT_KEY) || "{}") || {};
    return !!gasLog[periodStartKey];
  } catch (e) {
    return false;
  }
}

function periodRangeLabel(start) {
  const end = periodEndFor(start);
  return `${start.getMonth() + 1}/${start.getDate()}〜${end.getMonth() + 1}/${end.getDate()}`;
}

// 先月分がまだ送られていなければ、日付に関係なく「どちらを送るか」を聞く。
// 先月分の記録が1件もない（使い始めたばかり等）なら聞かずに今月分。キャンセルなら null
async function choosePeriodForHomeSend() {
  const current = periodStartFor(new Date());
  const prev = shiftPeriod(current, -1);
  if (isPeriodSent(fmtKey(prev))) return current;
  const prevRecords = await getRecordsInRange(fmtKey(prev), fmtKey(periodEndFor(prev)));
  if (!prevRecords.some((r) => r.start != null || r.end != null)) return current;
  return showPeriodChoice(prev, current);
}

function showPeriodChoice(prev, current) {
  return new Promise((resolve) => {
    sendSpinner.hidden = true;
    sendResultIcon.hidden = true;
    sendSheetLink.hidden = true;
    sendCloseBtn.hidden = true;
    sendOverlay.classList.remove("isError");
    sendTitle.textContent = "どの期間を送りますか？";
    sendDetail.textContent = "先月分がまだ送信されていません";
    sendChoicePrevBtn.textContent = `先月分（${periodRangeLabel(prev)}）`;
    sendChoiceCurBtn.textContent = `今月分（${periodRangeLabel(current)}）`;
    sendChoiceRow.hidden = false;
    sendOverlay.hidden = false;
    const finish = (value) => {
      sendChoiceRow.hidden = true;
      sendOverlay.hidden = true;
      sendChoicePrevBtn.onclick = sendChoiceCurBtn.onclick = sendChoiceCancelBtn.onclick = null;
      resolve(value);
    };
    sendChoicePrevBtn.onclick = () => finish(prev);
    sendChoiceCurBtn.onclick = () => finish(current);
    sendChoiceCancelBtn.onclick = () => finish(null);
    sendChoicePrevBtn.focus();
  });
}

homeExportBtn.addEventListener("click", async () => {
  const start = await choosePeriodForHomeSend();
  if (!start) return;
  currentPeriodStart = start;
  await exportCurrentPeriod();
});

homeReminder.addEventListener("click", () => {
  goToListBtn.click();
});

boxEmailInput.addEventListener("blur", () => {
  setBoxEmail(boxEmailInput.value.trim());
  updateEmailHint();
  showSavedToast();
});

vehicleYearInput.addEventListener("change", () => {
  setVehicleField("vehicleYear", vehicleYearInput.value);
  showSavedToast();
});
vehicleModelInput.addEventListener("blur", () => {
  setVehicleField("vehicleModel", vehicleModelInput.value.trim());
  showSavedToast();
});
engineDisplacementInput.addEventListener("blur", () => {
  setVehicleField("engineDisplacement", engineDisplacementInput.value.trim());
  showSavedToast();
});
autoBackupCheckbox.addEventListener("change", () => {
  setAutoBackupSetting(autoBackupCheckbox.checked);
  autoBackupIntervalRow.hidden = !autoBackupCheckbox.checked;
});

autoBackupIntervalSelect.addEventListener("change", () => {
  setAutoBackupIntervalHours(parseFloat(autoBackupIntervalSelect.value));
  showSavedToast();
});

showReminderCheckbox.addEventListener("change", () => {
  setShowReminderSetting(showReminderCheckbox.checked);
});

addPinnedDestBtn.addEventListener("click", () => {
  const v = pinnedDestInput.value.trim();
  if (!v) return;
  addPinnedDest(v);
  pinnedDestInput.value = "";
  renderPinnedDestList();
  renderDestHistoryChips();
  showSavedToast();
});

pinnedDestInput.addEventListener("keydown", (ev) => {
  if (ev.key === "Enter") {
    ev.preventDefault();
    addPinnedDestBtn.click();
  }
});

pinnedDestList.addEventListener("click", (ev) => {
  const btn = ev.target.closest(".pinnedDestRemove");
  if (!btn) return;
  removePinnedDest(btn.dataset.value);
  renderPinnedDestList();
  renderDestHistoryChips();
  showSavedToast();
});

destHistoryMaxInput.addEventListener("change", () => {
  const v = parseInt(destHistoryMaxInput.value, 10);
  if (Number.isFinite(v) && v > 0) {
    setDestHistoryMax(v);
    // 件数を減らした場合、既存の履歴もその場で切り詰める
    const trimmed = getDestHistory().slice(0, v);
    try {
      localStorage.setItem(DEST_HISTORY_KEY, JSON.stringify(trimmed));
    } catch (e) {
      /* ignore */
    }
    showSavedToast();
  } else {
    destHistoryMaxInput.value = getDestHistoryMax();
  }
});

exportAllBtn.addEventListener("click", () => {
  exportAllDataBackup();
});

importAllBtn.addEventListener("click", () => {
  importAllFileInput.click();
});

/* ---------- 写真の点検 ----------
   iPhoneでは、保存した写真が読み込めなくなる(「？」の画像になる)ことがまれにある。
   何枚壊れているか確かめ、読めない写真を消して撮り直せる状態に戻す */
function canDecodeBlob(blob) {
  return new Promise((resolve) => {
    if (!(blob instanceof Blob) || !blob.size) return resolve(false);
    const img = new Image();
    const url = URL.createObjectURL(blob);
    const done = (ok) => {
      URL.revokeObjectURL(url);
      resolve(ok);
    };
    img.onload = () => done(img.naturalWidth > 0);
    img.onerror = () => done(false);
    setTimeout(() => done(false), 15000);
    img.src = url;
  });
}

async function checkPhotos() {
  showPhotoProcessing();
  const bad = [];
  let total = 0;
  try {
    const records = await getAllRecords();
    for (const r of records) {
      for (const [slot, field, label] of [
        ["start", "photoStart", "開始"],
        ["end", "photoEnd", "終了"],
      ]) {
        if (!r["hasPhoto" + (slot === "start" ? "Start" : "End")]) continue;
        total++;
        if (!(await canDecodeBlob(r[field]))) bad.push({ date: r.date, slot, label });
      }
    }
  } catch (err) {
    console.error("checkPhotos failed", err);
    alert("写真の点検に失敗しました。もう一度お試しください。");
    return;
  } finally {
    hidePhotoProcessing();
  }
  if (!bad.length) {
    alert(`写真 ${total}枚を点検しました。読み込めない写真はありません。`);
    return;
  }
  const lines = bad.slice(0, 8).map((b) => `・${b.date} ${b.label}`);
  const msg =
    `写真 ${total}枚のうち、${bad.length}枚が読み込めませんでした。\n${lines.join("\n")}${bad.length > 8 ? `\nほか${bad.length - 8}枚` : ""}\n\n` +
    "読み込めない写真は元に戻せません。消して、撮り直せる状態にしますか？";
  if (!confirm(msg)) return;
  try {
    const byDate = new Map();
    for (const b of bad) byDate.set(b.date, [...(byDate.get(b.date) || []), b.slot]);
    for (const [date, slots] of byDate) {
      const rec = await getRecord(date);
      if (!rec) continue;
      const writes = {};
      for (const slot of slots) {
        rec[slot === "start" ? "photoStart" : "photoEnd"] = null;
        writes[slot] = true;
      }
      await putRecord(rec, writes);
    }
    await renderList();
    showSavedToast(`読み込めない写真 ${bad.length}枚を消しました`);
  } catch (err) {
    console.error("delete broken photos failed", err);
    alert("写真を消せませんでした。もう一度お試しください。");
  }
}

checkPhotosBtn.addEventListener("click", checkPhotos);

importAllFileInput.addEventListener("change", async () => {
  const file = importAllFileInput.files[0];
  importAllFileInput.value = "";
  if (!file) return;
  await importAllDataBackup(file);
  await renderList();
});

themeSelect.addEventListener("change", () => {
  setTheme(themeSelect.value);
  updateThemeToggleIcon();
});

exportBtn.addEventListener("click", () => exportCurrentPeriod());

copyEmailBtn.addEventListener("click", async () => {
  const email = getBoxEmail();
  if (!email) {
    alert("上の欄に送信先メールアドレスを入力してください。");
    return;
  }
  try {
    await navigator.clipboard.writeText(email);
    copyEmailBtn.textContent = "✓ コピーしました";
  } catch (e) {
    copyEmailBtn.textContent = "コピー失敗";
  }
  setTimeout(() => {
    copyEmailBtn.innerHTML = '<span class="inlineIcon" id="copyIcon"></span>コピー';
    injectIcon("copyIcon", COPY_ICON_SVG);
  }, 1500);
});

// アプリのURL(index.html以外の場所からでも常に配布用のトップURLになるよう相対解決する)
const APP_URL = new URL("./", location.href).href;
appUrlText.textContent = APP_URL;

copyAppUrlBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(APP_URL);
    copyAppUrlBtn.textContent = "✓ コピーしました";
  } catch (e) {
    copyAppUrlBtn.textContent = "コピー失敗";
  }
  setTimeout(() => {
    copyAppUrlBtn.innerHTML = '<span class="inlineIcon" id="copyAppUrlIcon"></span>コピー';
    injectIcon("copyAppUrlIcon", COPY_ICON_SVG);
  }, 1500);
});

shareAppUrlBtn.addEventListener("click", async () => {
  if (navigator.share) {
    try {
      await navigator.share({ title: "走行距離メモ", text: "走行距離メモアプリ", url: APP_URL });
    } catch (e) {
      /* ユーザーがキャンセルした場合など */
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(APP_URL);
    alert("この端末では共有機能が使えないため、URLをコピーしました。");
  } catch (e) {
    alert("共有機能が使えませんでした。上のURLを手動でコピーしてください。");
  }
});

saveOriginalCheckbox.checked = getSaveOriginalSetting();
saveOriginalCheckbox.addEventListener("change", () => {
  setSaveOriginalSetting(saveOriginalCheckbox.checked);
});

detailHomeBtn.addEventListener("click", closeDetailToHome);
detailListBtn.addEventListener("click", closeDetailToList);
detailSettingsBtn.addEventListener("click", async () => {
  if (!(await saveDetailWithErrorAlert({ skipBreakSelfHeal: false }))) return; // 保存できていない可能性があるので、移動しない
  currentDetailDate = null;
  detailView.hidden = true;
  await showSection("vehicle");
});

photoBoxStart.addEventListener("click", () => {
  if (currentPhotoStart && !photoBroken.start) openLightbox(currentPhotoStart);
  else requestPhotoCapture("start");
});
photoBoxEnd.addEventListener("click", () => {
  if (currentPhotoEnd && !photoBroken.end) openLightbox(currentPhotoEnd);
  else requestPhotoCapture("end");
});

retakePhotoStartBtn.addEventListener("click", (ev) => {
  ev.stopPropagation();
  requestPhotoCapture("start");
});
retakePhotoEndBtn.addEventListener("click", (ev) => {
  ev.stopPropagation();
  requestPhotoCapture("end");
});

lightbox.addEventListener("click", () => {
  lightbox.hidden = true;
});

lightboxCloseBtn.addEventListener("click", (ev) => {
  ev.stopPropagation();
  lightbox.hidden = true;
});

/* ---------- 撮影中にアプリが読み込み直された時の対策 ----------
   メモリの少ないiPhoneでは、カメラから戻った時にアプリ(ページ)が読み込み直されることがあり、
   その時は撮った写真がアプリに渡されず失われる(取り戻す方法は無い)。
   せめて「保存されなかった」ことを伝えて撮っていた日へ戻すため、カメラを開く前に行き先を控えておく */
const PENDING_SHOT_KEY = "koutsuu-kiroku-pending-shot";
function markPendingShot() {
  try {
    sessionStorage.setItem(PENDING_SHOT_KEY, JSON.stringify({ date: currentDetailDate, slot: pendingSlot, from: detailReturnTarget, at: Date.now() }));
  } catch (e) {}
}
function clearPendingShot() {
  try {
    sessionStorage.removeItem(PENDING_SHOT_KEY);
  } catch (e) {}
}
// 撮影を始めてから3分以内の控えだけを「撮影中」とみなす（キャンセルで消えなかった古い控えが、
// アプリ更新を止めたり、誤ったお知らせを出したりしないように）
const PENDING_SHOT_MAX_MS = 3 * 60 * 1000;
function readPendingShot() {
  try {
    const p = JSON.parse(sessionStorage.getItem(PENDING_SHOT_KEY) || "null");
    return p && p.date && Date.now() - p.at <= PENDING_SHOT_MAX_MS ? p : null;
  } catch (e) {
    return null;
  }
}
function hasPendingShot() {
  return !!readPendingShot();
}
// カメラを閉じた(撮らずにキャンセルした)時は控えを消す。撮った時は change の処理で消える。
// iOSでは、選択をキャンセルしても visibilitychange が来ないことがあるので、cancel イベントでも消す
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  setTimeout(() => {
    if (photoProcessingOverlay.hidden) clearPendingShot();
  }, 4000);
});
photoInput.addEventListener("cancel", clearPendingShot);
photoInputLibrary.addEventListener("cancel", clearPendingShot);
async function checkPendingShot() {
  const p = readPendingShot();
  clearPendingShot();
  if (!p) return;
  alert("撮影中にアプリが読み込み直されたため、写真を保存できませんでした。\nお手数ですが、もう一度撮影してください。");
  homeView.hidden = true;
  if (p.from === "calendar") calPeriodStart = periodStartFor(new Date(p.date + "T00:00:00"));
  await openDetail(p.date, { from: p.from === "calendar" ? "calendar" : "list" });
  if (detailView.hidden) homeView.hidden = false; // 開けなかったときに、画面が真っ白のままにならないようにする
}

photoChoiceCameraBtn.addEventListener("click", () => {
  closePhotoChoiceSheet();
  markPendingShot();
  photoInput.click();
});
photoChoiceLibraryBtn.addEventListener("click", () => {
  closePhotoChoiceSheet();
  markPendingShot();
  photoInputLibrary.click();
});
photoChoicePrevDayBtn.addEventListener("click", async () => {
  const slot = pendingSlot;
  pendingSlot = null;
  closePhotoChoiceSheet();
  if (slot !== "start" || !previousDayEndPhoto) return;
  // 読み出した写真をそのまま別の日に保存し直すと壊れることがあるので、中身を読み直した新しいデータにして使う
  const targetDate = currentDetailDate;
  let copy;
  try {
    copy = new Blob([await previousDayEndPhoto.arrayBuffer()], { type: previousDayEndPhoto.type || "image/jpeg" });
  } catch (e) {
    alert("前回の終了写真を読み込めませんでした。撮影するか、写真から選んでください。");
    return;
  }
  if (currentDetailDate !== targetDate) return; // 読み込んでいる間に別の日が開かれたら、写真を入れない
  currentPhotoStart = copy;
  photoWrite.start = true;
  originalPhotoStart = null;
  saveOriginalStartBtn.hidden = true;
  detailDirty = true;
  refreshPhotoPreview("start");
  cancelOcrForSlot(targetDate, "start"); // 差し替える前の写真の読み取りは捨てる（保存を待つ間に数字が入らないよう先に）
  await saveDetailWithErrorAlert();
  // 前回の終了写真のコピーは、前回の終了分としてすでに送られる（送られた）ものなので、
  // この日の開始写真としては送らない（同じ写真が2枚届くのを防ぐ）。撮り直せばサイズが変わるので送られる
  const uploaded = getUploadedPhotos();
  uploaded[`${targetDate}|start`] = copy.size;
  setLocal(GAS_PHOTO_UPLOADED_KEY, JSON.stringify(uploaded));
});
photoChoiceCancelBtn.addEventListener("click", () => {
  pendingSlot = null;
  closePhotoChoiceSheet();
});
photoChoiceBackdrop.addEventListener("click", () => {
  pendingSlot = null;
  closePhotoChoiceSheet();
});

async function handlePhotoFileSelected(input) {
  const file = input.files[0];
  const slot = pendingSlot;
  const targetDate = currentDetailDate; // 縮小処理中に日付が切り替わっても混線しないよう固定
  pendingSlot = null;
  input.value = "";
  clearPendingShot();
  if (!file || !slot) return;

  showPhotoProcessing(); // 処理中は画面全体をブロックし、割り込みによる保存事故を防ぐ
  try {
    let blob;
    try {
      blob = await downscaleImage(file);
    } catch (e) {
      // 元のファイルが写真として読み込めない(壊れている/対応していない形式)場合、
      // そのまま保存すると「？」の壊れた画像として残り続けるだけなので保存自体を諦める
      alert("この写真は読み込めませんでした。別の写真を選ぶか、もう一度撮影してください。");
      return;
    }

    if (currentDetailDate !== targetDate) {
      // 処理中は画面遷移をブロックしているため通常は起きないが、念のための保険
      try {
        const rec = (await getRecord(targetDate)) || { date: targetDate };
        if (slot === "start") {
          rec.photoStart = blob;
        } else {
          rec.photoEnd = blob;
        }
        await putRecord(rec, { start: slot === "start", end: slot === "end" });
        await renderList();
      } catch (err) {
        console.error("photo save failed", err);
        alert("写真の保存に失敗しました。もう一度お試しください。");
      }
      return;
    }

    const saveOriginalBtn = slot === "start" ? saveOriginalStartBtn : saveOriginalEndBtn;
    if (getSaveOriginalSetting()) {
      if (slot === "start") {
        originalPhotoStart = file;
      } else {
        originalPhotoEnd = file;
      }
      saveOriginalBtn.hidden = false;
    } else {
      saveOriginalBtn.hidden = true;
    }
    if (slot === "start") {
      currentPhotoStart = blob;
    } else {
      currentPhotoEnd = blob;
    }
    photoWrite[slot] = true;
    detailDirty = true;
    refreshPhotoPreview(slot);
    try {
      await saveCurrentDetail();
    } catch (err) {
      console.error("save failed", err);
      alert("保存に失敗しました。もう一度お試しください。");
    }
    startOcrForSlot(targetDate, slot, blob); // 写真から数字を読み取る（設定が有効なときだけ。待たない）
  } finally {
    hidePhotoProcessing();
  }
}

photoInput.addEventListener("change", () => handlePhotoFileSelected(photoInput));
photoInputLibrary.addEventListener("change", () => handlePhotoFileSelected(photoInputLibrary));

saveOriginalStartBtn.addEventListener("click", (ev) => {
  ev.stopPropagation();
  tryShareOriginal(originalPhotoStart);
});

saveOriginalEndBtn.addEventListener("click", (ev) => {
  ev.stopPropagation();
  tryShareOriginal(originalPhotoEnd);
});

removePhotoStartBtn.addEventListener("click", async (ev) => {
  ev.stopPropagation();
  const dateKey = currentDetailDate; // 保存を待つ間に別の日が開かれても、消した日の分を取り消す
  currentPhotoStart = null;
  photoWrite.start = true;
  originalPhotoStart = null;
  detailDirty = true;
  saveOriginalStartBtn.hidden = true;
  refreshPhotoPreview("start");
  if (dateKey) cancelOcrForSlot(dateKey, "start"); // 保存を待つ間に結果が届いて欄に入らないよう、先に取り消す
  await saveDetailWithErrorAlert();
});

removePhotoEndBtn.addEventListener("click", async (ev) => {
  ev.stopPropagation();
  const dateKey = currentDetailDate; // 保存を待つ間に別の日が開かれても、消した日の分を取り消す
  currentPhotoEnd = null;
  photoWrite.end = true;
  originalPhotoEnd = null;
  detailDirty = true;
  saveOriginalEndBtn.hidden = true;
  refreshPhotoPreview("end");
  if (dateKey) cancelOcrForSlot(dateKey, "end"); // 保存を待つ間に結果が届いて欄に入らないよう、先に取り消す
  await saveDetailWithErrorAlert();
});

async function saveDetailAndToast() {
  const saved = await saveDetailWithErrorAlert();
  if (saved) showSavedToast();
}

destinationInput.addEventListener("input", () => {
  detailDirty = true;
});

destinationInput.addEventListener("blur", () => {
  addDestHistoryFromText(destinationInput.value);
  renderDestHistoryChips();
  saveDetailAndToast();
});

destHistoryChips.addEventListener("mousedown", (ev) => {
  // チップ押下時に行き先入力欄がblurするとチップ自体が再描画されて消え、
  // その後のclickイベントが発火しなくなるため、blurを起こさせない
  if (ev.target.closest(".destChip")) ev.preventDefault();
});

destHistoryChips.addEventListener("click", (ev) => {
  const removeBtn = ev.target.closest(".destChipRemove");
  if (removeBtn) {
    removeDestHistory(removeBtn.dataset.value);
    renderDestHistoryChips();
    return;
  }
  const btn = ev.target.closest(".destChipLabel, .destChip.pinned");
  if (!btn) return;
  const value = btn.dataset.value;
  const current = destinationInput.value.trim();
  destinationInput.value = current ? `${current} → ${value}` : value;
  detailDirty = true;
  addDestHistory(value);
  renderDestHistoryChips();
  saveDetailAndToast();
});

let preCommuteDestination = "";

commuteOnlyCheckbox.addEventListener("change", () => {
  detailDirty = true;
  const current = destinationInput.value.trim();
  if (commuteOnlyCheckbox.checked) {
    if (current && current !== COMMUTE_LABEL) {
      if (!confirm(`入力済みの行き先「${current}」は消えますが、よろしいですか？`)) {
        commuteOnlyCheckbox.checked = false;
        return;
      }
    }
    preCommuteDestination = current === COMMUTE_LABEL ? "" : current;
    destinationInput.value = COMMUTE_LABEL;
  } else {
    destinationInput.value = preCommuteDestination;
    preCommuteDestination = "";
  }
  applyCommuteOnlyState();
  saveDetailAndToast();
});
startInput.addEventListener("input", () => {
  detailDirty = true;
  updateSummary();
});
endInput.addEventListener("input", () => {
  detailDirty = true;
  updateSummary();
});
startInput.addEventListener("blur", saveDetailAndToast);
endInput.addEventListener("blur", saveDetailAndToast);

breakCheckbox.addEventListener("change", async () => {
  detailDirty = true;
  if (!breakCheckbox.checked && (start2Input.value !== "" || end2Input.value !== "")) {
    if (!confirm("中抜けの再開距離・終了距離2が入力されています。チェックを外すとこの数値は消えますが、よろしいですか？")) {
      breakCheckbox.checked = true;
      return;
    }
  }
  breakFieldRow.hidden = !breakCheckbox.checked;
  if (!breakCheckbox.checked) {
    start2Input.value = "";
    end2Input.value = "";
  }
  updateSummary();
  // チェックを入れた直後はまだ再開/終了距離2が未入力で当然なので、
  // 「全項目空なら中抜けフラグを消す」自己修復の対象から外す
  await saveCurrentDetail({ skipBreakSelfHeal: breakCheckbox.checked });
});
start2Input.addEventListener("input", () => {
  detailDirty = true;
  updateSummary();
});
end2Input.addEventListener("input", () => {
  detailDirty = true;
  updateSummary();
});
start2Input.addEventListener("blur", saveDetailAndToast);
end2Input.addEventListener("blur", saveDetailAndToast);

// アプリがバックグラウンドに回る/閉じられるとblurが発火しないことがあるため、
// フォーカスを外さずに離脱しても入力中の内容が消えないようにする保険
// （裏に回る時は、失敗してもアラートを出せないので記録だけ残す。未処理の例外にもしない）
const saveQuietly = () => saveCurrentDetail().catch((err) => console.error("background save failed", err));
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") saveQuietly();
});
window.addEventListener("pagehide", saveQuietly);

/* ---------- 初期化 ---------- */

(async () => {
  injectIcons();
  versionLabel.textContent = `バージョン ${APP_VERSION}`;
  try {
    await dbPromise;
    await renderHome();
  } catch (e) {
    // 白画面のまま固まらないよう、読み込み画面にエラー文言を残して表示し続ける
    const loadingSpinner = document.getElementById("loadingSpinner");
    const loadingText = document.getElementById("loadingText");
    if (loadingSpinner) loadingSpinner.hidden = true;
    if (loadingText) {
      loadingText.textContent =
        "データの読み込みに失敗しました。プライベートブラウズモードや、端末のストレージ空き容量不足が原因の可能性があります。ブラウザの設定を確認し、アプリを再度開いてください。";
    }
    alert(
      "データの読み込みに失敗しました。プライベートブラウズモードや、端末のストレージ空き容量不足が原因の可能性があります。ブラウザの設定を確認し、アプリを再度開いてください。"
    );
    return;
  }
  loadingView.hidden = true;
  // 会社のメールで確認できていない端末には、確認画面だけを出す（外の人が開いても、何のアプリか分からないように）。
  // 前からの共通の合言葉が入っている端末は、今までどおり使える
  if (!isGasConfigured() && !(await hasLocalRecords())) {
    showGate();
    return;
  }
  document.title = "走行距離メモ";
  homeView.hidden = false;
  // 端末のストレージ整理で記録や写真が自動的に消されないよう、保存の継続を求めておく（断られても支障なし）
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if (gasSetupFromLink) showSavedToast("スプレッドシート送信の設定を入れました");
  await checkPendingShot();
})();


/* ---------- まとめて入力（カレンダー）----------
   締め期間を1画面のカレンダーで見て、空いている日を埋める。写真はカメラロールからまとめて選び、
   撮影日時で日付に振り分ける（その日の早い写真＝開始、遅い写真＝終了）。日をタップすると記録画面を開く */
let calPeriodStart = periodStartFor(new Date());
let calUnassigned = []; // 日時が分からなかった写真 [{ blob, url }]

// 1日の状態：ok（できた）| half（途中）| none（未入力）| off（乗らない・休み）| fut（これから）
function calDayStatus(rec, dateObj, todayKey) {
  const key = fmtKey(dateObj);
  if (key > todayKey) return "fut";
  if (rec && rec.noDrive) return "off";
  const hasAny = rec && (rec.start != null || rec.end != null || rec.destination || rec.hasPhotoStart || rec.hasPhotoEnd);
  if (rec && rec.start != null && rec.end != null && rec.destination) return "ok";
  if (hasAny) return "half";
  if (isHoliday(dateObj)) return "off";
  return "none";
}

async function renderCalendar() {
  const start = calPeriodStart;
  const end = periodEndFor(start);
  calPeriodTitle.textContent = `${start.getMonth() + 1}/${start.getDate()}〜${end.getMonth() + 1}/${end.getDate()}`;
  const records = await getRecordsInRange(fmtKey(start), fmtKey(end));
  const map = new Map(records.map((r) => [r.date, r]));
  const todayKey = fmtKey(new Date());
  calGrid.innerHTML = "";
  // 月曜始まり。期間の初日の曜日まで空けておく
  const lead = (start.getDay() + 6) % 7;
  for (let i = 0; i < lead; i++) {
    const blank = document.createElement("div");
    blank.className = "calDay blank";
    calGrid.appendChild(blank);
  }
  let noneCount = 0;
  let halfCount = 0;
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dateObj = new Date(d);
    const key = fmtKey(dateObj);
    const rec = map.get(key);
    const st = calDayStatus(rec, dateObj, todayKey);
    if (st === "none") noneCount++;
    if (st === "half") halfCount++;
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = `calDay ${st}`;
    const label = dateObj.getDate() === 1 || key === fmtKey(start) ? `${dateObj.getMonth() + 1}/${dateObj.getDate()}` : String(dateObj.getDate());
    let sub = "";
    if (st === "ok") {
      const t = totalDistance(rec);
      sub = t != null ? `${Math.round(t)}km` : "";
    } else if (st === "half") {
      const photos = (rec.hasPhotoStart ? 1 : 0) + (rec.hasPhotoEnd ? 1 : 0);
      sub = rec.start != null && rec.end != null ? "行先?" : photos ? `写真${photos}` : "途中";
    } else if (st === "none") {
      sub = "未入力";
    } else if (st === "off") {
      sub = "—";
    }
    cell.innerHTML = `<span class="calNum">${label}</span><span class="calSub">${escapeHtml(sub)}</span>`;
    const stText = { ok: "できた", half: "途中", none: "未入力", off: "乗らない・休み", fut: "これから" }[st];
    cell.setAttribute("aria-label", `${dateObj.getMonth() + 1}月${dateObj.getDate()}日 ${stText}${sub && st !== "none" && st !== "off" ? " " + sub : ""}`);
    if (st === "fut") cell.disabled = true;
    else cell.addEventListener("click", () => openDetailFromCalendar(key));
    calGrid.appendChild(cell);
  }
  const parts = [];
  if (noneCount) parts.push(`未入力 ${noneCount}日`);
  if (halfCount) parts.push(`途中 ${halfCount}日`);
  calSummary.textContent = parts.length ? parts.join("・") : "空いている日はありません";
  calSummary.classList.toggle("todo", noneCount + halfCount > 0);
  renderCalUnassigned();
}

async function openCalendar() {
  calPeriodStart = periodStartFor(new Date());
  homeView.hidden = true;
  listView.hidden = true;
  calendarView.hidden = false;
  calNotice.hidden = true;
  await renderCalendar();
}

async function openDetailFromCalendar(key) {
  await openDetail(key, { from: "calendar" });
}

// カレンダーから開いた日から、次に埋める日（未入力・途中）を探す。今日より先は見ない
async function findNextOpenDay(afterKey) {
  const start = calPeriodStart;
  const end = periodEndFor(start);
  const todayKey = fmtKey(new Date());
  const records = await getRecordsInRange(fmtKey(start), fmtKey(end));
  const map = new Map(records.map((r) => [r.date, r]));
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const key = fmtKey(d);
    if (key <= afterKey) continue;
    const st = calDayStatus(map.get(key), new Date(d), todayKey);
    if (st === "none" || st === "half") return key;
  }
  return null;
}

async function goToNextOpenDay() {
  const fromKey = currentDetailDate;
  if (!(await saveDetailWithErrorAlert({ skipBreakSelfHeal: false }))) return;
  const next = await findNextOpenDay(fromKey);
  if (next) {
    await openDetail(next, { from: "calendar" });
    return;
  }
  showSavedToast("この期間の空いている日は、ここまでです");
  await closeDetailToList();
}

// 「乗らなかった」：その日は記録なしで埋まった扱いにする（距離・行き先を入れると自動で外れる）
async function markNoDrive() {
  const key = currentDetailDate;
  if (!key) return;
  // 開始距離は前の日の終了が自動で入るだけのことがあるので、保存済みの記録か、この画面で触ったかで判断する
  const saved = await getRecord(key, { images: false });
  const hasInput = detailDirty || !!(saved && (saved.start != null || saved.end != null || saved.destination));
  if (hasInput && !confirm("入っている距離・行き先を消して、「乗らなかった」にします。よろしいですか？")) return;
  cancelOcrForSlot(key, "start"); // 写真の読み取り結果が、あとから入らないようにする
  cancelOcrForSlot(key, "end");
  try {
    const rec = saved || { date: key };
    await putRecord({ ...rec, date: key, destination: "", start: null, end: null, hasBreak: false, start2: null, end2: null, noDrive: true, updatedAt: Date.now() });
  } catch (err) {
    console.error("noDrive save failed", err);
    alert("保存に失敗しました。もう一度お試しください。");
    return;
  }
  detailDirty = false; // 今の画面の内容で上書きしない
  const next = await findNextOpenDay(key);
  if (next) {
    await openDetail(next, { from: "calendar" });
  } else {
    showSavedToast("この期間の空いている日は、ここまでです");
    await closeDetailToList();
  }
}

/* --- 写真の撮影日時（JPEG の Exif）を読む。読めなければ null --- */
async function readPhotoTakenAt(file) {
  try {
    const buf = await file.slice(0, 256 * 1024).arrayBuffer();
    const v = new DataView(buf);
    if (v.getUint16(0) !== 0xffd8) return null;
    let off = 2;
    while (off + 4 < v.byteLength) {
      const marker = v.getUint16(off);
      const len = v.getUint16(off + 2);
      if (marker === 0xffe1 && v.getUint32(off + 4) === 0x45786966) return parseExifDate(v, off + 10);
      if ((marker & 0xff00) !== 0xff00 || len < 2) return null;
      off += 2 + len;
    }
  } catch (e) {
    /* 読めない写真は日時なし扱い */
  }
  return null;
}

function parseExifDate(v, tiff) {
  const little = v.getUint16(tiff) === 0x4949;
  const u16 = (o) => v.getUint16(o, little);
  const u32 = (o) => v.getUint32(o, little);
  const readAscii = (o, n) => {
    let t = "";
    for (let i = 0; i < n && o + i < v.byteLength; i++) {
      const c = v.getUint8(o + i);
      if (!c) break;
      t += String.fromCharCode(c);
    }
    return t;
  };
  const findTag = (ifd, tag) => {
    if (ifd + 2 > v.byteLength) return null;
    const n = u16(ifd);
    for (let i = 0; i < n; i++) {
      const e = ifd + 2 + i * 12;
      if (e + 12 > v.byteLength) return null;
      if (u16(e) === tag) return e;
    }
    return null;
  };
  const toDate = (entry) => {
    if (entry == null) return null;
    const m = readAscii(tiff + u32(entry + 8), 19).match(/^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})/);
    if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]);
    return isNaN(d.getTime()) ? null : d;
  };
  const ifd0 = tiff + u32(tiff + 4);
  const exifPtr = findTag(ifd0, 0x8769);
  if (exifPtr != null) {
    const taken = toDate(findTag(tiff + u32(exifPtr + 8), 0x9003)); // DateTimeOriginal（撮影日時）
    if (taken) return taken;
  }
  return toDate(findTag(ifd0, 0x0132)); // DateTime（最後に書き換えた日時）
}

// 日時：Exif の撮影日時。無ければ、ファイルの日時が今より2分以上前ならそれを使う（Android の多く）。
// iPhone はファイルの日時が「選んだ時刻」になることがあるので、それは使わない
async function photoTimeOf(file) {
  const exif = await readPhotoTakenAt(file);
  if (exif) return exif;
  if (file.lastModified && Date.now() - file.lastModified > 2 * 60 * 1000) return new Date(file.lastModified);
  return null;
}

// 1枚を、その日の開始か終了に入れる。すでに写真がある欄には入れない（false を返す）
async function placeCalendarPhoto(dateKey, slot, blob) {
  const rec = (await getRecord(dateKey, { images: false })) || { date: dateKey };
  if (slot === "start" ? rec.hasPhotoStart : rec.hasPhotoEnd) return false;
  const next = { ...rec, date: dateKey, updatedAt: Date.now() };
  delete next.noDrive; // 写真を撮った日は「乗らなかった」ではない
  if (slot === "start") next.photoStart = blob;
  else next.photoEnd = blob;
  await putRecord(next, { start: slot === "start", end: slot === "end" });
  startOcrForSlot(dateKey, slot, blob); // 写真から数字を読み取る（設定が有効なときだけ）
  return true;
}

async function importCalendarPhotos(files) {
  const todayKey = fmtKey(new Date());
  const byDate = new Map(); // 日付 → [{ file, time }]
  const noTime = [];
  let future = 0;
  for (const file of files) {
    const time = await photoTimeOf(file);
    if (!time) {
      noTime.push(file);
      continue;
    }
    const key = fmtKey(time);
    if (key > todayKey) {
      future++;
      continue;
    }
    if (!byDate.has(key)) byDate.set(key, []);
    byDate.get(key).push({ file, time });
  }
  let placed = 0;
  let skipped = 0;
  let unreadable = 0;
  const days = new Set();
  for (const [key, list] of byDate) {
    list.sort((a, b) => a.time - b.time);
    // 1枚だけなら、午前は開始・午後は終了。2枚以上なら、最初を開始・最後を終了（間の写真は使わない）
    const jobs =
      list.length === 1
        ? [[list[0].time.getHours() < 12 ? "start" : "end", list[0].file]]
        : [["start", list[0].file], ["end", list[list.length - 1].file]];
    skipped += Math.max(list.length - 2, 0);
    for (const [slot, file] of jobs) {
      let blob;
      try {
        blob = await downscaleImage(file);
      } catch (e) {
        unreadable++;
        continue;
      }
      if (await placeCalendarPhoto(key, slot, blob)) {
        placed++;
        days.add(key);
      } else {
        skipped++;
      }
    }
  }
  for (const file of noTime) {
    try {
      const blob = await downscaleImage(file);
      calUnassigned.push({ blob, url: URL.createObjectURL(blob) });
    } catch (e) {
      unreadable++;
    }
  }
  const msg = [`${placed}枚を${days.size}日に振り分けました`];
  if (skipped) msg.push(`${skipped}枚は、すでに写真があるか同じ日の間の写真なので入れていません`);
  if (noTime.length) msg.push(`${noTime.length}枚は撮った日時が分からないので、下で日付を選んでください`);
  if (future) msg.push(`${future}枚は今日より先の日付なので入れていません`);
  if (unreadable) msg.push(`${unreadable}枚は読み込めませんでした`);
  if (placed && getOcrAutoSetting() && isGasConfigured()) msg.push("数字は写真から読み取り中です");
  calNotice.textContent = msg.join("。");
  calNotice.hidden = false;
}

function renderCalUnassigned() {
  calUnassignedBox.hidden = calUnassigned.length === 0;
  calUnassignedList.innerHTML = "";
  const todayKey = fmtKey(new Date());
  calUnassigned.forEach((item) => {
    const row = document.createElement("div");
    row.className = "calUnassignedRow";
    row.innerHTML =
      `<img alt="" src="${item.url}">` +
      `<div class="calUnassignedCtl">` +
      `<input type="date" max="${todayKey}" value="${todayKey}">` +
      `<select><option value="end">終了</option><option value="start">開始</option></select>` +
      `<button type="button" class="ghostBtn">この日に入れる</button>` +
      `</div>`;
    const [dateIn] = row.getElementsByTagName("input");
    const [slotSel] = row.getElementsByTagName("select");
    const [btn] = row.getElementsByTagName("button");
    btn.addEventListener("click", async () => {
      const key = dateIn.value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || key > todayKey) {
        alert("今日までの日付を選んでください");
        return;
      }
      if (btn.disabled) return;
      btn.disabled = true; // 二度押しで同じ写真が二重に入らないように
      let ok = false;
      try {
        ok = await placeCalendarPhoto(key, slotSel.value, item.blob);
      } finally {
        btn.disabled = false;
      }
      if (!ok) {
        alert("その日の、その欄には写真がもう入っています。記録画面から差し替えてください");
        return;
      }
      URL.revokeObjectURL(item.url);
      const at = calUnassigned.indexOf(item);
      if (at >= 0) calUnassigned.splice(at, 1);
      if (!calUnassigned.length) calNotice.hidden = true; // 「下で日付を選んで」の案内を残さない
      await renderCalendar();
    });
    calUnassignedList.appendChild(row);
  });
}

document.getElementById("goToCalendarBtn").addEventListener("click", openCalendar);
document.getElementById("homeFromCalendarBtn").addEventListener("click", () => showSection("home"));
document.getElementById("calPrevPeriod").addEventListener("click", async () => {
  calPeriodStart = shiftPeriod(calPeriodStart, -1);
  calNotice.hidden = true;
  await renderCalendar();
});
document.getElementById("calNextPeriod").addEventListener("click", async () => {
  calPeriodStart = shiftPeriod(calPeriodStart, 1);
  calNotice.hidden = true;
  await renderCalendar();
});
document.getElementById("calPickPhotosBtn").addEventListener("click", () => calPhotoInput.click());
calPhotoInput.addEventListener("change", async () => {
  const files = Array.from(calPhotoInput.files || []);
  calPhotoInput.value = "";
  if (!files.length) return;
  showPhotoProcessing();
  try {
    await importCalendarPhotos(files);
  } catch (err) {
    console.error("bulk import failed", err);
    alert("写真の取り込みに失敗しました。もう一度お試しください。");
  } finally {
    hidePhotoProcessing();
  }
  await renderCalendar();
});
document.getElementById("detailNoDriveBtn").addEventListener("click", markNoDrive);
document.getElementById("detailNextDayBtn").addEventListener("click", goToNextOpenDay);


/* ---------- 会社のメールで設定する（人ごとの合言葉）----------
   メールに届いた確認番号を入れると、その人専用の合言葉をアプリが受け取る。管理者が合言葉を配らなくてよい */
const gasSetupEmail = document.getElementById("gasSetupEmail");
const gasSetupCode = document.getElementById("gasSetupCode");
const gasSetupStatus = document.getElementById("gasSetupStatus");
const gasSendCodeBtn = document.getElementById("gasSendCodeBtn");
const gasVerifyBtn = document.getElementById("gasVerifyBtn");
const gasRestoreBtn = document.getElementById("gasRestoreBtn");

function refreshMailSetup() {
  if (!gasSetupEmail.value) gasSetupEmail.value = getLocal(GAS_PEMAIL_KEY) || getLocal(GAS_EMAIL_KEY);
  gasRestoreBtn.hidden = !hasPersonalToken();
  if (hasPersonalToken() && !gasSetupStatus.textContent) {
    gasSetupStatus.textContent = `✓ ${getLocal(GAS_PEMAIL_KEY)} で設定済みです`;
  }
}

gasSendCodeBtn.addEventListener("click", async () => {
  const email = gasSetupEmail.value.trim().toLowerCase();
  if (!/^[A-Za-z0-9._%+\-]+@kk35\.jp$/i.test(email)) {
    gasSetupStatus.textContent = "× 会社のメールアドレス（@kk35.jp）を入れてください";
    return;
  }
  gasSendCodeBtn.disabled = true;
  gasSetupStatus.textContent = "確認番号を送っています…";
  try {
    await gasRequest("requestCode", { email }, { open: true });
    gasSetupStatus.textContent = `${email} に確認番号を送りました。10分以内に、下に入れて「設定する」を押してください`;
    gasSetupCode.focus();
  } catch (e) {
    gasSetupStatus.textContent = `× ${e.message}`;
  } finally {
    gasSendCodeBtn.disabled = false;
  }
});

gasVerifyBtn.addEventListener("click", async () => {
  const email = gasSetupEmail.value.trim().toLowerCase();
  const code = gasSetupCode.value.replace(/\D/g, "");
  if (code.length !== 6) {
    gasSetupStatus.textContent = "× 届いた6桁の確認番号を入れてください";
    return;
  }
  gasVerifyBtn.disabled = true;
  gasSetupStatus.textContent = "確かめています…";
  try {
    const res = await gasRequest("verifyCode", { email, code }, { open: true });
    if (!saveVerifiedToken(res)) {
      gasSetupStatus.textContent = "× この端末では設定を保存できませんでした（プライベートブラウズ等の可能性があります）";
      return;
    }
    gasEmailInput.value = res.email;
    gasSetupCode.value = "";
    gasSetupStatus.textContent = `✓ 設定できました（${res.email}）。このまま送信できます`;
    refreshMailSetup();
    updateGasStatus();
  } catch (e) {
    gasSetupStatus.textContent = `× ${e.message}`;
  } finally {
    gasVerifyBtn.disabled = false;
  }
});

// 送ってある記録を、スマホの中が空いている日だけ戻す（入っている日は上書きしない。写真は戻さない）
gasRestoreBtn.addEventListener("click", async () => {
  if (!confirm("スプレッドシートへ送ってある記録を、このアプリに戻します。\nアプリに入っている日はそのままで、空いている日だけ戻します（写真は戻りません）。よろしいですか？")) return;
  gasRestoreBtn.disabled = true;
  gasSetupStatus.textContent = "送ってある記録を読み込んでいます…";
  try {
    const res = await gasRequest("myRecords", {}, { timeoutMs: 60000 });
    let restored = 0;
    let kept = 0;
    for (const r of res.records || []) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date)) continue;
      const local = await getRecord(r.date, { images: false });
      const localHasData =
        local &&
        (local.start != null || local.end != null || local.start2 != null || local.end2 != null || local.hasBreak ||
          local.destination || local.hasPhotoStart || local.hasPhotoEnd || local.noDrive);
      if (localHasData) {
        kept++;
        continue;
      }
      await putRecord({
        date: r.date,
        destination: r.destination || "",
        start: r.start,
        end: r.end,
        hasBreak: !!r.hasBreak,
        start2: r.start2,
        end2: r.end2,
        updatedAt: Date.now(),
      });
      restored++;
    }
    gasSetupStatus.textContent =
      (res.records || []).length === 0
        ? "送ってある記録はまだありません"
        : `✓ ${restored}日分を戻しました${kept ? `（アプリに入っている ${kept}日分はそのまま）` : ""}`;
    if (!homeView.hidden) renderHome();
  } catch (e) {
    gasSetupStatus.textContent = `× 戻せませんでした: ${e.message}`;
  } finally {
    gasRestoreBtn.disabled = false;
  }
});

refreshMailSetup();


/* ---------- 初めて開いたときの確認画面 ---------- */
const gateView = document.getElementById("gateView");
const gateEmail = document.getElementById("gateEmail");
const gateCode = document.getElementById("gateCode");
const gateStatus = document.getElementById("gateStatus");
const gateSendBtn = document.getElementById("gateSendBtn");
const gateVerifyBtn = document.getElementById("gateVerifyBtn");
const COMPANY_EMAIL_RE = /^[A-Za-z0-9._%+\-]+@kk35\.jp$/i;

function saveVerifiedToken(res) {
  // 専用シートを共有する先のメール（前からの欄）も、確認したメールにそろえる
  return !!(res && res.token && setLocal(GAS_PTOKEN_KEY, res.token) && setLocal(GAS_PEMAIL_KEY, res.email) && setLocal(GAS_EMAIL_KEY, res.email));
}

function showGate() {
  homeView.hidden = true;
  listView.hidden = true;
  settingsView.hidden = true;
  calendarView.hidden = true;
  detailView.hidden = true;
  gateView.hidden = false;
  if (!gateEmail.value) gateEmail.value = getLocal(GAS_EMAIL_KEY);
}

gateSendBtn.addEventListener("click", async () => {
  const email = gateEmail.value.trim().toLowerCase();
  if (!COMPANY_EMAIL_RE.test(email)) {
    gateStatus.textContent = "会社のメールアドレス（@kk35.jp）を入れてください";
    return;
  }
  gateSendBtn.disabled = true;
  gateStatus.textContent = "確認番号を送っています…";
  try {
    await gasRequest("requestCode", { email }, { open: true });
    gateStatus.textContent = `${email} に確認番号を送りました。10分以内に入れてください`;
    gateCode.focus();
  } catch (e) {
    gateStatus.textContent = e.message;
  } finally {
    gateSendBtn.disabled = false;
  }
});

gateVerifyBtn.addEventListener("click", async () => {
  const email = gateEmail.value.trim().toLowerCase();
  const code = gateCode.value.replace(/\D/g, "");
  if (!COMPANY_EMAIL_RE.test(email)) {
    gateStatus.textContent = "会社のメールアドレス（@kk35.jp）を入れてください";
    return;
  }
  if (code.length !== 6) {
    gateStatus.textContent = "届いた6桁の確認番号を入れてください";
    return;
  }
  gateVerifyBtn.disabled = true;
  gateStatus.textContent = "確かめています…";
  try {
    const res = await gasRequest("verifyCode", { email, code }, { open: true });
    if (!saveVerifiedToken(res)) {
      gateStatus.textContent = "この端末では設定を保存できませんでした（プライベートブラウズ等の可能性があります）";
      return;
    }
    gateCode.value = "";
    gateView.hidden = true;
    document.title = "走行距離メモ";
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    await showSection("home");
    showSavedToast("確認できました");
  } catch (e) {
    gateStatus.textContent = e.message;
  } finally {
    gateVerifyBtn.disabled = false;
  }
});


// この端末に記録が1件でもあるか（前から使っている人を、確認画面で止めないため）
async function hasLocalRecords() {
  try {
    const db = await dbPromise;
    return await new Promise((resolve) => {
      const req = db.transaction(STORE, "readonly").objectStore(STORE).count();
      req.onsuccess = () => resolve((req.result || 0) > 0);
      req.onerror = () => resolve(false);
    });
  } catch (e) {
    return false;
  }
}

// 前の版（v69〜v71）でメールの確認をした端末は、確認したメールを別に持っていないので、一度だけ写す
if (getLocal(GAS_PTOKEN_KEY) && !getLocal(GAS_PEMAIL_KEY) && getLocal(GAS_EMAIL_KEY)) {
  setLocal(GAS_PEMAIL_KEY, getLocal(GAS_EMAIL_KEY));
}
