import React from 'react';
import { Backdrop, ButtonProps, CircularProgress } from '@mui/material';
import Button from '@mui/material/Button';

interface Props extends ButtonProps {
    variant?: 'contained' | 'text' | 'outlined';
    size?: 'large' | 'small' | 'medium';
    isLoading?: boolean;
    loadingText?: string;
    disabled?: boolean;
    children: React.ReactNode;
    startIcon?: JSX.Element;
}

const LoadingButton: React.FC<Props> = ({
  variant = 'contained',
  size = 'large',
  isLoading = false,
  loadingText = '',
  disabled = false,
  startIcon,
  children,
  ...rest
}) => {
  const handleOutSiteClick = () => {
    //  do nothing
  }

  return (
    <>
      <Button
        variant={variant}
        size={size}
        disabled={isLoading || disabled}
        startIcon={
          isLoading && startIcon ? (
            <CircularProgress size={16} color={'inherit'} />
          ) : isLoading ? (
            <CircularProgress size={16} color={'inherit'} />
          ) : (
            startIcon
          )
        }
        {...rest}
      >
        {isLoading && loadingText ? loadingText : children}
      </Button>

      <Backdrop
        sx={{ zIndex: theme => theme.zIndex.drawer + 1 }}
        open={isLoading}
        onClick={handleOutSiteClick}
        invisible={true}
      >
        {/*<CircularProgress color="inherit" />*/}
      </Backdrop>
    </>
  )
}

export default LoadingButton
