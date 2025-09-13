import styled, { css } from 'styled-components';
import { theme } from '../theme';
import { InputSize, InputVariant } from './Input.types';

const sizeStyles = {
  sm: css`
    height: 2rem;
    font-size: ${theme.fontSize.sm};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
  `,
  md: css`
    height: 2.5rem;
    font-size: ${theme.fontSize.md};
    padding: ${theme.spacing.sm} ${theme.spacing.md};
  `,
  lg: css`
    height: 3rem;
    font-size: ${theme.fontSize.lg};
    padding: ${theme.spacing.md} ${theme.spacing.lg};
  `,
};

const variantStyles = {
  default: css`
    border-color: ${theme.colors.border};
    
    &:focus {
      border-color: ${theme.colors.primary};
      box-shadow: 0 0 0 3px ${theme.colors.primary}20;
    }
    
    &:hover:not(:focus) {
      border-color: ${theme.colors.borderHover};
    }
  `,
  error: css`
    border-color: ${theme.colors.error};
    
    &:focus {
      border-color: ${theme.colors.error};
      box-shadow: 0 0 0 3px ${theme.colors.error}20;
    }
  `,
  success: css`
    border-color: ${theme.colors.success};
    
    &:focus {
      border-color: ${theme.colors.success};
      box-shadow: 0 0 0 3px ${theme.colors.success}20;
    }
  `,
};

export const InputContainer = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  
  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
    `}
`;

export const Label = styled.label`
  font-size: ${theme.fontSize.sm};
  font-weight: ${theme.fontWeight.medium};
  color: ${theme.colors.text};
`;

export const InputWrapper = styled.div<{ $hasLeftIcon?: boolean; $hasRightIcon?: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  
  ${({ $hasLeftIcon }) =>
    $hasLeftIcon &&
    css`
      svg:first-child {
        position: absolute;
        left: ${theme.spacing.md};
        z-index: 1;
        color: ${theme.colors.textLight};
        pointer-events: none;
      }
    `}
  
  ${({ $hasRightIcon }) =>
    $hasRightIcon &&
    css`
      svg:last-child {
        position: absolute;
        right: ${theme.spacing.md};
        z-index: 1;
        color: ${theme.colors.textLight};
        pointer-events: none;
      }
    `}
`;

export const StyledInput = styled.input<{
  $size: InputSize;
  $variant: InputVariant;
  $hasLeftIcon?: boolean;
  $hasRightIcon?: boolean;
}>`
  width: 100%;
  border: 1px solid;
  border-radius: ${theme.borderRadius.md};
  background-color: ${theme.colors.background};
  color: ${theme.colors.text};
  transition: all 0.2s ease-in-out;
  outline: none;
  
  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}
  
  ${({ $hasLeftIcon, $size }) =>
    $hasLeftIcon &&
    css`
      padding-left: ${$size === 'sm' ? '2rem' : $size === 'md' ? '2.5rem' : '3rem'};
    `}
  
  ${({ $hasRightIcon, $size }) =>
    $hasRightIcon &&
    css`
      padding-right: ${$size === 'sm' ? '2rem' : $size === 'md' ? '2.5rem' : '3rem'};
    `}
  
  &::placeholder {
    color: ${theme.colors.textLight};
  }
  
  &:disabled {
    background-color: ${theme.colors.backgroundLight};
    color: ${theme.colors.textLight};
    cursor: not-allowed;
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    ${({ $size }) =>
      $size === 'lg' &&
      css`
        ${sizeStyles.md}
      `}
  }
`;

export const HelperText = styled.span<{ $variant?: 'error' | 'success' | 'default' }>`
  font-size: ${theme.fontSize.xs};
  color: ${({ $variant }) =>
    $variant === 'error'
      ? theme.colors.error
      : $variant === 'success'
      ? theme.colors.success
      : theme.colors.textLight};
`;