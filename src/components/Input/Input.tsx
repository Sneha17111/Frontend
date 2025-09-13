import React, { forwardRef } from 'react';
import { InputProps } from './Input.types';
import {
  InputContainer,
  Label,
  InputWrapper,
  StyledInput,
  HelperText,
} from './Input.styled';

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      success,
      size = 'md',
      variant: propVariant,
      leftIcon,
      rightIcon,
      fullWidth = false,
      helperText,
      id,
      ...props
    },
    ref
  ) => {
    const variant = error ? 'error' : success ? 'success' : propVariant || 'default';
    const displayHelperText = error || success || helperText;
    const helperVariant = error ? 'error' : success ? 'success' : 'default';
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <InputContainer $fullWidth={fullWidth}>
        {label && <Label htmlFor={inputId}>{label}</Label>}
        <InputWrapper $hasLeftIcon={!!leftIcon} $hasRightIcon={!!rightIcon}>
          {leftIcon}
          <StyledInput
            ref={ref}
            id={inputId}
            $size={size}
            $variant={variant}
            $hasLeftIcon={!!leftIcon}
            $hasRightIcon={!!rightIcon}
            {...props}
          />
          {rightIcon}
        </InputWrapper>
        {displayHelperText && (
          <HelperText $variant={helperVariant}>
            {error || success || helperText}
          </HelperText>
        )}
      </InputContainer>
    );
  }
);

Input.displayName = 'Input';