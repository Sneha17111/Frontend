import styled, { css } from 'styled-components';
import { theme } from '../theme';
import { CardVariant } from './Card.types';

const variantStyles = {
  default: css`
    background-color: ${theme.colors.background};
    border: 1px solid ${theme.colors.border};
    box-shadow: ${theme.shadows.sm};
  `,
  outlined: css`
    background-color: ${theme.colors.background};
    border: 1px solid ${theme.colors.border};
    box-shadow: none;
  `,
  elevated: css`
    background-color: ${theme.colors.background};
    border: none;
    box-shadow: ${theme.shadows.lg};
  `,
};

const paddingStyles = {
  none: css`
    padding: 0;
  `,
  sm: css`
    padding: ${theme.spacing.md};
  `,
  md: css`
    padding: ${theme.spacing.lg};
  `,
  lg: css`
    padding: ${theme.spacing.xl};
  `,
};

export const StyledCard = styled.div<{
  $variant: CardVariant;
  $padding: 'none' | 'sm' | 'md' | 'lg';
  $hoverable?: boolean;
}>`
  border-radius: ${theme.borderRadius.lg};
  transition: all 0.2s ease-in-out;
  position: relative;
  
  ${({ $variant }) => variantStyles[$variant]}
  ${({ $padding }) => paddingStyles[$padding]}
  
  ${({ $hoverable }) =>
    $hoverable &&
    css`
      cursor: pointer;
      
      &:hover {
        box-shadow: ${theme.shadows.xl};
        transform: translateY(-2px);
        
        ${({ $variant }) =>
          $variant === 'outlined' &&
          css`
            border-color: ${theme.colors.borderHover};
          `}
      }
    `}
  
  @media (max-width: ${theme.breakpoints.sm}) {
    ${({ $padding }) =>
      $padding === 'lg' &&
      css`
        ${paddingStyles.md}
      `}
  }
`;

export const CardHeader = styled.div`
  padding-bottom: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border};
  margin-bottom: ${theme.spacing.md};
  
  &:last-child {
    margin-bottom: 0;
    border-bottom: none;
    padding-bottom: 0;
  }
`;

export const CardBody = styled.div`
  flex: 1;
`;

export const CardFooter = styled.div`
  padding-top: ${theme.spacing.md};
  border-top: 1px solid ${theme.colors.border};
  margin-top: ${theme.spacing.md};
  
  &:first-child {
    margin-top: 0;
    border-top: none;
    padding-top: 0;
  }
`;