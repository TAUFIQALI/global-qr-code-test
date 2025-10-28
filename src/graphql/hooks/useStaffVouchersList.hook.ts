// import { useQuery } from '@apollo/client';
// import { GET_STAFF_VOUCHER_COUNT, GET_STAFF_VOUCHERS } from '../queries/stuffPortal.queries';
// import { staffVoucherVar } from '../state/staffPortal.state';

// interface UseVoucherListResult {
//   data?: any;
//   loading: boolean;
//   error?: any;
// }

// export const useStaffVouchersList = (currentPage: number, perPage: number, searchKey?: string): UseVoucherListResult => {
//   const { data, loading, error } = useQuery(GET_STAFF_VOUCHERS, {
//     fetchPolicy: 'no-cache',
//     variables: {
//       getStaffVouchersArgs: {
//         currentPage: currentPage,
//         perPage: perPage,
//         searchKey: searchKey,
//         needTotal: true,
//       },
//     },

//     onCompleted: (data) => {
//       staffVoucherVar(data.getStaffVouchers.data);
//     },
//   });

//   return { data, loading, error };
// };

// export const useStaffVoucherCount = (fromDate: string | null, toDate: string | null): UseVoucherListResult => {
//   const { data, loading, error } = useQuery(GET_STAFF_VOUCHER_COUNT, {
//     fetchPolicy: 'no-cache',
//     variables: {
//       getStaffVoucherCountArgs: {
//         fromDate: fromDate,
//         toDate: toDate
//       }
//     }
//   });

//   return { data, loading, error };
// };
