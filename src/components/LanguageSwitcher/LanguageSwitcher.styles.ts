import styled, { css } from "styled-components"

export const LanguageSwitcher = styled.div`
  min-width: 250px;
  position: relative;
`
const activeStyles = css`
  background: ${({ theme }) => theme.colors.background};
  border-color: #FFFFFF1A;
  border-top-color: #FFFFFF33;
  box-shadow: 0 10px 24px -6px #000000CC;
`
export const Icon = styled.div`
  width: 16px;
  aspect-ratio: 1/1;
  transition: .15s;
`
export const Trigger = styled.button<{ $active: boolean }>`
  width: 100%;
  padding: 4px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid transparent;
  border-radius: 8px;
  transition: .15s;
  
  &:hover, &:focus { ${activeStyles} }
  ${({ $active }) => $active && css`
    ${activeStyles}
    ${Icon} { transform: rotate(-90deg) }
  `}
`
export const Dropdown = styled.div<{ $active: boolean }>`
  margin-top: 8px;
  display: ${({ $active }) => $active ? 'block' : 'none'};
  border: 1px solid transparent;
  border-radius: 8px;
  overflow: hidden;

  ${({ $active }) => $active && activeStyles}
`
export const List = styled.ul`
  width: 100%;
  display: flex;
  flex-direction: column;
`
export const Item = styled.button<{ $active: boolean }>`
  width: 100%;
  padding: 8px 16px;
  background: ${({ theme, $active }) => $active ? theme.colors.surface : theme.colors.background};
  text-align: start;
  transition: .15s;
  cursor: pointer;

  &:hover, &:focus-visible { background: ${({ theme }) => theme.colors.accent} }
  &:active { background: ${({ theme }) => theme.colors.accentHover} }
`