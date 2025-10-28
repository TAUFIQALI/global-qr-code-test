// import { gql } from '@apollo/client';

// export const DeleteStaffVoucher = gql`
//   mutation Mutation($deleteStaffVoucherData: DeleteStaffVoucherInput!) {
//     deleteStaffVoucher(deleteStaffVoucherData: $deleteStaffVoucherData) {
//       message
//       success
//       uid
//     }
//   }
// `;

// export const UpdateVoucherDataByStaff = gql`
//   mutation Mutation($updateVoucherDataByStaff: UpdateVoucherByStaffInput!) {
//     updateVoucherByStaff(updateVoucherDataByStaff: $updateVoucherDataByStaff) {
//       data {
//         activated_at
//         amount
//         code
//         expired_at
//         item
//         redeemed_at
//         redeemed_by
//         status
//         uid
//       }
//       message
//       success
//     }
//   }
// `;

// export const CreateCustomerVoucherByStaff = gql`
//     mutation CreateCustomerVoucherByStaff($createCustomerVoucherByStaffData: CreateCustomerVoucherByStaffInput!) {
//         createCustomerVoucherByStaff(createCustomerVoucherByStaffData: $createCustomerVoucherByStaffData) {
//             data {
//                 brand_color
//                 business_name
//                 campaign_status
//                 campaign_uid
//                 card_holder_email
//                 card_holder_name
//                 card_holder_phone
//                 contact_email
//                 contact_phone
//                 discount_amount
//                 discount_type
//                 goal_setting
//                 logo_url
//                 maximum_discount
//                 min_spend
//                 offer_details
//                 title
//                 voucher_code
//                 voucher_status
//                 voucher_template_uid
//                 voucher_type
//             }
//             success
//         }
//     }
// `;
