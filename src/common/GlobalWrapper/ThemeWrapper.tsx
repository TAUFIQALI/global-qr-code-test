import React, { useMemo } from 'react';
import { createTheme, ThemeProvider } from '@mui/material';
import {
    ElementProps,
    lightModePalette,
    myBreakpoints,
    typographyProperties,
} from '../../helpers/constant/themeConstant.tsx';

interface Props {
  children: React.ReactNode;
}

const ThemeWrapper: React.FC<Props> = ({ children }) => {
  const theme = useMemo(
    () =>
      createTheme({
        palette: lightModePalette,
        typography: typographyProperties,
        breakpoints: myBreakpoints,
        components: ElementProps,
      }),
    []
  );

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default ThemeWrapper;
