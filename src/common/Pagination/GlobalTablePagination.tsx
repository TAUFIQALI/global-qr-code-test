import React from 'react';
import TablePagination from '@mui/material/TablePagination';
import { Box } from '@mui/material';

interface PropsI {
  count?: number;
  page?: number;
  rowsPerPage?: number;
  rowsPerPageOptions?: number[];
  onChangePage?: (number: number) => void;
  onChangePerPage?: (perPage: number, number: number) => void;
}

const GlobalTablePagination = ({
  count = 10,
  page = 1,
  rowsPerPage = 10,
  rowsPerPageOptions = [10, 20, 30, 50, 100],
  onChangePage,
  onChangePerPage,
  ...rest
}: PropsI) => {
  const handleChangePage = (_event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
    if (onChangePage) onChangePage(newPage + 1);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const perPage = parseInt(event.target.value, 10);
    if (onChangePerPage) onChangePerPage(perPage, 1);
  };

  return (
    <Box sx={{ width: 'max-content', margin: '0 auto' }}>
      <TablePagination
        component={'div'}
        count={count}
        page={page - 1}
        onPageChange={handleChangePage}
        rowsPerPageOptions={rowsPerPageOptions}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        {...rest}
      />
    </Box>
  );
};

export default GlobalTablePagination;
