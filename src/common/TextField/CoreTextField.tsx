import { styled, TextField } from "@mui/material";

interface CoreTextFiledProps {
  textAlign?: string;
}

const CoreTextField = styled(TextField)<CoreTextFiledProps>(({ theme, textAlign }) => ({
  "label + &": {
    marginTop: theme.spacing(3),
  },
  "& input": {
    height: "40px !important",
    padding: "0 14px !important",
    margin: "0 !important",
    border: "none !important",
    textAlign: textAlign || "left",
    "&.MuiInputBase-inputSizeSmall": {
      padding: "0 12px !important",
    },
    "&:focus": {
      border: "none !important",
      boxShadow: "none !important",
    },
  },
  "& .MuiInputBase-root": {
    "&.Mui-focused": {
      "& .MuiOutlinedInput-notchedOutline": {
        borderWidth: "2px",
      },
    },
  },
  "& .MuiFormHelperText-root": {
    marginLeft: 0,
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: theme.palette.other.outlinedBorderDarker,
  },
}));

export default CoreTextField;
