const template = document.createElement("template");
template.innerHTML = /* html */`
  <style>
    /* ── HOST ── */
    :host {
      display: block;
      --color-primary:      #C8972B;
      --color-accent-1:     #8B3CA7;
      --color-accent-2:     #3EC6E0;
      --color-danger:       #E63946;
      --color-footer-bg:    #1a1a2e;
      --color-footer-text:  #ffffff;
      --color-subtitle:     #3d1a5e;
      --color-stop:         #8B3CA7;
      --color-qr-border:    #8B3CA7;
      --poster-width:       400px;
      --poster-radius:      16px;
      --font-display:       'Nunito', sans-serif;
      --font-body:          'Poppins', sans-serif;
    }

    /* ── POSTER SHELL ── */
    .poster {
      width: var(--poster-width);
      background: var(--color-primary);
      border-radius: var(--poster-radius);
      overflow: hidden;
      box-shadow: 0 30px 80px rgba(0,0,0,.6);
      position: relative;
    }

    /* ── HEADER ── */
    .header {
      background: var(--color-primary);
      padding: 28px 24px 8px;
      text-align: center;
    }
    .title-block {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }
    .title-line {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    /* ── BADGES ── */
    .badge {
      display: inline-block;
      font-family: var(--font-display);
      font-weight: 900;
      line-height: 1;
      border-radius: 7px;
      text-transform: uppercase;
      color: #fff;
      opacity: 0;
      animation: posterSlideIn .5s cubic-bezier(.34,1.56,.64,1) forwards;
    }
    .badge-excl-open  { font-size:2rem;   background:transparent; color:var(--color-accent-2); padding:4px 2px;   animation-delay:.05s; }
    .badge-la         { font-size:1.6rem;  background:var(--color-accent-1); padding:5px 12px 7px; animation-delay:.15s; }
    .badge-sede-word  { font-size:1.6rem;  background:var(--color-accent-2); padding:5px 12px 7px; animation-delay:.28s; }
    .badge-te         { font-size:1.4rem;  background:var(--color-danger);   padding:4px 10px 6px; animation-delay:.42s; }
    .badge-acompana   { font-size:1.6rem;  background:var(--color-accent-1); padding:5px 14px 7px; animation-delay:.56s; }
    .badge-excl-close { font-size:2rem;   background:transparent; color:var(--color-danger);    padding:4px 2px;   animation-delay:.68s; }

    @keyframes posterSlideIn {
      0%   { opacity:0; transform:translateY(-22px) scale(.7) rotate(-8deg); }
      65%  { transform:translateY(4px) scale(1.08) rotate(2deg); }
      100% { opacity:1; transform:translateY(0) scale(1) rotate(0deg); }
    }
    .badge-la, .badge-sede-word, .badge-te, .badge-acompana {
      animation: posterSlideIn .5s cubic-bezier(.34,1.56,.64,1) forwards,
                 badgeShimmer 3s ease-in-out infinite;
    }
    .badge-la        { animation-delay: .15s, .9s; }
    .badge-sede-word { animation-delay: .28s, 1.1s; }
    .badge-te        { animation-delay: .42s, 1.3s; }
    .badge-acompana  { animation-delay: .56s, 1.5s; }

    @keyframes badgeShimmer {
      0%,100% { filter:brightness(1) drop-shadow(0 0 0px transparent); }
      50%     { filter:brightness(1.15) drop-shadow(0 2px 8px rgba(0,0,0,.35)); }
    }
    .badge-excl-open {
      animation: posterSlideIn .5s cubic-bezier(.34,1.56,.64,1) .05s forwards,
                 excPulse 1.4s ease-in-out 1s infinite alternate;
    }
    .badge-excl-close {
      animation: posterSlideIn .5s cubic-bezier(.34,1.56,.64,1) .68s forwards,
                 excPulse 1.4s ease-in-out 1.3s infinite alternate;
    }
    @keyframes excPulse {
      from { transform:scale(1) rotate(-6deg);  color:var(--color-accent-2); }
      to   { transform:scale(1.3) rotate(6deg); color:var(--color-danger); }
    }

    /* ── SUBTITLE ── */
    .subtitle {
      text-align: center;
      padding: 16px 28px 4px;
      animation: posterFadeUp .6s .9s both;
    }
    .subtitle-text {
      font-size: 1rem;
      font-weight: 600;
      color: var(--color-subtitle);
      font-family: var(--font-body);
    }
    .stop-text {
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 900;
      color: var(--color-stop);
      margin-top: 2px;
      display: block;
    }
    @keyframes posterFadeUp {
      from { opacity:0; transform:translateY(14px); }
      to   { opacity:1; transform:translateY(0); }
    }

    /* ── QR ── */
    .qr-section {
      text-align: center;
      font-size: .6rem;
      color: var(--color-subtitle);
      padding: 6px 28px 10px;
      animation: posterFadeUp .6s 1.1s both;
      font-family: var(--font-body);
    }
    .qr-section img {
      display: block;
      margin: 4px auto 0;
      width: 68px;
      border-radius: 6px;
      border: 2px solid var(--color-qr-border);
    }

    /* ── PEOPLE IMAGE ── */
    .people {
      width: 100%;
      overflow: hidden;
      animation: posterFadeUp .6s 1.2s both;
    }
    .people-img {
      width: 65%;
      display: block;
      margin: 0 auto;
      object-fit: cover;
      object-position: top;
    }

    /* ── FOOTER ── */
    .footer {
      background: var(--color-footer-bg);
      padding: 14px 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      animation: posterFadeUp .6s 1.4s both;
    }
    .footer-logo {
      font-family: var(--font-display);
      font-weight: 900;
      color: var(--color-footer-text);
      font-size: 1.55rem;
      letter-spacing: -1px;
    }
    .divider {
      width: 1px;
      height: 32px;
      background: rgba(255,255,255,.3);
    }
    .footer-middle {
      text-align: center;
      flex: 1;
    }
    .footer-middle span {
      display: block;
      font-family: var(--font-display);
      font-weight: 900;
      color: var(--color-accent-2);
      font-size: .72rem;
      line-height: 1.2;
      text-transform: uppercase;
      letter-spacing: .5px;
    }
    .footer-right {
      text-align: right;
    }
    .footer-right p {
      color: rgba(255,255,255,.7);
      font-size: .68rem;
      line-height: 1.3;
      font-family: var(--font-body);
    }
    .footer-right strong {
      color: var(--color-footer-text);
      font-weight: 700;
    }

    /* ── BOTTOM IMAGE ── */
    .bottom-image-wrap {
      background: var(--color-primary);
      padding: 0 0 14px;
      text-align: center;
      animation: posterFadeUp .6s 1.6s both;
    }
    .bottom-image-wrap img {
      width: 100%;
      max-height: 150px;
      object-fit: cover;
      display: block;
    }

    /* ── SLOTS ── */
    ::slotted(img) {
      width: 65%;
      display: block;
      margin: 0 auto;
      object-fit: cover;
      object-position: top;
    }
  </style>

  <div class="poster" part="poster">
    <div class="header" part="header">
      <div class="title-block">
        <div class="title-line">
          <span class="badge badge-excl-open">¡</span>
          <span class="badge badge-la" part="badge-la">La</span>
          <span class="badge badge-sede-word" part="badge-sede">Sede</span>
        </div>
        <div class="title-line">
          <span class="badge badge-te" part="badge-te">Te</span>
          <span class="badge badge-acompana" part="badge-acompana">Acompaña</span>
          <span class="badge badge-excl-close">!</span>
        </div>
      </div>
    </div>

    <div class="subtitle" part="subtitle">
      <p class="subtitle-text"><slot name="subtitle">El respeto no se negocia</slot></p>
      <span class="stop-text"><slot name="stop">¡Pará ya de acosar!</slot></span>
    </div>

    <div class="qr-section" part="qr-section">
      <slot name="qr-text">Si necesitas ayuda, escanea este QR</slot>
      <img id="qr-img" alt="QR UCR"/>
    </div>

    <div class="people" part="people">
      <slot name="people-img">
        <!-- fallback si no se pasa imagen por slot -->
      </slot>
    </div>

    <div class="footer" part="footer">
      <div class="footer-logo" part="footer-logo">
        <slot name="logo-text">UCR</slot>
      </div>
      <div class="divider"></div>
      <div class="footer-middle" part="footer-tagline">
        <slot name="tagline">
          <span>UCR</span>
          <span>Libre de</span>
          <span>Acoso Sexual</span>
        </slot>
      </div>
      <div class="divider"></div>
      <div class="footer-right" part="footer-sede">
        <p><strong>SG</strong></p>
        <p id="footer-sede-text"></p>
      </div>
    </div>

    <div class="bottom-image-wrap" part="bottom-image">
      <slot name="bottom-img"></slot>
    </div>
  </div>
`;

