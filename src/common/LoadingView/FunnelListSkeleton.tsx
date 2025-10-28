
import { Skeleton } from "@mui/material";

const FunnelListSkeleton = ({ count = 1 }) => {
  return (
    <>
      <Skeleton variant='rectangular' height={58} />
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} variant='rectangular' sx={{ mt: 1 }} height={55} />
      ))}
    </>
  );
};

export default FunnelListSkeleton;
