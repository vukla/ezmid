import styled, { css } from "styled-components"
import { tabBase } from "@/styles/sharedStyles"
import { Text } from "@/components/Text/Text"

export const Spells = styled.div`
  ${tabBase}
`
export const Media = styled.div`
  width: max-content;
  position: relative;
`
export const VideoWrapper = styled.div`
  width: calc(100% - 36px);
`
export const Video = styled.video`
  aspect-ratio: 2 / 1;
  object-fit: cover;
`
export const List = styled.ul`
  width: max-content;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.fixedSpacing.l};
  position: absolute;
  right: 0%; top: 50%;
  transform: translateX(50%) translateY(-50%);
`
export const Item = styled.li`
  width: 72px;
  aspect-ratio: 1 / 1;
  cursor: pointer;
`

export const Description = styled.div`
  width: 100%;
  display: flex;

  ${({ theme }) => css`
    margin-top: ${theme.fixedSpacing.l};
    gap: ${theme.fixedSpacing.l};
  `}
`
export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`
export const Icon = styled.img`
  width: 96px;
  aspect-ratio: 1 / 1;
`
export const Quote = styled(Text)`
  margin-top: 8px;
`