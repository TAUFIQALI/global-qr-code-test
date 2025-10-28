import React from 'react';
import { SvgIcon, SvgIconProps } from '@mui/material';

const CheckIcon: React.FC<SvgIconProps> = (props) => {
  return (
    <SvgIcon {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M22 12C22 17.5 17.5 22 12 22C6.5 22 2 17.5 2 12C2 6.5 6.5 2 12 2C17.5 2 22 6.5 22 12ZM17.1331 10.0547C17.6217 9.56695 17.6224 8.7755 17.1347 8.28691C16.6469 7.79832 15.8555 7.79763 15.3669 8.28535L10.5808 13.063L8.63388 11.1161C8.14573 10.628 7.35427 10.628 6.86612 11.1161C6.37796 11.6043 6.37796 12.3957 6.86612 12.8839L9.69612 15.7139C10.184 16.2017 10.9748 16.2021 11.4631 15.7147L17.1331 10.0547Z'
      />
    </SvgIcon>
  );
};
export default CheckIcon;
