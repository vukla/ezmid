import { createGlobalStyle, css } from "styled-components"

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    scrollbar-gutter: stable;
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
    
    &:has(dialog[open]) {
      overflow: hidden;
    }
  }

  dialog { 
    margin: auto;
    border: 0;
    padding: 0;
    background: transparent;

    &:active, &:focus {
      outline: none;
    }

    &::backdrop {
      background: #09090b98;
      backdrop-filter: blur(5px);
    }
  }

  a {
    color: unset;
    text-decoration: none;
    display: inline-flex;
  }

  span {
    color: ${({ theme }) => theme.colors.accent };
    transition: .15s;
  }

  img {
    height: 100%;
    display: block;
    user-select: none;
  }

  svg {
    width: 100%;
    height: 100%;

    path {
      fill: ${({ theme }) => theme.colors.text}
    }
  }

  li {
    list-style: none;
  }

  button {
    background: transparent;
    border: none;
    outline: none;
    color: ${({ theme }) => theme.colors.text};
    cursor: pointer;
  }

  input {
    outline: none;
  }
`