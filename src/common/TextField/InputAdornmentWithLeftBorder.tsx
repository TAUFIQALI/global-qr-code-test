import {InputAdornment, styled} from "@mui/material";

export const InputAdornmentWithLeftBorder = styled(InputAdornment)(({theme})=>({
    paddingLeft: "8px",
    marginLeft: 0,
    borderLeft: `1px solid ${theme.palette.other.outlinedBorder}`,
    height: 40,
}))