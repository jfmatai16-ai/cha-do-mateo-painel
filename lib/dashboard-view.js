import { escapeHtml } from "./http-helpers.js";

export function renderDashboardHtml({ user, storageMode = "github" } = {}) {
  const safeName = escapeHtml(user?.name || "Família");
  const storageLabel =
    storageMode === "local" ? "Armazenamento Local (Teste)" : "GitHub Privado Conectado";

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="robots" content="noindex, nofollow, noarchive" />
  <title>Painel de Confirmações — Chá de Bebê do Mateo</title>
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='16' fill='%235B7A56'/%3E%3Ctext x='16' y='22' text-anchor='middle' font-family='Georgia,serif' font-size='18' fill='%23FFFFFF'%3EM%3C/text%3E%3C/svg%3E" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Great+Vibes&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg-paper: #E4F1E2;
      --bg-deep: #D3E6D0;
      --accent: #BC704D;
      --accent-soft: rgba(188, 112, 77, 0.14);
      --ink: #46382E;
      --ink-soft: #66574B;
      --eyebrow: #566F52;
      --btn-bg: #5B7A56;
      --btn-hover: #4C6848;
      --card-bg: rgba(255, 255, 252, 0.90);
      --card-border: rgba(188, 112, 77, 0.25);
      --sage-border: rgba(104, 130, 99, 0.26);
      --frame-line: rgba(104, 130, 99, 0.30);
    }

    * { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      background: radial-gradient(circle at 50% 25%, #EAF5E8 0%, var(--bg-paper) 58%, var(--bg-deep) 100%);
      color: var(--ink);
      font-family: 'Montserrat', sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    .ambient-layer {
      position: fixed;
      inset: -4%;
      pointer-events: none;
      z-index: 0;
      will-change: transform;
    }
    .glow {
      position: absolute;
      border-radius: 999px;
      filter: blur(55px);
      opacity: 0.45;
    }
    .glow-1 {
      width: 44vw; height: 44vw; max-width: 560px; max-height: 560px;
      top: -10%; left: 6%;
      background: radial-gradient(circle, rgba(255, 252, 232, 0.9), transparent 72%);
    }
    .glow-2 {
      width: 40vw; height: 40vw; max-width: 520px; max-height: 520px;
      bottom: -8%; right: 6%;
      background: radial-gradient(circle, rgba(212, 163, 115, 0.22), transparent 72%);
    }

    #motes {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 1;
    }

    .leaf-decor {
      position: fixed;
      pointer-events: none;
      z-index: 1;
      opacity: 0.35;
      width: 82px;
      will-change: transform;
    }
    .leaf-l1 { top: 22%; left: 2%; transform: rotate(-18deg); }
    .leaf-r1 { top: 36%; right: 2%; transform: rotate(22deg) scaleX(-1); }

    .floral-tl, .floral-tr {
      position: fixed;
      top: 0;
      width: clamp(110px, 16vw, 220px);
      pointer-events: none;
      opacity: 0.72;
      z-index: 1;
    }
    .floral-tl { left: 0; }
    .floral-tr { right: 0; }

    .inner-frame {
      position: fixed;
      inset: 10px;
      border: 1px solid var(--frame-line);
      border-radius: 16px;
      pointer-events: none;
      z-index: 2;
    }

    .app-shell {
      position: relative;
      z-index: 4;
      max-width: 1180px;
      margin: 0 auto;
      padding: 26px 20px 64px;
    }

    /* Header */
    .topbar {
      background: var(--card-bg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid var(--card-border);
      border-radius: 24px;
      padding: 22px 26px;
      box-shadow: 0 18px 44px rgba(58, 72, 52, 0.10);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      margin-bottom: 20px;
    }

    .brand-col { min-width: 240px; }
    .eyebrow {
      font-size: 10.5px;
      font-weight: 600;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: var(--eyebrow);
      margin-bottom: 2px;
    }
    .brand-title {
      font-family: 'Great Vibes', cursive;
      font-size: 42px;
      line-height: 1.1;
      color: var(--accent);
      margin: 0;
      padding-right: 10px;
    }
    .brand-meta {
      margin-top: 6px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: var(--ink-soft);
    }

    .pill-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(91, 122, 86, 0.10);
      border: 1px solid rgba(91, 122, 86, 0.24);
      color: var(--eyebrow);
      font-weight: 600;
      font-size: 11px;
    }
    .pill-tag.warm {
      background: rgba(188, 112, 77, 0.10);
      border-color: rgba(188, 112, 77, 0.25);
      color: #8E4F32;
    }

    .actions-col {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 15px;
      border-radius: 999px;
      border: 1px solid var(--sage-border);
      background: rgba(255, 255, 255, 0.92);
      color: var(--ink);
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.15s ease, background 0.18s ease, box-shadow 0.18s ease;
    }
    .btn:hover {
      background: #FFFFFF;
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(58, 72, 52, 0.09);
    }
    .btn.primary {
      background: var(--btn-bg);
      color: #FFFFFF;
      border-color: var(--btn-bg);
      box-shadow: 0 8px 20px rgba(91, 122, 86, 0.24);
    }
    .btn.primary:hover {
      background: var(--btn-hover);
    }
    .btn.danger-outline {
      color: #8F2B24;
      border-color: rgba(180, 62, 54, 0.28);
    }
    .btn.danger-outline:hover {
      background: rgba(180, 62, 54, 0.08);
    }

    /* KPI Row */
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 14px;
      margin-bottom: 20px;
    }
    .kpi-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 20px;
      padding: 18px 20px;
      box-shadow: 0 12px 30px rgba(58, 72, 52, 0.07);
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: transform 0.18s ease;
    }
    .kpi-card:hover { transform: translateY(-2px); }
    .kpi-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.7px;
      text-transform: uppercase;
      color: var(--eyebrow);
    }
    .kpi-icon {
      width: 30px;
      height: 30px;
      border-radius: 10px;
      background: rgba(91, 122, 86, 0.11);
      color: var(--eyebrow);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .kpi-icon.warm {
      background: rgba(188, 112, 77, 0.12);
      color: var(--accent);
    }
    .kpi-val {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 40px;
      font-weight: 600;
      line-height: 1;
      color: var(--ink);
    }
    .kpi-sub {
      font-size: 11.5px;
      color: var(--ink-soft);
    }
    .progress-track {
      height: 6px;
      width: 100%;
      border-radius: 999px;
      background: rgba(91, 122, 86, 0.14);
      overflow: hidden;
      margin-top: 2px;
    }
    .progress-fill {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--btn-bg), var(--accent));
      transition: width 0.5s ease;
    }

    /* Charts Row */
    .charts-grid {
      display: grid;
      grid-template-columns: 1.55fr 1fr;
      gap: 16px;
      margin-bottom: 20px;
    }
    .panel-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 22px;
      padding: 20px 22px;
      box-shadow: 0 12px 32px rgba(58, 72, 52, 0.08);
      position: relative;
    }
    .panel-title-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 14px;
    }
    .panel-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 24px;
      font-weight: 600;
      color: var(--ink);
      margin: 0;
    }
    .panel-sub {
      font-size: 11.5px;
      color: var(--ink-soft);
    }

    .chart-wrap {
      position: relative;
      min-height: 190px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .chart-tooltip {
      position: absolute;
      pointer-events: none;
      opacity: 0;
      background: #46382E;
      color: #FFFFFF;
      font-size: 11.5px;
      padding: 7px 11px;
      border-radius: 10px;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
      transition: opacity 0.15s ease;
      white-space: nowrap;
      z-index: 10;
    }
    .chart-tooltip.show { opacity: 1; }

    .donut-layout {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      flex-wrap: wrap;
      min-height: 190px;
    }
    .donut-legend {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 150px;
    }
    .legend-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 12px;
      border: 1px solid rgba(104, 130, 99, 0.22);
      background: rgba(255, 255, 255, 0.8);
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      color: var(--ink);
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .legend-btn:hover, .legend-btn.active {
      border-color: var(--btn-bg);
      background: rgba(91, 122, 86, 0.12);
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
      margin-right: 6px;
    }

    /* Filters & Controls */
    .controls-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 20px;
      padding: 16px 18px;
      margin-bottom: 18px;
      box-shadow: 0 10px 26px rgba(58, 72, 52, 0.06);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .controls-top {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
    }
    .search-box {
      position: relative;
      flex: 1 1 260px;
    }
    .search-box svg {
      position: absolute;
      left: 13px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--ink-soft);
      pointer-events: none;
    }
    .search-input {
      width: 100%;
      padding: 10px 14px 10px 38px;
      border-radius: 999px;
      border: 1px solid var(--sage-border);
      background: rgba(255, 255, 255, 0.95);
      font-family: 'Montserrat', sans-serif;
      font-size: 13px;
      color: var(--ink);
      outline: none;
    }
    .search-input:focus {
      border-color: var(--btn-bg);
      box-shadow: 0 0 0 3px rgba(91, 122, 86, 0.14);
    }
    .select-input {
      padding: 10px 14px;
      border-radius: 999px;
      border: 1px solid var(--sage-border);
      background: rgba(255, 255, 255, 0.95);
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      font-weight: 500;
      color: var(--ink);
      outline: none;
    }
    .view-toggle {
      display: inline-flex;
      border-radius: 999px;
      border: 1px solid var(--sage-border);
      background: rgba(255, 255, 255, 0.78);
      padding: 3px;
    }
    .view-btn {
      border: none;
      background: transparent;
      padding: 6px 12px;
      border-radius: 999px;
      font-family: 'Montserrat', sans-serif;
      font-size: 11.5px;
      font-weight: 600;
      color: var(--ink-soft);
      cursor: pointer;
    }
    .view-btn.active {
      background: var(--btn-bg);
      color: #FFFFFF;
    }

    .filter-pills {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .pills-group {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .filter-pill {
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid rgba(104, 130, 99, 0.24);
      background: rgba(255, 255, 255, 0.8);
      color: var(--ink-soft);
      font-family: 'Montserrat', sans-serif;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .filter-pill.active {
      background: var(--btn-bg);
      border-color: var(--btn-bg);
      color: #FFFFFF;
    }
    .result-count {
      font-size: 12px;
      color: var(--ink-soft);
      font-weight: 500;
    }

    /* Guest Cards Grid */
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 14px;
    }
    .guest-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 20px;
      padding: 18px 18px 15px;
      box-shadow: 0 10px 26px rgba(58, 72, 52, 0.07);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
    }
    .guest-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 16px 34px rgba(58, 72, 52, 0.12);
    }
    .guest-card.checked-in {
      border-color: rgba(91, 122, 86, 0.52);
      background: rgba(249, 253, 248, 0.94);
    }

    .gc-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }
    .gc-name {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 24px;
      font-weight: 600;
      line-height: 1.15;
      color: var(--ink);
      margin: 0 0 3px;
      word-break: break-word;
    }
    .gc-date {
      font-size: 11px;
      color: var(--ink-soft);
    }
    .status-chip {
      flex-shrink: 0;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 600;
      background: rgba(188, 112, 77, 0.11);
      color: #8E4F32;
      border: 1px solid rgba(188, 112, 77, 0.24);
    }
    .status-chip.done {
      background: rgba(91, 122, 86, 0.16);
      color: #3E583A;
      border-color: rgba(91, 122, 86, 0.34);
    }

    .gc-phone-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 11px;
      border-radius: 12px;
      background: rgba(228, 241, 226, 0.45);
      border: 1px solid rgba(104, 130, 99, 0.18);
      font-size: 12.5px;
    }
    .wa-mini {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: var(--eyebrow);
      font-weight: 600;
      text-decoration: none;
      font-size: 11.5px;
      padding: 3px 8px;
      border-radius: 999px;
      background: #FFFFFF;
      border: 1px solid rgba(91, 122, 86, 0.26);
    }
    .wa-mini:hover { background: var(--btn-bg); color: #FFFFFF; }

    .gc-companions {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .comp-title {
      font-size: 11px;
      font-weight: 600;
      color: var(--eyebrow);
      text-transform: uppercase;
      letter-spacing: 0.6px;
    }
    .chips-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }
    .comp-chip {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(188, 112, 77, 0.10);
      border: 1px solid rgba(188, 112, 77, 0.24);
      font-size: 11.5px;
      color: var(--ink);
      word-break: break-word;
    }
    .comp-empty {
      font-size: 12px;
      font-style: italic;
      color: var(--ink-soft);
    }

    .gc-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding-top: 8px;
      border-top: 1px dashed rgba(104, 130, 99, 0.22);
    }
    .mini-btn {
      flex: 1 1 auto;
      padding: 7px 10px;
      border-radius: 999px;
      border: 1px solid var(--sage-border);
      background: #FFFFFF;
      color: var(--ink);
      font-family: 'Montserrat', sans-serif;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .mini-btn:hover { background: rgba(91, 122, 86, 0.10); }
    .mini-btn.checkin.active {
      background: var(--btn-bg);
      color: #FFFFFF;
      border-color: var(--btn-bg);
    }
    .mini-btn.del {
      flex: 0 0 auto;
      color: #8F2B24;
      border-color: rgba(180, 62, 54, 0.26);
    }
    .mini-btn.del:hover { background: rgba(180, 62, 54, 0.09); }

    /* Table View */
    .table-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 20px;
      overflow-x: auto;
      box-shadow: 0 12px 30px rgba(58, 72, 52, 0.07);
    }
    table.rsvp-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12.5px;
      min-width: 720px;
    }
    table.rsvp-table th {
      text-align: left;
      padding: 13px 14px;
      font-size: 10.5px;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: var(--eyebrow);
      background: rgba(228, 241, 226, 0.65);
      border-bottom: 1px solid var(--sage-border);
    }
    table.rsvp-table td {
      padding: 12px 14px;
      border-bottom: 1px solid rgba(104, 130, 99, 0.14);
      vertical-align: middle;
    }
    table.rsvp-table tr:last-child td { border-bottom: none; }
    table.rsvp-table tr:hover td { background: rgba(228, 241, 226, 0.25); }

    .empty-state {
      background: var(--card-bg);
      border: 1px dashed var(--card-border);
      border-radius: 22px;
      padding: 46px 24px;
      text-align: center;
      color: var(--ink-soft);
    }
    .empty-state h3 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 28px;
      color: var(--ink);
      margin: 0 0 8px;
    }

    /* Footer Safari Animals */
    .footer-animals {
      margin-top: 28px;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 16px;
      padding: 0 8px;
    }
    .footer-animal {
      width: clamp(110px, 14vw, 175px);
      height: auto;
      opacity: 0.9;
      filter: drop-shadow(0 12px 18px rgba(60, 74, 52, 0.12));
    }
    .footer-caption {
      text-align: center;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 17px;
      color: var(--ink-soft);
      padding-bottom: 14px;
    }

    /* Modals */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 60;
      background: rgba(45, 58, 41, 0.48);
      backdrop-filter: blur(5px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-box {
      width: 100%;
      max-width: 470px;
      max-height: 90svh;
      overflow-y: auto;
      background: #FFFDF9;
      border: 1px solid var(--card-border);
      border-radius: 24px;
      padding: 26px 24px 22px;
      box-shadow: 0 28px 60px rgba(34, 46, 30, 0.28);
      position: relative;
      animation: popModal 0.22s ease-out both;
    }
    @keyframes popModal {
      from { opacity: 0; transform: translateY(10px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .modal-close {
      position: absolute;
      top: 14px;
      right: 14px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid rgba(104, 130, 99, 0.25);
      background: #FFFFFF;
      color: var(--ink);
      font-size: 18px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .modal-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 28px;
      font-weight: 600;
      margin: 0 0 14px;
      color: var(--ink);
    }
    .field-group { margin-bottom: 13px; }
    .field-group label {
      display: block;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      color: var(--eyebrow);
      margin-bottom: 5px;
    }
    .field-input {
      width: 100%;
      padding: 10px 13px;
      border-radius: 12px;
      border: 1.2px solid rgba(104, 130, 99, 0.34);
      background: #FFFFFF;
      font-family: 'Montserrat', sans-serif;
      font-size: 13.5px;
      color: var(--ink);
      outline: none;
    }
    .field-input:focus {
      border-color: var(--btn-bg);
      box-shadow: 0 0 0 3px rgba(91, 122, 86, 0.14);
    }
    .comp-add-row {
      display: flex;
      gap: 8px;
    }
    .modal-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .modal-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 999px;
      background: rgba(91, 122, 86, 0.12);
      border: 1px solid rgba(91, 122, 86, 0.26);
      font-size: 12px;
      color: var(--ink);
    }
    .modal-chip button {
      border: none;
      background: none;
      color: var(--ink-soft);
      cursor: pointer;
      font-weight: 700;
      padding: 0 2px;
    }
    .modal-err {
      display: none;
      margin-bottom: 10px;
      padding: 9px 12px;
      border-radius: 10px;
      background: rgba(180, 62, 54, 0.10);
      border: 1px solid rgba(180, 62, 54, 0.25);
      color: #8F2B24;
      font-size: 12px;
    }
    .modal-err.visible { display: block; }
    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 16px;
    }

    /* Toast */
    .toast {
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: #3E523A;
      color: #FFFFFF;
      padding: 10px 18px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 600;
      opacity: 0;
      pointer-events: none;
      transition: all 0.24s ease;
      z-index: 80;
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.2);
    }
    .toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    /* Print-Only Portaria Sheet */
    #printSheet { display: none; }

    @media print {
      body { background: #FFFFFF !important; }
      .ambient-layer, #motes, .leaf-decor, .floral-tl, .floral-tr, .inner-frame, .app-shell, .modal-backdrop, .toast {
        display: none !important;
      }
      #printSheet {
        display: block !important;
        padding: 16px;
        color: #111111;
        font-family: Arial, sans-serif;
      }
      #printSheet h1 {
        font-size: 20px;
        margin: 0 0 4px;
      }
      #printSheet .print-sub {
        font-size: 12px;
        color: #444444;
        margin-bottom: 14px;
      }
      #printSheet table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;
      }
      #printSheet th, #printSheet td {
        border: 1px solid #BBBBBB;
        padding: 7px 9px;
        text-align: left;
      }
      #printSheet th { background: #EEF4ED; }
    }

    @media (max-width: 960px) {
      .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .charts-grid { grid-template-columns: 1fr; }
    }

    @media (max-width: 580px) {
      .app-shell { padding: 18px 12px 48px; }
      .topbar { padding: 18px 16px; }
      .brand-title { font-size: 36px; }
      .kpi-grid { grid-template-columns: 1fr; }
      .footer-animals { justify-content: center; flex-wrap: wrap; }
      .footer-animal { width: 105px; }
    }
  </style>
