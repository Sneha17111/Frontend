import styled, { css, keyframes } from 'styled-components';
import { theme } from '../theme';

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${fadeIn} 0.2s ease-out;
  padding: ${theme.spacing.md};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    align-items: flex-start;
    padding-top: ${theme.spacing.xl};
  }
`;

const sizeStyles = {
  sm: css`
    max-width: 400px;
  `,
  md: css`
    max-width: 500px;
  `,
  lg: css`
    max-width: 700px;
  `,
  xl: css`
    max-width: 900px;
  `,
};

export const ModalContent = styled.div<{ $size: 'sm' | 'md' | 'lg' | 'xl' }>`
  background: white;
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.xl};
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${slideIn} 0.2s ease-out;
  position: relative;
  
  ${({ $size }) => sizeStyles[$size]}
  
  @media (max-width: ${theme.breakpoints.sm}) {
    max-height: 80vh;
    margin: 0 ${theme.spacing.sm};
  }
`;

export const ModalHeader = styled.div`
  padding: ${theme.spacing.lg} ${theme.spacing.lg} ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const ModalTitle = styled.h2`
  margin: 0;
  font-size: ${theme.fontSize.xl};
  font-weight: ${theme.fontWeight.semibold};
  color: ${theme.colors.text};
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  padding: ${theme.spacing.sm};
  cursor: pointer;
  border-radius: ${theme.borderRadius.md};
  color: ${theme.colors.textLight};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease-in-out;
  
  &:hover {
    background-color: ${theme.colors.backgroundLight};
    color: ${theme.colors.text};
  }
  
  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;

export const ModalBody = styled.div`
  padding: ${theme.spacing.lg};
`;