class PosterUcr extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.append(template.content.cloneNode(true));
  }

  static get observedAttributes() {
    return ["qr-url", "footer-sede", "people-img"];
  }

  attributeChangedCallback() {
    // Re-render cuando cambien atributos observados
    if (this.isConnected) this.#update();
  }

  connectedCallback() {
    this.#update();
  }

  #update() {
    const qrUrl      = this.getAttribute("qr-url")      ?? "https://ucr.ac.cr";
    const footerSede = this.getAttribute("footer-sede") ?? "Sede de<br/>Guanacaste";
    const peopleImg  = this.getAttribute("people-img");

    // QR dinámico
    const qrImg = this.shadowRoot.getElementById("qr-img");
    if (qrImg) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${encodeURIComponent(qrUrl)}`;
    }

    // Sede en footer
    const sedeEl = this.shadowRoot.getElementById("footer-sede-text");
    if (sedeEl) sedeEl.innerHTML = footerSede;

    // Inyectar imagen de personas si viene por atributo (sin usar slot)
    if (peopleImg) {
      const slot = this.shadowRoot.querySelector("slot[name='people-img']");
      if (slot && !this.querySelector("[slot='people-img']")) {
        // Crear fallback img dentro del shadow (no reemplaza slot content del usuario)
        let fallbackImg = this.shadowRoot.getElementById("people-fallback");
        if (!fallbackImg) {
          fallbackImg = document.createElement("img");
          fallbackImg.id = "people-fallback";
          fallbackImg.className = "people-img";
          fallbackImg.alt = "Personas UCR";
          slot.parentElement.insertBefore(fallbackImg, slot);
        }
        fallbackImg.src = peopleImg;
        // Ocultar si hay contenido en el slot
        slot.addEventListener("slotchange", () => {
          fallbackImg.style.display = slot.assignedElements().length ? "none" : "block";
        });
      }
    }

    // bottom-img se maneja exclusivamente por slot="bottom-img"
    // Si no se pasa ningún slot, la franja inferior no muestra nada.
  }
}

customElements.define("poster-ucr", PosterUcr);