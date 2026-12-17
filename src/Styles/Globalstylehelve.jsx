import { createGlobalStyle } from "styled-components";
import helveticaFont from "../assets/fonts/Helvetica55Roman.ttf";

const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: 'Helvetica55Roman';
    src: url(${helveticaFont}) format('truetype');
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }

  :root {
    color-scheme: light;
    --aod-navy: #102a43;
    --aod-blue: #002b5b;
    --aod-blue-soft: #486581;
    --aod-sky: #87ceeb;
    --aod-accent: #3492D0;
    --aod-ink: #20364b;
    --aod-muted: #5b6f82;
    --aod-surface: #f7f9fc;
    --aod-surface-alt: #edf3f7;
    --aod-border: #dce5ed;
    --aod-display: "Iowan Old Style", "Baskerville", "Palatino Linotype",
      "Book Antiqua", Georgia, serif;
    --aod-body: "Helvetica55Roman", "Helvetica Neue", Arial, sans-serif;
    --aod-content-width: 76rem;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    min-width: 320px;
    overflow-x: clip;
    scroll-behavior: smooth;
    scroll-padding-top: 5rem;
  }

  body {
    min-width: 320px;
    margin: 0;
    overflow-x: hidden;
    background: #fff;
    color: var(--aod-ink);
    font-family: var(--aod-body);
    font-size: 1rem;
    line-height: 1.65;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  #root {
    min-height: 100vh;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: var(--aod-navy);
    font-family: var(--aod-display);
    font-weight: 600;
    line-height: 1.15;
    letter-spacing: -0.02em;
    text-wrap: balance;
  }

  h1 {
    font-size: clamp(2.35rem, 5vw, 4.5rem);
  }

  h2 {
    font-size: clamp(1.8rem, 3.5vw, 3rem);
  }

  h3 {
    font-size: clamp(1.25rem, 2vw, 1.75rem);
  }

  p {
    line-height: 1.75;
  }

  a {
    text-underline-offset: 0.18em;
  }

  img,
  picture,
  video,
  canvas {
    display: block;
    max-width: 100%;
  }

  img {
    height: auto;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
  }

  button,
  a {
    -webkit-tap-highlight-color: transparent;
  }

  button:focus-visible,
  a:focus-visible,
  [role="button"]:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }

  button:disabled {
    cursor: not-allowed;
  }

  ::selection {
    background: var(--aod-accent);
    color: var(--aod-navy);
  }

  .aod-container {
    width: min(var(--aod-content-width), calc(100% - 2.5rem));
    margin-inline: auto;
  }

  .aod-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    color: var(--aod-blue-soft);
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    line-height: 1.4;
    text-transform: uppercase;
  }

  .aod-eyebrow::before {
    width: 1.75rem;
    height: 1px;
    background: var(--aod-accent);
    content: "";
  }

  .aod-section-title {
    margin: 0;
    color: var(--aod-navy);
    font-family: var(--aod-display);
    font-size: clamp(2rem, 3.8vw, 3.25rem);
    font-weight: 600;
    letter-spacing: -0.035em;
    line-height: 1.1;
    text-wrap: balance;
  }

  .aod-lead {
    max-width: 66ch;
    margin: 1rem 0 0;
    color: var(--aod-muted);
    font-size: clamp(1rem, 1.25vw, 1.125rem);
    line-height: 1.8;
  }

  .aod-button {
    display: inline-flex;
    min-height: 3rem;
    align-items: center;
    justify-content: center;
    gap: 0.65rem;
    padding: 0.8rem 1.25rem;
    border: 1px solid transparent;
    border-radius: var(--aod-radius);
    background: var(--aod-navy);
    color: #fff;
    font-weight: 700;
    text-decoration: none;
    transition:
      background-color 160ms ease,
      border-color 160ms ease,
      color 160ms ease,
      transform 160ms ease;
  }

  .aod-button:hover {
    transform: translateY(-2px);
    background: var(--aod-blue);
    color: #fff;
  }

  .aod-button--light {
    border-color: rgba(255, 255, 255, 0.42);
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
  }

  .aod-button--light:hover {
    border-color: var(--aod-accent);
    background: rgba(52, 146, 208, 0.12);
    color: #fff;
  }

  .page-loading {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    padding: 2rem;
    background: var(--aod-surface);
  }

  .page-loading__logo {
    width: min(14rem, 52vw);
    height: auto;
    animation: aod-loading-pulse 1.8s ease-in-out infinite;
  }

  .page-loading__text {
    margin: 0;
    color: var(--aod-muted);
    font-weight: 600;
  }

  @keyframes aod-loading-pulse {
    0%,
    100% {
      opacity: 0.68;
      transform: scale(0.97);
    }

    50% {
      opacity: 1;
      transform: scale(1.02);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }

    .page-loading__logo {
      animation: none;
    }
  }

  @media (max-width: 480px) {
    .aod-container {
      width: min(var(--aod-content-width), calc(100% - 2rem));
    }
  }
`;

export default GlobalStyle;
