import { createGlobalStyle, css } from "styled-components"

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    height: max-content;
    overflow-x: hidden;
    ${({ theme }) => css`
      background: linear-gradient(
        45deg,
        ${theme.colors.backgroundDark} 0%,
        ${theme.colors.background} 100%
      );
      color: ${theme.colors.text};
    `}
  }

  a {
    color: unset;
    text-decoration: none;
  }

  /* h1, h3, h5 {
    font-family: "Unbounded", sans-serif;
  }

  h1, h2 { font-weight: 600 }

  h1 { 
    font-size: 8rem;
    line-height: 8rem;
  }
  h3 { font-size: 4rem }
  h5 { font-size: 3rem } */

  p {
    font-family: "Golos Text", sans-serif;
    font-size: 2rem;
    font-weight: 200;
  }

  span {
    color: ${({ theme }) => theme.colors.accent }
  }

  img {
    height: 100%;
    display: block;
    user-select: none;
  }

  li {
    list-style: none;
  }

  button {
    background: transparent;
    border: none;
  }
`