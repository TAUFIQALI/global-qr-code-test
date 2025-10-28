// import { gql } from '@apollo/client';

// export const GET_STAFF_VOUCHERS = gql`
//   query GetStaffVouchers($getStaffVouchersArgs: GetStaffVouchersArgs!) {
//     getStaffVouchers(getStaffVouchersArgs: $getStaffVouchersArgs) {
//       data {
//         uid
//         activated_at
//         campaign_title
//         code
//         customer_email
//         customer_name
//         customer_phone
//         expired_at
//         redeemed_at
//         redeemed_by
//         status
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

// // export const GET_VOUCHER_LIST_STAFF = gql`
// //   query GetVouchers($getVouchersArgs: GetVouchersArgs!) {
// //     getVouchers(getVouchersArgs: $getVouchersArgs) {
// //       data {
// //         activated_at
// //         code
// //         expired_at
// //         redeemed_at
// //         redeemed_by
// //         status
// //       }
// //       message
// //       pageInfo {
// //         currentPage
// //         perPage
// //         total
// //         totalPages
// //       }
// //       success
// //     }
// //   }
// // `;

// export const GET_STAFF_VOUCHER_BY_CODE = gql`
//   query GetStaffVoucherByCode($getVoucherByCodeArgs: GetStaffVoucherByCodeArgs!) {
//     getStaffVoucherByCode(getVoucherByCodeArgs: $getVoucherByCodeArgs) {
//       data {
//         brand_color
//         business_name
//         campaign_status
//         campaign_uid
//         card_holder_email
//         card_holder_name
//         card_holder_phone
//         contact_email
//         contact_phone
//         discount_amount
//         discount_type
//         goal_setting
//         logo_url
//         maximum_discount
//         min_spend
//         offer_details
//         title
//         uid
//         voucher_code
//         voucher_status
//         voucher_template_uid
//         voucher_type
//         specific_items
//         expired_at
//       }
//       message
//       success
//     }
//   }
// `;
// export const GET_STAFF_VOUCHER_COUNT = gql`
//   query GetStaffVoucherCountData($getStaffVoucherCountArgs: GetStaffVoucherCountArgs!) {
//     getStaffVoucherCountData(getStaffVoucherCountArgs: $getStaffVoucherCountArgs) {
//       success
//       message
//       data {
//         total_redeemed
//         total_processed
//         total_expired
//         total_active
//       }
//     }
//   }
// `;

// export const GET_PEAK_TIMES_DATA = gql`
//   query GetStaffRedemptionPeakTimesData($getStaffVoucherCountArgs: GetStaffVoucherCountArgs!) {
//     getStaffRedemptionPeakTimesData(getStaffVoucherCountArgs: $getStaffVoucherCountArgs) {
//       count
//       hour
//     }
//   }
// `;

// export const GET_STAFF_REDEMPTION_STATS_DATA = gql`
//   query GetStaffRedemptionStatsData($getStaffVoucherCountArgs: GetStaffVoucherCountArgs!) {
//     getStaffRedemptionStatsData(getStaffVoucherCountArgs: $getStaffVoucherCountArgs) {
//       data {
//         expired_percentage
//         redeemed_percentage
//         active_percentage
//       }
//       message
//       success
//     }
//   }
// `;
// export const GET_VOUCHER_CAMPAIGN_LIST = gql`
//   query GetVoucherCampaignList($getVoucherCampaignsArgs: GetVoucherCampaignsArgs!) {
//     getVoucherCampaignList(getVoucherCampaignsArgs: $getVoucherCampaignsArgs) {
//       data {
//         title
//         uid
//       }
//       message
//       success
//     }
//   }
// `;
// export const GET_CUSTOM_FIELD_DATA = gql`
// query GetVoucherCampaign($getVoucherCampaignArgs: GetVoucherCampaignArgs!) {
//   getVoucherCampaign(getVoucherCampaignArgs: $getVoucherCampaignArgs) {
//     data {
//       custom_fields {
//         help_text
//         is_required
//         order
//         status
//         tag
//         title
//         type
//         uid
//       }
//     }
//     message
//     success
//   }
// }
// `;

