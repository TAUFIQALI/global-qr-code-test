
import { Skeleton } from "@mui/material";

const DialerListSkeleton = ({ count = 1 }) => {
  return Array.from({ length: count }).map((_, index) => (
    <Skeleton key={index} variant='rectangular' style={{ marginTop: "8px" }} height={40} />
  ));
};

export default DialerListSkeleton;
