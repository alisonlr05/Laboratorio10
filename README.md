# Carteles UCR

## Cambiar colores

En `index.css`, definí las variables sobre el componente que querés cambiar.
Las variables CSS atraviesan el Shadow DOM automáticamente.

```css
poster-ucr {
  --color-primary:    #C8972B; /* fondo dorado */
  --color-accent-1:   #8B3CA7; /* violeta (badges, texto stop) */
  --color-accent-2:   #3EC6E0; /* celeste (badge Sede, footer) */
  --color-danger:     #E63946; /* rojo (badge Te, exclamación) */
  --color-footer-bg:  #1a1a2e; /* fondo del footer */
  --color-stop:       #8B3CA7; /* frase de impacto */
  --poster-width:     400px;
}

sign-ucr {
  --color-sign-from:  #1a2e6e; /* gradiente superior */
  --color-sign-to:    #0f1a50; /* gradiente inferior */
  --color-row-text:   #ffffff;
  --color-arrow:      #c8d0e8;
  --color-footer-bg:  #d0d8e4;
  --sign-width:       340px;
}

slides-nav {
  --color-btn-from:   #8B3CA7;
  --color-btn-to:     #3EC6E0;
  --color-dot-active: #3EC6E0;
}
```

---

## Cambiar textos — `<poster-ucr>`

```html
<poster-ucr qr-url="https://ucr.ac.cr" footer-sede="Sede de<br/>Guanacaste">
  <span slot="subtitle">El respeto no se negocia</span>
  <span slot="stop">¡Pará ya de acosar!</span>
  <span slot="qr-text">Si necesitás ayuda, escanea este QR</span>
  <img  slot="people-img" src="ucr.jpg" alt="Foto"
        style="width:65%; display:block; margin:0 auto; object-fit:cover;"/>
  <!-- opcional: imagen en franja inferior -->
  <!-- <img slot="bottom-img" src="logo.png" alt="Logo"/> -->
</poster-ucr>
```

---

## Cambiar filas y logo — `<sign-ucr>`

```html
<sign-ucr rows='["Aulas 5, 6, 7", "Laboratorio 1 y 2", "Coordinación<br>Informática"]'>
  <!-- opcional: reemplazar el texto UCR del footer -->
  <!-- <img slot="logo" src="logo.svg" style="height:28px"/> -->
</sign-ucr>
```

---

## Cambiar botones — `<slides-nav>`

```html
<slides-nav>
  <div class="slide-item" data-next="Ver señalización">...</div>
  <div class="slide-item" data-prev="Volver al cartel">...</div>
</slides-nav>
```

---

## Estilizar partes internas — `::part()`

Para cambios puntuales que no tienen variable CSS:

```css
poster-ucr::part(header)       { background: navy; }
poster-ucr::part(footer)       { background: #2d0a4e; }
poster-ucr::part(badge-la)     { background: #004d99; }
poster-ucr::part(badge-sede)   { background: #007700; }

sign-ucr::part(row-label)      { font-size: 18px; }
sign-ucr::part(sign-footer)    { background: #1a2e6e; }
```