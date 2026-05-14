const template = document.createElement("template");
template.innerHTML = /* html */`
  <style>
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 400px;

      /* ── Variables personalizables ── */
      --color-btn-from:     #8B3CA7;
      --color-btn-to:       #3EC6E0;
      --color-btn-back-from:#152368;
      --color-btn-back-to:  #3EC6E0;
      --color-dot-active:   #3EC6E0;
      --color-dot-inactive: rgba(255,255,255,0.25);
      --font-display:       'Nunito', sans-serif;
    }

    /* ── DOTS ── */
    .dots {
      display: flex;
      gap: 8px;
      margin-top: 16px;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--color-dot-inactive);
      transition: background 0.3s, transform 0.3s;
      cursor: pointer;
    }
    .dot.active {
      background: var(--color-dot-active);
      transform: scale(1.3);
    }
  </style>

  <slot></slot>
  <div class="dots" part="dots" id="dots"></div>
`;

const ARROW_NEXT = "→";
const ARROW_PREV = "←";

class SlidesNav extends HTMLElement {
  #current = 1;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.append(template.content.cloneNode(true));
  }

  connectedCallback() {
    // Los slides viven en el Light DOM como <div class="slide-item">
    // El <slot> del Shadow DOM los proyecta, pero los estilos de visibilidad
    // deben aplicarse en el Light DOM (o con un <style> global mínimo).
    this.#injectLightDomStyles();
    this.#buildDots();
    this.#buildNavButtons();
    this.#show(1);
  }

  // Inyecta estilos mínimos para .slide-item en el Light DOM
  // (los slides son Light DOM, el Shadow DOM no puede estilizarlos directamente)
  #injectLightDomStyles() {
    const id = "slides-nav-light-styles";
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = /* css */`
      slides-nav .slide-item {
        display: none;
        flex-direction: column;
        align-items: center;
        width: 100%;
      }
      slides-nav .slide-item.active {
        display: flex;
      }
      slides-nav .nav-btn {
        margin-top: 24px;
        padding: 11px 32px;
        border: none;
        border-radius: 50px;
        font-family: 'Nunito', sans-serif;
        font-weight: 900;
        font-size: 0.9rem;
        letter-spacing: 0.5px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        transition: transform 0.18s ease, box-shadow 0.18s ease;
        box-shadow: 0 6px 22px rgba(0,0,0,0.4);
        background: linear-gradient(135deg, #8B3CA7, #3EC6E0);
        color: #fff;
      }
      slides-nav .nav-btn:hover {
        transform: translateY(-2px) scale(1.04);
        box-shadow: 0 10px 28px rgba(0,0,0,0.5);
      }
      slides-nav .nav-btn:active { transform: scale(0.97); }
      slides-nav .nav-btn.back {
        background: linear-gradient(135deg, #152368, #3EC6E0);
      }
    `;
    document.head.append(style);
  }

  get #slides() {
    return Array.from(this.querySelectorAll(".slide-item"));
  }

  #buildDots() {
    const dotsEl = this.shadowRoot.getElementById("dots");
    dotsEl.innerHTML = "";
    this.#slides.forEach((_, i) => {
      const dot = document.createElement("div");
      dot.className = "dot";
      dot.setAttribute("part", "dot");
      dot.addEventListener("click", () => this.#show(i + 1));
      dotsEl.append(dot);
    });
  }

  #buildNavButtons() {
    const slides = this.#slides;
    slides.forEach((slide, i) => {
      const slideNum  = i + 1;
      const nextLabel = slide.getAttribute("data-next") ?? "Siguiente";
      const prevLabel = slide.getAttribute("data-prev") ?? "Volver";

      if (slideNum < slides.length) {
        const btn = document.createElement("button");
        btn.className = "nav-btn";
        btn.innerHTML = `${nextLabel} ${ARROW_NEXT}`;
        btn.addEventListener("click", () => this.#show(slideNum + 1));
        slide.append(btn);
      }
      if (slideNum > 1) {
        const btn = document.createElement("button");
        btn.className = "nav-btn back";
        btn.innerHTML = `${ARROW_PREV} ${prevLabel}`;
        btn.addEventListener("click", () => this.#show(slideNum - 1));
        slide.prepend(btn);
      }
    });
  }

  #show(n) {
    this.#current = n;
    this.#slides.forEach((s, i) => s.classList.toggle("active", i + 1 === n));
    this.shadowRoot.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i + 1 === n));
  }

  // API pública para navegar desde fuera
  goTo(n)    { this.#show(n); }
  goNext()   { if (this.#current < this.#slides.length) this.#show(this.#current + 1); }
  goPrev()   { if (this.#current > 1) this.#show(this.#current - 1); }
  get total(){ return this.#slides.length; }
}

customElements.define("slides-nav", SlidesNav);