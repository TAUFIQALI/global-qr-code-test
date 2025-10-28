import { alpha, Components, darken, outlinedInputClasses, PaletteOptions } from '@mui/material';
import { TypographyOptions } from '@mui/material/styles/createTypography';
import { grey } from '@mui/material/colors';
import { CheckboxCheckedIcon, CheckboxUncheckedIcon, IndeterminateIcon } from '../../common/Icons/CheckboxIcons.tsx';
// import { themeProperties } from '../../common/GlobalWrapper/ThemeWrapper';

export const themeProperties = {
  primaryColor: '#E40123',
  secondaryColor: '#F9DB4A',
  errorColor: '#EC131F',
  warningColor: '#F9991E',
  infoColor: '#7C68FD',
  // successColor: '#0FDBBA',
  successColor: '#00804B',
};

// const primaryColor = '#ED7549';
// const secondaryColor = '#F9DB4A';
// const errorColor = '#EC131F';
// const warningColor = '#F9991E';
// const infoColor = '#7C68FD';
// const successColor = '#008951';
const primaryColor = themeProperties.primaryColor;
const secondaryColor = themeProperties.secondaryColor;
const errorColor = themeProperties.errorColor;
const warningColor = themeProperties.warningColor;
const infoColor = themeProperties.infoColor;
const successColor = themeProperties.successColor;
const opacityFocus = 0.22;
const opacityHover = 0.06;

const propertyInObj = <T extends object>(color: string | number, obj?: T): string => {
  const key = color as keyof T;
  if (obj) {
    return color in obj ? String(obj[key]) : '';
  }
  return '';
};

const fontConstant = ['inter', 'sans-serif'].join(',');
export const typographyProperties: TypographyOptions = {
  htmlFontSize: 16,
  fontFamily: fontConstant,
  fontSize: 14,
  fontWeightLight: 300,
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightBold: 700,
  h1: {
    fontFamily: fontConstant,
    fontWeight: 900,
    fontSize: '96px',
    lineHeight: '112px',
    letterSpacing: '-1.5px',
  },
  h2: {
    fontFamily: fontConstant,
    fontWeight: 900,
    fontSize: '60px',
    lineHeight: '72px',
    letterSpacing: '-0.5px',
  },
  h3: {
    fontFamily: fontConstant,
    fontWeight: 900,
    fontSize: '48px',
    lineHeight: '56.02px',
    letterSpacing: '-1.5px',
  },
  h4: {
    fontFamily: fontConstant,
    fontWeight: 600,
    fontSize: '30px',
    lineHeight: '40px',
    letterSpacing: '-1.5px',
  },
  h5: {
    fontFamily: fontConstant,
    fontWeight: 700,
    fontSize: '24px',
    lineHeight: '30px',
    letterSpacing: '-0.75px',
  },
  h6: {
    fontFamily: fontConstant,
    fontWeight: 700,
    fontSize: '20px',
    lineHeight: '24px',
    letterSpacing: '-0.5px',
  },
  subtitle1: {
    fontFamily: fontConstant,
    fontWeight: 600,
    fontSize: '16px',
    lineHeight: '22px',
    letterSpacing: '-0.3px',
  },
  subtitle2: {
    fontFamily: fontConstant,
    fontWeight: 600,
    fontSize: '15px',
    lineHeight: '18px',
    letterSpacing: '-0.35px',
  },
  body1: {
    fontFamily: fontConstant,
    fontWeight: 400,
    fontSize: '15px',
    lineHeight: '24px',
    letterSpacing: '-0.3px',
  },
  body2: {
    fontFamily: fontConstant,
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '22px',
    letterSpacing: '-0.2px',
  },
  button: {
    fontFamily: fontConstant,
    fontWeight: 600,
    fontSize: '13px',
    lineHeight: '20px',
    letterSpacing: '-0.25px',
  },
  caption: {
    fontFamily: fontConstant,
    fontWeight: 500,
    fontSize: '12px',
    lineHeight: '16px',
    letterSpacing: '-0.15px',
  },
  overline: {
    fontFamily: fontConstant,
    fontWeight: 600,
    fontSize: '10px',
    lineHeight: '12px',
    letterSpacing: '1.25px',
    textTransform: 'uppercase',
  },
};

