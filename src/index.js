<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
<title>Master Playbook Waffle • v6 (100% Sheet Sync)</title>
<style>
  :root {
    --bg-page: #f5efe9;
    --off-white: #faf7f5;
    --baby-blue: #c3c8d4;
    --rose: #e2b1bd;
    --tangerine: #fcb88d;
    --baby-pink: #f7d6d8;
    --mustard: #d99b38;
    --ink-dark: #433937;
    --ink-muted: #6e5f5c;
    --border: #e3d6d2;
  }
  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  body {
    font-family: "Albert Sans", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background-color: var(--bg-page);
    color: var(--ink-dark);
    margin: 0; padding: 12px; font-size: 14.5px; line-height: 1.55;
  }
  .page-wrap {
    max-width: 1360px; margin: 0 auto; background: var(--off-white);
    border-radius: 22px; padding: 16px; border: 1.5px solid var(--border);
    box-shadow: 0 8px 28px rgba(67, 57, 55, 0.08);
  }
  .top-bar {
    display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
    background: var(--baby-pink); border: 1.5px solid var(--border);
    border-radius: 14px; padding: 10px 14px; margin-bottom: 14px; gap: 10px;
  }
  .top-bar-info { font-size: 13.5px; font-weight: 700; display: flex; align-items: center; gap: 8px; }
  .btn-group { display: flex; gap: 8px; flex-wrap: wrap; }
  .btn { border: none; border-radius: 9px; padding: 8px 13px; font-size: 13px; font-weight: 700; cursor: pointer; }
  .btn-primary { background: var(--mustard); color: #fff; }
  .btn-sync { background: var(--baby-blue); color: var(--ink-dark); }
  .btn-edit { background: var(--rose); color: var(--ink-dark); }
  .btn-reset { background: var(--tangerine); color: var(--ink-dark); }
  .btn-sm { padding: 5px 9px; font-size: 12px; border-radius: 7px; }

  .header-card {
    background: linear-gradient(135deg, var(--mustard) 0%, var(--tangerine) 100%);
    border: 2px solid var(--off-white); border-radius: 18px;
    padding: 16px 20px; margin-bottom: 14px; color: var(--ink-dark);
    display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
  }
  .badge-top {
    display: inline-block; background: var(--off-white); color: var(--ink-dark);
    font-size: 11px; font-weight: 800; padding: 3px 10px; border-radius: 10px; margin-bottom: 6px;
  }
  .main-title { font-size: 22px; font-weight: 800; margin: 0 0 4px 0; }
  .sub-title { font-size: 13.5px; margin: 0; opacity: 0.92; }

  .swatch-strip { display: inline-flex; gap: 4px; background: var(--off-white); padding: 5px 8px; border-radius: 999px; }
  .swatch-dot { width: 14px; height: 14px; border-radius: 50%; border: 1px solid rgba(0,0,0,0.12); }

  .controls-panel {
    background: #fff; border: 1.5px solid var(--border); border-radius: 16px;
    padding: 12px 14px; margin-bottom: 16px;
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; align-items: end;
  }
  .controls-panel label { display: block; font-size: 12.5px; font-weight: 700; color: var(--ink-muted); margin-bottom: 4px; }
  .controls-panel select, .controls-panel input {
    width: 100%; padding: 8px 10px; border-radius: 8px; border: 1.2px solid var(--border);
    background: var(--off-white); color: var(--ink-dark); font-size: 14px;
  }
  .conv-summary {
    grid-column: 1 / -1; background: var(--baby-blue); border-radius: 10px;
    padding: 9px 12px; font-size: 13.5px; font-weight: 700;
  }

  .grid-3col { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; align-items: start; margin-bottom: 16px; }
  .section-card {
    background: #fff; border: 1.5px solid var(--border); border-radius: 16px;
    padding: 14px; height: 100%; display: flex; flex-direction: column;
  }
  .section-card.elastic { background: #fff9f5; border-color: var(--mustard); }
  .section-card.sage { background: #f8f9fc; border-color: var(--baby-blue); }
  .card-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 6px; }
  .tag {
    display: inline-block; font-size: 11px; font-weight: 800; padding: 2px 8px;
    border-radius: 7px; text-transform: uppercase; background: var(--baby-pink); border: 1px solid var(--border);
  }
  .sec-header { font-size: 16px; font-weight: 800; color: var(--ink-dark); margin: 0 0 6px 0; padding-bottom: 6px; border-bottom: 1.5px dashed var(--border); }
  .portion-note { background: var(--off-white); border: 1.2px dashed var(--mustard); border-radius: 9px; padding: 7px 10px; font-size: 12.5px; margin-bottom: 8px; }
  .sop-mini { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; margin: 6px 0; text-align: center; font-size: 11.5px; }
  .sop-cell { background: var(--off-white); border: 1px solid var(--border); border-radius: 8px; padding: 5px 4px; }
  .sop-cell strong { display: block; color: var(--ink-dark); font-size: 12px; }

  .ing-list { border: 1.5px solid var(--border); border-radius: 12px; overflow: hidden; background: #fff; margin-bottom: 8px; }
  .ing-item { display: flex; align-items: center; gap: 7px; padding: 8px 10px; border-bottom: 1px solid var(--bg-page); transition: background-color 0.15s ease; }
  .ing-item:last-child { border-bottom: none; }
  .ing-item.checked { background: #dce8d5; } /* ubah blok warna saja */
  .ing-chk { width: 17px; height: 17px; accent-color: var(--mustard); cursor: pointer; flex-shrink: 0; margin: 0; }
  .ing-name { flex: 1; font-size: 13.5px; cursor: pointer; }
  .ing-val { font-size: 13px; font-weight: 800; color: var(--ink-dark); white-space: nowrap; }
  .ing-stock-inp { width: 66px; padding: 4px 6px; font-size: 12px; border-radius: 6px; border: 1px solid var(--baby-blue); background: var(--off-white); text-align: right; }
  .ing-stock-btn { padding: 4px 7px; font-size: 11.5px; border-radius: 6px; border: none; background: var(--baby-blue); color: var(--ink-dark); font-weight: 700; cursor: pointer; }

  .method-box { background: var(--off-white); border-left: 3.5px solid var(--rose); padding: 9px 11px; border-radius: 0 8px 8px 0; font-size: 13px; margin-bottom: 8px; }
  .exp-note-box { background: var(--off-white); border: 1px solid var(--border); border-radius: 10px; padding: 8px; margin-top: auto; }
  .exp-note-box textarea { width: 100%; border: 1px solid var(--border); border-radius: 6px; padding: 7px; font-size: 12.5px; font-family: inherit; resize: vertical; background: #fff; }

  .empty-state {
    grid-column: 1 / -1; text-align: center; padding: 28px 16px;
    background: #fff; border: 1.5px dashed var(--border); border-radius: 16px; color: var(--ink-muted); font-size: 14px;
  }

  .trial-header-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin: 12px 0 10px 0; }
  .trial-card { background: #fff; border: 1.5px solid var(--border); border-radius: 14px; padding: 13px; display: flex; flex-direction: column; gap: 8px; }
  .trial-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; }
  .trial-badge { background: var(--rose); color: var(--ink-dark); font-size: 11.5px; font-weight: 800; padding: 2px 8px; border-radius: 6px; }
  .trial-meta { font-size: 12.5px; color: var(--ink-muted); }
  .score-pills { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; text-align: center; font-size: 12px; }
  .score-pill { background: var(--off-white); border: 1px solid var(--border); border-radius: 7px; padding: 5px; font-weight: 700; }
  .trial-eval { font-size: 13px; background: var(--off-white); border-radius: 8px; padding: 8px 10px; border: 1px dashed var(--border); }

  /* Kalender custom di modal trial */
  .cal-box { background: #fff; border: 1.5px solid var(--border); border-radius: 12px; padding: 10px; }
  .cal-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-weight: 800; font-size: 13.5px; }
  .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; }
  .cal-dow { font-size: 11px; font-weight: 800; color: var(--ink-muted); padding: 3px 0; }
  .cal-day {
    position: relative; border: 1px solid var(--border); background: var(--off-white);
    color: var(--ink-dark); border-radius: 8px; padding: 6px 2px; font-size: 12.5px; font-weight: 700; cursor: pointer;
  }
  .cal-day.empty { background: transparent; border-color: transparent; cursor: default; }
  .cal-day.has-entry { background: var(--baby-pink); border-color: var(--rose); }
  .cal-day.has-entry::after {
    content: ""; position: absolute; bottom: 2px; left: 50%; transform: translateX(-50%);
    width: 5px; height: 5px; border-radius: 50%; background: var(--mustard);
  }
  .cal-day.selected { background: var(--mustard); color: #fff; border-color: var(--ink-dark); }
  .cal-day.selected::after { background: #fff; }
  .cal-legend { display: flex; gap: 12px; flex-wrap: wrap; font-size: 11.5px; color: var(--ink-muted); margin-top: 7px; align-items: center; }
  .cal-dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 4px; vertical-align: middle; }

  .modal-backdrop { display: none; position: fixed; inset: 0; background: rgba(67,57,55,0.48); z-index: 999; align-items: center; justify-content: center; padding: 12px; }
  .modal-backdrop.open { display: flex; }
  .modal-card { background: var(--off-white); border: 2px solid var(--border); border-radius: 18px; width: 100%; max-width: 640px; max-height: 92vh; overflow-y: auto; padding: 16px; }
  .field { margin-bottom: 10px; }
  .field label { display: block; font-size: 12.5px; font-weight: 700; margin-bottom: 4px; color: var(--ink-muted); }
  .field input, .field textarea, .field select { width: 100%; padding: 8px 10px; border-radius: 8px; border: 1.2px solid var(--border); background: #fff; font-size: 14px; font-family: inherit; }
  .temp-auto-wrap { display: flex; align-items: center; gap: 6px; }
  .temp-auto-wrap span { font-weight: 800; }
  .ing-row-input { display: grid; grid-template-columns: 1.5fr 0.8fr 0.7fr auto; gap: 6px; margin-bottom: 6px; }
  .code-box { background: #2c2625; color: var(--off-white); padding: 12px; border-radius: 12px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12px; white-space: pre-wrap; max-height: 360px; overflow-y: auto; }

  @media (max-width: 1024px) { .grid-3col { grid-template-columns: repeat(2, minmax(0, 1fr)); } .controls-panel { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 680px) { .grid-3col { grid-template-columns: 1fr; } .controls-panel { grid-template-columns: 1fr; } }
</style>
</head>
<body>
<div class="page-wrap">
  <div class="top-bar">
    <span class="top-bar-info" id="syncStatus">
      <svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#d99b38"/><circle cx="9" cy="10" r="1.4" fill="#fff"/><circle cx="15" cy="10" r="1.4" fill="#fff"/><path d="M9.5 14 Q12 16.5 14.5 14" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>
      <span>Sheet Sync • Menunggu Sheet</span>
    </span>
    <div class="btn-group">
      <button type="button" class="btn btn-primary" onclick="openModal()">+ Tambah Resep</button>
      <button type="button" class="btn btn-sync" onclick="syncToSheetManual()">Sync ke Sheet</button>
      <button type="button" class="btn btn-sync" onclick="loadFromSheet()">Tarik Sheet</button>
      <button type="button" class="btn btn-edit" onclick="openAppsScriptModal()">Apps Script (doGet/doPost)</button>
      <button type="button" class="btn btn-reset" onclick="resetLocalCache()">Bersihkan Cache</button>
    </div>
  </div>

  <div class="header-card">
    <div>
      <div class="badge-top">100% SHEET-DRIVEN</div>
      <div class="main-title">Waffle Playbook</div>
      <div class="sub-title">Semua data dimuat dari Google Sheet + antrean offline</div>
    </div>
    <div style="display:flex; align-items:center; gap:10px;">
      <div class="swatch-strip" title="the wonderbrand palette">
        <span class="swatch-dot" style="background:#faf7f5"></span>
        <span class="swatch-dot" style="background:#c3c8d4"></span>
        <span class="swatch-dot" style="background:#e2b1bd"></span>
        <span class="swatch-dot" style="background:#fcb88d"></span>
        <span class="swatch-dot" style="background:#f7d6d8"></span>
        <span class="swatch-dot" style="background:#d99b38"></span>
      </div>
      <svg width="86" height="44" viewBox="0 0 96 48" fill="none">
        <rect x="6" y="7" width="34" height="34" rx="14" fill="#faf7f5" stroke="#433937" stroke-width="1.8"/>
        <ellipse cx="68" cy="24" rx="16" ry="20" fill="#f7d6d8" stroke="#433937" stroke-width="1.6"/>
        <circle cx="23" cy="24" r="4" fill="#e2b1bd"/>
      </svg>
    </div>
  </div>

  <div class="controls-panel">
    <div>
      <label for="searchInput">Cari Resep / Bahan</label>
      <input id="searchInput" placeholder="Ketik nama resep atau bahan..." oninput="renderAll()">
    </div>
    <div>
      <label for="filterSec">Filter Kategori</label>
      <select id="filterSec" onchange="renderAll()">
        <option value="all">Semua Resep</option>
        <option value="elastic">Resep Utama</option>
        <option value="comp">Pembanding &amp; Custom</option>
      </select>
    </div>
    <div>
      <label for="convMode">Mode Konversi</label>
      <select id="convMode" onchange="renderAll()">
        <option value="original">Resep Asli (1x)</option>
        <option value="target_3_3">Target 3,3 Bulatan</option>
        <option value="target_3_5">Target 3,5 Bulatan</option>
        <option value="custom_bulatan">Custom Bulatan</option>
        <option value="per_ingredient">Ikuti Stok per Bahan</option>
      </select>
    </div>
    <div>
      <label for="customBulatan">Target Bulatan (Custom)</label>
      <input type="number" id="customBulatan" step="0.1" min="0.5" value="3.3" oninput="renderAll()">
    </div>
    <div style="grid-column: 1 / -1; display:flex; flex-wrap:wrap; gap:8px; align-items:center; background:var(--off-white); border:1px solid var(--border); border-radius:10px; padding:8px 12px;">
      <label for="filterRecipeTrial" style="margin:0; font-size:12.5px; font-weight:700; color:var(--ink-muted);">Filter Trial per Resep:</label>
      <select id="filterRecipeTrial" onchange="renderAll()" style="width:auto; min-width:220px; padding:6px 10px; border-radius:8px; border:1.2px solid var(--border); background:#fff; font-size:13px;">
        <option value="all">Semua Resep (Riwayat Trial)</option>
      </select>
      <span id="trialRecipeSummary" style="font-size:12px; color:var(--ink-muted);"></span>
    </div>
    <div class="conv-summary" id="convSummary">Menunggu data dari Google Sheet...</div>
  </div>

  <div class="grid-3col" id="recipesContainer"></div>

  <div class="trial-header-row">
    <h3 style="margin:0; color:var(--ink-dark); display:flex; align-items:center; gap:8px;">
      <svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5Z" fill="#d99b38"/></svg>
      Record Trial Resep (<span id="trialCount">0</span> entri)
    </h3>
    <button type="button" class="btn btn-primary" onclick="openTrialModal()">+ Tambah Trial (Pop-up)</button>
  </div>
  <div class="grid-3col" id="trialsContainer"></div>
</div>

<!-- MODAL RESEP -->
<div class="modal-backdrop" id="recipeModal">
  <div class="modal-card">
    <h3 id="modalTitle" style="margin:0 0 10px 0;">Tambah Resep Baru</h3>
    <input type="hidden" id="m_edit_id">
    <div class="field"><label>Nama Resep</label><input id="m_title" placeholder="Contoh: Heavy Elastic Pandan"></div>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
      <div class="field"><label>Tag / Kategori</label><input id="m_tag" placeholder="Mini Batch • Chiller"></div>
      <div class="field">
        <label>Suhu Preheat (otomatis °C)</label>
        <div class="temp-auto-wrap"><input id="m_preheat_num" type="number" oninput="syncPreheatPreview()"><span id="m_preheat_preview">°C</span></div>
      </div>
    </div>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
      <div class="field"><label>Fase 1 — Suhu (°C)</label><input id="m_t1_temp" type="number"></div>
      <div class="field"><label>Fase 1 — Waktu</label><input id="m_t1_time" placeholder="2–3 mnt tutup"></div>
    </div>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
      <div class="field"><label>Fase 2 — Suhu (°C)</label><input id="m_t2_temp" type="number"></div>
      <div class="field"><label>Fase 2 — Waktu</label><input id="m_t2_time" placeholder="1,5–2 mnt"></div>
    </div>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
      <div class="field"><label>Berat 1 Bulatan (g)</label><input id="m_scoop" type="number" value="135"></div>
      <div class="field"><label>Hasil Bulatan Resep Asli</label><input id="m_base" type="number" step="0.1" value="3.3"></div>
    </div>
    <div class="field">
      <label>Bahan (Enter = baris baru)</label>
      <div id="m_ing_rows"></div>
      <button type="button" class="btn btn-sync btn-sm" onclick="addIngRow()">+ Baris Bahan</button>
    </div>
    <div class="field"><label>Cara Membuat</label><textarea id="m_method" rows="3"></textarea></div>
    <div class="field"><label>Note Hasil Eksperimen</label><textarea id="m_exp_note" rows="2"></textarea></div>
    <div class="btn-group" style="justify-content:flex-end; margin-top:10px;">
      <button type="button" class="btn btn-reset" onclick="closeModal()">Batal</button>
      <button type="button" class="btn btn-primary" onclick="submitRecipe()">Simpan ke Sheet</button>
    </div>
  </div>
</div>

<!-- MODAL TRIAL -->
<div class="modal-backdrop" id="trialModal">
  <div class="modal-card">
    <h3 id="trialModalTitle" style="margin:0 0 10px 0;">Tambah Record Trial</h3>
    <input type="hidden" id="tr_edit_id">
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
      <div class="field"><label>Badge</label><input id="tr_badge" placeholder="Trial #1"></div>
      <div class="field">
        <label>Tanggal (dd/mm)</label>
        <input id="tr_tgl" placeholder="dd/mm" readonly onclick="toggleTrialCalendar()">
      </div>
    </div>
    <div class="field" id="tr_cal_wrap">
      <div class="cal-box" id="tr_calendar"></div>
    </div>
    <div class="field">
      <label>Resep yang Dipakai</label>
      <select id="tr_recipe_id">
        <option value="">-- Pilih Resep --</option>
      </select>
    </div>
    <div class="field"><label>Judul / Varian</label><input id="tr_title"></div>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
      <div class="field"><label>Suhu (°C)</label><input id="tr_temp" type="number"></div>
      <div class="field"><label>Waktu</label><input id="tr_time"></div>
    </div>
    <div class="field"><label>Modifikasi</label><input id="tr_mod"></div>
    <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px;">
      <div class="field"><label>Elastis</label><input id="tr_e" type="number" step="0.5"></div>
      <div class="field"><label>Padat</label><input id="tr_p" type="number" step="0.5"></div>
      <div class="field"><label>Krispi</label><input id="tr_k" type="number" step="0.5"></div>
    </div>
    <div class="field"><label>Evaluasi</label><textarea id="tr_eval" rows="3"></textarea></div>
    <div class="btn-group" style="justify-content:flex-end; margin-top:10px;">
      <button type="button" class="btn btn-reset" onclick="closeTrialModal()">Batal</button>
      <button type="button" class="btn btn-primary" onclick="submitTrial()">Simpan Trial</button>
    </div>
  </div>
</div>

<!-- MODAL APPS SCRIPT -->
<div class="modal-backdrop" id="appsScriptModal">
  <div class="modal-card">
    <h3 style="margin:0 0 8px 0;">Apps Script Stabil (doGet JSONP + doPost Queue-Safe)</h3>
    <p style="font-size:12.5px; color:var(--ink-muted); margin:0 0 8px 0;">
      Gunakan <code>?action=all&amp;callback=cb</code> untuk bypass CORS/blokir akses berkala. Saat deploy: <strong>Execute as: Me</strong>, <strong>Who has access: Anyone</strong>.
    </p>
    <div class="code-box" id="appsScriptCode">const SHEET_ID = SpreadsheetApp.getActiveSpreadsheet().getId();

function ensureSheets_(ss) {
  const specs = {
    recipes: ["id","section","tag","title","scoop_g","base_bulatan","preheat","t1_temp","t1_time","t2_temp","t2_time","method","exp_note"],
    ingredients: ["recipe_id","name","qty_num","unit","raw_val"],
    Trials: ["id","recipe_id","recipe_title","badge","title","tgl","temp","time","mod","e","p","k","eval"]
  };
  Object.keys(specs).forEach(name => {
    let sh = ss.getSheetByName(name);
    if (!sh) { sh = ss.insertSheet(name); sh.appendRow(specs[name]); }
  });
}

function readRows_(sh) {
  const values = sh.getDataRange().getValues();
  if (values.length &lt; 2) return [];
  const headers = values[0].map(h => String(h).trim());
  return values.slice(1).filter(r => r.some(c => c !== "" && c !== null)).map(r => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = r[i]);
    return obj;
  });
}

function respond_(obj, e) {
  const cb = e && e.parameter && e.parameter.callback;
  if (cb && /^[a-zA-Z0-9_]+$/.test(cb)) {
    return ContentService.createTextOutput(cb + "(" + JSON.stringify(obj) + ")")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    ensureSheets_(ss);
    const payload = {
      ok: true,
      recipes: readRows_(ss.getSheetByName("recipes")),
      ingredients: readRows_(ss.getSheetByName("ingredients")),
      trials: readRows_(ss.getSheetByName("Trials") || ss.getSheetByName("trials"))
    };
    return respond_(payload, e);
  } catch (err) {
    return respond_({ ok: false, error: err.message }, e);
  }
}

function upsertById_(sh, headers, rowObj) {
  const values = sh.getDataRange().getValues();
  const idIdx = headers.indexOf("id");
  const targetId = String(rowObj.id || "");
  const rowVals = headers.map(h => rowObj[h] !== undefined ? rowObj[h] : "");
  for (let i = 1; i &lt; values.length; i++) {
    if (String(values[i][idIdx]) === targetId) {
      sh.getRange(i + 1, 1, 1, headers.length).setValues([rowVals]);
      return;
    }
  }
  sh.appendRow(rowVals);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const body = JSON.parse(raw);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    ensureSheets_(ss);

    if (body.action === "addRecipe" || body.action === "updateRecipe") {
      const rSh = ss.getSheetByName("recipes");
      const rHeaders = rSh.getRange(1, 1, 1, rSh.getLastColumn()).getValues()[0];
      upsertById_(rSh, rHeaders, body.recipe || {});
      const iSh = ss.getSheetByName("ingredients");
      const rId = String((body.recipe && body.recipe.id) || "");
      const iVals = iSh.getDataRange().getValues();
      for (let i = iVals.length - 1; i &gt;= 1; i--) if (String(iVals[i][0]) === rId) iSh.deleteRow(i + 1);
      (body.ingredients || []).forEach(ing => iSh.appendRow([rId, ing.name || "", ing.qty_num || "", ing.unit || "", ing.raw_val || ""]));
    } else if (body.action === "addTrial" || body.action === "updateTrial") {
      const tSh = ss.getSheetByName("Trials") || ss.getSheetByName("trials");
      const tHeaders = tSh.getRange(1, 1, 1, tSh.getLastColumn()).getValues()[0];
      upsertById_(tSh, tHeaders, body.trial || {});
    } else if (body.action === "deleteTrial" && body.id) {
      const tSh = ss.getSheetByName("Trials") || ss.getSheetByName("trials");
      const vals = tSh.getDataRange().getValues();
      for (let i = vals.length - 1; i &gt;= 1; i--) if (String(vals[i][0]) === String(body.id)) tSh.deleteRow(i + 1);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true, action: body.action || "noop" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}</div>
    <div class="btn-group" style="justify-content:flex-end; margin-top:10px;">
      <button type="button" class="btn btn-sync" onclick="copyAppsScript()">Copy Kode</button>
      <button type="button" class="btn btn-reset" onclick="closeAppsScriptModal()">Tutup</button>
    </div>
  </div>
</div>

<script>
const SHEET_API_URL = "https://script.google.com/macros/s/AKfycbw6qktVs3qezADV2fOf61ToeJXGBldgLjVgOhDGK7SL8RNhvkTLQBVLAnoN45-z_P3D1A/exec";
const LS_KEY = "waffle_v6_sheet_cache";
const QUEUE_KEY = "waffle_v6_pending_queue";
const CHK_KEY = "waffle_v6_checks";

// 100% Sheet-driven: tidak ada data hardcoded
let stateData = JSON.parse(localStorage.getItem(LS_KEY) || "null") || { recipes: [], ingredients: [], trials: [] };
let pendingQueue = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
let checks = JSON.parse(localStorage.getItem(CHK_KEY) || "{}");
let perRecipeFactor = {};

// Kalender custom state
let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth(); // 0-indexed
let calOpen = true;

function getTodayDdMm() {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}`;
}

function normalizeDdMm(val) {
  const m = String(val || "").trim().match(/^(\d{1,2})[\/\-](\d{1,2})/);
  if (!m) return "";
  return `${String(m[1]).padStart(2, "0")}/${String(m[2]).padStart(2, "0")}`;
}

function getTrialDatesSet(excludeId = "") {
  const set = new Set();
  (stateData.trials || []).forEach(t => {
    if (excludeId && String(t.id) === String(excludeId)) return;
    const norm = normalizeDdMm(t.tgl);
    if (norm) set.add(norm);
  });
  return set;
}

function setStatus(text) {
  document.querySelector("#syncStatus span").textContent = text;
}

function fetchJsonp(url, timeoutMs = 9000) {
  return new Promise((resolve, reject) => {
    const cbName = "cb_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
    const script = document.createElement("script");
    const timer = setTimeout(() => { cleanup(); reject(new Error("JSONP timeout")); }, timeoutMs);
    function cleanup() { clearTimeout(timer); delete window[cbName]; script.remove(); }
    window[cbName] = (data) => { cleanup(); resolve(data); };
    script.src = url + (url.includes("?") ? "&" : "?") + "callback=" + cbName;
    script.onerror = () => { cleanup(); reject(new Error("JSONP error")); };
    document.body.appendChild(script);
  });
}

async function loadFromSheet() {
  setStatus("Memuat dari Sheet...");
  try {
    let json = null;
    try {
      const res = await fetch(`${SHEET_API_URL}?action=all&t=${Date.now()}`);
      json = await res.json();
    } catch (_) {
      json = await fetchJsonp(`${SHEET_API_URL}?action=all&t=${Date.now()}`);
    }
    if (json && json.ok) {
      const normRows = (rows) => (Array.isArray(rows) ? rows : []).map(row => {
        const out = {};
        Object.keys(row || {}).forEach(k => {
          const nk = String(k).trim().toLowerCase().replace(/\s+/g, "_");
          out[nk] = row[k];
          if (!(k in out)) out[k] = row[k];
        });
        return out;
      });
      stateData = {
        recipes: normRows(json.recipes),
        ingredients: normRows(json.ingredients),
        trials: normRows(json.trials)
      };
      localStorage.setItem(LS_KEY, JSON.stringify(stateData));
      setStatus(`Sheet OK (${stateData.recipes.length} resep, ${stateData.trials.length} trial • ${pendingQueue.length} pending)`);
      renderAll();
      return;
    }
    setStatus("Sheet kosong / respons tidak valid");
  } catch (e) {
    setStatus(stateData.recipes.length ? "Offline/Cache aktif" : "Gagal akses Sheet • Klik Sync Sheet");
  }
  renderAll();
}

function queueChange(payload) {
  pendingQueue.push(payload);
  localStorage.setItem(QUEUE_KEY, JSON.stringify(pendingQueue));
  setStatus(`Tersimpan lokal (${pendingQueue.length} belum di-sync)`);
}

async function flushQueue() {
  if (!pendingQueue.length) return 0;
  const remaining = [];
  let sent = 0;
  for (const item of pendingQueue) {
    try {
      await fetch(SHEET_API_URL, {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(item)
      });
      sent++;
    } catch (_) {
      remaining.push(item);
    }
  }
  pendingQueue = remaining;
  localStorage.setItem(QUEUE_KEY, JSON.stringify(pendingQueue));
  return sent;
}

async function syncToSheetManual() {
  if (!pendingQueue.length) {
    alert("Tidak ada perubahan baru untuk di-sync ke Sheet.");
    return;
  }
  setStatus(`Mengirim ${pendingQueue.length} perubahan ke Sheet...`);
  const total = pendingQueue.length;
  const sent = await flushQueue();
  renderAll();
  if (pendingQueue.length === 0) {
    setStatus(`Sync ke Sheet selesai (${sent} item terkirim)`);
    alert(`Berhasil mengirim ${sent} perubahan ke Google Sheet.`);
  } else {
    setStatus(`Sebagian gagal (${pendingQueue.length} masih pending)`);
    alert(`Terkirim ${sent} dari ${total} item. Sisa ${pendingQueue.length} masih di antrean.`);
  }
}

async function postToSheet(payload) {
  pendingQueue.push(payload);
  localStorage.setItem(QUEUE_KEY, JSON.stringify(pendingQueue));
  try {
    await fetch(SHEET_API_URL, {
      method: "POST", mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    pendingQueue = pendingQueue.filter(x => x !== payload);
    localStorage.setItem(QUEUE_KEY, JSON.stringify(pendingQueue));
    setStatus("Tersimpan ke Sheet");
  } catch (_) {
    setStatus(`Antrean offline (${pendingQueue.length} pending)`);
  }
}

function applyIngredientStock(recipeId, idx) {
  const inp = document.getElementById(`stock_${recipeId}_${idx}`);
  if (!inp) return;
  const stockQty = parseFloat(inp.value);
  const ing = stateData.ingredients.filter(i => i.recipe_id === recipeId)[idx];
  const baseQty = parseFloat(ing?.qty_num);
  if (isNaN(stockQty) || stockQty <= 0 || !baseQty) return;
  perRecipeFactor[recipeId] = { factor: stockQty / baseQty, label: `${ing.name}: ${stockQty} ${ing.unit || "g"}` };
  document.getElementById("convMode").value = "per_ingredient";
  renderAll();
}
function clearRecipeFactor(recipeId) { delete perRecipeFactor[recipeId]; renderAll(); }

function getMultiplier(recipe) {
  const mode = document.getElementById("convMode").value;
  const base = parseFloat(recipe.base_bulatan) || 3.3;
  if (mode === "per_ingredient" && perRecipeFactor[recipe.id]) return perRecipeFactor[recipe.id].factor;
  if (mode === "original") return 1;
  if (mode === "target_3_3") return 3.3 / base;
  if (mode === "target_3_5") return 3.5 / base;
  if (mode === "per_ingredient") return 1;
  const customVal = parseFloat(document.getElementById("customBulatan").value) || base;
  return customVal / base;
}

function fmtQty(qty, unit, mult, rawFallback) {
  if (mult === 1 && rawFallback) return rawFallback;
  if (qty === "" || qty === null || isNaN(Number(qty))) return rawFallback || "-";
  return `${Math.round(Number(qty) * mult * 10) / 10} ${unit || ""}`.trim();
}
function fmtTemp(val) {
  if (val === undefined || val === null || String(val).trim() === "") return "-";
  const s = String(val).trim();
  if (s === "-") return "-";
  return s.includes("°C") ? s : `${s}°C`;
}

function renderAll() {
  const q = (document.getElementById("searchInput").value || "").toLowerCase().trim();
  const filterSec = document.getElementById("filterSec").value;
  const mode = document.getElementById("convMode").value;
  const customVal = parseFloat(document.getElementById("customBulatan").value) || 3.3;

  const activeFactors = Object.values(perRecipeFactor).map(x => `${x.label} (${x.factor.toFixed(2)}x)`);
  document.getElementById("convSummary").textContent = activeFactors.length && mode === "per_ingredient"
    ? `Konverter per Bahan Aktif: ${activeFactors.join(" • ")}`
    : `Mode: ${mode === "original" ? "Resep Asli (1x)" : mode === "target_3_3" ? "3,3 Bulatan" : mode === "target_3_5" ? "3,5 Bulatan" : mode === "per_ingredient" ? "Ketik stok di baris bahan lalu klik Pakai" : customVal + " Bulatan"} • Pending queue: ${pendingQueue.length}`;

  const list = stateData.recipes.filter(r => {
    if (filterSec === "elastic" && r.section !== "elastic") return false;
    if (filterSec === "comp" && r.section === "elastic") return false;
    if (!q) return true;
    const ings = stateData.ingredients.filter(i => i.recipe_id === r.id).map(i => String(i.name || "").toLowerCase()).join(" ");
    return String(r.title || "").toLowerCase().includes(q) || String(r.tag || "").toLowerCase().includes(q) || ings.includes(q);
  });

  if (!list.length) {
    document.getElementById("recipesContainer").innerHTML = `<div class="empty-state">Belum ada resep tampil. Klik <strong>Sync Sheet</strong> untuk menarik data penuh dari Google Sheet atau <strong>+ Tambah Resep</strong>.</div>`;
  } else {
    document.getElementById("recipesContainer").innerHTML = list.map(r => {
      const mult = getMultiplier(r);
      const est = ((parseFloat(r.base_bulatan) || 3.3) * mult).toFixed(2);
      const ings = stateData.ingredients.filter(i => i.recipe_id === r.id);
      const cls = r.section === "elastic" ? "section-card elastic" : "section-card sage";
      const pickField = (obj, keys) => {
        for (const k of keys) {
          if (obj[k] !== undefined && obj[k] !== null && String(obj[k]).trim() !== "") return String(obj[k]).trim();
        }
        return "";
      };
      const t1Combined = pickField(r, ["t1", "fase_1", "fase1", "phase_1", "phase1"]);
      const t2Combined = pickField(r, ["t2", "fase_2", "fase2", "phase_2", "phase2"]);
      const t1TempVal = pickField(r, ["t1_temp", "fase1_temp", "phase1_temp", "temp_1", "suhu_1"]);
      const t1TimeVal = pickField(r, ["t1_time", "fase1_time", "phase1_time", "time_1", "waktu_1"]);
      const t2TempVal = pickField(r, ["t2_temp", "fase2_temp", "phase2_temp", "temp_2", "suhu_2"]);
      const t2TimeVal = pickField(r, ["t2_time", "fase2_time", "phase2_time", "time_2", "waktu_2"]);
      const t1Parts = [];
      if (t1TempVal) t1Parts.push(fmtTemp(t1TempVal));
      if (t1TimeVal) t1Parts.push(t1TimeVal);
      const t1Str = t1Combined || t1Parts.join(" • ") || "-";
      const t2Parts = [];
      if (t2TempVal) t2Parts.push(fmtTemp(t2TempVal));
      if (t2TimeVal) t2Parts.push(t2TimeVal);
      const t2Str = t2Combined || t2Parts.join(" • ") || "-";
      return `
        <div class="${cls}">
          <div class="card-top">
            <span class="tag">${r.tag || "Resep"}</span>
            <div style="display:flex; gap:4px;">
              ${perRecipeFactor[r.id] ? `<button type="button" class="btn btn-reset btn-sm" onclick="clearRecipeFactor('${r.id}')">1x</button>` : ""}
              <button type="button" class="btn btn-edit btn-sm" onclick="openModal('${r.id}')">Edit</button>
            </div>
          </div>
          <div class="sec-header">${r.title}</div>
          <div class="portion-note">Scoop: <strong>${r.scoop_g || 135}g</strong> • Hasil: <strong>${est} bulatan</strong> (${mult.toFixed(2)}x)</div>
          <div class="sop-mini">
            <div class="sop-cell"><span>Preheat</span><strong>${fmtTemp(r.preheat)}</strong></div>
            <div class="sop-cell"><span>Fase 1</span><strong>${t1Str}</strong></div>
            <div class="sop-cell"><span>Fase 2</span><strong>${t2Str}</strong></div>
          </div>
          <div class="ing-list">
            ${ings.map((ing, idx) => {
              const key = `${r.id}_${idx}`;
              const isChk = !!checks[key];
              return `<div class="ing-item ${isChk ? "checked" : ""}">
                <input type="checkbox" class="ing-chk" ${isChk ? "checked" : ""} onchange="toggleCheck('${key}')" title="Sudah dimasukkan">
                <span class="ing-name" onclick="toggleCheck('${key}')">${ing.name}</span>
                <span class="ing-val">${fmtQty(ing.qty_num, ing.unit, mult, ing.raw_val)}</span>
                <input id="stock_${r.id}_${idx}" class="ing-stock-inp" type="number" step="0.1" placeholder="Stok">
                <button type="button" class="ing-stock-btn" onclick="applyIngredientStock('${r.id}', ${idx})">Pakai</button>
              </div>`;
            }).join("")}
          </div>
          <div class="method-box"><strong>Cara:</strong> ${r.method || "-"}</div>
          <div class="exp-note-box">
            <label style="font-size:11.5px; font-weight:700; color:var(--ink-muted); display:block; margin-bottom:3px;">Note Hasil Eksperimen</label>
            <textarea rows="2" placeholder="Catatan dari Sheet..." oninput="saveExpNote('${r.id}', this.value)">${r.exp_note || ""}</textarea>
          </div>
        </div>`;
    }).join("");
  }

  const allTrials = stateData.trials || [];
  const recipeMap = {};
  (stateData.recipes || []).forEach(r => { recipeMap[String(r.id)] = r.title || r.id; });

  // Kumpulkan daftar resep yang punya trial + semua resep di stateData
  const filterSel = document.getElementById("filterRecipeTrial");
  const prevFilter = filterSel.value || "all";
  const trialCountsByRecipe = {};
  let unlinkedCount = 0;
  allTrials.forEach(t => {
    const rid = String(t.recipe_id || "");
    const rname = recipeMap[rid] || String(t.recipe_title || "").trim();
    if (rid || rname) {
      const key = rid || ("name:" + rname);
      trialCountsByRecipe[key] = (trialCountsByRecipe[key] || 0) + 1;
    } else {
      unlinkedCount++;
    }
  });

  const opts = [`<option value="all">Semua Resep (${allTrials.length} trial)</option>`];
  const seenKeys = new Set();
  (stateData.recipes || []).forEach(r => {
    const k = String(r.id);
    seenKeys.add(k);
    const cnt = trialCountsByRecipe[k] || 0;
    opts.push(`<option value="${k}">${r.title} (${cnt} trial)</option>`);
  });
  Object.keys(trialCountsByRecipe).forEach(k => {
    if (seenKeys.has(k)) return;
    const label = k.startsWith("name:") ? k.slice(5) : (recipeMap[k] || k);
    opts.push(`<option value="${k}">${label} (${trialCountsByRecipe[k]} trial)</option>`);
  });
  if (unlinkedCount > 0) opts.push(`<option value="__unlinked__">Tanpa Resep (${unlinkedCount} trial)</option>`);
  filterSel.innerHTML = opts.join("");
  filterSel.value = [...filterSel.options].some(o => o.value === prevFilter) ? prevFilter : "all";

  const activeFilter = filterSel.value;
  const trials = allTrials.filter(t => {
    if (activeFilter === "all") return true;
    const rid = String(t.recipe_id || "");
    const rname = recipeMap[rid] || String(t.recipe_title || "").trim();
    const key = rid || (rname ? "name:" + rname : "");
    if (activeFilter === "__unlinked__") return !key;
    return key === activeFilter;
  });

  const recipesWithTrial = Object.keys(trialCountsByRecipe).map(k => {
    const label = k.startsWith("name:") ? k.slice(5) : (recipeMap[k] || k);
    return `${label} (${trialCountsByRecipe[k]})`;
  });
  document.getElementById("trialRecipeSummary").textContent = recipesWithTrial.length
    ? "Sudah di-trial: " + recipesWithTrial.join(", ")
    : "Belum ada trial yang tertaut ke resep.";

  document.getElementById("trialCount").textContent = trials.length;
  if (!trials.length) {
    document.getElementById("trialsContainer").innerHTML = `<div class="empty-state">Belum ada record trial untuk filter ini. Klik <strong>+ Tambah Trial (Pop-up)</strong>.</div>`;
  } else {
    document.getElementById("trialsContainer").innerHTML = trials.map(t => {
      const rLabel = recipeMap[String(t.recipe_id || "")] || String(t.recipe_title || "").trim();
      return `
      <div class="trial-card">
        <div class="trial-top">
          <div><span class="trial-badge">${t.badge || "Trial"}</span> <strong>${t.title || "-"}</strong></div>
          <div style="display:flex; gap:4px;">
            <button type="button" class="btn btn-edit btn-sm" onclick="openTrialModal('${t.id}')">Edit</button>
            <button type="button" class="btn btn-reset btn-sm" onclick="deleteTrial('${t.id}')">Hapus</button>
          </div>
        </div>
        ${rLabel ? `<div class="trial-meta">Resep: <strong>${rLabel}</strong></div>` : ""}
        <div class="trial-meta">Tgl: <strong>${formatDisplayDate(t.tgl)}</strong> • Suhu: <strong>${fmtTemp(t.temp)}</strong> • Waktu: <strong>${t.time || "-"}</strong></div>
        ${t.mod ? `<div class="trial-meta">Mod: ${t.mod}</div>` : ""}
        <div class="score-pills">
          <div class="score-pill">Elastis: ${t.e || "-"}/5</div>
          <div class="score-pill">Padat: ${t.p || "-"}/5</div>
          <div class="score-pill">Krispi: ${t.k || "-"}/5</div>
        </div>
        <div class="trial-eval">${t.eval || "Belum ada catatan evaluasi."}</div>
      </div>`;
    }).join("");
  }
}

function toggleCheck(key) { checks[key] = !checks[key]; localStorage.setItem(CHK_KEY, JSON.stringify(checks)); renderAll(); }
function saveExpNote(rId, val) {
  const r = stateData.recipes.find(x => x.id === rId);
  if (!r) return;
  r.exp_note = val;
  localStorage.setItem(LS_KEY, JSON.stringify(stateData));
}
function resetLocalCache() {
  if (!confirm("Hapus cache lokal & kosongkan tampilan hingga Sync Sheet?")) return;
  localStorage.removeItem(LS_KEY); localStorage.removeItem(CHK_KEY);
  stateData = { recipes: [], ingredients: [], trials: [] }; checks = {}; perRecipeFactor = {};
  renderAll();
}

function syncPreheatPreview() {
  const n = document.getElementById("m_preheat_num").value;
  document.getElementById("m_preheat_preview").textContent = n ? `${n}°C` : "°C";
}
function extractNum(v) { const m = String(v || "").match(/[\d.,]+/); return m ? m[0] : ""; }

function openModal(editId) {
  const rowsWrap = document.getElementById("m_ing_rows");
  rowsWrap.innerHTML = "";
  if (editId) {
    const r = stateData.recipes.find(x => x.id === editId);
    const ings = stateData.ingredients.filter(x => x.recipe_id === editId);
    document.getElementById("modalTitle").textContent = "Edit Resep";
    document.getElementById("m_edit_id").value = r.id;
    document.getElementById("m_title").value = r.title || "";
    document.getElementById("m_tag").value = r.tag || "";
    document.getElementById("m_preheat_num").value = extractNum(r.preheat);
    syncPreheatPreview();
    const t1Raw = r.t1 || [r.t1_temp, r.t1_time].filter(Boolean).join(" / ");
    const t2Raw = r.t2 || [r.t2_temp, r.t2_time].filter(Boolean).join(" / ");
    const splitPhase = (raw, fallbackTemp, fallbackTime) => {
      if (fallbackTemp || fallbackTime) return { temp: extractNum(fallbackTemp), time: fallbackTime || "" };
      const parts = String(raw || "").split("/").map(s => s.trim());
      if (parts.length >= 2) return { temp: extractNum(parts[0]), time: parts.slice(1).join(" / ") };
      return { temp: "", time: String(raw || "").trim() };
    };
    const p1 = splitPhase(t1Raw, r.t1_temp, r.t1_time);
    const p2 = splitPhase(t2Raw, r.t2_temp, r.t2_time);
    document.getElementById("m_t1_temp").value = p1.temp;
    document.getElementById("m_t1_time").value = p1.time;
    document.getElementById("m_t2_temp").value = p2.temp;
    document.getElementById("m_t2_time").value = p2.time;
    document.getElementById("m_scoop").value = r.scoop_g || 135;
    document.getElementById("m_base").value = r.base_bulatan || 3.3;
    document.getElementById("m_method").value = r.method || "";
    document.getElementById("m_exp_note").value = r.exp_note || "";
    if (ings.length) ings.forEach(i => addIngRow(i.name, i.qty_num, i.unit || "g"));
    else addIngRow();
  } else {
    document.getElementById("modalTitle").textContent = "Tambah Resep Baru";
    document.getElementById("m_edit_id").value = "";
    ["m_title","m_tag","m_preheat_num","m_t1_temp","m_t1_time","m_t2_temp","m_t2_time","m_method","m_exp_note"].forEach(id => document.getElementById(id).value = "");
    document.getElementById("m_scoop").value = 135; document.getElementById("m_base").value = 3.3;
    syncPreheatPreview(); addIngRow();
  }
  document.getElementById("recipeModal").classList.add("open");
}
function closeModal() { document.getElementById("recipeModal").classList.remove("open"); }

function addIngRow(name = "", qty = "", unit = "g") {
  const div = document.createElement("div");
  div.className = "ing-row-input";
  div.innerHTML = `
    <input placeholder="Nama bahan" class="m_ing_name" value="${name}">
    <input type="number" step="0.1" placeholder="Jumlah" class="m_ing_qty" value="${qty}">
    <select class="m_ing_unit">
      <option value="g" ${unit==="g"?"selected":""}>g</option>
      <option value="ml" ${unit==="ml"?"selected":""}>ml</option>
      <option value="sdt" ${unit==="sdt"?"selected":""}>sdt</option>
      <option value="sdm" ${unit==="sdm"?"selected":""}>sdm</option>
      <option value="btr" ${unit==="btr"?"selected":""}>btr</option>
    </select>
    <button type="button" class="btn btn-reset btn-sm" onclick="this.parentElement.remove()">x</button>`;
  div.querySelector(".m_ing_qty").addEventListener("keydown", function(e) {
    if (e.key === "Enter") { e.preventDefault(); addIngRow(); const all = document.querySelectorAll("#m_ing_rows .m_ing_name"); all[all.length - 1].focus(); }
  });
  document.getElementById("m_ing_rows").appendChild(div);
}

async function submitRecipe() {
  const title = document.getElementById("m_title").value.trim();
  if (!title) return alert("Isi nama resep dulu.");
  const editId = document.getElementById("m_edit_id").value;
  const id = editId || ("rcp_" + Date.now());
  const preheatNum = document.getElementById("m_preheat_num").value.trim();
  const t1TempNum = document.getElementById("m_t1_temp").value.trim();
  const t2TempNum = document.getElementById("m_t2_temp").value.trim();
  const ingredients = [...document.querySelectorAll("#m_ing_rows .ing-row-input")].map(row => {
    const name = row.querySelector(".m_ing_name").value.trim();
    const qty = parseFloat(row.querySelector(".m_ing_qty").value);
    const unit = row.querySelector(".m_ing_unit").value;
    if (!name) return null;
    return { recipe_id: id, name, qty_num: isNaN(qty) ? "" : qty, unit, raw_val: isNaN(qty) ? "" : `${qty} ${unit}` };
  }).filter(Boolean);

  const recipe = {
    id, section: editId ? (stateData.recipes.find(x => x.id === editId)?.section || "comp") : "comp",
    tag: document.getElementById("m_tag").value.trim() || "Custom Sheet",
    preheat: preheatNum ? `${preheatNum}°C` : "",
    t1: [t1TempNum ? `${t1TempNum}°C` : "", document.getElementById("m_t1_time").value.trim()].filter(Boolean).join(" / "),
    t2: [t2TempNum ? `${t2TempNum}°C` : "", document.getElementById("m_t2_time").value.trim()].filter(Boolean).join(" / "),
    t1_temp: t1TempNum ? `${t1TempNum}°C` : "",
    t1_time: document.getElementById("m_t1_time").value.trim(),
    t2_temp: t2TempNum ? `${t2TempNum}°C` : "",
    t2_time: document.getElementById("m_t2_time").value.trim(),
    title, scoop_g: parseFloat(document.getElementById("m_scoop").value) || 135,
    base_bulatan: parseFloat(document.getElementById("m_base").value) || 3.3,
    method: document.getElementById("m_method").value.trim(),
    exp_note: document.getElementById("m_exp_note").value.trim()
  };

  if (editId) {
    stateData.recipes = stateData.recipes.map(x => x.id === editId ? recipe : x);
    stateData.ingredients = stateData.ingredients.filter(x => x.recipe_id !== editId).concat(ingredients);
  } else {
    stateData.recipes.push(recipe);
    stateData.ingredients.push(...ingredients);
  }
  localStorage.setItem(LS_KEY, JSON.stringify(stateData));
  queueChange({ action: editId ? "updateRecipe" : "addRecipe", recipe, ingredients });
  renderAll(); closeModal();
}

function toggleTrialCalendar(forceState) {
  calOpen = typeof forceState === "boolean" ? forceState : !calOpen;
  document.getElementById("tr_cal_wrap").style.display = calOpen ? "block" : "none";
  if (calOpen) renderTrialCalendar();
}

function shiftTrialMonth(delta) {
  calMonth += delta;
  if (calMonth < 0) { calMonth = 11; calYear -= 1; }
  if (calMonth > 11) { calMonth = 0; calYear += 1; }
  renderTrialCalendar();
}

function selectTrialDay(day) {
  const dd = String(day).padStart(2, "0");
  const mm = String(calMonth + 1).padStart(2, "0");
  document.getElementById("tr_tgl").value = `${dd}/${mm}`;
  renderTrialCalendar();
}

function renderTrialCalendar() {
  const monthNames = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const dows = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];
  const firstDow = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const editId = document.getElementById("tr_edit_id").value;
  const entrySet = getTrialDatesSet(editId);
  const selectedNorm = normalizeDdMm(document.getElementById("tr_tgl").value);
  const mm = String(calMonth + 1).padStart(2, "0");

  let cells = dows.map(d => `<div class="cal-dow">${d}</div>`).join("");
  for (let i = 0; i < firstDow; i++) cells += `<div class="cal-day empty"></div>`;
  for (let day = 1; day <= daysInMonth; day++) {
    const dd = String(day).padStart(2, "0");
    const key = `${dd}/${mm}`;
    const cls = [
      "cal-day",
      entrySet.has(key) ? "has-entry" : "",
      selectedNorm === key ? "selected" : ""
    ].filter(Boolean).join(" ");
    cells += `<button type="button" class="${cls}" onclick="selectTrialDay(${day})">${day}</button>`;
  }

  document.getElementById("tr_calendar").innerHTML = `
    <div class="cal-head">
      <button type="button" class="btn btn-sync btn-sm" onclick="shiftTrialMonth(-1)">&lt;</button>
      <span>${monthNames[calMonth]} ${calYear}</span>
      <button type="button" class="btn btn-sync btn-sm" onclick="shiftTrialMonth(1)">&gt;</button>
    </div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-legend">
      <span><i class="cal-dot" style="background:var(--baby-pink);border:1px solid var(--rose)"></i>Ada input trial</span>
      <span><i class="cal-dot" style="background:var(--mustard)"></i>Tanggal dipilih</span>
    </div>`;
}

function formatDisplayDate(val) {
  if (!val) return "-";
  const s = String(val).trim();
  const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[3]}/${iso[2]}`;
  const norm = normalizeDdMm(s);
  return norm || s;
}

function populateTrialRecipeSelect(selectedId = "") {
  const sel = document.getElementById("tr_recipe_id");
  const opts = [`<option value="">-- Pilih Resep --</option>`];
  (stateData.recipes || []).forEach(r => {
    opts.push(`<option value="${r.id}">${r.title || r.id}</option>`);
  });
  sel.innerHTML = opts.join("");
  if (selectedId && [...sel.options].some(o => o.value === String(selectedId))) {
    sel.value = String(selectedId);
  } else {
    sel.value = "";
  }
}

function openTrialModal(editId) {
  const trials = stateData.trials || [];
  const now = new Date();
  calYear = now.getFullYear();
  calMonth = now.getMonth();
  calOpen = true;
  document.getElementById("tr_cal_wrap").style.display = "block";

  if (editId) {
    const t = trials.find(x => x.id === editId);
    populateTrialRecipeSelect(t.recipe_id || "");
    document.getElementById("trialModalTitle").textContent = "Edit Record Trial";
    document.getElementById("tr_edit_id").value = t.id;
    document.getElementById("tr_badge").value = t.badge || "";
    const norm = normalizeDdMm(t.tgl) || getTodayDdMm();
    document.getElementById("tr_tgl").value = norm;
    const parts = norm.split("/");
    if (parts.length === 2) calMonth = Math.min(11, Math.max(0, parseInt(parts[1], 10) - 1));
    document.getElementById("tr_title").value = t.title || "";
    document.getElementById("tr_temp").value = extractNum(t.temp);
    document.getElementById("tr_time").value = t.time || "";
    document.getElementById("tr_mod").value = t.mod || "";
    document.getElementById("tr_e").value = t.e || "";
    document.getElementById("tr_p").value = t.p || "";
    document.getElementById("tr_k").value = t.k || "";
    document.getElementById("tr_eval").value = t.eval || "";
  } else {
    const currentFilter = document.getElementById("filterRecipeTrial")?.value || "";
    const defaultRecipe = (currentFilter && currentFilter !== "all" && currentFilter !== "__unlinked__") ? currentFilter : "";
    populateTrialRecipeSelect(defaultRecipe);
    document.getElementById("trialModalTitle").textContent = "Tambah Record Trial";
    document.getElementById("tr_edit_id").value = "";
    document.getElementById("tr_badge").value = `Trial #${trials.length + 1}`;
    document.getElementById("tr_tgl").value = getTodayDdMm();
    ["tr_title","tr_temp","tr_time","tr_mod","tr_e","tr_p","tr_k","tr_eval"].forEach(id => document.getElementById(id).value = "");
  }
  renderTrialCalendar();
  document.getElementById("trialModal").classList.add("open");
}
function closeTrialModal() { document.getElementById("trialModal").classList.remove("open"); }

async function submitTrial() {
  const title = document.getElementById("tr_title").value.trim();
  if (!title) return alert("Isi judul/varian trial dulu.");
  const editId = document.getElementById("tr_edit_id").value;
  const tglVal = normalizeDdMm(document.getElementById("tr_tgl").value) || getTodayDdMm();
  const recipeId = document.getElementById("tr_recipe_id").value;
  const recipeObj = (stateData.recipes || []).find(r => String(r.id) === String(recipeId));
  const trial = {
    id: editId || ("TR-" + Date.now()),
    recipe_id: recipeId,
    recipe_title: recipeObj ? (recipeObj.title || "") : "",
    badge: document.getElementById("tr_badge").value.trim() || `Trial #${(stateData.trials || []).length + 1}`,
    title, tgl: tglVal,
    temp: document.getElementById("tr_temp").value.trim(), time: document.getElementById("tr_time").value.trim(),
    mod: document.getElementById("tr_mod").value.trim(),
    e: document.getElementById("tr_e").value.trim(), p: document.getElementById("tr_p").value.trim(), k: document.getElementById("tr_k").value.trim(),
    eval: document.getElementById("tr_eval").value.trim()
  };
  stateData.trials = stateData.trials || [];
  if (editId) stateData.trials = stateData.trials.map(x => x.id === editId ? trial : x);
  else stateData.trials.push(trial);
  localStorage.setItem(LS_KEY, JSON.stringify(stateData));
  queueChange({ action: editId ? "updateTrial" : "addTrial", trial });
  renderAll(); closeTrialModal();
}

async function deleteTrial(id) {
  if (!confirm("Hapus record trial ini?")) return;
  stateData.trials = (stateData.trials || []).filter(x => x.id !== id);
  localStorage.setItem(LS_KEY, JSON.stringify(stateData));
  queueChange({ action: "deleteTrial", id });
  renderAll();
}

function openAppsScriptModal() { document.getElementById("appsScriptModal").classList.add("open"); }
function closeAppsScriptModal() { document.getElementById("appsScriptModal").classList.remove("open"); }
function copyAppsScript() { navigator.clipboard?.writeText(document.getElementById("appsScriptCode").textContent); alert("Kode Apps Script disalin."); }

renderAll();
loadFromSheet();
</script>
</body>
</html>


export default {
  async fetch() {
    return new Response(HTML, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-cache"
      }
    });
  }
};
