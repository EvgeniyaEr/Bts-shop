import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');

  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    background:
      radial-gradient(circle at top, rgba(241, 24, 64, 0.12), transparent 22%),
      radial-gradient(circle at 85% 10%, rgba(255, 255, 255, 0.9), transparent 20%),
      linear-gradient(180deg, #fffdfa 0%, #f7f3ef 48%, #efe6de 100%);
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.body};
    min-width: 320px;
    letter-spacing: 0.01em;
  }

  body::before {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    background:
      linear-gradient(90deg, rgba(29, 32, 38, 0.03) 1px, transparent 1px),
      linear-gradient(rgba(29, 32, 38, 0.03) 1px, transparent 1px);
    background-size: 96px 96px;
    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.28), transparent);
  }

  body::after {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    background:
      radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.55), transparent 24%),
      radial-gradient(circle at 75% 65%, rgba(241, 24, 64, 0.08), transparent 20%);
    mix-blend-mode: multiply;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
  }

  img {
    display: block;
    max-width: 100%;
  }
`;
