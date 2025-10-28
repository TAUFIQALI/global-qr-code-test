import { styled, TextField, TextFieldProps } from '@mui/material';

const TextFieldStyled = styled(TextField)(() => ({
  '& legend': { display: 'none' },
  '& fieldset': { top: 0 },
}));

const InputWithLabel: React.FC<TextFieldProps> = props => {
  return (
    <TextFieldStyled
      InputLabelProps={{
        shrink: true,
        style: {
          position: 'relative',
          transform: 'unset',
          color: 'text.primary',
          fontSize: 14,
          top: -4
        }
      }}
      {...props}
    />
  )
}

export default InputWithLabel
