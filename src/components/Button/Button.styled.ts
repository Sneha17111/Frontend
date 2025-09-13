import styled, { css } from 'styled-components';
import { theme } from '../theme';
import { ButtonVariant, ButtonSize } from './Button.types';

const variantStyles = {
  primary: css`
    background-color: ${theme.colors.primary};
    color: white;
    border: 1px solid ${theme.colors.primary};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.primaryHover};
      border-color: ${theme.colors.primaryHover};
    }
    
    &:active:not(:disabled) {
      background-color: ${theme.colors.primaryActive};
      border-color: ${theme.colors.primaryActive};
    }
  `,
  secondary: css`
    background-color: ${theme.colors.secondary};
    color: white;
    border: 1px solid ${theme.colors.secondary};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.secondaryHover};
      border-color: ${theme.colors.secondaryHover};
    }
  `,
  outline: css`
    background-color: transparent;
    color: ${theme.colors.primary};
    border: 1px solid ${theme.colors.border};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.backgroundLight};
      border-color: ${theme.colors.primary};
    }
  `,
  ghost: css`
    background-color: transparent;
    color: ${theme.colors.text};
    border: 1px solid transparent;
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.backgroundLight};
    }
  `,
  danger: css`
    background-color: ${theme.colors.error};
    color: white;
    border: 1px solid ${theme.colors.error};
    
    &:hover:not(:disabled) {
      background-color: #dc2626;
      border-color: #dc2626;
    }
  `,
};

const sizeStyles = {
  sm: css`
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    font-size: ${theme.fontSize.sm};
    height: 2rem;
  `,
  md: css`
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    font-size: ${theme.fontSize.md};
    height: 2.5rem;
  `,
  lg: css`
    padding: ${theme.spacing.lg} ${theme.spacing.xl};
    font-size: ${theme.fontSize.lg};
    height: 3rem;
  `,
};

export const StyledButton = styled.button<{
  $variant: ButtonVariant;
  $size: ButtonSize;
  $fullWidth?: boolean;
  $loading?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.sm};
  border-radius: ${theme.borderRadius.md};
  font-weight: ${theme.fontWeight.medium};
  transition: all 0.2s ease-in-out;
  cursor: pointer;
  outline: none;
  position: relative;
  white-space: nowrap;
  text-decoration: none;
  
  ${({ $variant }) => variantStyles[$variant]}
  ${({ $size }) => sizeStyles[$size]}
  
  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
    `}
  
  ${({ $loading }) =>
    $loading &&
    css`
      opacity: 0.7;
      cursor: not-allowed;
    `}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    ${({ $size }) =>
      $size === 'lg' &&
      css`
        ${sizeStyles.md}
      `}
  }
`;

export const LoadingSpinner = styled.div`
  width: 1rem;
  height: 1rem;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;