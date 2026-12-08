import styled from "styled-components"

export const Header = styled.header`
  width: 100%;
  padding: 24px 96px;
  display: flex;
  position: absolute;
  top: 0; left: 0;
`
export const Logo = styled.a`
  width: max-content;
  font-family: "Tektur", sans-serif;
  font-size: 4rem;
  font-weight: 600;
  transition: .15s;

  &:hover {
    span { color: ${({ theme }) => theme.colors.accentHover} }
  }
`
export const List = styled.ul`
  display: flex;
  gap: ${({ theme }) => theme.fixedSpacing.xl};
  list-style: none;
`
export const Item = styled.li`
  border-bottom: 1px solid transparent;
  color: ${({ theme }) => theme.colors.textMuted};

  &:hover { color: ${({ theme }) => theme.colors.text} }
`
export const Switcher = styled.div`
  margin-left: auto;
`