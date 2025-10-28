import React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { ModalProps } from '@mui/material';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';

import BasicModal from './BasicModal';
import LoadingButton from '../Button/LoadingButton';
import { useTranslation } from 'react-i18next';

type EditedModalProps = Omit<ModalProps, 'children'>;

interface DeleteModalProps extends EditedModalProps {
  title?: string;
  warningContent?: string;
  buttonText?: string;
  cancelButtonText?: string;
  onClose?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  onConfirm?: () => void;
  isLoading?: boolean;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  open = false,
  onClose,
  title = 'Are you sure, you want to delete this?',
  warningContent = 'This operation cannot be undone.',
  buttonText = 'Yes, Delete',
  cancelButtonText = 'Cancel',
  onConfirm,
  isLoading,
  ...props
}) => {
  const { t } = useTranslation();
  return (
    <BasicModal showCloseIcon={false} width={350} open={open} onClose={onClose} {...props}>
      <>
        <Stack direction={'column'} alignItems='center' spacing={1} pb={3} sx={{ textAlign: 'center', marginInline: 'auto' }}>
          <DeleteRoundedIcon sx={{ fontSize: '80px' }} color='error' />
          <Typography variant='h5'>{t('confirmDelete')}</Typography>
          <Typography variant='body2' color='text.tertiary'>
            {t('undoWarning')}
          </Typography>
        </Stack>
        <Divider sx={{ opacity: 0.5 }} />
        <Stack direction={'row'} alignItems={'center'} spacing={2} pt={3} pr={1} pb={1}>
          <Button variant={'outlined'} color={'inherit'} onClick={onClose} fullWidth>
            {t('cancel')}
          </Button>
          <LoadingButton isLoading={isLoading} size={'medium'} color={'error'} onClick={onConfirm} fullWidth>
            {t('deleteAction')}
          </LoadingButton>
        </Stack>
      </>
    </BasicModal>
  );
};

export default DeleteModal;
