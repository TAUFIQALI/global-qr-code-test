import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Skeleton,
  styled
} from '@mui/material'

const StyledTable = styled(Table)(({ theme }) => ({
  minWidth: 750,
  border: `1px solid ${theme.palette.other.outlinedBorder}`,
  borderBottom: 'none',
  '& .MuiTableRow-root': {
    '& .MuiTableCell-root': {
      borderBottom: `1px solid ${theme.palette.other.outlinedBorder}`
    }
  }
}))

const TableSkeletonColumn = ({ ...rest }) => {
  return (
    <TableCell {...rest}>
      <Skeleton variant='text' style={{ width: '100px', height: '20px' }} />
    </TableCell>
  )
}

const TableLoaderSkeleton = ({ columns = 6, numberOfRows = 10 }) => {
  return (
    <TableContainer>
      <StyledTable>
        <TableBody>
          {Array.from({ length: numberOfRows }).map((_, i) => (
            <TableRow key={i}>
              {Array.from({ length: columns }).map((_, index) => (
                <TableSkeletonColumn
                  key={index}
                  sx={
                    index + 1 === columns
                      ? { display: 'flex', justifyContent: 'center' }
                      : {}
                  }
                />
              ))}
            </TableRow>
          ))}
        </TableBody>
      </StyledTable>
    </TableContainer>
  )
}
export default TableLoaderSkeleton
