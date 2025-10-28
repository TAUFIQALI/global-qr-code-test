import { Button, styled } from '@mui/material';

export const LightCoreButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.other.secondaryHover,
  '&.MuiButtonBase-root:focus': {
    backgroundColor: `${theme.palette.other.secondaryHover} !important`,
  },
  '&.MuiButton-textError': {
    backgroundColor: theme.palette.error.light,
    '&:focus': {
      backgroundColor: `${theme.palette.error.light} !important`,
    },
  },
}));