export const lightModePalette: PaletteOptions = {
  mode: 'light',
  common: {
    black: '#000000',
    white: '#FFFFFF',
  },
  background: {
    paper: '#FFFFFF',
    default: '#F9FAFB',
  },
  text: {
    primary: '#0E0C0C',
    secondary: '#7E7777',
    tertiary: '#A19B9B',
  },
  primary: {
    main: primaryColor,
    dark: darken(primaryColor, opacityFocus),
    light: alpha(primaryColor, opacityHover),
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: secondaryColor,
    dark: darken(secondaryColor, opacityFocus),
    light: alpha(secondaryColor, opacityHover),
    contrastText: '#FFFFFF',
  },
  error: {
    main: errorColor,
    dark: darken(errorColor, opacityFocus),
    light: alpha(errorColor, opacityHover),
    contrastText: '#FFFFFF',
  },
  warning: {
    main: warningColor,
    dark: darken(warningColor, opacityFocus),
    light: alpha(warningColor, opacityHover),
    contrastText: '#FFFFFF',
  },
  info: {
    main: infoColor,
    dark: darken(infoColor, opacityFocus),
    light: alpha(infoColor, opacityHover),
    contrastText: '#FFFFFF',
  },
  success: {
    main: successColor,
    dark: darken(successColor, opacityFocus),
    light: alpha(successColor, opacityHover),
    contrastText: '#FFFFFF',
  },
  inheritWhite: {
    main: '#ffffff',
  },
  divider: '#1D29391A',
  other: {
    outlinedEnabledBorder: '#292B2D',
    outlinedBorderDarker: 'rgba(148, 157, 178, 0.24)',
    dividerTwo: '#292B2D0F',
    darkSecondary: '#F4C044',
    lightSecondary: '#F4C04440',
  },
};

export const myBreakpoints = {
  values: {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536,
    xxl: 1780,
    tablet: 768,
  },
};

