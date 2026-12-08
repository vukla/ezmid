import styled from "styled-components"
import { tabBase } from "../../../../../styles/sharedStyles"
import { Text } from "@/components/Text/Text"

export const Stats = styled.div`
  ${tabBase}
  z-index: unset;
`
export const Wrapper = styled.div`
  width: 100%;
  height: 800px;
`
export const Video = styled.video`
  position: absolute;
  top: -20%;
  right: 0%;
  z-index: 2;
`
export const TextWrapper = styled.div`
  width: max-content;
  height: 100%;
  text-align: right;
  position: absolute;
  top: 0; right: 0;
  z-index: 3;
`
export const Title = styled(Text)`
  margin-bottom: ${({ theme }) => theme.fixedSpacing.l};
`
export const List = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: end;
  gap: ${({ theme }) => theme.fixedSpacing.xs};
`
export const Item = styled.li`
  width: max-content;
  display: flex;
  flex-direction: column;
  align-items: end;
  padding: ${({ theme }) => theme.fixedSpacing.xs};
`
export const Value = styled.div`
  display: flex;
  justify-content: end;
  gap: ${({ theme }) => theme.fixedSpacing.s};
`
export const Icon = styled.img`
  margin: auto 0;
`