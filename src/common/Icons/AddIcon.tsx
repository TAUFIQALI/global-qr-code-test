import React from 'react';
import { SvgIcon, SvgIconProps } from '@mui/material';

const AddIcon: React.FC<SvgIconProps> = (props) => {
    return (
        <SvgIcon {...props}>
            <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M12.0002 5.94995C12.6906 5.94995 13.2502 6.5096 13.2502 7.19995L13.2502 10.75H16.8002C17.4906 10.75 18.0502 11.3096 18.0502 12C18.0502 12.6903 17.4906 13.25 16.8002 13.25H13.2502L13.2502 16.8C13.2502 17.4903 12.6906 18.05 12.0002 18.05C11.3098 18.05 10.7502 17.4903 10.7502 16.8L10.7502 13.25H7.2002C6.50984 13.25 5.9502 12.6903 5.9502 12C5.9502 11.3096 6.50984 10.75 7.2002 10.75L10.7502 10.75V7.19995C10.7502 6.5096 11.3098 5.94995 12.0002 5.94995Z'
            />
        </SvgIcon>
    );
};
export default AddIcon;
