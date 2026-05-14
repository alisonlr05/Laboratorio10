const template = document.createElement("template");
template.innerHTML = /* html */`
  <style>
    /* ── HOST ── */
    :host {
      display: block;
      --color-pole:         #3a3a3a;
      --color-sign-from:    #1a2e6e;
      --color-sign-to:      #0f1a50;
      --color-row-text:     #ffffff;
      --color-arrow:        #c8d0e8;
      --color-arrow-hover:  #ffffff;
      --color-footer-bg:    #d0d8e4;
      --color-footer-text:  #1a2e6e;
      --color-row-hover:    rgba(255,255,255,.06);
      --color-row-border:   rgba(255,255,255,.10);
      --sign-width:         340px;
      --sign-radius:        10px;
      --font-display:       'Barlow', sans-serif;
    }

    /* ── POLE ── */
    .pole-wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .pole-top {
      width: 18px;
      height: 60px;
      background: linear-gradient(to right, #1a1a1a, var(--color-pole), #1a1a1a);
      border-radius: 4px 4px 0 0;
    }
    .pole-bottom {
      width: 18px;
      height: 120px;
      background: linear-gradient(to right, #1a1a1a, var(--color-pole), #1a1a1a);
      border-radius: 0 0 4px 4px;
    }

    /* ── SIGN SHELL ── */
    .sign {
      width: var(--sign-width);
      border-radius: var(--sign-radius);
      overflow: hidden;
      box-shadow:
        0 8px 32px rgba(0,0,0,.55),
        0 2px 8px rgba(0,0,0,.35),
        inset 0 1px 0 rgba(255,255,255,.08);
      position: relative;
      animation: signDrop .7s cubic-bezier(.22,1,.36,1) both;
    }
    @keyframes signDrop {
      from { transform:translateY(-30px) scale(.97); opacity:0; }
      to   { transform:translateY(0) scale(1); opacity:1; }
    }

    /* ── SIGN BODY ── */
    .sign-body {
      background: linear-gradient(160deg, var(--color-sign-from) 0%, #152368 60%, var(--color-sign-to) 100%);
      position: relative;
    }
    .sign-body::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at 30% 0%, rgba(255,255,255,.06) 0%, transparent 60%);
      pointer-events: none;
    }

    /* ── ROWS (generados por JS) ── */
    .sign-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 22px;
      border-bottom: 1px solid var(--color-row-border);
      position: relative;
      transition: background .25s ease;
    }
    .sign-row:last-child { border-bottom: none; }
    .sign-row:hover { background: var(--color-row-hover); }

    .row-label {
      color: var(--color-row-text);
      font-family: var(--font-display);
      font-size: 15.5px;
      font-weight: 500;
      letter-spacing: .02em;
      line-height: 1.35;
      text-shadow: 0 1px 4px rgba(0,0,0,.4);
      flex: 1;
    }
    .arrow-wrap {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-left: 12px;
    }
    .arrow {
      width: 26px;
      height: 26px;
      fill: none;
      stroke: var(--color-arrow);
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      filter: drop-shadow(0 0 3px rgba(180,200,255,.4));
      animation: arrowPulse 1.8s ease-in-out var(--row-delay, 0s) infinite;
    }
    @keyframes arrowPulse {
      0%   { transform:translateX(0);   opacity:.7;  stroke:var(--color-arrow); }
      40%  { transform:translateX(6px); opacity:1;   stroke:var(--color-arrow-hover); filter:drop-shadow(0 0 6px rgba(200,220,255,.85)); }
      70%  { transform:translateX(3px); opacity:.85; }
      100% { transform:translateX(0);   opacity:.7;  stroke:var(--color-arrow); }
    }
    .sign-row:hover .arrow {
      animation-play-state: paused;
      stroke: var(--color-arrow-hover);
      transform: translateX(6px);
      filter: drop-shadow(0 0 8px rgba(200,220,255,1));
    }

    /* ── FOOTER ── */
    .sign-footer {
      background: linear-gradient(180deg, #b0b8c8 0%, var(--color-footer-bg) 40%, #b8c0ce 100%);
      padding: 12px 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-top: 2px solid rgba(255,255,255,.35);
    }
    .ucr-logo {
      font-family: var(--font-display);
      font-size: 22px;
      font-weight: 700;
      letter-spacing: .12em;
      color: var(--color-footer-text);
      text-shadow: 0 1px 2px rgba(255,255,255,.5);
    }

    /* ── SCREW DETAIL ── */
    .screw {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #aab0c0, #667080);
      box-shadow: inset 0 1px 2px rgba(0,0,0,.4);
      z-index: 1;
    }
    .screw::after {
      content: '';
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%,-50%) rotate(45deg);
      width: 5px; height: 1px;
      background: rgba(0,0,0,.3);
    }

    /* ── SLOTS ── */
    ::slotted(*) {
      color: var(--color-footer-text);
      font-family: var(--font-display);
      font-size: 22px;
      font-weight: 700;
      letter-spacing: .12em;
    }
  </style>

  <div class="pole-wrapper">
    <div class="pole-top" part="pole-top"></div>

    <div class="sign" part="sign">
      <div class="screw"></div>
      <div class="sign-body" part="sign-body" id="sign-body">
        <!-- rows inyectadas por JS -->
      </div>
      <div class="sign-footer" part="sign-footer">
        <slot name="logo">
          <span class="ucr-logo">UCR</span>
        </slot>
      </div>
    </div>

    <div class="pole-bottom" part="pole-bottom"></div>
  </div>
`;

const DEFAULT_ROWS = [
  "Aulas 5, 6, 7",
  "Apoyo Informático",
  "Servidores",
  "Laboratorio 1 y 2",
  "Coordinación<br>Informática Empresarial"
];

const ARROW_SVG = /* html */`
  <svg class="arrow" viewBox="0 0 24 24"
       fill="none" stroke="currentColor"
       stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <line x1="3" y1="12" x2="20" y2="12"/>
    <polyline points="13 5 20 12 13 19"/>
  </svg>
`;

class SignUcr extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.append(template.content.cloneNode(true));
  }

  static get observedAttributes() {
    return ["rows"];
  }

  attributeChangedCallback() {
    if (this.isConnected) this.#renderRows();
  }

  connectedCallback() {
    this.#renderRows();
  }

  get #rows() {
    try {
      return JSON.parse(this.getAttribute("rows"));
    } catch {
      return DEFAULT_ROWS;
    }
  }

  #renderRows() {
    const body = this.shadowRoot.getElementById("sign-body");
    if (!body) return;

    body.setHTMLUnsafe(
      this.#rows.map((label, i) => /* html */`
        <div class="sign-row" style="--row-delay:${i * 0.3}s" part="sign-row">
          <span class="row-label" part="row-label">${label}</span>
          <div class="arrow-wrap">
            ${ARROW_SVG}
          </div>
        </div>
      `).join("")
    );
  }
}

customElements.define("sign-ucr", SignUcr);