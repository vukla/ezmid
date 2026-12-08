import { css } from "styled-components"

export const sectionBase = css`
  width: 100%;
  height: auto;
  padding: 48px 96px 144px;
  position: relative;
`
export const tabBase = css`
  width: 100%;
  height: max-content;
  position: relative;
  z-index: 3;
`
export const tabBackground = css`
  width: calc(100% + 144px);
  height: 115%;
  overflow: hidden;
  position: absolute;
  left: -144px; top: -15%;
  user-select: none;
  pointer-events: none;
  z-index: 1;
`