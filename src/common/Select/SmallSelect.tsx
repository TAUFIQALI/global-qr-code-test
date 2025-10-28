import { Select, styled } from "@mui/material";

const SmallSelect = styled(Select)(() => ({
  "& .MuiSelect-select": {
    padding: "4px 12px",
  },
}));

export default SmallSelect;