export const ElementProps: Components = {
  MuiButton: {
    defaultProps: {
      variant: 'contained',
      disableElevation: true,
    },
    variants: [
      {
        props: { variant: 'tonal' },
        style: {},
      },
      {
        props: { variant: 'noPadding' },
        style: {
          padding: 0,
        },
      },
    ],
    styleOverrides: {
      root: {
        minWidth: 'max-content',
        borderRadius: '8px',
        textTransform: 'capitalize',
        fontWeight: 600,
      },
      sizeMedium: {
        fontSize: 13,
        lineHeight: '20px',
        letterSpacing: '-0.25px',
        padding: '8px 12px',
      },
      sizeSmall: {
        fontSize: 12,
        lineHeight: '16px',
        letterSpacing: '-0.2px',
        padding: '4px 8px',
      },
      text: {
        boxShadow: 'none',
      },
      outlinedInherit: {
        borderColor: grey[100],
      },
      outlinedInheritWhite: {
        backgroundColor: lightModePalette.text?.primary,
        borderColor: propertyInObj('main', lightModePalette.inheritWhite),
        '&:hover': {
          backgroundColor: lightModePalette.text?.primary,
        },
      },
      tonalPrimary: {
        background: propertyInObj('light', lightModePalette.primary),
        color: propertyInObj('main', lightModePalette.primary),
        '&:hover': {
          backgroundColor: alpha(propertyInObj('main', lightModePalette.primary), opacityHover),
        },
      },
      tonalSecondary: {
        background: propertyInObj('light', lightModePalette.secondary),
        color: propertyInObj('main', lightModePalette.secondary),
        '&:hover': {
          backgroundColor: alpha(propertyInObj('main', lightModePalette.secondary), opacityHover),
        },
      },
      tonalError: {
        background: propertyInObj('light', lightModePalette.error),
        color: propertyInObj('main', lightModePalette.error),
        '&:hover': {
          backgroundColor: alpha(propertyInObj('main', lightModePalette.error), opacityHover),
        },
      },
      tonalWarning: {
        background: propertyInObj('light', lightModePalette.warning),
        color: propertyInObj('main', lightModePalette.warning),
        '&:hover': {
          backgroundColor: alpha(propertyInObj('main', lightModePalette.warning), opacityHover),
        },
      },
      tonalInfo: {
        background: propertyInObj('light', lightModePalette.info),
        color: propertyInObj('main', lightModePalette.info),
        '&:hover': {
          backgroundColor: alpha(propertyInObj('main', lightModePalette.info), opacityHover),
        },
      },
      tonalSuccess: {
        background: propertyInObj('light', lightModePalette.success),
        color: propertyInObj('main', lightModePalette.success),
        '&:hover': {
          backgroundColor: alpha(propertyInObj('main', lightModePalette.success), opacityHover),
        },
      },
      tonalInherit: {
        backgroundColor: alpha(propertyInObj('primary', lightModePalette.text), opacityHover),
        color: lightModePalette.text?.primary,
        '&:hover': {
          backgroundColor: alpha(propertyInObj('primary', lightModePalette.text), opacityHover),
        },
      },
    },
  },
  MuiChip: {
    variants: [
      {
        props: { size: 'xSmall' },
        style: {
          height: 22,
          fontSize: 11,
          lineHeight: 2,
          '& .MuiChip-icon': {
            fontSize: 14,
          },
          '& .MuiChip-deleteIcon': {
            fontSize: 14,
          },
          '& .MuiChip-label': {
            paddingInline: 8,
          },
        },
      },
    ],
  },
  MuiInputAdornment: {
    styleOverrides: {
      sizeSmall: {
        positionStart: {
          marginRight: '-2px',
        },
      },
      positionStart: {
        marginRight: '-4px',
        '& svg': { margin: '8px -4px 8px 8px' },
        '& p': {
          fontSize: 14,
          height: 'unset',
          borderRight: `1px solid ${propertyInObj('outlinedEnabledBorder', lightModePalette.other)}`,
          padding: '8px 10px',
        },
        '&.MuiInputAdornment-sizeSmall': {
          '& p': { padding: '6px 10px' },
        },
      },
      positionEnd: {
        marginLeft: 0,
        '& svg': { margin: '8px 8px 8px -8px' },
        '& p': {
          fontSize: 14,
          height: 'unset',
          borderLeft: `1px solid ${propertyInObj('outlinedEnabledBorder', lightModePalette.other)}`,
          padding: '8px 10px',
        },
        '&.MuiInputAdornment-sizeSmall': {
          '& p': { padding: '6px 10px' },
        },
      },
    },
  },
  MuiInputLabel: {
    defaultProps: {
      shrink: true,
      disableAnimation: true,
      size: 'small',
    },
    styleOverrides: {
      root: {
        position: 'relative',
        transform: 'unset',
        ...typographyProperties.body1,
        fontWeight: 700,
        color: lightModePalette.text?.primary,
        '&.Mui-error': {
          '&.Mui-focused': {
            color: propertyInObj('main', lightModePalette.error),
          },
        },
      },
      sizeSmall: {
        fontSize: '14px',
      },
    },
  },
  MuiTextField: {
    defaultProps: {
      hiddenLabel: true,
    },
    styleOverrides: {
      root: {
        borderRadius: '10px',
        '& label.Mui-focused': {
          color: lightModePalette.text?.secondary,
        },
        input: {
          padding: '10px 12px',
        },
      },
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        color: propertyInObj('primary', lightModePalette.text),
        borderColor: grey[200],
        backgroundColor: grey[100],
        borderRadius: '8px',
        [`&:hover .${outlinedInputClasses.notchedOutline}`]: {
          borderColor: grey[300],
        },
        [`&.Mui-focused .${outlinedInputClasses.notchedOutline}`]: {
          borderWidth: 1.5,
          borderColor: propertyInObj('primary', lightModePalette.text),
        },
        '& legend': {
          display: 'none',
        },
        '&.Mui-error': {
          backgroundColor: alpha(propertyInObj('main', lightModePalette.error), 0.05),
          input: {
            color: propertyInObj('main', lightModePalette.error),
          },
          [`&:hover .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: propertyInObj('main', lightModePalette.error),
          },
          [`&.Mui-focused .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: propertyInObj('main', lightModePalette.error),
          },
        },
      },
      input: {
        fontSize: '14px',
        fontWeight: 400,
        lineHeight: '20px',
        letterSpacing: '-0.25px',
        padding: '10px 12px',
      },
      inputMultiline: {
        padding: 0,
      },
      notchedOutline: {
        top: 0,
        borderWidth: 1.5,
        borderColor: grey[200],
      },
      adornedStart: {
        paddingLeft: 0,
      },
      adornedEnd: {
        paddingRight: 0,
      },
      multiline: {
        padding: '10px 12px',
        [`&.${outlinedInputClasses.sizeSmall}`]: {
          padding: '8px 12px',
        },
      },
      sizeSmall: {
        input: {
          padding: '8px 12px',
        },
      },
    },
  },
  MuiPaper: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        borderRadius: '12px',
      },
    },
  },
  MuiTableCell: {
    styleOverrides: {
      head: {
        fontWeight: 700,
        padding: '8px 12px',
        backgroundColor: '#fff',
        color: lightModePalette.text?.tertiary,
        fontSize: '12px',
        borderColor: grey[200],
        textTransform: 'capitalize',
      },
      root: {
        padding: '8px 12px',
        borderColor: grey[100],
      },
    },
  },
  MuiTab: {
    styleOverrides: {
      root: {
        textTransform: 'capitalize',
      },
    },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: {
        borderRadius: 12,
      },
    },
  },
  MuiListItemIcon: {
    styleOverrides: {
      root: {
        minWidth: 'unset',
        marginRight: 16,
      },
    },
  },
  MuiStepButton: {
    styleOverrides: {
      root: {
        padding: 8,
        margin: 0,
      },
    },
  },
  MuiFormHelperText: {
    styleOverrides: {
      root: {
        margin: '2px 8px 0 0',
        fontSize: '12px',
      },
    },
  },
  MuiPopover: {
    styleOverrides: {
      paper: {
        borderRadius: '8px',
        boxShadow: `0px 20px 31px 3px #0E0C0C1A`,
        border: `1px solid #0E0C0C0D`,
      },
    },
  },
  MuiCheckbox: {
    defaultProps: {
      color: 'primary',
      icon: <CheckboxUncheckedIcon />,
      checkedIcon: <CheckboxCheckedIcon />,
      indeterminateIcon: <IndeterminateIcon />,
    },
    variants: [
      {
        props: { size: 'large' },
        style: {
          svg: {
            width: '28px',
            height: '28px',
          },
        },
      },
      {
        props: { size: 'medium' },
        style: {
          svg: {
            width: '24px',
            height: '24px',
          },
        },
      },
      {
        props: { size: 'small' },
        style: {
          svg: {
            width: '16px',
            height: '16px',
          },
        },
      },
    ],
    styleOverrides: {
      root: {
        '& .MuiSvgIcon-fontSizeLarge': {
          fontSize: '28px',
        },
        '&.Mui-disabled': {
          '& svg path': {
            fill: propertyInObj('disabled', lightModePalette.action),
          },
        },
      },
      colorPrimary: {
        '&.Mui-checked': {
          '& svg path': {
            fill: propertyInObj('main', lightModePalette.primary),
          },
        },
      },
      colorSecondary: {
        '&.Mui-checked': {
          '& svg path': {
            fill: propertyInObj('main', lightModePalette.secondary),
          },
        },
      },
      colorError: {
        '&.Mui-checked': {
          '& svg path': {
            fill: propertyInObj('main', lightModePalette.error),
          },
        },
      },
      colorInfo: {
        '&.Mui-checked': {
          '& svg path': {
            fill: propertyInObj('main', lightModePalette.info),
          },
        },
      },
      colorWarning: {
        '&.Mui-checked': {
          '& svg path': {
            fill: propertyInObj('main', lightModePalette.warning),
          },
        },
      },
      colorSuccess: {
        '&.Mui-checked': {
          '& svg path': {
            fill: propertyInObj('main', lightModePalette.success),
          },
        },
      },
    },
  },
};
