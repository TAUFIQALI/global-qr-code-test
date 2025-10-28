import { Select, styled } from "@mui/material";

export const StyledSelect = styled(Select)(({ theme }) => ({
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: theme.palette.other.outlinedBorderDarker,
  },
}));
