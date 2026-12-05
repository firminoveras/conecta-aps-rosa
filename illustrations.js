/* ==========================================================================
   Conecta APS Rosa — Custom Pink Vector Illustrations & Botanical Roses
   Modeled after the Google Doc schematic illustrations, rendered in pink/wine/lilac
   ========================================================================== */

window.ROSE_SVGS = {
  // Brand Logo: Blooming Rose + Pink Ribbon
  brandLogo: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="64" height="64" rx="20" fill="var(--md-sys-color-primary-container)"/>
      <!-- Outer soft rose petals -->
      <path d="M32 13C24 13 18 19 18 27C18 35 25 41 32 41C39 41 46 35 46 27C46 19 40 13 32 13Z" fill="var(--rose-petal-mid)" opacity="0.45"/>
      <path d="M23 23C20 27 21 34 27 37C33 40 41 37 43 31C45 25 40 18 33 17C27 16 24 20 23 23Z" fill="var(--md-sys-color-primary)" opacity="0.82"/>
      <!-- Rose spiral center -->
      <path d="M32 21C28.5 21 26 23.5 26 26.8C26 30.2 28.8 32.8 32.2 32.8C35.8 32.8 38.2 30 37.8 26.6C37.4 23.8 34.8 22.2 32.2 22.8C30 23.3 29 25.2 29.8 27.1C30.5 28.8 32.8 29 33.8 27.6" stroke="var(--md-sys-color-on-primary)" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Delicate ribbon & leaves -->
      <path d="M32 41C28 46 24 50 20 53" stroke="var(--md-sys-color-primary)" stroke-width="3" stroke-linecap="round"/>
      <path d="M32 41C36 46 40 50 44 53" stroke="var(--md-sys-color-primary)" stroke-width="3" stroke-linecap="round"/>
      <path d="M21 43C16 42 14 38 16 35C19 36 22 39 21 43Z" fill="var(--md-sys-color-tertiary)" opacity="0.75"/>
      <path d="M43 43C48 42 50 38 48 35C45 36 42 39 43 43Z" fill="var(--md-sys-color-tertiary)" opacity="0.75"/>
    </svg>
  `,

  // Delicate Rose Divider Icon
  roseDivider: `
    <svg width="44" height="28" viewBox="0 0 44 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 16C7 16 4 13 5 10C9 10 13 12 12 16Z" fill="var(--md-sys-color-tertiary)" opacity="0.55"/>
      <path d="M32 16C37 16 40 13 39 10C35 10 31 12 32 16Z" fill="var(--md-sys-color-tertiary)" opacity="0.55"/>
      <circle cx="22" cy="14" r="9" fill="var(--md-sys-color-primary-container)"/>
      <circle cx="22" cy="14" r="6" fill="var(--rose-petal-mid)" opacity="0.8"/>
      <path d="M22 10.5C20 10.5 18.8 12 19 13.8C19.2 15.6 20.8 16.8 22.6 16.6C24.4 16.4 25.4 14.8 25 13.2C24.6 11.8 23.2 11.2 22 11.8C21 12.2 20.8 13.4 21.5 14.2" stroke="var(--md-sys-color-primary)" stroke-width="1.6" stroke-linecap="round"/>
    </svg>
  `,

  // Floating Rose Petal
  floatingPetal: `
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M30 6C42 14 52 28 46 42C41 53 24 56 15 47C6 38 11 20 30 6Z" fill="var(--rose-petal-mid)" opacity="0.75"/>
      <path d="M30 12C38 18 44 29 40 39C36 47 25 48 19 42" stroke="var(--md-sys-color-primary)" stroke-width="1.4" stroke-linecap="round" opacity="0.4"/>
    </svg>
  `,

  // Hero Composition: Feminine Botanical Roses + Young Woman Silhouette + Pink Ribbon
  heroComposition: `
    <svg viewBox="0 0 420 400" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração vetorial feminina em tons de rosa com silhueta acolhedora de mulher jovem cercada por rosas floridas e laço rosa">
      <defs>
        <linearGradient id="roseGrad1" x1="60" y1="40" x2="360" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFD8E6"/>
          <stop offset="55%" stop-color="#F9E4EE"/>
          <stop offset="100%" stop-color="#F0DBFF"/>
        </linearGradient>
        <linearGradient id="wineGrad" x1="140" y1="80" x2="290" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#A83266"/>
          <stop offset="100%" stop-color="#85234F"/>
        </linearGradient>
      </defs>

      <!-- Soft organic rose aura -->
      <circle cx="210" cy="200" r="168" fill="url(#roseGrad1)" opacity="0.75"/>
      <circle cx="210" cy="200" r="136" stroke="var(--md-sys-color-primary)" stroke-width="1.2" stroke-dasharray="5 7" opacity="0.35"/>

      <!-- Left Botanical Rose Cluster -->
      <g transform="translate(46, 195)">
        <path d="M35 80C22 54 18 28 32 4" stroke="var(--md-sys-color-tertiary)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M24 55C6 48 2 35 12 28C22 31 28 42 24 55Z" fill="var(--md-sys-color-tertiary)" opacity="0.45"/>
        <path d="M29 36C45 30 52 18 42 12C33 15 27 25 29 36Z" fill="var(--md-sys-color-tertiary)" opacity="0.35"/>
        <circle cx="32" cy="8" r="24" fill="#F48FB1" opacity="0.65"/>
        <circle cx="32" cy="8" r="17" fill="#C2185B" opacity="0.85"/>
        <path d="M32 -2C25 -2 21 3 22 9C23 15 29 19 35 18C41 17 44 11 42 5C40 0 34 -1 30 2C27 4 27 9 30 11C33 13 37 11 36 8" stroke="#FFF8FA" stroke-width="2" stroke-linecap="round"/>
      </g>

      <!-- Top-Right Delicate Rosebud -->
      <g transform="translate(295, 58)">
        <path d="M18 52C24 34 30 20 34 6" stroke="var(--md-sys-color-tertiary)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 32C42 28 49 17 42 11C33 13 26 22 26 32Z" fill="var(--md-sys-color-tertiary)" opacity="0.45"/>
        <circle cx="34" cy="10" r="18" fill="#FFD8E6"/>
        <circle cx="34" cy="10" r="12" fill="#E06C9F"/>
        <path d="M34 3C30 3 27 6 28 10C29 14 33 16 37 15C40 14 41 10 39 7C37 5 34 5 32 7" stroke="#FFF8FA" stroke-width="1.8" stroke-linecap="round"/>
      </g>

      <!-- Graceful Young Woman Silhouette (Warm, Inclusive, Welcoming) -->
      <g transform="translate(115, 70)">
        <!-- Flowing hair -->
        <path d="M95 28C54 28 32 62 34 114C35 148 48 168 44 196C62 190 72 174 74 156L122 156C125 174 136 190 152 196C148 168 160 146 160 112C160 60 136 28 95 28Z" fill="url(#wineGrad)"/>
        <!-- Face & Neck -->
        <path d="M78 134V162C78 172 112 172 112 162V134H78Z" fill="#F6C8D6"/>
        <ellipse cx="95" cy="96" rx="34" ry="42" fill="#FCE2EA"/>
        <!-- Gentle closed eyes & warm smile -->
        <path d="M78 95C81 92 86 92 89 95" stroke="#85234F" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M102 95C105 92 110 92 113 95" stroke="#85234F" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M87 112C92 117 99 117 104 112" stroke="#85234F" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Soft blush -->
        <circle cx="75" cy="105" r="5" fill="#F48FB1" opacity="0.5"/>
        <circle cx="115" cy="105" r="5" fill="#F48FB1" opacity="0.5"/>
        <!-- Shoulders & Caring Hands on Heart -->
        <path d="M22 252C26 196 54 168 95 168C136 168 164 196 168 252H22Z" fill="#85234F"/>
        <path d="M58 178C72 198 118 198 132 178" stroke="#FFD8E6" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
        <!-- Pink Awareness Ribbon over Heart -->
        <path d="M114 218C104 202 104 188 114 188C124 188 124 202 114 218ZM114 218L104 234M114 218L124 234" stroke="#FFD8E6" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Rose tucked in hair -->
        <circle cx="134" cy="64" r="14" fill="#F48FB1"/>
        <circle cx="134" cy="64" r="9" fill="#C2185B"/>
        <path d="M134 59C131 59 129 61 130 64C131 67 134 68 137 67C139 66 139 63 137 61" stroke="#FFF8FA" stroke-width="1.6" stroke-linecap="round"/>
      </g>

      <!-- Bottom-Right Rose Blossom Accent -->
      <g transform="translate(288, 266)">
        <circle cx="40" cy="40" r="28" fill="#FFD8E6" opacity="0.9"/>
        <circle cx="40" cy="40" r="20" fill="#F48FB1"/>
        <circle cx="40" cy="40" r="13" fill="#85234F"/>
        <path d="M40 32C35 32 32 36 33 41C34 45 39 48 44 46C48 44 49 39 46 35C44 33 40 33 38 36C36 38 38 41 41 41" stroke="#FFF8FA" stroke-width="2" stroke-linecap="round"/>
      </g>
    </svg>
  `,

  // Modeled on image3.png: Conheça seu corpo (Educational anatomical awareness in pink)
  bodyAwareness: `
    <svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração esquemática educativa em rosa representando a percepção habitual das mamas">
      <rect width="220" height="130" rx="20" fill="var(--md-sys-color-secondary-container)"/>
      <circle cx="74" cy="65" r="36" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="3.2"/>
      <circle cx="146" cy="65" r="36" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="3.2"/>
      <circle cx="74" cy="65" r="10" fill="var(--rose-petal-mid)" opacity="0.55"/>
      <circle cx="74" cy="65" r="5" fill="var(--md-sys-color-primary)"/>
      <circle cx="146" cy="65" r="10" fill="var(--rose-petal-mid)" opacity="0.55"/>
      <circle cx="146" cy="65" r="5" fill="var(--md-sys-color-primary)"/>
      <!-- Delicate rose petal accents -->
      <path d="M22 24C28 20 34 22 33 28C28 30 23 28 22 24Z" fill="var(--rose-petal-mid)" opacity="0.6"/>
      <path d="M198 106C192 110 186 108 187 102C192 100 197 102 198 106Z" fill="var(--rose-petal-mid)" opacity="0.6"/>
    </svg>
  `,

  // Modeled on image2.png: Sinal de alerta — Nódulo
  signNodulo: `
    <svg viewBox="0 0 140 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="46" cy="48" r="28" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.8"/>
      <circle cx="94" cy="48" r="28" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.8"/>
      <circle cx="46" cy="48" r="4.5" fill="var(--md-sys-color-primary)"/>
      <circle cx="94" cy="48" r="4.5" fill="var(--md-sys-color-primary)"/>
      <!-- Highlighted nodule ring (directly honoring image2.png) -->
      <circle cx="60" cy="34" r="7.5" fill="var(--rose-petal-mid)" fill-opacity="0.45" stroke="var(--md-sys-color-primary)" stroke-width="2.5"/>
    </svg>
  `,

  // Sinal de alerta — Retração ou abaulamento
  signRetracao: `
    <svg viewBox="0 0 140 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M46 20C30.5 20 18 32.5 18 48C18 63.5 30.5 76 46 76C61.5 76 74 63.5 74 48C74 42 66 43 65 37C64 31 70 28 63 24C58 21 52 20 46 20Z" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.8"/>
      <circle cx="94" cy="48" r="28" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.8"/>
      <circle cx="46" cy="48" r="4.5" fill="var(--md-sys-color-primary)"/>
      <circle cx="94" cy="48" r="4.5" fill="var(--md-sys-color-primary)"/>
      <path d="M68 35L76 31" stroke="var(--rose-petal-deep)" stroke-width="2.4" stroke-linecap="round"/>
    </svg>
  `,

  // Sinal de alerta — Alteração de pele
  signPele: `
    <svg viewBox="0 0 140 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="46" cy="48" r="28" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.8"/>
      <circle cx="94" cy="48" r="28" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.8"/>
      <circle cx="46" cy="48" r="4.5" fill="var(--md-sys-color-primary)"/>
      <circle cx="94" cy="48" r="4.5" fill="var(--md-sys-color-primary)"/>
      <!-- Skin texture dots (casca de laranja / vermelhidão) -->
      <circle cx="84" cy="60" r="10" fill="var(--rose-petal-mid)" opacity="0.4"/>
      <circle cx="81" cy="58" r="1.5" fill="var(--md-sys-color-primary)"/>
      <circle cx="86" cy="57" r="1.5" fill="var(--md-sys-color-primary)"/>
      <circle cx="84" cy="62" r="1.5" fill="var(--md-sys-color-primary)"/>
      <circle cx="89" cy="61" r="1.5" fill="var(--md-sys-color-primary)"/>
    </svg>
  `,

  // Sinal de alerta — Secreção espontânea
  signSecrecao: `
    <svg viewBox="0 0 140 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="46" cy="48" r="28" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.8"/>
      <circle cx="94" cy="48" r="28" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.8"/>
      <circle cx="46" cy="48" r="4.5" fill="var(--md-sys-color-primary)"/>
      <circle cx="94" cy="48" r="4.5" fill="var(--md-sys-color-primary)"/>
      <path d="M46 55C46 55 41 62 46 66C51 62 46 55 46 55Z" fill="var(--rose-petal-deep)"/>
    </svg>
  `,

  // Sinal de alerta — Alteração axilar
  signAxila: `
    <svg viewBox="0 0 140 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="48" cy="52" r="26" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.8"/>
      <circle cx="92" cy="52" r="26" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.8"/>
      <circle cx="48" cy="52" r="4.2" fill="var(--md-sys-color-primary)"/>
      <circle cx="92" cy="52" r="4.2" fill="var(--md-sys-color-primary)"/>
      <!-- Axillary contour & highlighted node -->
      <path d="M18 22C24 30 24 40 20 48" stroke="var(--md-sys-color-primary)" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="24" cy="30" r="6" fill="var(--rose-petal-mid)" opacity="0.6" stroke="var(--md-sys-color-primary)" stroke-width="2"/>
    </svg>
  `,

  // Modeled on image4.png: Atenção Primária / Acolhimento na UBS
  ubsCare: `
    <svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração vetorial em rosa de profissional da UBS acolhendo mulher jovem">
      <rect width="220" height="130" rx="20" fill="var(--md-sys-color-secondary-container)"/>
      <!-- Left figure (Young woman) -->
      <circle cx="66" cy="44" r="16" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="3.2"/>
      <path d="M36 98C36 78 49 66 66 66C83 66 96 78 96 98" stroke="var(--md-sys-color-primary)" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Right figure (Health professional) -->
      <circle cx="154" cy="44" r="16" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="3.2"/>
      <path d="M124 98C124 78 137 66 154 66C171 66 184 78 184 98" stroke="var(--md-sys-color-primary)" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Welcoming dialogue & heart bridge -->
      <rect x="92" y="72" width="36" height="22" rx="8" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="2.6"/>
      <path d="M110 88C110 88 102 83 102 79C102 76.8 104 75.5 106 76.5C108 77.5 110 79.5 110 79.5C110 79.5 112 77.5 114 76.5C116 75.5 118 76.8 118 79C118 83 110 88 110 88Z" fill="var(--rose-petal-mid)"/>
    </svg>
  `,

  // Modeled on image5.png: Conheça seus exames (Mammography & Ultrasound monitor in pink)
  exams: `
    <svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração vetorial em rosa de monitor de exames de imagem como ultrassonografia e mamografia">
      <rect width="220" height="130" rx="20" fill="var(--md-sys-color-secondary-container)"/>
      <rect x="52" y="22" width="116" height="68" rx="12" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="3.2"/>
      <path d="M72 68L94 42L116 62L144 36" stroke="var(--md-sys-color-primary)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="94" cy="42" r="4" fill="var(--rose-petal-mid)"/>
      <circle cx="144" cy="36" r="4" fill="var(--rose-petal-mid)"/>
      <path d="M110 90V108" stroke="var(--md-sys-color-primary)" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M84 108H136" stroke="var(--md-sys-color-primary)" stroke-width="3.2" stroke-linecap="round"/>
    </svg>
  `,

  // Modeled on image6.png: Minha jornada no SUS (Connected care steps in pink)
  susJourney: `
    <svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração vetorial em rosa representando etapas conectadas da jornada de cuidado no SUS">
      <rect width="220" height="130" rx="20" fill="var(--md-sys-color-secondary-container)"/>
      <rect x="24" y="42" width="44" height="44" rx="12" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="3"/>
      <rect x="88" y="42" width="44" height="44" rx="12" fill="var(--md-sys-color-primary-container)" stroke="var(--md-sys-color-primary)" stroke-width="3"/>
      <rect x="152" y="42" width="44" height="44" rx="12" fill="var(--md-sys-color-surface-container-lowest)" stroke="var(--md-sys-color-primary)" stroke-width="3"/>
      <path d="M68 64H88M132 64H152" stroke="var(--md-sys-color-primary)" stroke-width="3" stroke-linecap="round"/>
      <!-- Cross / UBS, Check, Heart -->
      <path d="M46 56V72M38 64H54" stroke="var(--md-sys-color-primary)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M102 64L108 70L119 58" stroke="var(--md-sys-color-primary)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="174" cy="64" r="7" fill="var(--rose-petal-mid)"/>
    </svg>
  `,

  // Special Module 11: Seus direitos importam (Balance scale + Pink Ribbon + Rose)
  rights: `
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração vetorial em rosa de balança da justiça com laço rosa e flor de rosa">
      <circle cx="80" cy="80" r="72" fill="var(--md-sys-color-surface-container-lowest)" opacity="0.65"/>
      <!-- Balance Scale -->
      <path d="M80 34V116" stroke="var(--md-sys-color-primary)" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M56 116H104" stroke="var(--md-sys-color-primary)" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M40 54H120" stroke="var(--md-sys-color-primary)" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Left pan -->
      <path d="M40 54L30 82H50L40 54Z" stroke="var(--md-sys-color-primary)" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M27 82C27 90 53 90 53 82H27Z" fill="var(--rose-petal-mid)" stroke="var(--md-sys-color-primary)" stroke-width="2.4"/>
      <!-- Right pan -->
      <path d="M120 54L110 82H130L120 54Z" stroke="var(--md-sys-color-primary)" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M107 82C107 90 133 90 133 82H107Z" fill="var(--rose-petal-mid)" stroke="var(--md-sys-color-primary)" stroke-width="2.4"/>
      <!-- Rose emblem at top -->
      <circle cx="80" cy="34" r="10" fill="var(--md-sys-color-primary)"/>
      <path d="M80 30C77.5 30 76 32 76.5 34.5C77 36.8 79.5 38 82 37C84 36 84 33 82 32" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Pink ribbon accent -->
      <path d="M80 124C74 114 74 106 80 106C86 106 86 114 80 124ZM80 124L74 134M80 124L86 134" stroke="var(--md-sys-color-primary)" stroke-width="2.6" stroke-linecap="round"/>
    </svg>
  `,

  // Special Module 12: Preservando sonhos (Ovaries & Rosebuds in Pink & Lilac)
  fertility: `
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração vetorial em rosa e lilás representando preservação reprodutiva com flores delicadas">
      <circle cx="80" cy="80" r="72" fill="var(--md-sys-color-surface-container-lowest)" opacity="0.65"/>
      <!-- Stylized organic reproductive silhouette with botanical curves -->
      <path d="M80 122V86C80 72 68 62 52 56C40 52 34 60 38 70" stroke="var(--md-sys-color-tertiary)" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M80 86C80 72 92 62 108 56C120 52 126 60 122 70" stroke="var(--md-sys-color-tertiary)" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Central gentle arch -->
      <path d="M64 68C64 56 96 56 96 68C96 84 86 94 80 102C74 94 64 84 64 68Z" fill="var(--rose-petal-mid)" opacity="0.55" stroke="var(--md-sys-color-primary)" stroke-width="2.6"/>
      <!-- Left & Right delicate ovarian rosebuds -->
      <ellipse cx="44" cy="76" rx="14" ry="10" fill="var(--md-sys-color-primary-container)" stroke="var(--md-sys-color-primary)" stroke-width="2.4"/>
      <circle cx="44" cy="76" r="4" fill="var(--md-sys-color-primary)"/>
      <ellipse cx="116" cy="76" rx="14" ry="10" fill="var(--md-sys-color-primary-container)" stroke="var(--md-sys-color-primary)" stroke-width="2.4"/>
      <circle cx="116" cy="76" r="4" fill="var(--md-sys-color-primary)"/>
      <!-- Protective gentle sparkle / cryopreservation crystal accent -->
      <path d="M80 28V42M73 35H87M75 30L85 40M85 30L75 40" stroke="var(--md-sys-color-tertiary)" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,

  // Discreet Modern Botanical Rose Vine (Left & Right Page Margins)
  sideRoseVine: `
    <svg viewBox="0 0 110 560" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Graceful modern curved stem -->
      <path d="M22 10C48 92 14 176 42 268C68 354 20 442 46 548" stroke="var(--md-sys-color-primary)" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
      <!-- Delicate leaves along stem -->
      <path d="M35 76C58 64 74 72 68 88C54 92 40 88 35 76Z" fill="var(--md-sys-color-tertiary)" opacity="0.22"/>
      <path d="M28 164C6 154 2 170 14 182C26 182 32 174 28 164Z" fill="var(--md-sys-color-tertiary)" opacity="0.2"/>
      <path d="M48 318C72 308 86 320 76 336C62 338 50 330 48 318Z" fill="var(--md-sys-color-tertiary)" opacity="0.22"/>
      <path d="M34 434C10 426 6 442 18 454C30 454 38 444 34 434Z" fill="var(--md-sys-color-tertiary)" opacity="0.2"/>

      <!-- Upper blooming rose -->
      <g transform="translate(46, 118)">
        <circle cx="0" cy="0" r="22" fill="var(--rose-petal-mid)" opacity="0.25"/>
        <circle cx="0" cy="0" r="14" fill="var(--md-sys-color-primary)" opacity="0.32"/>
        <path d="M0 -8C-5 -8 -8 -4 -7 1C-6 6 0 9 5 7C10 5 11 -1 8 -5C5 -8 0 -8 -3 -5C-5 -2 -4 2 -1 3" stroke="var(--md-sys-color-primary)" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
      </g>

      <!-- Mid rosebud -->
      <g transform="translate(22, 244)">
        <circle cx="0" cy="0" r="14" fill="var(--md-sys-color-primary-container)" opacity="0.7"/>
        <circle cx="0" cy="0" r="8" fill="var(--rose-petal-mid)" opacity="0.55"/>
        <path d="M0 -5C-3 -5 -5 -2 -4 1C-3 4 1 5 4 3C6 1 5 -3 2 -4" stroke="var(--md-sys-color-primary)" stroke-width="1.3" stroke-linecap="round" opacity="0.6"/>
      </g>

      <!-- Lower blooming rose -->
      <g transform="translate(56, 386)">
        <circle cx="0" cy="0" r="26" fill="var(--md-sys-color-primary-container)" opacity="0.55"/>
        <circle cx="0" cy="0" r="17" fill="var(--rose-petal-mid)" opacity="0.4"/>
        <path d="M0 -10C-6 -10 -10 -5 -9 1C-8 7 -1 11 6 9C12 7 13 -1 9 -6C6 -10 0 -10 -4 -6C-7 -3 -5 2 -1 4" stroke="var(--md-sys-color-primary)" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
      </g>

      <!-- Tiny rosebud at bottom -->
      <circle cx="44" cy="512" r="9" fill="var(--rose-petal-mid)" opacity="0.35"/>
      <circle cx="44" cy="512" r="4" fill="var(--md-sys-color-primary)" opacity="0.45"/>
    </svg>
  `
};
