// import { gql } from '@apollo/client';

// export const GET_VOUCHER_BY_CODE = gql`
//   query GetPublicVoucherByCode($getVoucherByCodeArgs: GetVoucherByCodeArgs!) {
//     getPublicVoucherByCode(getVoucherByCodeArgs: $getVoucherByCodeArgs) {
//       data {
//         goal_setting
//         offer_details
//         status
//         title
//         uid
//         voucher_code
//         voucher_template_uid
//         voucher_type
//       }
//       message
//       success
//     }
//   }
// `;

// export const GET_CUSTOMER_FIELDS_BY_CAMPAIGN = gql`
//   query GetCustomFieldsByCampaign($getCustomFieldsArgs: GetCustomFieldsArgs!) {
//     getCustomFieldsByCampaign(getCustomFieldsArgs: $getCustomFieldsArgs) {
//       data {
//         help_text
//         is_required
//         order
//         status
//         tag
//         title
//         type
//         uid
//       }
//       message
//       pageInfo {
//         currentPage
//         perPage
//         total
//         totalPages
//       }
//       success
//     }
//   }
// `;

// export const GET_Public_CUSTOMER_FIELDS_BY_CAMPAIGN = gql`
//     query GetPublicCustomFieldsByCampaign($getCustomFieldsArgs: GetCustomFieldsArgs!) {
//         getPublicCustomFieldsByCampaign(getCustomFieldsArgs: $getCustomFieldsArgs) {
//             data {
//                 help_text
//                 is_required
//                 order
//                 status
//                 tag
//                 title
//                 type
//                 uid
//             }
//             pageInfo {
//                 currentPage
//                 perPage
//                 total
//                 totalPages
//             }
//             success
//         }
//     }
// `;