</head>
<body>
  <div class="ambient-layer" data-parallax="10">
    <div class="glow glow-1"></div>
    <div class="glow glow-2"></div>
  </div>
  <canvas id="motes"></canvas>
  <img class="leaf-decor leaf-l1" data-parallax="16" src="/assets/leaf-sprig.png" alt="" />
  <img class="leaf-decor leaf-r1" data-parallax="18" src="/assets/leaf-sprig.png" alt="" />
  <img class="floral-tl" src="/assets/floral-tl.png" alt="" />
  <img class="floral-tr" src="/assets/floral-tr.png" alt="" />
  <div class="inner-frame"></div>

  <div class="app-shell">
    <header class="topbar">
      <div class="brand-col">
        <div class="eyebrow">Painel de Confirmações</div>
        <h1 class="brand-title">Chá de Bebê do Mateo</h1>
        <div class="brand-meta">
          <span class="pill-tag">Olá, ${safeName}</span>
          <span id="countdownBadge" class="pill-tag warm">Calculando data...</span>
          <span class="pill-tag">${escapeHtml(storageLabel)}</span>
        </div>
      </div>

      <div class="actions-col">
        <button id="refreshBtn" class="btn" type="button">Atualizar</button>
        <button id="addManualBtn" class="btn primary" type="button">+ Adicionar Manual</button>
        <button id="exportCsvBtn" class="btn" type="button">Exportar CSV</button>
        <button id="printBtn" class="btn" type="button">Lista Portaria</button>
        <button id="logoutBtn" class="btn danger-outline" type="button">Sair</button>
      </div>
    </header>

    <section class="kpi-grid" aria-label="Resumo de confirmações">
      <article class="kpi-card">
        <div class="kpi-head">
          <span>Pessoas Confirmadas</span>
          <span class="kpi-icon warm">👥</span>
        </div>
        <div id="kpiPessoas" class="kpi-val">0</div>
        <div id="kpiPessoasSub" class="kpi-sub">Titulares + acompanhantes</div>
      </article>

      <article class="kpi-card">
        <div class="kpi-head">
          <span>Confirmações Recebidas</span>
          <span class="kpi-icon">✉️</span>
        </div>
        <div id="kpiConfirmacoes" class="kpi-val">0</div>
        <div id="kpiConfirmacoesSub" class="kpi-sub">Grupos registrados</div>
      </article>

      <article class="kpi-card">
        <div class="kpi-head">
          <span>Total de Acompanhantes</span>
          <span class="kpi-icon warm">🌿</span>
        </div>
        <div id="kpiAcompanhantes" class="kpi-val">0</div>
        <div id="kpiAcompSub" class="kpi-sub">Nomes extras na lista</div>
      </article>

      <article class="kpi-card">
        <div class="kpi-head">
          <span>Check-in no Dia</span>
          <span class="kpi-icon">✓</span>
        </div>
        <div id="kpiCheckIn" class="kpi-val">0</div>
        <div id="kpiCheckInSub" class="kpi-sub">0% presentes</div>
        <div class="progress-track"><div id="checkInProgress" class="progress-fill"></div></div>
      </article>
    </section>

    <section class="charts-grid" aria-label="Gráficos interativos">
      <article class="panel-card">
        <div class="panel-title-row">
          <h2 class="panel-title">Confirmações por Dia</h2>
          <span class="panel-sub">Passe ou toque nas barras para ver os detalhes</span>
        </div>
        <div id="dailyChartWrap" class="chart-wrap">
          <div id="dailyTooltip" class="chart-tooltip"></div>
        </div>
      </article>

      <article class="panel-card">
        <div class="panel-title-row">
          <h2 class="panel-title">Composição dos Convidados</h2>
          <span class="panel-sub">Clique na legenda para filtrar</span>
        </div>
        <div id="donutChartWrap" class="donut-layout"></div>
      </article>
    </section>

    <section class="controls-card" aria-label="Busca e filtros">
      <div class="controls-top">
        <div class="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input id="searchInput" class="search-input" type="search" placeholder="Buscar por nome do convidado, telefone ou acompanhante..." />
        </div>

        <select id="sortSelect" class="select-input" aria-label="Ordenação">
          <option value="newest">Mais recentes</option>
          <option value="oldest">Mais antigos</option>
          <option value="name">Nome (A–Z)</option>
          <option value="size">Maior grupo</option>
        </select>

        <div class="view-toggle" role="group" aria-label="Modo de visualização">
          <button id="viewCardsBtn" class="view-btn active" type="button">Cards</button>
          <button id="viewTableBtn" class="view-btn" type="button">Tabela</button>
        </div>
      </div>

      <div class="filter-pills">
        <div id="filterGroup" class="pills-group">
          <button class="filter-pill active" data-filter="all" type="button">Todos</button>
          <button class="filter-pill" data-filter="with-comp" type="button">Com acompanhantes</button>
          <button class="filter-pill" data-filter="solo" type="button">Individuais</button>
          <button class="filter-pill" data-filter="checked" type="button">Check-in feito</button>
          <button class="filter-pill" data-filter="pending" type="button">Aguardando</button>
        </div>
        <div id="resultCount" class="result-count">Carregando confirmações...</div>
      </div>
    </section>

    <section id="listContainer" aria-live="polite"></section>

    <footer class="footer-animals">
      <img class="footer-animal" src="/assets/safari-giraffe-lion.png" alt="Girafa e Leãozinho" />
      <div class="footer-caption">
        Sábado, 30 de Janeiro de 2027 às 14:00h &bull; Residencial Pateo Catalunya (Portaria 02 — Salão de Festas Torre 01)
      </div>
      <img class="footer-animal" src="/assets/safari-elephant.png" alt="Elefantinho" />
    </footer>
  </div>

  <!-- Add / Edit Modal -->
  <div id="editModalBackdrop" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal-box">
      <button id="modalCloseBtn" class="modal-close" type="button" aria-label="Fechar">×</button>
      <h2 id="modalTitle" class="modal-title">Adicionar Confirmação</h2>
      <form id="modalForm" novalidate>
        <div class="field-group">
          <label for="mName">Nome completo *</label>
          <input id="mName" class="field-input" type="text" required maxlength="120" placeholder="Ex.: Maria Clara Silva" />
        </div>
        <div class="field-group">
          <label for="mPhone">Telefone / WhatsApp *</label>
          <input id="mPhone" class="field-input" type="tel" required placeholder="(11) 99999-9999" />
        </div>
        <div class="field-group">
          <label for="mCompInput">Nomes dos acompanhantes (opcional)</label>
          <div class="comp-add-row">
            <input id="mCompInput" class="field-input" type="text" maxlength="100" placeholder="Digite o nome e clique em + Adicionar" />
            <button id="mAddCompBtn" class="btn" type="button">+ Adicionar</button>
          </div>
          <div id="mCompChips" class="modal-chips"></div>
        </div>
        <div id="mError" class="modal-err" role="alert"></div>
        <div class="modal-footer">
          <button id="mCancelBtn" class="btn" type="button">Cancelar</button>
          <button id="mSaveBtn" class="btn primary" type="submit">Salvar</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Delete Confirm Modal -->
  <div id="delModalBackdrop" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delTitle">
    <div class="modal-box" style="max-width: 400px;">
      <button id="delCloseBtn" class="modal-close" type="button" aria-label="Fechar">×</button>
      <h2 id="delTitle" class="modal-title">Remover confirmação?</h2>
      <p id="delText" style="font-size: 13.5px; line-height: 1.5; color: var(--ink-soft); margin: 0 0 18px;"></p>
      <div class="modal-footer">
        <button id="delCancelBtn" class="btn" type="button">Cancelar</button>
        <button id="delConfirmBtn" class="btn danger-outline" style="background: rgba(180,62,54,0.12);" type="button">Remover</button>
      </div>
    </div>
  </div>

  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <!-- Dedicated Print Gatehouse Sheet -->
  <section id="printSheet"></section>

  <script>
    (function () {
      var state = {
        rsvps: [],
        stats: null,
        filter: "all",
        sort: "newest",
        search: "",
        view: "cards",
        editingId: null,
        modalCompanions: [],
        deletingId: null
      };

      var els = {
        countdownBadge: document.getElementById("countdownBadge"),
        refreshBtn: document.getElementById("refreshBtn"),
        addManualBtn: document.getElementById("addManualBtn"),
        exportCsvBtn: document.getElementById("exportCsvBtn"),
        printBtn: document.getElementById("printBtn"),
        logoutBtn: document.getElementById("logoutBtn"),
        kpiPessoas: document.getElementById("kpiPessoas"),
        kpiPessoasSub: document.getElementById("kpiPessoasSub"),
        kpiConfirmacoes: document.getElementById("kpiConfirmacoes"),
        kpiConfirmacoesSub: document.getElementById("kpiConfirmacoesSub"),
        kpiAcompanhantes: document.getElementById("kpiAcompanhantes"),
        kpiAcompSub: document.getElementById("kpiAcompSub"),
        kpiCheckIn: document.getElementById("kpiCheckIn"),
        kpiCheckInSub: document.getElementById("kpiCheckInSub"),
        checkInProgress: document.getElementById("checkInProgress"),
        dailyChartWrap: document.getElementById("dailyChartWrap"),
        dailyTooltip: document.getElementById("dailyTooltip"),
        donutChartWrap: document.getElementById("donutChartWrap"),
        searchInput: document.getElementById("searchInput"),
        sortSelect: document.getElementById("sortSelect"),
        viewCardsBtn: document.getElementById("viewCardsBtn"),
        viewTableBtn: document.getElementById("viewTableBtn"),
        filterGroup: document.getElementById("filterGroup"),
        resultCount: document.getElementById("resultCount"),
        listContainer: document.getElementById("listContainer"),
        printSheet: document.getElementById("printSheet"),
        editBackdrop: document.getElementById("editModalBackdrop"),
        modalCloseBtn: document.getElementById("modalCloseBtn"),
        modalTitle: document.getElementById("modalTitle"),
        modalForm: document.getElementById("modalForm"),
        mName: document.getElementById("mName"),
        mPhone: document.getElementById("mPhone"),
        mCompInput: document.getElementById("mCompInput"),
        mAddCompBtn: document.getElementById("mAddCompBtn"),
        mCompChips: document.getElementById("mCompChips"),
        mError: document.getElementById("mError"),
        mCancelBtn: document.getElementById("mCancelBtn"),
        mSaveBtn: document.getElementById("mSaveBtn"),
        delBackdrop: document.getElementById("delModalBackdrop"),
        delCloseBtn: document.getElementById("delCloseBtn"),
        delCancelBtn: document.getElementById("delCancelBtn"),
        delConfirmBtn: document.getElementById("delConfirmBtn"),
        delText: document.getElementById("delText"),
        toast: document.getElementById("toast")
      };

      function esc(str) {
        return String(str == null ? "" : str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      function showToast(msg) {
        els.toast.textContent = msg;
        els.toast.classList.add("show");
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(function () {
          els.toast.classList.remove("show");
        }, 2800);
      }

      function formatPhoneMask(raw) {
        var d = String(raw || "").replace(/\\D/g, "").slice(0, 11);
        if (d.length <= 2) return d.length ? "(" + d : "";
        if (d.length <= 6) return "(" + d.slice(0, 2) + ") " + d.slice(2);
        if (d.length <= 10) return "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
        return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
      }

      function formatDateTime(iso) {
        var d = new Date(iso);
        if (isNaN(d.getTime())) return "Data não informada";
        return new Intl.DateTimeFormat("pt-BR", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "America/Sao_Paulo"
        }).format(d);
      }

      function formatDayShort(ymd) {
        var parts = String(ymd || "").split("-");
        if (parts.length !== 3) return ymd;
        return parts[2] + "/" + parts[1];
      }

      function refreshCountdown() {
        var target = new Date("2027-01-30T14:00:00-03:00").getTime();
        var diff = target - Date.now();
        if (diff <= 0) {
          els.countdownBadge.textContent = "É hoje o Chá do Mateo!";
          return;
        }
        var mins = Math.floor(diff / 60000);
        var days = Math.floor(mins / 1440);
        var hrs = Math.floor((mins % 1440) / 60);
        els.countdownBadge.textContent = "Faltam " + days + "d " + hrs + "h";
      }
      refreshCountdown();
      setInterval(refreshCountdown, 60000);

      function renderKpis(stats) {
        els.kpiPessoas.textContent = String(stats.totalPessoas || 0);
        els.kpiPessoasSub.textContent =
          (stats.totalConfirmacoes || 0) + " titulares + " + (stats.totalAcompanhantes || 0) + " acompanhantes";
        els.kpiConfirmacoes.textContent = String(stats.totalConfirmacoes || 0);
        els.kpiConfirmacoesSub.textContent =
          (stats.totalComAcompanhantes || 0) + " com acompanhantes · " + (stats.totalIndividuais || 0) + " individuais";
        els.kpiAcompanhantes.textContent = String(stats.totalAcompanhantes || 0);
        var avg = stats.totalConfirmacoes ? (stats.totalPessoas / stats.totalConfirmacoes).toFixed(1) : "0.0";
        els.kpiAcompSub.textContent = "Média de " + avg + " pessoas por confirmação";

        var checkedP = stats.totalCheckInPessoas || 0;
        var totalP = stats.totalPessoas || 0;
        var pct = totalP > 0 ? Math.round((checkedP / totalP) * 100) : 0;
        els.kpiCheckIn.textContent = checkedP + "/" + totalP;
        els.kpiCheckInSub.textContent = pct + "% presentes (" + (stats.totalCheckInConfirmacoes || 0) + " grupos)";
        els.checkInProgress.style.width = pct + "%";
      }

      function renderDailyChart(porDia) {
        var tooltip = els.dailyTooltip;
        var oldSvg = els.dailyChartWrap.querySelector("svg, .chart-empty");
        if (oldSvg) oldSvg.remove();

        if (!porDia || !porDia.length) {
          var empty = document.createElement("div");
          empty.className = "chart-empty";
          empty.style.cssText = "font-size:13px;color:var(--ink-soft);font-style:italic;text-align:center;";
          empty.textContent = "As barras diárias aparecerão assim que as primeiras confirmações chegarem.";
          els.dailyChartWrap.appendChild(empty);
          return;
        }

        var slice = porDia.slice(-14);
        var w = 520;
        var h = 190;
        var padL = 28;
        var padR = 14;
        var padT = 22;
        var padB = 34;
        var innerW = w - padL - padR;
        var innerH = h - padT - padB;
        var maxVal = Math.max.apply(null, slice.map(function (d) { return d.pessoas; }).concat([1]));
        var slotW = innerW / slice.length;
        var barW = Math.min(36, Math.max(12, slotW * 0.56));

        var ns = "http://www.w3.org/2000/svg";
        var svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", "0 0 " + w + " " + h);
        svg.style.width = "100%";
        svg.style.height = "190px";
        svg.style.overflow = "visible";

        for (var g = 0; g <= 2; g++) {
          var gy = padT + (innerH * g) / 2;
          var line = document.createElementNS(ns, "line");
          line.setAttribute("x1", String(padL));
          line.setAttribute("x2", String(w - padR));
          line.setAttribute("y1", String(gy));
          line.setAttribute("y2", String(gy));
          line.setAttribute("stroke", "rgba(104, 130, 99, 0.18)");
          line.setAttribute("stroke-dasharray", "3 3");
          svg.appendChild(line);
        }

        slice.forEach(function (d, idx) {
          var barH = Math.max(8, (d.pessoas / maxVal) * innerH);
          var x = padL + idx * slotW + (slotW - barW) / 2;
          var y = padT + innerH - barH;

          var rect = document.createElementNS(ns, "rect");
          rect.setAttribute("x", String(x));
          rect.setAttribute("y", String(y));
          rect.setAttribute("width", String(barW));
          rect.setAttribute("height", String(barH));
          rect.setAttribute("rx", "7");
          rect.setAttribute("fill", idx % 2 === 0 ? "#5B7A56" : "#BC704D");
          rect.style.cursor = "pointer";
          rect.style.transition = "opacity 0.15s ease";

          var valTxt = document.createElementNS(ns, "text");
          valTxt.setAttribute("x", String(x + barW / 2));
          valTxt.setAttribute("y", String(y - 6));
          valTxt.setAttribute("text-anchor", "middle");
          valTxt.setAttribute("font-size", "11");
          valTxt.setAttribute("font-weight", "600");
          valTxt.setAttribute("fill", "#46382E");
          valTxt.textContent = String(d.pessoas);

          var dateTxt = document.createElementNS(ns, "text");
          dateTxt.setAttribute("x", String(x + barW / 2));
          dateTxt.setAttribute("y", String(h - 10));
          dateTxt.setAttribute("text-anchor", "middle");
          dateTxt.setAttribute("font-size", "10.5");
          dateTxt.setAttribute("fill", "#66574B");
          dateTxt.textContent = formatDayShort(d.date);

          function showTip(evt) {
            rect.setAttribute("opacity", "0.82");
            tooltip.textContent =
              formatDayShort(d.date) + ": " + d.pessoas + " pessoa(s) em " + d.confirmacoes + " confirmação(ões)";
            var box = els.dailyChartWrap.getBoundingClientRect();
            var px = evt && evt.clientX ? evt.clientX - box.left : x + barW / 2;
            var py = evt && evt.clientY ? evt.clientY - box.top - 42 : y - 34;
            tooltip.style.left = Math.max(8, Math.min(box.width - 210, px - 80)) + "px";
            tooltip.style.top = Math.max(0, py) + "px";
            tooltip.classList.add("show");
          }
          function hideTip() {
            rect.setAttribute("opacity", "1");
            tooltip.classList.remove("show");
          }

          rect.addEventListener("mouseenter", showTip);
          rect.addEventListener("mousemove", showTip);
          rect.addEventListener("mouseleave", hideTip);
          rect.addEventListener("click", showTip);

          svg.appendChild(rect);
          svg.appendChild(valTxt);
          svg.appendChild(dateTxt);
        });

        els.dailyChartWrap.appendChild(svg);
      }

      function renderDonutChart(stats) {
        var titulares = stats.totalConfirmacoes || 0;
        var acomp = stats.totalAcompanhantes || 0;
        var total = titulares + acomp;
        var r = 56;
        var cx = 76;
        var cy = 76;
        var circ = 2 * Math.PI * r;
        var titLen = total > 0 ? (titulares / total) * circ : circ;
        var acompLen = total > 0 ? circ - titLen : 0;

        els.donutChartWrap.innerHTML =
          '<svg width="152" height="152" viewBox="0 0 152 152" aria-label="Gráfico de composição">' +
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="rgba(104,130,99,0.16)" stroke-width="20"></circle>' +
            (total > 0
              ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#5B7A56" stroke-width="20" stroke-dasharray="' + titLen + ' ' + circ + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"></circle>' +
                '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#BC704D" stroke-width="20" stroke-dasharray="' + acompLen + ' ' + circ + '" stroke-dashoffset="-' + titLen + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"></circle>'
              : '') +
            '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="30" font-weight="600" fill="#46382E">' + total + '</text>' +
            '<text x="' + cx + '" y="' + (cy + 15) + '" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="10" fill="#66574B">pessoas</text>' +
          '</svg>' +
          '<div class="donut-legend">' +
            '<button class="legend-btn ' + (state.filter === "all" ? "active" : "") + '" data-dfilter="all" type="button">' +
              '<span><span class="dot" style="background:#5B7A56"></span>Titulares</span><strong>' + titulares + '</strong>' +
            '</button>' +
            '<button class="legend-btn ' + (state.filter === "with-comp" ? "active" : "") + '" data-dfilter="with-comp" type="button">' +
              '<span><span class="dot" style="background:#BC704D"></span>Acompanhantes</span><strong>' + acomp + '</strong>' +
            '</button>' +
            '<button class="legend-btn ' + (state.filter === "solo" ? "active" : "") + '" data-dfilter="solo" type="button">' +
              '<span><span class="dot" style="background:#8DA887"></span>Individuais</span><strong>' + (stats.totalIndividuais || 0) + '</strong>' +
            '</button>' +
          '</div>';

        els.donutChartWrap.querySelectorAll("[data-dfilter]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            setFilter(btn.getAttribute("data-dfilter"));
          });
        });
      }

      function setFilter(next) {
        state.filter = next || "all";
        els.filterGroup.querySelectorAll(".filter-pill").forEach(function (p) {
          p.classList.toggle("active", p.getAttribute("data-filter") === state.filter);
        });
        if (state.stats) renderDonutChart(state.stats);
        renderList();
      }

      function getFilteredRsvps() {
        var q = state.search.trim().toLowerCase();
        var qDigits = q.replace(/\\D/g, "");
        var list = state.rsvps.filter(function (r) {
          if (state.filter === "with-comp" && (!r.acompanhantes || r.acompanhantes.length === 0)) return false;
          if (state.filter === "solo" && r.acompanhantes && r.acompanhantes.length > 0) return false;
          if (state.filter === "checked" && !r.checkedIn) return false;
          if (state.filter === "pending" && r.checkedIn) return false;

          if (!q) return true;
          var inName = String(r.nome || "").toLowerCase().indexOf(q) !== -1;
          var inPhone = String(r.telefone || "").toLowerCase().indexOf(q) !== -1 ||
            (qDigits && String(r.telefoneDigits || "").indexOf(qDigits) !== -1);
          var inComp = (r.acompanhantes || []).some(function (c) {
            return String(c).toLowerCase().indexOf(q) !== -1;
          });
          return inName || inPhone || inComp;
        });

        list.sort(function (a, b) {
          if (state.sort === "oldest") return Date.parse(a.confirmadoEm) - Date.parse(b.confirmadoEm);
          if (state.sort === "name") return String(a.nome).localeCompare(String(b.nome), "pt-BR");
          if (state.sort === "size") return (b.totalPessoas || 1) - (a.totalPessoas || 1);
          return Date.parse(b.confirmadoEm) - Date.parse(a.confirmadoEm);
        });
        return list;
      }

      function buildWhatsAppUrl(r) {
        var d = String(r.telefoneDigits || "");
        if (!d) return "#";
        return "https://wa.me/55" + encodeURIComponent(d);
      }

      function renderList() {
        var items = getFilteredRsvps();
        var visiblePeople = items.reduce(function (acc, item) {
          return acc + (item.totalPessoas || 1);
        }, 0);
        els.resultCount.textContent =
          "Mostrando " + items.length + " confirmação(ões) · " + visiblePeople + " pessoa(s)";

        if (!items.length) {
          els.listContainer.innerHTML =
            '<div class="empty-state">' +
              '<h3>Nenhuma confirmação encontrada</h3>' +
              '<p>Tente limpar a busca ou adicionar uma confirmação manualmente.</p>' +
            '</div>';
          return;
        }

        if (state.view === "table") {
          var rows = items.map(function (r) {
            var compText = r.acompanhantes && r.acompanhantes.length
              ? r.acompanhantes.map(esc).join(", ")
              : '<span class="comp-empty">Individual</span>';
            var checkLabel = r.checkedIn ? "Check-in OK" : "Marcar Check-in";
            return (
              '<tr data-id="' + esc(r.id) + '">' +
                '<td><strong>' + esc(r.nome) + '</strong><br><span class="gc-date">' + esc(formatDateTime(r.confirmadoEm)) + '</span></td>' +
                '<td>' + esc(r.telefone) + '<br><a class="wa-mini" href="' + buildWhatsAppUrl(r) + '" target="_blank" rel="noopener noreferrer">WhatsApp</a></td>' +
                '<td>' + compText + '</td>' +
                '<td><strong>' + esc(r.totalPessoas) + '</strong></td>' +
                '<td><button class="mini-btn checkin ' + (r.checkedIn ? "active" : "") + '" data-act="checkin" data-id="' + esc(r.id) + '" type="button">' + checkLabel + '</button></td>' +
                '<td>' +
                  '<div style="display:flex;gap:5px;">' +
                    '<button class="mini-btn" data-act="edit" data-id="' + esc(r.id) + '" type="button">Editar</button>' +
                    '<button class="mini-btn del" data-act="delete" data-id="' + esc(r.id) + '" type="button">Excluir</button>' +
                  '</div>' +
                '</td>' +
              '</tr>'
            );
          }).join("");

          els.listContainer.innerHTML =
            '<div class="table-card">' +
              '<table class="rsvp-table">' +
                '<thead><tr><th>Convidado</th><th>Telefone</th><th>Acompanhantes</th><th>Total</th><th>Status</th><th>Ações</th></tr></thead>' +
                '<tbody>' + rows + '</tbody>' +
              '</table>' +
            '</div>';
        } else {
          var cards = items.map(function (r) {
            var compsHtml = r.acompanhantes && r.acompanhantes.length
              ? r.acompanhantes.map(function (c) {
                  return '<span class="comp-chip">' + esc(c) + '</span>';
                }).join("")
              : '<span class="comp-empty">Vai sozinho(a) — sem acompanhantes</span>';

            var totalLabel = r.totalPessoas === 1 ? "1 pessoa" : r.totalPessoas + " pessoas";
            var originLabel = r.origem === "painel-admin" ? "Adicionado no painel" : "Convite web";

            return (
              '<article class="guest-card ' + (r.checkedIn ? "checked-in" : "") + '">' +
                '<div>' +
                  '<div class="gc-top">' +
                    '<div>' +
                      '<h3 class="gc-name">' + esc(r.nome) + '</h3>' +
                      '<div class="gc-date">' + esc(formatDateTime(r.confirmadoEm)) + ' &bull; ' + esc(originLabel) + '</div>' +
                    '</div>' +
                    '<span class="status-chip ' + (r.checkedIn ? "done" : "") + '">' +
                      (r.checkedIn ? "✓ Check-in feito" : esc(totalLabel)) +
                    '</span>' +
                  '</div>' +
                  '<div class="gc-phone-row" style="margin-top:11px;">' +
                    '<span><strong>' + esc(r.telefone) + '</strong></span>' +
                    '<a class="wa-mini" href="' + buildWhatsAppUrl(r) + '" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>' +
                  '</div>' +
                  '<div class="gc-companions" style="margin-top:11px;">' +
                    '<div class="comp-title">Acompanhantes (' + (r.acompanhantes ? r.acompanhantes.length : 0) + ') · Total: ' + esc(totalLabel) + '</div>' +
                    '<div class="chips-wrap">' + compsHtml + '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="gc-actions">' +
                  '<button class="mini-btn checkin ' + (r.checkedIn ? "active" : "") + '" data-act="checkin" data-id="' + esc(r.id) + '" type="button">' +
                    (r.checkedIn ? "✓ Presente" : "Marcar Check-in") +
                  '</button>' +
                  '<button class="mini-btn" data-act="edit" data-id="' + esc(r.id) + '" type="button">Editar</button>' +
                  '<button class="mini-btn del" data-act="delete" data-id="' + esc(r.id) + '" type="button">Excluir</button>' +
                '</div>' +
              '</article>'
            );
          }).join("");

          els.listContainer.innerHTML = '<div class="cards-grid">' + cards + '</div>';
        }

        els.listContainer.querySelectorAll("[data-act]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var act = btn.getAttribute("data-act");
            var id = btn.getAttribute("data-id");
            var record = state.rsvps.find(function (item) { return item.id === id; });
            if (!record) return;
            if (act === "checkin") toggleCheckIn(record);
            if (act === "edit") openModal(record);
            if (act === "delete") openDeleteModal(record);
          });
        });
      }

      function fetchRsvps(showLoadingToast) {
        els.refreshBtn.disabled = true;
        els.refreshBtn.textContent = "Atualizando...";
        fetch("/api/admin/rsvps", { credentials: "same-origin" })
          .then(function (res) {
            if (res.status === 401) {
              window.location.reload();
              return null;
            }
            return res.json();
          })
          .then(function (data) {
            if (!data) return;
            if (!data.ok) {
              showToast(data.error || "Erro ao carregar lista.");
              return;
            }
            state.rsvps = Array.isArray(data.rsvps) ? data.rsvps : [];
            state.stats = data.stats || {};
            renderKpis(state.stats);
            renderDailyChart(state.stats.porDia || []);
            renderDonutChart(state.stats);
            renderList();
            if (showLoadingToast) showToast("Lista atualizada!");
          })
          .catch(function () {
            showToast("Falha de conexão ao atualizar.");
          })
          .finally(function () {
            els.refreshBtn.disabled = false;
            els.refreshBtn.textContent = "Atualizar";
          });
      }

      function toggleCheckIn(record) {
        var nextState = !record.checkedIn;
        fetch("/api/admin/rsvps", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ id: record.id, checkedIn: nextState })
        })
          .then(function (res) { return res.json(); })
          .then(function (data) {
            if (!data.ok) {
              showToast(data.error || "Não foi possível atualizar check-in.");
              return;
            }
            showToast(nextState ? "Check-in registrado!" : "Check-in desmarcado.");
            fetchRsvps(false);
          })
          .catch(function () { showToast("Erro ao salvar check-in."); });
      }

      function renderModalChips() {
        els.mCompChips.innerHTML = state.modalCompanions.map(function (c, idx) {
          return (
            '<span class="modal-chip">' +
              esc(c) +
              '<button type="button" data-rm="' + idx + '" aria-label="Remover">×</button>' +
            '</span>'
          );
        }).join("");
        els.mCompChips.querySelectorAll("[data-rm]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var idx = Number(btn.getAttribute("data-rm"));
            state.modalCompanions.splice(idx, 1);
            renderModalChips();
          });
        });
      }

      function pushCompanionFromInput() {
        var val = els.mCompInput.value.replace(/\\s+/g, " ").trim();
        if (!val) return;
        if (state.modalCompanions.length >= 15) {
          els.mError.textContent = "Máximo de 15 acompanhantes.";
          els.mError.classList.add("visible");
          return;
        }
        state.modalCompanions.push(val);
        els.mCompInput.value = "";
        renderModalChips();
      }

      function openModal(record) {
        els.mError.classList.remove("visible");
        if (record) {
          state.editingId = record.id;
          els.modalTitle.textContent = "Editar Confirmação";
          els.mName.value = record.nome || "";
          els.mPhone.value = record.telefone || "";
          state.modalCompanions = (record.acompanhantes || []).slice();
        } else {
          state.editingId = null;
          els.modalTitle.textContent = "Adicionar Confirmação";
          els.mName.value = "";
          els.mPhone.value = "";
          state.modalCompanions = [];
        }
        els.mCompInput.value = "";
        renderModalChips();
        els.editBackdrop.classList.add("open");
        els.mName.focus();
      }

      function closeModal() {
        els.editBackdrop.classList.remove("open");
      }

      function openDeleteModal(record) {
        state.deletingId = record.id;
        els.delText.textContent =
          "Deseja remover a confirmação de " + record.nome + " (" + record.totalPessoas + " pessoa(s))?";
        els.delBackdrop.classList.add("open");
      }

      function closeDeleteModal() {
        state.deletingId = null;
        els.delBackdrop.classList.remove("open");
      }

      els.mPhone.addEventListener("input", function () {
        els.mPhone.value = formatPhoneMask(els.mPhone.value);
      });
      els.mAddCompBtn.addEventListener("click", pushCompanionFromInput);
      els.mCompInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          pushCompanionFromInput();
        }
      });

      els.addManualBtn.addEventListener("click", function () { openModal(null); });
      els.modalCloseBtn.addEventListener("click", closeModal);
      els.mCancelBtn.addEventListener("click", closeModal);
      els.editBackdrop.addEventListener("click", function (e) {
        if (e.target === els.editBackdrop) closeModal();
      });

      els.delCloseBtn.addEventListener("click", closeDeleteModal);
      els.delCancelBtn.addEventListener("click", closeDeleteModal);
      els.delBackdrop.addEventListener("click", function (e) {
        if (e.target === els.delBackdrop) closeDeleteModal();
      });

      els.modalForm.addEventListener("submit", function (e) {
        e.preventDefault();
        els.mError.classList.remove("visible");
        pushCompanionFromInput();

        var nome = els.mName.value.trim();
        var telefone = els.mPhone.value.trim();
        var method = state.editingId ? "PATCH" : "POST";
        var payload = {
          nome: nome,
          telefone: telefone,
          acompanhantes: state.modalCompanions
        };
        if (state.editingId) payload.id = state.editingId;

        els.mSaveBtn.disabled = true;
        els.mSaveBtn.textContent = "Salvando...";

        fetch("/api/admin/rsvps", {
          method: method,
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify(payload)
        })
          .then(function (res) { return res.json(); })
          .then(function (data) {
            if (!data.ok) {
              els.mError.textContent = data.error || "Verifique os dados informados.";
              els.mError.classList.add("visible");
              return;
            }
            closeModal();
            showToast(state.editingId ? "Confirmação atualizada!" : "Convidado adicionado!");
            fetchRsvps(false);
          })
          .catch(function () {
            els.mError.textContent = "Erro de conexão ao salvar.";
            els.mError.classList.add("visible");
          })
          .finally(function () {
            els.mSaveBtn.disabled = false;
            els.mSaveBtn.textContent = "Salvar";
          });
      });

      els.delConfirmBtn.addEventListener("click", function () {
        if (!state.deletingId) return;
        var id = state.deletingId;
        els.delConfirmBtn.disabled = true;
        fetch("/api/admin/rsvps?id=" + encodeURIComponent(id), {
          method: "DELETE",
          credentials: "same-origin"
        })
          .then(function (res) { return res.json(); })
          .then(function (data) {
            if (!data.ok) {
              showToast(data.error || "Erro ao remover confirmação.");
              return;
            }
            closeDeleteModal();
            showToast("Confirmação removida.");
            fetchRsvps(false);
          })
          .catch(function () { showToast("Falha ao remover."); })
          .finally(function () { els.delConfirmBtn.disabled = false; });
      });

      function csvSafe(val) {
        var s = String(val == null ? "" : val);
        if (/^[=+\\-@\\t\\r]/.test(s)) s = "'" + s;
        return '"' + s.replace(/"/g, '""') + '"';
      }

      els.exportCsvBtn.addEventListener("click", function () {
        var headers = [
          "Nome do Titular",
          "Telefone",
          "Acompanhantes",
          "Qtd Acompanhantes",
          "Total de Pessoas",
          "Check-in",
          "Confirmado em",
          "Origem"
        ];
        var lines = [headers.map(csvSafe).join(";")];
        state.rsvps.forEach(function (r) {
          var comps = (r.acompanhantes || []).join(", ");
          lines.push([
            r.nome,
            r.telefone,
            comps || "Sem acompanhantes",
            String((r.acompanhantes || []).length),
            String(r.totalPessoas || 1),
            r.checkedIn ? "Sim" : "Não",
            formatDateTime(r.confirmadoEm),
            r.origem || "convite-web"
          ].map(csvSafe).join(";"));
        });
        var blob = new Blob(["\\uFEFF" + lines.join("\\r\\n")], {
          type: "text/csv;charset=utf-8;"
        });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "confirmacoes-cha-do-mateo.csv";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        showToast("Arquivo CSV exportado!");
      });

      els.printBtn.addEventListener("click", function () {
        var people = [];
        state.rsvps.forEach(function (r) {
          people.push({
            nome: r.nome,
            tipo: "Titular",
            responsavel: r.nome,
            telefone: r.telefone,
            checkedIn: r.checkedIn
          });
          (r.acompanhantes || []).forEach(function (c) {
            people.push({
              nome: c,
              tipo: "Acompanhante",
              responsavel: r.nome,
              telefone: r.telefone,
              checkedIn: r.checkedIn
            });
          });
        });
        people.sort(function (a, b) {
          return String(a.nome).localeCompare(String(b.nome), "pt-BR");
        });

        var rows = people.map(function (p, idx) {
          return (
            '<tr>' +
              '<td>' + (idx + 1) + '</td>' +
              '<td><strong>' + esc(p.nome) + '</strong></td>' +
              '<td>' + esc(p.tipo) + '</td>' +
              '<td>' + esc(p.responsavel) + ' (' + esc(p.telefone) + ')</td>' +
              '<td style="text-align:center;">' + (p.checkedIn ? "[X]" : "[  ]") + '</td>' +
            '</tr>'
          );
        }).join("");

        els.printSheet.innerHTML =
          '<h1>Lista de Convidados — Chá de Bebê do Mateo</h1>' +
          '<div class="print-sub">' +
            'Residencial Pateo Catalunya - Portaria 02 • Salão de Festas - Torre 01 • 30/01/2027 às 14:00h<br>' +
            'Total consolidado na lista: <strong>' + people.length + '</strong> pessoa(s)' +
          '</div>' +
          '<table>' +
            '<thead><tr><th>#</th><th>Nome Completo</th><th>Vínculo</th><th>Responsável / Contato</th><th>Entrada</th></tr></thead>' +
            '<tbody>' + (rows || '<tr><td colspan="5">Nenhuma confirmação registrada.</td></tr>') + '</tbody>' +
          '</table>';
        window.print();
      });

      els.refreshBtn.addEventListener("click", function () { fetchRsvps(true); });
      els.searchInput.addEventListener("input", function () {
        state.search = els.searchInput.value;
        renderList();
      });
      els.sortSelect.addEventListener("change", function () {
        state.sort = els.sortSelect.value;
        renderList();
      });
      els.viewCardsBtn.addEventListener("click", function () {
        state.view = "cards";
        els.viewCardsBtn.classList.add("active");
        els.viewTableBtn.classList.remove("active");
        renderList();
      });
      els.viewTableBtn.addEventListener("click", function () {
        state.view = "table";
        els.viewTableBtn.classList.add("active");
        els.viewCardsBtn.classList.remove("active");
        renderList();
      });
      els.filterGroup.querySelectorAll(".filter-pill").forEach(function (pill) {
        pill.addEventListener("click", function () {
          setFilter(pill.getAttribute("data-filter"));
        });
      });

      els.logoutBtn.addEventListener("click", function () {
        fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" })
          .finally(function () { window.location.reload(); });
      });

      // Gentle mouse parallax on background & leaves
      var parallaxEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
      var curX = 0, curY = 0, tgtX = 0, tgtY = 0;
      window.addEventListener("mousemove", function (e) {
        tgtX = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
        tgtY = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
      }, { passive: true });
      function animateParallax() {
        curX += (tgtX - curX) * 0.06;
        curY += (tgtY - curY) * 0.06;
        for (var i = 0; i < parallaxEls.length; i++) {
          var el = parallaxEls[i];
          var depth = Number(el.getAttribute("data-parallax")) || 10;
          el.style.transform = "translate3d(" + (-curX * depth).toFixed(1) + "px," + (-curY * depth * 0.6).toFixed(1) + "px,0)";
        }
        requestAnimationFrame(animateParallax);
      }
      animateParallax();

      // Golden light motes canvas
      var canvas = document.getElementById("motes");
      var ctx = canvas && canvas.getContext("2d");
      if (ctx) {
        var motes = [];
        function resize() {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener("resize", resize);
        for (var k = 0; k < 22; k++) {
          motes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: 1.4 + Math.random() * 2.4,
            vx: -0.08 + Math.random() * 0.16,
            vy: -0.15 - Math.random() * 0.14,
            a: 0.14 + Math.random() * 0.24
          });
        }
        function drawMotes() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          for (var j = 0; j < motes.length; j++) {
            var m = motes[j];
            m.x += m.vx;
            m.y += m.vy;
            if (m.y < -10) { m.y = canvas.height + 10; m.x = Math.random() * canvas.width; }
            if (m.x < -10) m.x = canvas.width + 10;
            if (m.x > canvas.width + 10) m.x = -10;
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(222, 184, 120, " + m.a + ")";
            ctx.fill();
          }
          requestAnimationFrame(drawMotes);
        }
        drawMotes();
      }

      fetchRsvps(false);
    })();
  </script>
</body>
</html>`;
}
