export function renderLoginHtml({ configured = true } = {}) {
  const setupBanner = configured
    ? ""
    : `<div class="setup-warning" role="alert">
        <strong>Configuração inicial pendente no servidor</strong>
        <p>Configure as variáveis <code>SESSION_SECRET</code>, <code>ADMIN_1_USER</code> e <code>ADMIN_1_PASS</code> nas configurações da Vercel para liberar o acesso.</p>
      </div>`;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="robots" content="noindex, nofollow, noarchive" />
  <title>Acesso Restrito — Chá de Bebê do Mateo</title>
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='16' fill='%235B7A56'/%3E%3Ctext x='16' y='22' text-anchor='middle' font-family='Georgia,serif' font-size='18' fill='%23FFFFFF'%3EM%3C/text%3E%3C/svg%3E" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Great+Vibes&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg-paper: #E4F1E2;
      --bg-deep: #D3E6D0;
      --accent: #BC704D;
      --ink: #46382E;
      --ink-soft: #66574B;
      --eyebrow: #566F52;
      --btn-bg: #5B7A56;
      --btn-hover: #4C6848;
      --card-bg: rgba(255, 255, 252, 0.90);
      --card-border: rgba(188, 112, 77, 0.28);
      --frame-line: rgba(104, 130, 99, 0.34);
    }

    * { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      min-height: 100svh;
      background: radial-gradient(circle at 50% 40%, #EAF5E8 0%, var(--bg-paper) 60%, var(--bg-deep) 100%);
      color: var(--ink);
      font-family: 'Cormorant Garamond', Georgia, serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    .stage {
      position: relative;
      min-height: 100svh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 28px 18px;
      overflow: hidden;
    }

    .frame {
      position: fixed;
      inset: 12px;
      border: 1px solid var(--frame-line);
      border-radius: 16px;
      pointer-events: none;
      z-index: 4;
    }

    .floral-tl, .floral-tr {
      position: fixed;
      top: 0;
      width: clamp(130px, 20vw, 240px);
      pointer-events: none;
      opacity: 0.92;
      z-index: 1;
    }
    .floral-tl { left: 0; }
    .floral-tr { right: 0; }

    .animal-bl, .animal-br {
      position: fixed;
      bottom: -8px;
      width: clamp(130px, 18vw, 220px);
      pointer-events: none;
      opacity: 0.88;
      z-index: 1;
      transition: opacity 0.3s ease;
    }
    .animal-bl { left: 10px; }
    .animal-br { right: 10px; }

    @media (max-width: 760px) {
      .animal-bl, .animal-br {
        width: 112px;
        opacity: 0.45;
      }
      .floral-tl, .floral-tr {
        width: 130px;
      }
    }

    #motes {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 1;
    }

    .login-card {
      position: relative;
      z-index: 5;
      width: 100%;
      max-width: 430px;
      background: var(--card-bg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid var(--card-border);
      border-radius: 26px;
      padding: 36px 30px 30px;
      box-shadow: 0 24px 54px rgba(58, 72, 52, 0.14);
      text-align: center;
      animation: riseIn 0.65s cubic-bezier(0.2, 0.85, 0.25, 1) both;
    }

    @keyframes riseIn {
      from { opacity: 0; transform: translateY(16px) scale(0.985); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .lock-badge {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      margin: 0 auto 14px;
      background: rgba(91, 122, 86, 0.12);
      border: 1px solid rgba(91, 122, 86, 0.26);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--eyebrow);
    }

    .eyebrow {
      font-family: 'Montserrat', sans-serif;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 3.4px;
      text-transform: uppercase;
      color: var(--eyebrow);
      margin-bottom: 4px;
    }

    .title-script {
      font-family: 'Great Vibes', cursive;
      font-size: 46px;
      line-height: 1.15;
      color: var(--accent);
      margin: 0 0 4px;
      padding: 0 8px;
    }

    .subtitle {
      font-size: 17px;
      font-style: italic;
      color: var(--ink-soft);
      margin: 0 0 22px;
    }

    .setup-warning {
      background: rgba(188, 112, 77, 0.12);
      border: 1px solid rgba(188, 112, 77, 0.35);
      border-radius: 14px;
      padding: 12px 14px;
      margin-bottom: 18px;
      text-align: left;
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      line-height: 1.5;
      color: #6B3B25;
    }
    .setup-warning p { margin: 4px 0 0; }

    .form {
      display: flex;
      flex-direction: column;
      gap: 14px;
      text-align: left;
    }

    .field-label {
      display: block;
      font-family: 'Montserrat', sans-serif;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: var(--eyebrow);
      margin-bottom: 6px;
    }

    .input-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }

    .input {
      width: 100%;
      padding: 12px 14px;
      border-radius: 14px;
      border: 1.2px solid rgba(104, 130, 99, 0.34);
      background: rgba(255, 255, 255, 0.92);
      color: var(--ink);
      font-family: 'Montserrat', sans-serif;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .input.with-eye {
      padding-right: 44px;
    }
    .input:focus {
      border-color: var(--btn-bg);
      box-shadow: 0 0 0 3px rgba(91, 122, 86, 0.16);
    }

    .eye-btn {
      position: absolute;
      right: 10px;
      background: none;
      border: none;
      color: var(--ink-soft);
      cursor: pointer;
      padding: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
    }
    .eye-btn:hover { color: var(--ink); background: rgba(91, 122, 86, 0.08); }

    .err-msg {
      display: none;
      padding: 10px 12px;
      border-radius: 12px;
      background: rgba(180, 62, 54, 0.10);
      border: 1px solid rgba(180, 62, 54, 0.28);
      color: #8F2B24;
      font-family: 'Montserrat', sans-serif;
      font-size: 12.5px;
      line-height: 1.45;
      text-align: center;
    }
    .err-msg.visible { display: block; }

    .submit-btn {
      margin-top: 4px;
      width: 100%;
      padding: 14px 20px;
      border-radius: 999px;
      border: none;
      background: var(--btn-bg);
      color: #FFFFFF;
      font-family: 'Montserrat', sans-serif;
      font-size: 13.5px;
      font-weight: 600;
      letter-spacing: 0.8px;
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(91, 122, 86, 0.26);
      transition: background 0.2s ease, transform 0.16s ease, opacity 0.2s ease;
    }
    .submit-btn:hover:not(:disabled) {
      background: var(--btn-hover);
      transform: translateY(-1px);
    }
    .submit-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .footer-note {
      margin-top: 18px;
      font-family: 'Montserrat', sans-serif;
      font-size: 11px;
      color: var(--ink-soft);
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <div class="stage">
    <canvas id="motes"></canvas>
    <img class="floral-tl" src="/assets/floral-tl.png" alt="" />
    <img class="floral-tr" src="/assets/floral-tr.png" alt="" />
    <img class="animal-bl" src="/assets/safari-giraffe-lion.png" alt="" />
    <img class="animal-br" src="/assets/safari-elephant.png" alt="" />
    <div class="frame"></div>

    <main class="login-card">
      <div class="lock-badge" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <rect x="4" y="11" width="16" height="10" rx="2.5" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      </div>
      <div class="eyebrow">Acesso Restrito</div>
      <h1 class="title-script">Mateo</h1>
      <p class="subtitle">Lista de confirmações exclusiva para os pais</p>

      ${setupBanner}

      <form id="loginForm" class="form" novalidate>
        <div>
          <label class="field-label" for="usernameInput">Usuário</label>
          <div class="input-wrap">
            <input id="usernameInput" class="input" name="username" type="text" autocomplete="username" required placeholder="Digite seu usuário" />
          </div>
        </div>

        <div>
          <label class="field-label" for="passwordInput">Senha</label>
          <div class="input-wrap">
            <input id="passwordInput" class="input with-eye" name="password" type="password" autocomplete="current-password" required placeholder="Digite sua senha" />
            <button id="togglePassBtn" class="eye-btn" type="button" aria-label="Mostrar ou ocultar senha">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
        </div>

        <div id="errBox" class="err-msg" role="alert"></div>

        <button id="loginBtn" class="submit-btn" type="submit">Entrar no Painel</button>
      </form>

      <div class="footer-note">
        Área protegida com sessão criptografada.<br />
        Visitantes públicos não possuem acesso aos dados.
      </div>
    </main>
  </div>

  <script>
    (function () {
      var form = document.getElementById("loginForm");
      var userEl = document.getElementById("usernameInput");
      var passEl = document.getElementById("passwordInput");
      var toggleBtn = document.getElementById("togglePassBtn");
      var errBox = document.getElementById("errBox");
      var loginBtn = document.getElementById("loginBtn");

      toggleBtn.addEventListener("click", function () {
        passEl.type = passEl.type === "password" ? "text" : "password";
        passEl.focus();
      });

      function showError(msg) {
        errBox.textContent = msg;
        errBox.classList.add("visible");
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        errBox.classList.remove("visible");

        var username = userEl.value.trim();
        var password = passEl.value;
        if (!username || !password) {
          showError("Preencha usuário e senha para entrar.");
          return;
        }

        loginBtn.disabled = true;
        loginBtn.textContent = "Verificando...";

        fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: username, password: password }),
          credentials: "same-origin"
        })
          .then(function (res) {
            return res.json().catch(function () { return {}; }).then(function (data) {
              return { status: res.status, ok: res.ok, data: data };
            });
          })
          .then(function (result) {
            if (!result.ok || !result.data.ok) {
              showError(
                result.data.error ||
                  (result.status === 401
                    ? "Usuário ou senha inválidos."
                    : "Erro no servidor (HTTP " + result.status + ").")
              );
              loginBtn.disabled = false;
              loginBtn.textContent = "Entrar no Painel";
              return;
            }
            window.location.reload();
          })
          .catch(function () {
            showError("Não foi possível conectar ao servidor. Tente novamente.");
            loginBtn.disabled = false;
            loginBtn.textContent = "Entrar no Painel";
          });
      });

      // Subtle floating golden motes matching main invite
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
        for (var i = 0; i < 20; i++) {
          motes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: 1.5 + Math.random() * 2.5,
            vx: -0.1 + Math.random() * 0.2,
            vy: -0.18 - Math.random() * 0.16,
            a: 0.16 + Math.random() * 0.28
          });
        }
        function tick() {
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
          requestAnimationFrame(tick);
        }
        tick();
      }
    })();
  </script>
</body>
</html>`;
}
