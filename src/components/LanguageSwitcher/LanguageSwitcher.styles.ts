import styled from "styled-components"

export const LanguageSwitcher = styled.div`
  width: max-content;
  padding: 4px 8px;
  border: 2px solid transparent;
  border-radius: 16px;
  position: relative;
  transition: .15s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
  }
`
export const Trigger = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;

`
export const Selected = styled.h5`
  font-size: 2rem;
`
export const Icon = styled.div`
  width: 24px;
  height: 24px;

  svg {
    width: 100%;
    height: 100%;
  }
`
export const Dropdown = styled.div<{ $isOpen: boolean }>`
  display: ${({ $isOpen }) => $isOpen ? 'block' : 'none'};
`
export const List = styled.ul``
export const Item = styled.li``
export const Flag = styled.div``
export const Language = styled.p``