import { Skeleton } from '@mui/material';

interface Props {
  count?: number;
}

const FolderListSkeleton = ({ count = 1 }: Props) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} variant='rectangular' sx={{ mb: 0.5, borderRadius: 1 }} height={38} />
      ))}
    </>
  );
};

export default FolderListSkeleton;
