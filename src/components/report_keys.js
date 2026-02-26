// import condition_keys from './condition_keys';
import { useState } from "react";
import TableJS from "./table";
import { useEffect } from "react";
var report_keys_local = {
  table_data: {
    datalist: [
      {
        data: {
          row1_col1: {
            type: "object",
            style: "header1",
            module: "Accounts",
            field: "Loan_Product_Type",
          },
        },
      },
      {
        data: {
          row2_col1: {
            type: "text",
            style: "header3",
            value: "Branch Details",
          },
        },
      },
      {
        data: {
          row3_col1: {
            type: "text",
            style: "text1_b w20",
            value: "Branch Code",
          },
          row3_col2: {
            type: "object",
            style: "text1 w30",
            module: "Accounts",
            field: "Pincode2.name",
          },
          row3_col3: {
            type: "text",
            style: "text1_b w20",
            value: "Branch Name",
          },
          row3_col4: {
            type: "object",
            style: "text1 w30",
            module: "Accounts",
            field: "Branch_Name",
          },
        },
      },
      {
        data: {
          row4_col1: {
            type: "text",
            style: "text1_b",
            value: "Region",
          },
          row4_col2: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Region",
          },
          row4_col3: { type: "text", style: "text1_b", value: "Zone" },
          row4_col4: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Zone",
          },
        },
      },
      {
        data: {
          row5_col1: {
            type: "text",
            style: "header3",
            value: "Case Details",
          },
        },
      },
      {
        data: {
          row6_col1: {
            type: "text",
            style: "text1_b",
            value: "Loan Application No",
          },
          row6_col2: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Loan_Application_No",
          },
          row6_col3: {
            type: "text",
            style: "text1_b",
            value: "Facility Type",
          },
          row6_col4: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Facility_Type",
          },
        },
      },
      {
        data: {
          row7_col1: {
            type: "text",
            style: "text1_b",
            value: "Loan Type",
          },
          row7_col2: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Loan_Product_Type",
          },
          row7_col3: {
            type: "text",
            style: "text1_b",
            value: "Product Program",
          },
          row7_col4: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Product_Program",
          },
        },
      },
      {
        data: {
          row8_col1: {
            type: "text",
            style: "text1_b",
            value: "Customer Type",
          },
          row8_col2: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Customer_Type",
          },
          row8_col3: {
            type: "text",
            style: "text1_b",
            value: "Exposure Type",
          },
          row8_col4: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Exposure_Type",
          },
        },
      },
      {
        data: {
          row9_col1: {
            type: "text",
            style: "text1_b",
            value: "Sanctioned Loan Amount(in Rs.)",
          },
          row9_col2: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Sanctioned_Loan_Amount",
          },
          row9_col3: {
            type: "text",
            style: "text1_b",
            value: "Eligible Loan Amount",
          },
          row9_col4: {
            type: "object",
            style: "text1",
            module: "Overall_Eligibility",
            field: "Eligible_Loan_Amount",
          },
        },
      },
      {
        data: {
          row10_col1: {
            type: "text",
            style: "text1_b",
            value: "Max Eligible Loan Amount",
          },
          row10_col2: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Max_capping_Loan_amount",
          },
          row10_col3: {
            type: "text",
            style: "text1_b",
            value: "Sanctioned Tenor",
          },
          row10_col4: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Sanctioned_Tenure",
          },
        },
      },
      {
        data: {
          row11_col1: {
            type: "text",
            style: "text1_b",
            value: "Sanctioned ROI",
          },
          row11_col2: {
            type: "object",
            style: "text1",
            module: "Overall_Eligibility",
            field: "Sanctioned_ROI",
          },
          row11_col3: {
            type: "text",
            style: "text1_b",
            value: "Requested ROI",
          },
          row11_col4: {
            type: "object",
            style: "text1",
            module: "Overall_Eligibility",
            field: "Requested_ROI",
          },
        },
      },
      {
        data: {
          row12_col1: {
            type: "text",
            style: "text1_b",
            value: "EMI (in Rs.)",
          },
          row12_col2: {
            type: "object",
            style: "text1",
            module: "Overall_Eligibility",
            field: "Sanctioned_EMI",
          },
          row12_col3: {
            type: "text",
            style: "text1_b",
            value: "Loan Purpose Verified",
          },
          row12_col4: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Loan_Purpose",
          },
        },
      },
      {
        data: {
          row13_col1: {
            type: "text",
            style: "text1_b",
            value: "Life insurance Sum Assured Credit",
          },
          row13_col2: {
            type: "object",
            style: "text1",
            module: "Overall_Eligibility",
            field: "Sum_Assured_Credit",
          },
          row13_col3: {
            type: "text",
            style: "text1_b",
            value: "Life Insurance Premium Credit",
          },
          row13_col4: {
            type: "object",
            style: "text1",
            module: "Overall_Eligibility",
            field: "Premium",
          },
        },
      },
      {
        data: {
          row12_col1: {
            type: "text",
            style: "text1_b",
            value: "Chola MS Sum Assured Credit",
          },
          row12_col2: {
            type: "object",
            style: "text1",
            module: "Overall_Eligibility",
            field: "Accident_Cover_Sum_Assured_Credit",
          },
          row12_col3: {
            type: "text",
            style: "text1_b",
            value: "Chola MS Premium Credit",
          },
          row12_col4: {
            type: "object",
            style: "text1",
            module: "Overall_Eligibility",
            field: "Additional_Premium",
          },
        },
      },
      {
        data: {
          row14_col1: {
            type: "text",
            style: "text1_b",
            value: "Type of Sourcing",
          },
          row14_col2: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Source_Type",
          },
          row14_col3: {
            type: "text",
            style: "text1_b",
            value: "DSA/DST Name",
          },
          row14_col4: [
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "DSA_DST_Name",
              condition: "c74_",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "Created_By",
              condition: "c71_",
            },
            { type: "text", style: "text1", value: "" },
          ],
        },
      },
      {
        data: {
          row15_col1: {
            type: "text",
            style: "text1_b",
            value: "DSA/DST Phone no",
          },
          row15_col2: [
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "DSA_DST_Mobile",
              condition: "c75_",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "Agent_Mobile_No",
              condition: "c71_",
            },
            { type: "text", style: "text1", value: "" },
          ],
          row15_col3: {
            type: "text",
            style: "text1_b",
            value: "DSA/DST Mail id",
          },
          row15_col4: [
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "DSA_DST_Email_ID",
              condition: "c76_",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "Created_By.email",
              condition: "c71_",
            },
            { type: "text", style: "text1", value: "" },
          ],
        },
      },
      {
        data: {
          row16_col1: {
            type: "text",
            style: "text1_b",
            value: "COE Name",
          },
          row16_col2: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "COE_User",
          },
          row16_col3: {
            type: "text",
            style: "text1_b",
            value: "COE Submit Date & Time",
          },
          row16_col4: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "COE_Approved_Rejected_Date_and_time",
          },
        },
      },
      {
        data: {
          row18_col1: {
            type: "text",
            style: "text1_b",
            value: "Credit Manager Name",
          },
          row18_col2: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "BCOM_User",
          },
          row18_col3: {
            type: "text",
            style: "text1_b",
            value: "Credit Manager Submit Date & Time",
          },
          row18_col4: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "BCOM_Approved_Rejected_Date_and_time",
          },
        },
      },
      {
        data: {
          row17_col1: {
            type: "text",
            style: "text1_b",
            value: "Approved by",
          },
          row17_col2: [
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "COE_User",
              condition: "r_coe",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "BCOM_User",
              condition: "r_bcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "ACOM_User",
              condition: "r_acom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "RCOM_User",
              condition: "r_rcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "ZCOM_User",
              condition: "r_zcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "NCM_User",
              condition: "r_ncm",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "CH_User",
              condition: "r_ch",
            },
          ],
          row17_col3: {
            type: "text",
            style: "text1_b",
            value: "Approved Date & Time",
          },
          row17_col4: [
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "COE_Approved_Rejected_Date_and_time",
              condition: "r_coe",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "BCOM_Approved_Rejected_Date_and_time",
              condition: "r_bcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "ACOM_Approved_Rejected_Date_and_time",
              condition: "r_acom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "RCOM_Approved_Rejected_Date_and_time",
              condition: "r_rcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "ZCOM_Approved_Rejected_Date_and_time",
              condition: "r_zcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "NCM_Approved_Rejected_Date_and_time1",
              condition: "r_ncm",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "CH_Approved_Rejected_Date_and_time",
              condition: "r_ch",
            },
          ],
        },
      },
      {
        data: {
          row19_col1: {
            type: "text",
            style: "text1_b",
            value: "Repayment & Disbursement Bank Name",
          },
          row19_col2: [
            {
              type: "subform",
              style: "text1",
              module: "Accounts.Bank_Details.Basic_details",
              field: "Bank_Name",
              subform: { type: "locate_row", condition: "sf3_" },
              condition: "c67_",
            },
            {
              type: "object",
              style: "text1",
              module: "Contacts.Borrower.Bank_Details",
              field: "Bank_Name",
            },
          ],
          row19_col3: {
            type: "text",
            style: "text1_b",
            value: "Repayment & Disbursement Bank Account No.",
          },
          row19_col4: [
            {
              type: "subform",
              style: "text1",
              module: "Accounts.Bank_Details.Basic_details",
              field: "A_C_No",
              subform: {
                name: "Basic_details",
                type: "locate_row",
                condition: "sf3_",
              },
              condition: "c67_",
            },
            {
              type: "object",
              style: "text1",
              module: "Contacts.Borrower.Bank_Details",
              field: "Account_Number",
            },
          ],
        },
      },
      {
        condition: "c3_",
        data: {
          row20_col1: {
            type: "text",
            style: "text1_b",
            value: "PSL (for MSME)",
          },
          row20_col2: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "Priority_Sector_Lending_for_MSME",
          },
          row20_col3: {
            type: "text",
            style: "text1_b",
            value: "UDYAM Registered ?",
          },
          row20_col4: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "UDYAM_Registered",
          },
        },
      },
      {
        condition: "c3_",
        data: {
          row21_col1: {
            type: "text",
            style: "text1_b",
            value: "Type of Enterprise",
          },
          row21_col2: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "Type_of_Enterprise",
          },
          row21_col3: {
            type: "text",
            style: "text1_b",
            value: "LEI Registered?",
          },
          row21_col4: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "Lead_Source",
          },
        },
      },
      {
        data: {
          row22_col1: {
            type: "text",
            style: "text1_b",
            value: "Risk Segment",
          },
          row22_col2: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "Risk_Segment",
          },

          row21_col3: {
            type: "text",
            style: "text1_b",
            value: "Major Activity",
          },
          row21_col4: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "Activity",
          },
        },
      },
      {
        data: {
          row23_col1: {
            type: "text",
            style: "text1_b",
            value: "Risk Categorisation Validity",
          },
          row23_col2: {
            type: "text",
            style: "text1",
            value: "Not Available",
          },

          row22_col3: {
            type: "text",
            style: "text1_b",
            value: "KYC Risk Categorisation",
          },
          row22_col4: {
            type: "object",
            style: "text1",
            module: "Accounts",
            field: "KYC_Risk_Categorization",
          },
        },
      },
      {
        condition: "c94_",
        data: {
          row30_col1: {
            type: "text",
            style: "header3",
            value: "LEI Details",
          },
        },
      },
      {
        condition: "c94_",
        data: {
          row1_col1: {
            type: "text",
            style: "text1_b",
            value: "LEI Registration Number",
          },
          row1_col2: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "Department",
          },
          row2_col3: {
            type: "text",
            style: "text1_b",
            value: "LEI Status",
          },
          row2_col4: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "Assistant",
          },
        },
      },
      {
        condition: "c94_",
        data: {
          row3_col1: {
            type: "text",
            style: "text1_b",
            value: "LEI expiry date",
          },
          row3_col2: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "LEI_Next_Renewal_Date",
          },
          row4_col3: {
            type: "text",
            style: "text1_b",
            value: "",
          },
          row4_col4: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "",
          },
        },
      },
      {
        condition: "c93_",
        data: {
          row30_col1: {
            type: "text",
            style: "header3",
            value: "Udyam Details",
          },
        },
      },
      {
        condition: "c93_",
        data: {
          row1_col1: {
            type: "text",
            style: "text1_b",
            value: "UDYAM Registration Number",
          },
          row1_col2: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "UDYAM_Registration_Number",
          },
          row2_col3: {
            type: "text",
            style: "text1_b",
            value: "Name of Enterprise as per UDYAM",
          },
          row2_col4: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "Name_of_Enterprise_as_per_UDYAM",
          },
        },
      },
      {
        condition: "c93_",
        data: {
          row1_col1: {
            type: "text",
            style: "text1_b",
            value: "Business address as per UDYAM",
          },
          row1_col2: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "Business_address_as_per_UDYAM",
          },
          row2_col3: {
            type: "text",
            style: "text1_b",
            value: "",
          },
          row2_col4: {
            type: "object",
            style: "text1",
            module: "Contacts.Borrower",
            field: "",
          },
        },
      },
      {
        data: {
          row24_col1: {
            type: "text",
            style: "header3",
            value: "Deal Structure",
          },
        },
      },
      {
        data: {
          row25_col1: {
            type: "text",
            style: "text1_b",
            value: "Type of Borrower's",
          },
          row25_col2: { type: "text", style: "text1_b", value: "Name" },
        },
      },
      {
        list_data: {
          repeat_criteria: { length: "key", module: "Contacts" },
          datalist: [
            {
              data: {
                row23_col1: {
                  type: "key",
                  style: "text1",
                  module: "Contacts",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Full_Name",
                },
              },
            },
          ],
        },
      },
      {
        list_data: {
          repeat_criteria: { length: "key", module: "Contacts" },
          datalist: [
            {
              data: {
                row1_col1: {
                  type: "key",
                  style: "header2",
                  module: "Contacts",
                },
              },
            },
            {
              condition:
                "(((c1_ && (SAL || SENP)) || c2_) || (c3_ && ((c14_ && Sole) || c15_ || c16_)))",
              data: {
                row1_col1: {
                  type: "text",
                  style: "header3",
                  value: "Cibil Score",
                },
              },
            },
            {
              condition: "((c1_ && (SAL || SENP)) || c2_)",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Consumer Cibil Score",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.CIBIL_Details",
                  field: "CIBIL_Score_Recent",
                },
              },
            },
            {
              condition: "(c3_ && ((c14_ && Sole) || c15_ || c16_))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Borrower Commercial Cibil Rank",
                },
                row23_col2: {
                  type: "text",
                  style: "text1",
                  module: "Contacts.CIBIL_Details",
                  value: "Not Available",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Consumer Cibil Score",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.CIBIL_Details",
                  field: "CIBIL_Score_Recent",
                },
              },
            },
            {
              data: {
                row1_col1: {
                  type: "text",
                  style: "header3",
                  value: "Live Photo",
                },
              },
            },
            {
              condition: "(c14_ && (c1_ || c2_))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Borrower Name",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Applicant_Name",
                },
                row23_col3: {
                  type: "image",
                  style: "text1",
                  span: 2,
                  module: "Contacts.Image_Capture",
                  field: "Image_Upload",
                },
              },
            },
            {
              condition: "c15_",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Co-Borrower Name",
                },
                row23_col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Name_of_the_KeyPerson_Authorised_Individual",
                    condition: "(!individual)",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Co_Applicant_Name",
                  },
                ],
                row23_col3: {
                  type: "image",
                  style: "text1",
                  span: 2,
                  module: "Contacts.Image_Capture",
                  field: "Image_Upload",
                },
              },
            },
            {
              condition: "c16_",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Guarantor Name",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Guarantor_Name",
                },
                row23_col3: {
                  type: "image",
                  style: "text1",
                  span: 2,
                  module: "Contacts.Image_Capture",
                  field: "Image_Upload",
                },
              },
            },
            {
              condition: "(c14_ && c3_)",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Key Person Name",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Name_of_the_Key_Person_Authorised_Individual",
                },
                row23_col3: {
                  type: "image",
                  style: "text1",
                  span: 2,
                  module: "Contacts.Image_Capture",
                  field: "Image_Upload",
                },
              },
            },
            {
              condition:
                "((c14_ && ((c1_ && (SAL || SENP)) || c2_ || Sole)) || ((c15_|| c16_) && individual))",
              data: {
                row1_col1: {
                  type: "text",
                  style: "header3",
                  value: "Personal & Residential Details",
                },
              },
            },
            {
              condition: "((c15_|| c16_) && individual)",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Relationship with Borrower",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Relationship_with_Primary_applicant",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Financial/Non Financial",
                },
                row23_col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Financial",
                    condition: "c45_",
                  },
                  { type: "text", style: "text1", value: "Non Financial" },
                ],
              },
            },
            {
              condition:
                "((c14_ && ((c1_ && (SAL || SENP)) || c2_ || Sole)) || ((c15_|| c16_) && individual))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Age",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Age",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Login Consent (OTP)",
                },
                row23_col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified Successfully",
                    condition: "(c12_||ca12_)",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Not Verified",
                    condition: "(c13_||ca13_)",
                  },
                ],
              },
            },
            {
              condition:
                "((c14_ && ((c1_ && (SAL || SENP)) || c2_ || Sole)) || ((c15_|| c16_) && individual))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Communication Address",
                },
                row23_col2: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Communication_Address",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "KYC Address",
                },
                row23_col4: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Kyc_Address",
                },
              },
            },
            {
              condition:
                "((c14_ && ((c1_ && (SAL || SENP)) || c2_ || Sole)) || ((c15_|| c16_) && individual))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Communication Residence Status",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Is_Communication_address_is_Rented_or_Owned",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "KYC Address Status",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Is_KYC_address_is_Rented_or_Owned",
                },
              },
            },
            {
              condition:
                "((c14_ && ((c1_ && (SAL || SENP)) || c2_ || Sole)) || ((c15_|| c16_) && individual))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Contact details",
                },
                row23_col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Accounts",
                    field: "Phone",
                    condition: "c14_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Mobile_No",
                    condition: "(c15_||c16_)",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Email ID",
                },
                row23_col4: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Primary_Applicant_Email",
                    condition: "c14_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Personal_Email_ID",
                    condition:
                      "((c2_ || c1_) || ((c15_|| c16_) && individual))",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Key_Person_Email_ID",
                    condition: "c3_",
                  },
                ],
              },
            },
            {
              condition:
                "((c1_ && SENP) || (c3_ && (c14_ || ((c15_||c16_) && (Sole || !individual)))))",
              data: {
                row1_col1: {
                  type: "text",
                  style: "header3",
                  value: "Business Details",
                },
              },
            },
            {
              condition:
                "((c1_ && SENP) || (c3_ && (c14_ || ((c15_||c16_) && (Sole || !individual)))))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Entity Name",
                },
                row23_col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Name_of_Business",
                    condition: "SENP",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Entity_Name",
                    condition: "c14_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Co_Applicant_Entity_Name",
                    condition: "c15_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Guarantor_Entity_Name",
                    condition: "c16_",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Constitution Type",
                },
                row23_col4: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Entity_Type",
                    condition: "SENP",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Constitution_Type",
                    condition: "c14_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Co_Applicant_Constitution_Type",
                    condition: "c15_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Guarantor_Constitution_Type",
                    condition: "c16_",
                  },
                ],
              },
            },
            {
              condition:
                "((c1_ && SENP) || (c3_ && (c14_ || ((c15_||c16_) && (Sole || !individual)))))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Nature of Business",
                },
                row23_col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Nature_of_business",
                    condition: "SENP",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Nature_of_Business",
                    condition: "c14_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Entity_Nature_of_Business",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Industry",
                },
                row23_col4: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Industry",
                    condition: "SENP",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Entity_Industry_Type",
                  },
                ],
              },
            },
            {
              condition:
                "((c1_ && SENP) || (c3_ && (c14_ || ((c15_||c16_) && (Sole || !individual)))))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Years in Business",
                },
                row23_col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Business_Vintage",
                    condition: "SENP",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Business_Vintage",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Is business GST registered?",
                },
                row23_col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c66_",
                  },
                  { type: "text", style: "text1", value: "No" },
                ],
              },
            },
            {
              condition:
                "((c1_ && SENP) || (c3_ && (c14_ || ((c15_||c16_) && (Sole || !individual)))))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Amber Industry",
                },
                row23_col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c8_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No",
                    condition: "c9_",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Contact details",
                },
                row23_col4: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Landline_STD_Code,Landline_Number",
                    delimiter: "-",
                    condition: "(SENP && c68_)",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: {
                      list: {
                        1: {
                          field: "Landline_Std_Code2,Landline_Number1",
                          delimiter: "-",
                        },
                        2: { field: "Key_Person_Mobile_Number" },
                      },
                      delimiter: ",",
                    },
                  },
                ],
              },
            },
            {
              condition:
                "((c1_ && SENP) || (c3_ && (c14_ || ((c15_||c16_) && (Sole || !individual)))))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Business Address",
                },
                row23_col2: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Primary_Business_Address",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Business Address status",
                },
                row23_col4: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Is_Business_Address_Rented_or_Owned1",
                    condition: "SENP",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Is_Business_Address_is_Owned_or_Rented",
                  },
                ],
              },
            },
            {
              condition:
                "((c1_ && SENP) || (c3_ && (c14_ || ((c15_||c16_) && (Sole || !individual)))))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Business proof considered",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Entity_proof",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Business Proof Validation",
                },
                row23_col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c70_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
              },
            },
            {
              condition: "(c3_ && c14_ && !Sole)",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Login Consent (OTP)",
                },
                row23_col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified Successfully",
                    condition: "(c12_||ca12_)",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Not Verified",
                    condition: "(c13_||ca13_)",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Email ID",
                },
                row23_col4: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Primary_Applicant_Email",
                    condition: "c14_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Personal_Email_ID",
                    condition:
                      "((c2_ || c1_) || (c3_ && (Sole || individual)))",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Key_Person_Email_ID",
                    condition: "c3_",
                  },
                ],
              },
            },
            {
              condition: "((c14_ && c2_) || ((c15_||c16_) && SEP))",
              data: {
                row1_col1: {
                  type: "text",
                  style: "header3",
                  value: "Professional Details",
                },
              },
            },
            {
              condition: "((c14_ && c2_) || ((c15_||c16_) && SEP))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Name of Business",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Name_of_Business",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Type of profession",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Type_of_Profession",
                },
              },
            },
            {
              condition: "((c14_ && c2_) || ((c15_||c16_) && SEP))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Membership Number/MCI Registration Number",
                },
                row23_col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Registration_Number",
                    condition: "c82_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "ICSI_membership_number",
                    condition: "c83_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "CA_membership_number",
                    condition: "c84_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "ICWAI_membership_number",
                    condition: "c85_",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Year of Registration (doctor)",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Year_of_Registration1",
                },
              },
            },
            {
              condition: "((c14_ && c2_) || ((c15_||c16_) && SEP))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Type of Course (for doctor)",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Type_of_Course",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Professional Verification Status",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Professional_Verification_Yes_No",
                },
              },
            },
            {
              condition: "((c14_ && c2_) || ((c15_||c16_) && SEP))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Business Address",
                },
                row23_col2: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Professional_Address",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Business Address status",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Is_Business_Address_Rented_or_Owned1",
                },
              },
            },
            {
              condition: "(SAL || individual_without_sole)",
              data: {
                row1_col1: {
                  type: "text",
                  style: "header3",
                  value: "Employment Details",
                },
              },
            },
            {
              condition: "(SAL || individual_without_sole)",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Employer Name",
                },
                row23_col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Employer_name",
                    condition: "c80_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Employer_s_Name",
                    condition: "gov",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Company Category",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Company_Category",
                },
              },
            },
            {
              condition: "(SAL || individual_without_sole)",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Company Categorization",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Category",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Designation",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Designation",
                },
              },
            },
            {
              condition: "(SAL || individual_without_sole)",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Office Address",
                },
                row23_col2: [
                  {
                    type: "object",
                    style: "text1 Note",
                    module: "Contacts.Employment_Details",
                    field: "Primary_Business_Address",
                    field: {
                      list: {
                        1: { field: "House_Flat_Shop_Unit_No" },
                        2: { field: "Business_Address1" },
                        3: { field: "Business_Address2" },
                        4: { field: "Landmark" },
                        5: { field: "Area_of_locality" },
                        6: { field: "District" },
                        7: { field: "State" },
                        8: { field: "Country" },
                        9: { field: "Pincode_lookup" },
                      },
                      delimiter: ", ",
                    },
                    condition: "(SENP && !FINANCIAL)",
                  },
                  {
                    type: "object",
                    style: "text1 Note",
                    module: "Contacts",
                    field: "Office_Address",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Official Email ID",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Official_Email_ID",
                },
              },
            },
            {
              condition: "(SAL || individual_without_sole)",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Months in Current Job",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Months_in_Current_Job",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Total experience (in years)",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Total_years_of_experience",
                },
              },
            },
            {
              condition: "(SAL || individual_without_sole)",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Mode of Salary",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Mode_of_Salary",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Net Monthly Salary (in Rs.)",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Monthly_Salary",
                },
              },
            },
            {
              condition: "(SAL || individual_without_sole)",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "EPFO Verification Status",
                },
                row23_col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c17_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Not Verified",
                    condition: "c18_",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Official Email id Verification Status",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Email_verification_status",
                },
              },
            },
            {
              condition:
                "((c14_ && (c1_ || (c2_ && SEP) || c3_)) || (c15_ && c45_))",
              data: {
                row1_col1: {
                  type: "text",
                  style: "header3",
                  value: "Loan Amount Assessment",
                },
              },
            },
            {
              condition:
                "(((c14_ && c3_) || (c15_ && FINANCIAL)) && (re_FSA ||re_GST))",
              data: {
                row23_col1: [
                  {
                    type: "object",
                    style: "text1_b",
                    module: "Overall_Eligibility",
                    field: {
                      list: {
                        1: { value: "Last Year Turnover (" },
                        2: { field: "Product_Program" },
                        3: { value: ")" },
                      },
                      delimiter: "",
                    },
                    condition: "c73_",
                  },
                  {
                    type: "text",
                    style: "text1_b",
                    value: "Last Year Turnover",
                  },
                ],
                row23_col2: [
                  {
                    type: "subform",
                    style: "text1",
                    module: "Contacts.Bank_Details.GSTIN_Data",
                    field: "Turnover_CY_in_Lakhs",
                    subform: { type: "locate_add", condition: "sf7_" },
                    condition: "c19_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Financial_Analysis",
                    field: "Annual_Turnover_CY",
                    condition: "c20_",
                  },
                ],
                row23_col3: [
                  {
                    type: "object",
                    style: "text1_b",
                    module: "Overall_Eligibility",
                    field: {
                      list: {
                        1: { value: "Previous Year Turnover (" },
                        2: { field: "Product_Program" },
                        3: { value: ")" },
                      },
                      delimiter: "",
                    },
                    condition: "c73_",
                  },
                  {
                    type: "text",
                    style: "text1_b",
                    value: "Previous Year Turnover",
                  },
                ],
                row23_col4: [
                  {
                    type: "subform",
                    style: "text1",
                    module: "Contacts.Bank_Details.GSTIN_Data",
                    field: "Turnover_PY_in_Lakhs",
                    subform: { type: "locate_add", condition: "sf7_" },
                    condition: "c19_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Financial_Analysis",
                    field: "Previous_year_Turnover_PY",
                    condition: "c22_",
                  },
                ],
              },
            },
            {
              condition:
                "((c14_ && ((c1_ && SENP) || (c2_ && re_ABB) || (c3_ &&(re_ABB || re_BTO || re_NonMetro || re_CashFlow)))) || (c15_ && FINANCIAL && (re_ABB || re_BTO || re_NonMetro || re_CashFlow || SENP)))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Monthly ABB",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Overall_Eligibility",
                  field: "Monthly_ABB",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "ABB Multiplier for loan",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Overall_Eligibility",
                  field: "ABB_multiplier_for_loan",
                },
              },
            },
            {
              // condition:
              //   "((c14_ && ((c1_ && SENP) || (c2_ && re_ABB) || (c3_ &&(re_ABB || re_BTO || re_NonMetro || re_CashFlow)))) || (c15_ && FINANCIAL && (re_ABB || re_BTO || re_NonMetro || re_CashFlow || SENP)))",
              data: {
                row24_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Gross Receipts CY",
                },
                row24_col2: {
                  type: "subform",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Gross_Receipts_Program",
                  subform: {
                    name: "Gross_Receipts",
                    type: "locate_row",
                    // condition: "sf1_",
                    index_based: true,
                    index: 0,
                  },
                },
                row24_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Gross Receipts PY",
                },
                row24_col4: {
                  type: "subform",
                  style: "text1",
                  module: "Contacts.Employment_Details",
                  field: "Gross_Receipts_Program",
                  subform: {
                    name: "Gross_Receipts",
                    type: "locate_row",
                    // condition: "sf1_",
                    index_based: true,
                    index: 1,
                  },
                },
              },
            },
            {
              condition:
                "(((c14_ && c3_) || (c15_ && FINANCIAL)) && (re_GST || re_BTO))",
              data: {
                row23_col1: [
                  {
                    type: "object",
                    style: "text1_b",
                    module: "Overall_Eligibility",
                    field: {
                      list: {
                        1: { value: "Industry Margin % (" },
                        2: { field: "Product_Program" },
                        3: { value: ")" },
                      },
                      delimiter: "",
                    },
                    condition: "c73_",
                  },
                  {
                    type: "text",
                    style: "text1_b",
                    value: "Industry Margin %",
                  },
                ],
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Overall_Eligibility",
                  field: "Margin",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "",
                },
                row23_col4: {
                  type: "text",
                  style: "text1_b",
                  value: "",
                },
              },
            },
            {
              condition: "((c14_ && c3_) || (c15_ && FINANCIAL && c3_))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "BTO% of 12months (FSA program)",
                },
                row23_col2: [
                  {
                    type: "calculation",
                    style: "text1",
                    field: "BTO_of_12months_FSA",
                    operation: {
                      fields: {
                        cl1_: {
                          type: "object",
                          style: "text1",
                          module: "Contacts.Bank_Details",
                          field: "FSA_turnOver",
                        },
                        cl2_: {
                          type: "object",
                          style: "text1",
                          module: "Contact.Bank_Details",
                          field: "Consolidated_totalCredits",
                        },
                      },
                      expression: "((cl2_/cl1_)*100)",
                    },
                    decimal: 2,
                    condition: "c50_",
                  },
                  { type: "text", style: "text1_b", value: "" },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "BTO% of 12months (GST program)",
                },
                row23_col4: [
                  {
                    type: "calculation",
                    style: "text1",
                    field: "BTO_of_12months_GST",
                    operation: {
                      fields: {
                        cl1_: {
                          type: "object",
                          style: "text1",
                          module: "Contacts.Bank_Details",
                          field: "Annual_Turnover",
                        },
                        cl2_: {
                          type: "object",
                          style: "text1",
                          module: "Contact.Bank_Details",
                          field: "Consolidated_totalCredits",
                        },
                      },
                      expression: "((cl2_/cl1_)*100)",
                    },
                    decimal: 2,
                    condition: "c50_",
                  },
                  { type: "text", style: "text1_b", value: "" },
                ],
              },
            },
            {
              // condition:
              //   "((c14_ && ((c1_ && (SAL || SENP)) || (c2_ && SEP) || c3_)) || (c15_ && c45_))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Total Monthly Obligation",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Overall_Eligibility",
                  field: "Total_Monthly_Obligation",
                },
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Annual Obligation",
                },
                row23_col4: {
                  type: "calculation",
                  style: "text1",
                  module: "Overall_Eligibility",
                  operation: {
                    fields: {
                      cl1_: {
                        type: "object",
                        style: "text1",
                        module: "Overall_Eligibility",
                        field: "Total_Monthly_Obligation",
                      },
                      cl2_: {
                        style: "text1",
                        value: 12,
                      },
                    },
                    expression: "((cl2_*cl1_))",
                  },
                },
              },
            },
            {
              // condition:
              //   "((c14_ && ((c1_ && (SAL || SENP)) || (c2_ && SEP) || c3_)) || (c15_ && c45_))",
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Emi as per banking",
                },
                row23_col2: {
                  type: "object",
                  style: "text1",
                  module: "Overall_Eligibility",
                  field: "EMI_as_Per_Banking",
                },
                row24_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "ABB equal to EMI",
                },
                row24_col2: {
                  type: "calculation",
                  style: "text1",
                  module: "Overall_Eligibility",
                  operation: {
                    fields: {
                      cl1_: {
                        type: "object",
                        style: "text1",
                        module: "Overall_Eligibility",
                        field: "EMI_as_Per_Banking",
                      },
                      cl2_: {
                        type: "object",
                        style: "text1",
                        module: "Overall_Eligibility",
                        field: "Monthly_ABB",
                      },
                    },
                    expression: "cl2_/cl1_",
                  },
                   decimal: 2,
                },
              },
            },
            {
              condition:
                "((c14_ && (c1_ || (c2_ && SEP) || c3_)) || (c15_ && c45_))",
              data: {
                row23_col1: [
                  {
                    type: "object",
                    style: "text1_b",
                    module: "Overall_Eligibility",
                    field: {
                      list: {
                        1: { value: "FOIR multiplier of loan (" },
                        2: { field: "Product_Program" },
                        3: { value: ")" },
                      },
                      delimiter: "",
                    },
                    condition: "c73_",
                  },
                  {
                    type: "text",
                    style: "text1_b",
                    value: "FOIR multiplier of loan",
                  },
                ],
                row23_col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Overall_Eligibility",
                    field: "Primary_Applicant_FOIR",
                    condition: "c14_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Overall_Eligibility",
                    field: "Financial_Co_applicant_FOIR",
                    condition: "c15_",
                  },
                ],
                row23_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "DSCR (Income Program)",
                  condition: "c3_",
                },
                row23_col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Financial_Analysis",
                  field: "DSCR_CY",
                  condition: "c3_",
                },
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "header3",
                  value: "Banking",
                },
              },
            },
            {
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b",
                        value: "Bank Name",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b",
                        value: "Account Holder's Name",
                      },
                      col3: {
                        type: "text",
                        style: "text1_b",
                        value: "Type of Account",
                      },
                      col4: {
                        type: "text",
                        style: "text1_b",
                        value: "Bank Account No.",
                      },
                      col5: {
                        type: "text",
                        style: "text1_b",
                        value: "ABB",
                      },
                      col6: {
                        type: "text",
                        style: "text1_b",
                        value: "ABB to EMI ratio",
                      },
                      col7: {
                        type: "text",
                        style: "text1_b",
                        value: "No. of EMI bounces in last 6 months",
                      },
                      col8: {
                        type: "text",
                        style: "text1_b",
                        value: "Inward Cheque return % in last 6months",
                      },
                      col9: {
                        type: "text",
                        style: "text1_b",
                        value: "Outward Cheque return % in last 6months",
                      },
                      col10: {
                        type: "text",
                        style: "text1_b",
                        value: "Total Credit in Last 6 Months (in Rs.)",
                      },
                      col11: {
                        type: "text",
                        style: "text1_b",
                        value: "Sanciton limit (OD/CC)",
                      },
                      col12: {
                        type: "text",
                        style: "text1_b",
                        value: "Average Utilisation OD/CC %",
                      },
                    },
                  },
                ],
                details: { id: "Bank_Details" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  path: "Bank_Details.Basic_details",
                },
                summation_details: {
                  summation_mode: "strict",
                  summation_columns: [
                    "ABB_CA_SB",
                    {
                      ABB_to_EMI_Radio: {
                        fields: {
                          cl1_: {
                            type: "object",
                            style: "text1",
                            field: "ABB_CA_SB",
                          },
                          cl2_: {
                            type: "object",
                            style: "text1",
                            module: "Overall_Eligibility",
                            field: "Sanctioned_EMI",
                          },
                        },
                        expression: "cl1_/cl2_",
                      },
                    },
                    "No_of_EMI_bounces_in_last_6M",
                    {
                      Inward_Cheque_return_last_6M: {
                        fields: {
                          cl1_: {
                            type: "object",
                            style: "text1",
                            field: "inwardBounceCount",
                          },
                          cl2_: {
                            type: "object",
                            style: "text1",
                            field: "countDebits",
                          },
                        },
                        expression: "((cl1_/cl2_)*100)",
                      },
                    },
                    {
                      Outward_Cheque_return_last_6M: {
                        fields: {
                          cl1_: {
                            type: "object",
                            style: "text1",
                            field: "outwardBounceCount",
                          },
                          cl2_: {
                            type: "object",
                            style: "text1",
                            field: "countDebits",
                          },
                        },
                        expression: "((cl1_/cl2_)*100)",
                      },
                    },
                    "Total_Credit_in_Last_6_Months",
                    "Sanction_limit",
                    "Avg_utilization_OD_CC",
                  ],
                  summation_data: [
                    {
                      data: {
                        col1: {
                          type: "object",
                          style: "text1",
                          field: "Bank_Name",
                        },
                        col2: {
                          type: "object",
                          style: "text1",
                          field: "A_C_Holder_Name",
                        },
                        col3: {
                          type: "object",
                          style: "text1",
                          field: "A_C_Type",
                        },
                        col4: {
                          type: "object",
                          style: "text1",
                          field: "A_C_No",
                        },
                        col5: {
                          type: "object",
                          style: "text1",
                          field: "ABB_CA_SB",
                          decimal: 2,
                        },
                        col6: {
                          type: "object",
                          style: "text1",
                          field: "ABB_to_EMI_Radio",
                          decimal: 2,
                          condition: "c50_",
                        },
                        col7: {
                          type: "object",
                          style: "text1",
                          field: "No_of_EMI_bounces_in_last_6M",
                        },
                        col8: {
                          type: "object",
                          style: "text1",
                          field: "Inward_Cheque_return_last_6M",
                          decimal: 2,
                        },
                        col9: {
                          type: "object",
                          style: "text1",
                          field: "Outward_Cheque_return_last_6M",
                          decimal: 2,
                        },
                        col10: {
                          type: "object",
                          style: "text1",
                          field: "Total_Credit_in_Last_6_Months",
                          decimal: 2,
                        },
                        col11: {
                          type: "object",
                          style: "text1",
                          field: "Sanction_limit",
                          decimal: 2,
                        },
                        col12: {
                          type: "object",
                          style: "text1",
                          field: "Avg_utilization_OD_C",
                        },
                      },
                    },
                  ],
                },
                datalist: [
                  {
                    data: {
                      col1: {
                        type: "object",
                        style: "text1",
                        field: "Bank_Name",
                      },
                      col2: {
                        type: "object",
                        style: "text1",
                        field: "A_C_Holder_Name",
                      },
                      col3: {
                        type: "object",
                        style: "text1",
                        field: "A_C_Type",
                      },
                      col4: {
                        type: "object",
                        style: "text1",
                        field: "A_C_No",
                      },
                      col5: {
                        type: "object",
                        style: "text1",
                        field: "ABB_CA_SB",
                        decimal: 2,
                      },
                      col6: {
                        type: "calculation",
                        style: "text1",
                        field: "ABB_to_EMI_Radio",
                        operation: {
                          fields: {
                            cl1_: {
                              type: "object",
                              style: "text1",
                              field: "ABB_CA_SB",
                            },
                            cl2_: {
                              type: "object",
                              style: "text1",
                              module: "Overall_Eligibility",
                              field: "Sanctioned_EMI",
                            },
                          },
                          expression: "cl1_/cl2_",
                        },
                        decimal: 2,
                        condition: "c50_",
                      },
                      col7: {
                        type: "object",
                        style: "text1",
                        field: "No_of_EMI_bounces_in_last_6M",
                      },
                      col8: {
                        type: "calculation",
                        style: "text1",
                        field: "Inward_Cheque_return_last_6M",
                        operation: {
                          fields: {
                            cl1_: {
                              type: "object",
                              style: "text1",
                              field: "inwardBounceCount",
                            },
                            cl2_: {
                              type: "object",
                              style: "text1",
                              field: "countDebits",
                            },
                          },
                          expression: "((cl1_/cl2_)*100)",
                        },
                        decimal: 2,
                        condition: "c81_",
                      },
                      col9: {
                        type: "calculation",
                        style: "text1",
                        field: "Outward_Cheque_return_last_6M",
                        operation: {
                          fields: {
                            cl1_: {
                              type: "object",
                              style: "text1",
                              field: "outwardBounceCount",
                            },
                            cl2_: {
                              type: "object",
                              style: "text1",
                              field: "countDebits",
                            },
                          },
                          expression: "((cl1_/cl2_)*100)",
                        },
                        decimal: 2,
                        condition: "c81_",
                      },
                      col10: {
                        type: "object",
                        style: "text1",
                        field: "Total_Credit_in_Last_6_Months",
                        decimal: 2,
                      },
                      col11: {
                        type: "object",
                        style: "text1",
                        field: "Sanction_limit",
                        decimal: 2,
                      },
                      col12: {
                        type: "object",
                        style: "text1",
                        field: "Avg_utilization_OD_C",
                      },
                    },
                  },
                ],
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "header3",
                  value: "Credit History",
                },
              },
            },
            {
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3",
                        value: "Active Loans",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b",
                        value: "Loan Type",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b",
                        value: "Financier Name",
                      },
                      col3: {
                        type: "text",
                        style: "text1_b",
                        value: "Loan Amount( Rs )",
                      },
                      col4: {
                        type: "text",
                        style: "text1_b",
                        value: "Tenor",
                      },
                      col5: {
                        type: "text",
                        style: "text1_b",
                        value: "EMI",
                      },
                      col6: {
                        type: "text",
                        style: "text1_b",
                        value: "Sanction Date",
                      },
                      col7: {
                        type: "text",
                        style: "text1_b",
                        value: "No. of EMI Paid",
                      },
                      col8: {
                        type: "text",
                        style: "text1_b",
                        value: "Current Balance( Rs )",
                      },
                      col9: {
                        type: "text",
                        style: "text1_b",
                        value: "Overdues",
                      },
                      col10: {
                        type: "text",
                        style: "text1_b",
                        value: "DPD String",
                      },
                    },
                  },
                ],
                details: { id: "CIBIL_Tradelines" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  path: "CIBIL_Tradelines",
                },
                datalist: [
                  {
                    condition: "c7_",
                    data: {
                      col1: {
                        type: "object",
                        style: "text1",
                        field: "Type_of_Loan",
                      },
                      col2: {
                        type: "object",
                        style: "text1",
                        field: "Financier_Name",
                      },
                      col3: {
                        type: "object",
                        style: "text1",
                        field: "Sanctioned_Loan_amount",
                      },
                      col4: {
                        type: "object",
                        style: "text1",
                        field: "Tenor",
                      },
                      col5: {
                        type: "object",
                        style: "text1",
                        field: "EMI_amount",
                      },
                      col6: {
                        type: "object",
                        style: "text1 center",
                        field: "Sanctioned_Date",
                      },
                      col7: {
                        type: "object",
                        style: "text1 number",
                        field: "No_of_EMI_paid",
                      },
                      col8: {
                        type: "object",
                        style: "text1",
                        field: "Current_balance",
                      },
                      col9: {
                        type: "object",
                        style: "text1",
                        field: "Overdue_rtr",
                      },
                      col10: {
                        type: "object",
                        style: "text1",
                        field: "DPDs_in_tradelines",
                      },
                    },
                  },
                ],
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "header3",
                  value: "Verifications",
                },
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "FCU Type",
                },
                col2: {
                  type: "subform",
                  style: "text1",
                  module: "Accounts.Fraud_Control_Unit_1",
                  field: "Status",
                  subform: {
                    name: "Fraud_Control_Unit_1",
                    type: "locate_row",
                    condition: "sf6_",
                  },
                },
                col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Overall FCU status",
                },
                col4: {
                  type: "subform",
                  style: "text1",
                  module: "Accounts.Fraud_Control_Unit_1",
                  field: "FCU_Final_Status",
                  subform: {
                    name: "Fraud_Control_Unit_1",
                    type: "locate_row",
                    condition: "sf6_",
                  },
                },
              },
            },
            {
              condition: "(c1_||c2_)",
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Communication FI Status",
                },
                col2: {
                  type: "subform",
                  style: "text1",
                  module: "Contacts.Field_Investigation",
                  field: "Overall_Assessment_Details",
                  subform: { type: "locate_row", condition: "sf13_" },
                },
                col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Office FI status",
                },
                col4: {
                  type: "subform",
                  style: "text1",
                  module: "Contacts.Field_Investigation",
                  field: "Overall_Assessment_Details",
                  subform: { type: "locate_row", condition: "sf14_" },
                },
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Business FI Status",
                },
                col2: {
                  type: "subform",
                  style: "text1",
                  module: "Contacts.Field_Investigation",
                  field: "Overall_Assessment_Details",
                  subform: {
                    type: "locate_row",
                    ifmultiple: "first",
                    condition: "sf15_",
                  },
                },
                col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Tele PD status",
                },
                col4: {
                  type: "subform",
                  style: "text1",
                  module: "Contacts.TVR",
                  field: "Overall_Assessment_Details",
                  subform: {
                    type: "locate_row",
                    ifmultiple: "first",
                    condition: "sf16_",
                  },
                },
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "PD status",
                },
                col2: {
                  type: "subform",
                  style: "text1",
                  module: "Contacts.PD",
                  field: "Overall_Assessment_Details",
                  subform: {
                    type: "locate_row",
                    ifmultiple: "first",
                    condition: "sf17_",
                  },
                },
                col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Posidex Dedupe Status",
                },
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Record found",
                    condition: "c46_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No record found",
                  },
                ],
              },
            },
            {
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3",
                        value: "Posidex Dedupe",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b",
                        value: "Applicant Name",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b",
                        value: "Agreement No.",
                      },
                      col3: {
                        type: "text",
                        style: "text1_b",
                        value: "POS",
                      },
                      col4: {
                        type: "text",
                        style: "text1_b",
                        value: "DPD",
                      },
                      col5: {
                        type: "text",
                        style: "text1_b",
                        value: "Current Status",
                      },
                      col6: {
                        type: "text",
                        style: "text1_b",
                        value: "RBI caution List",
                      },
                      col7: {
                        type: "text",
                        style: "text1_b",
                        value: "UN Caution List",
                      },
                    },
                  },
                ],
                details: { id: "Posidex" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  path: "Applicants_Details.Posidex",
                },
                datalist: [
                  {
                    condition: "c6_",
                    data: {
                      col1: {
                        type: "object",
                        style: "text1",
                        field: "Applicant_Name",
                      },
                      col2: {
                        type: "object",
                        style: "text1",
                        field: "Agreement_No",
                      },
                      col3: {
                        type: "object",
                        style: "text1",
                        field: "POS",
                      },
                      col4: {
                        type: "object",
                        style: "text1",
                        field: "DPD",
                      },
                      col5: {
                        type: "object",
                        style: "text1",
                        field: "Current_Status",
                      },
                      col6: {
                        type: "object",
                        style: "text1",
                        field: "RBI_Caution_List",
                      },
                      col7: {
                        type: "object",
                        style: "text1",
                        field: "UN_caution_List",
                      },
                    },
                  },
                ],
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Sherlock (fraud engine) status",
                },
                col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Record found",
                    condition: "c69_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No record found",
                  },
                ],
              },
            },
            {
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3",
                        value: "Sherlock Catches (Red Flag)",
                      },
                    },
                  },
                ],
                details: { id: "Red_Flag" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  path: "Applicants_Details.Sherlock_output_details",
                },
                datalist: [
                  {
                    data: {
                      col1: {
                        type: "object",
                        style: "text1",
                        field: "Rule_Name,Description",
                        delimiter: " - ",
                      },
                    },
                  },
                ],
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "LOS Dedupe Status",
                },
                col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Record found",
                    condition: "c47_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No record found",
                  },
                ],
              },
            },
            {
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3",
                        value: "LOS Dedupe",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b",
                        value: "Lead ID",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b",
                        value: "Lead Generation date",
                      },
                      col3: {
                        type: "text",
                        style: "text1_b",
                        value: "Lan No.",
                      },
                      col4: {
                        type: "text",
                        style: "text1_b",
                        value: "Disbursal date",
                      },
                      col5: {
                        type: "text",
                        style: "text1_b",
                        value: "Type of loan",
                      },
                      col6: {
                        type: "text",
                        style: "text1_b",
                        value: "Product Program",
                      },
                      col7: {
                        type: "text",
                        style: "text1_b",
                        value: "Sanctioned Loan Amount",
                      },
                      col8: {
                        type: "text",
                        style: "text1_b",
                        value: "Status",
                      },
                      col9: {
                        type: "text",
                        style: "text1_b",
                        value: "Reject reason",
                      },
                      col10: {
                        type: "text",
                        style: "text1_b",
                        value: "L1 Comments",
                      },
                    },
                  },
                ],
                details: { id: "internal_dedupe" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  path: "internal_dedupe",
                },
                datalist: [
                  {
                    condition: "c23_",
                    data: {
                      col1: {
                        type: "object",
                        style: "text1 w10",
                        field: "Loan_Application_No",
                      },
                      col2: {
                        type: "object",
                        style: "text1 w8",
                        field: "Created_Time",
                      },
                      col3: {
                        type: "object",
                        style: "text1 w10",
                        field: "Loan_ID_LMS",
                      },
                      col4: {
                        type: "object",
                        style: "text1 w8",
                        field: "Disbursal_Date_and_Time",
                      },
                      col5: {
                        type: "object",
                        style: "text1 w12",
                        field: "Loan_Product_Type",
                      },
                      col6: {
                        type: "object",
                        style: "text1 w11",
                        field: "Product_Program",
                      },
                      col7: {
                        type: "object",
                        style: "text1 w10",
                        field: "Sanctioned_Loan_Amount",
                      },
                      col8: {
                        type: "object",
                        style: "text1 w5",
                        field: "Application_Stage",
                      },
                      col9: {
                        type: "object",
                        style: "text1 w12",
                        field: "Rejection_reason.Name",
                      },
                      col10: {
                        type: "object",
                        style: "text1 Note w12",
                        field: "COE_Comments",
                      },
                    },
                  },
                ],
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Overall Dedupe Status",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts.Applicants_Details",
                  field: "Dedupe_Status",
                },
                col3: { type: "text", style: "text1_b", value: "" },
                col4: { type: "text", style: "text1_b", value: "" },
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "header3",
                  value: "Electronic Verification",
                },
              },
            },
            {
              data: {
                col1: [
                  {
                    type: "text",
                    style: "text1_b",
                    value: "Pan Detailed Profile",
                    condition: "(c14_ && (c1_ || c2_))",
                  },
                  {
                    type: "text",
                    style: "text1_b",
                    value: "Pan Authentication",
                  },
                ],
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Applicant_PAN_No",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c48_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c49_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Pan Status",
                },
                col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Active",
                    condition: "c48_",
                  },
                  { type: "text", style: "text1", value: "Not Active" },
                ],
                col3: { type: "text", style: "text1_b", value: "" },
                col4: { type: "text", style: "text1_b", value: "" },
              },
            },
            {
              condition:
                "((IT1_ || IT2_ || IT3_ || IT4_ || IT5_ || IT6_ || c72_)&& individual)",
              data: {
                col1: { type: "text", style: "text1_b", value: "KYC" },
              },
            },
            {
              condition: "(!c72_ && individual)",
              table_data: {
                table_header: [
                  {
                    condition: "(!c72_)",
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b",
                        value: "KYC",
                        span: 4,
                      },
                    },
                  },
                ],
                details: { id: "KYC_digilocker" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  path: "Applicants_Details.Subform_7",
                },
                datalist: [
                  {
                    data: {
                      col1: {
                        type: "object",
                        style: "text1 w25",
                        field: "Document_Type",
                      },
                      col2: {
                        type: "object",
                        style: "text1 w25",
                        field: "ID_Number",
                      },
                      col3: [
                        {
                          type: "text",
                          style: "text1 w25",
                          value: "Verified",
                          condition: "sf12_",
                        },
                        {
                          type: "text",
                          style: "text1 w25",
                          value: "Not Verified",
                        },
                      ],
                      col4: [
                        {
                          type: "text",
                          style: "text1 w25",
                          value: "Document attached",
                          condition: "sf12_",
                        },
                        {
                          type: "text",
                          style: "text1 w25",
                          value: "Document not attached",
                        },
                      ],
                    },
                  },
                ],
              },
            },
            {
              condition: "(IT1_ && c72_ && individual)",
              data: {
                col1: { type: "text", style: "text1", value: "Aadhar" },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Digit_Last_No",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c52_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c52_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(IT2_ && individual && c72_)",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Voter ID",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Voter_ID_No",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c52_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c52_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(IT3_ && individual && c72_)",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Passport",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Passport_No",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c52_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c52_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(IT4_ && individual && c72_)",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Driving Licence",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Driving_License_No",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c52_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c52_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(IT5_ && individual)",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "LPG (gas cylinder bill)",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "LPG_ID_NO",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c64_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c63_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(IT6_ && individual)",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "PNG (piped gas bill)",
                },
                col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "BP_Name",
                    condition: "c62_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "Consumer_ID",
                  },
                ],
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c65_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c63_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "SEP",
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Professional Qualification",
                },
                col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Type_of_Profession",
                    condition: "c87_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Type_of_Course",
                  },
                ],
                col3: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Registration_Number",
                    condition: "c82_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "ICSI_membership_number",
                    condition: "c83_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "CA_membership_number",
                    condition: "c84_",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "ICWAI_membership_number",
                    condition: "c85_",
                  },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c86_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
              },
            },
            {
              condition:
                "((EP1_ || EP2_ || EP3_ || EP4_ || EP5_ || EP6_ || EP7_) && ((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Business Address Proof Type",
                },
              },
            },
            {
              condition: "(EP7_ && ((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: { type: "text", style: "text1", value: "GST" },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Document_ID",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c59_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c59_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(EP3_ && ((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: { type: "text", style: "text1", value: "IEC" },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Document_ID",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c59_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c59_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(EP4_ && ((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: { type: "text", style: "text1", value: "FDA" },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Document_ID",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c59_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c59_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(EP2_ && ((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Shop & Establishment",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Document_ID",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c59_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c59_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(EP5_ && ((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "FSSAI licence",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Document_ID",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c59_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c59_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(EP6_ && ((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Udyog Aadhar",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Document_ID",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c59_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c59_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "(EP1_ && ((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: { type: "text", style: "text1", value: "ITR" },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Document_ID",
                },
                col3: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Verified",
                    condition: "c59_",
                  },
                  { type: "text", style: "text1", value: "Not Verified" },
                ],
                col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Document attached",
                    condition: "c59_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "Document not attached",
                  },
                ],
              },
            },
            {
              condition: "((c60_ || c61_) &&((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Business Address Ownership",
                },
              },
            },
            {
              condition: "(c60_ &&((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Electricity bill",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Entity_Electricity_Customer_ID",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Entity_EB_Consumer_Name",
                },
                col4: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Primary_Business_Address",
                },
              },
            },
            {
              condition: "(c61_ && ((c14_ && c3_) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Property Tax bill",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Entity_Property_Number",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Property_Owner_Name1",
                },
                col4: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Entity_Property_Address",
                },
              },
            },
            {
              condition:
                "((c54_ || c53_)&&((c14_ && (c1_ || c2_)) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Communication Address Ownership",
                },
              },
            },
            {
              condition: "(c53_ &&((c14_ && (c1_ || c2_)) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Electricity bill",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Electricity_Customer_ID_No",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Consumer_Name1",
                },
                col4: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Communication_Address",
                },
              },
            },
            {
              condition: "(c54_ &&((c14_ && (c1_ || c2_)) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Property Tax bill",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Property_Number1",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Com_Owner_Name",
                },
                col4: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Com_Property_Address",
                },
              },
            },
            {
              condition:
                "((c55_||c56_) &&((c14_ && (c1_ || c2_)) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "KYC Address Ownership",
                },
              },
            },
            {
              condition: "(c55_ &&((c14_ && (c1_ || c2_)) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Electricity bill",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "KYC_Electricity_Customer_Id_No",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "KYC_Consumer_Name",
                },
                col4: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Kyc_Address",
                },
              },
            },
            {
              condition: "(c56_ &&((c14_ && (c1_ || c2_)) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Property Tax bill",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "KYC_Property_Number",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "KYC_OwnerName",
                },
                col4: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "KYC_Property_Address",
                },
              },
            },
            {
              condition:
                "((c57_||c58_) &&((c14_ && (c1_ || c2_)) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Permanent Address Ownership",
                },
              },
            },
            {
              condition: "(c57_ &&((c14_ && (c1_ || c2_)) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Electricity bill",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Electricity_CustomerID_No",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Consumer_Name",
                },
                col4: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Permanent_Address",
                },
              },
            },
            {
              condition: "(c58_ &&((c14_ && (c1_ || c2_)) || c15_ || c16_))",
              data: {
                col1: {
                  type: "text",
                  style: "text1",
                  value: "Property Tax bill",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Property_Number",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Owner_Name",
                },
                col4: {
                  type: "object",
                  style: "text1 Note",
                  module: "Contacts",
                  field: "Property_Address",
                },
              },
            },
            {
              condition: "((c14_ && (c1_ || c2_)) || c15_ || c16_)",
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Mobile",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Network_Name",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Connection_Type",
                },
                col4: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "Mobile_Subscriber_Status",
                },
              },
            },
            {
              data: {
                col1: [
                  {
                    type: "text",
                    style: "text1_b",
                    value: "Office/BusinessTelephone Landline no.",
                    condition: "(c14_ || c3_)",
                  },
                  {
                    type: "text",
                    style: "text1_b",
                    value: "Telephone Landline no.",
                  },
                ],
                col2: [
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts",
                    field: "LandLine_User_Name1",
                    condition: "(!individual || Sole)",
                  },
                  {
                    type: "object",
                    style: "text1",
                    module: "Contacts.Employment_Details",
                    field: "Land_Line_User_Name",
                  },
                ],
                col3: { type: "text", style: "text1", value: "" },
                col4: { type: "text", style: "text1", value: "" },
              },
            },
            {
              condition: "((c14_ && c3_) || c15_)",
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "CIN no. (MCA Verification).",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  module: "Contacts",
                  field: "CIN_LLPIN",
                },
                col3: { type: "text", style: "text1", value: "" },
                col4: { type: "text", style: "text1", value: "" },
              },
            },
            {
              condition: "(Public_Pvt_LLP &&((c14_ && c3_) || c15_ || c16_))",
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3 center",
                        value: "Beneficiary details",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b",
                        value: "DIN/PIN/PAN",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b",
                        value: "Full Name",
                      },
                      col3: {
                        type: "text",
                        style: "text1_b",
                        value: "Designation",
                      },
                      col4: {
                        type: "text",
                        style: "text1_b",
                        value: "Date of Appointment",
                      },
                      col5: {
                        type: "text",
                        style: "text1_b",
                        value: "DSC Expiry Date",
                      },
                      col6: {
                        type: "text",
                        style: "text1_b",
                        value: "Shareholding %",
                      },
                      col7: {
                        type: "text",
                        style: "text1_b",
                        value: "Pan",
                      },
                      col8: {
                        type: "text",
                        style: "text1_b",
                        value: "Address proof Front",
                      },
                      col9: {
                        type: "text",
                        style: "text1_b",
                        value: "Address proof Back",
                      },
                    },
                  },
                ],
                details: { id: "Public_Pvt_LLP" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  path: "Beneficiary_details.Public_Pvt_LLP",
                },
                datalist: [
                  {
                    data: {
                      col1: {
                        type: "object",
                        style: "text1",
                        field: "DIN_DPIN_PAN",
                      },
                      col2: {
                        type: "object",
                        style: "text1",
                        field: "Partner_Name",
                      },
                      col3: {
                        type: "object",
                        style: "text1",
                        field: "Designation_of_Partner",
                      },
                      col4: {
                        type: "object",
                        style: "text1",
                        field: "Date_of_Appointment_of_Partner",
                      },
                      col5: {
                        type: "object",
                        style: "text1",
                        field: "Expiry_date_of_Digital_Signature_of_Partner",
                      },
                      col6: {
                        type: "object",
                        style: "text1",
                        field: "Shareholding1",
                      },
                      col7: [
                        {
                          type: "text",
                          style: "text1",
                          value: "Document attached",
                          condition: "sf11_",
                        },
                        {
                          type: "text",
                          style: "text1",
                          value: "Document not attached",
                        },
                      ],
                      col8: [
                        {
                          type: "text",
                          style: "text1",
                          value: "Document attached",
                          condition: "sf9_",
                        },
                        {
                          type: "text",
                          style: "text1",
                          value: "Document not attached",
                        },
                      ],
                      col9: [
                        {
                          type: "text",
                          style: "text1",
                          value: "Document attached",
                          condition: "sf10_",
                        },
                        {
                          type: "text",
                          style: "text1",
                          value: "Document not attached",
                        },
                      ],
                    },
                  },
                ],
              },
            },
            {
              condition: "(Partnership &&((c14_ && c3_) || c15_ || c16_))",
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3 center",
                        value: "Beneficiary details",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b",
                        value: "DIN/PIN/PAN",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b",
                        value: "Full Name",
                      },
                      col3: {
                        type: "text",
                        style: "text1_b",
                        value: "Designation",
                      },
                      col4: {
                        type: "text",
                        style: "text1_b",
                        value: "Date of Appointment",
                      },
                      col5: {
                        type: "text",
                        style: "text1_b",
                        value: "DSC Expiry Date",
                      },
                      col6: {
                        type: "text",
                        style: "text1_b",
                        value: "Shareholding %",
                      },
                      col7: {
                        type: "text",
                        style: "text1_b",
                        value: "Pan",
                      },
                      col8: {
                        type: "text",
                        style: "text1_b",
                        value: "Address proof Front",
                      },
                      col9: {
                        type: "text",
                        style: "text1_b",
                        value: "Address proof Back",
                      },
                    },
                  },
                ],
                details: { id: "Partnership_firm" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  path: "Beneficiary_details.Partnership_firm",
                },
                datalist: [
                  {
                    data: {
                      col1: { type: "text", style: "text1", field: "" },
                      col2: {
                        type: "object",
                        style: "text1",
                        field: "Partner_Name",
                      },
                      col3: { type: "text", style: "text1", field: "" },
                      col4: {
                        type: "object",
                        style: "text1",
                        field: "Date_of_Appointment_of_Partner",
                      },
                      col5: { type: "text", style: "text1", field: "" },
                      col6: {
                        type: "object",
                        style: "text1",
                        field: "Shareholding1",
                      },
                      col7: [
                        {
                          type: "text",
                          style: "text1",
                          value: "Document attached",
                          condition: "sf11_",
                        },
                        {
                          type: "text",
                          style: "text1",
                          value: "Document not attached",
                        },
                      ],
                      col8: [
                        {
                          type: "text",
                          style: "text1",
                          value: "Document attached",
                          condition: "sf9_",
                        },
                        {
                          type: "text",
                          style: "text1",
                          value: "Document not attached",
                        },
                      ],
                      col9: [
                        {
                          type: "text",
                          style: "text1",
                          value: "Document attached",
                          condition: "sf10_",
                        },
                        {
                          type: "text",
                          style: "text1",
                          value: "Document not attached",
                        },
                      ],
                    },
                  },
                ],
              },
            },
            {
              condition: "(((c14_ && c3_) || c15_ || c16_) && c78_)",
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3 center",
                        value: "Additional Business proof",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b",
                        value: "Document Type",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b",
                        value: "Document ID",
                      },
                      col3: {
                        type: "text",
                        style: "text1_b",
                        value: "Verification Status",
                      },
                      col4: {
                        type: "text",
                        style: "text1_b",
                        value: "Document Status",
                      },
                    },
                  },
                ],
                details: { id: "Additional_Business_Docs" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  field: "Sole_Proprietor_Docs",
                },
                datalist: [
                  {
                    data: {
                      col1: {
                        type: "object",
                        style: "text1",
                        field: "Entity_Document_Proof",
                      },
                      col2: {
                        type: "object",
                        style: "text1",
                        field: "Document_ID",
                      },
                      col3: [
                        {
                          type: "text",
                          style: "text1",
                          value: "Verified",
                          condition: "sf4_",
                        },
                        {
                          type: "text",
                          style: "text1",
                          value: "Not Verified",
                        },
                      ],
                      col4: [
                        {
                          type: "text",
                          style: "text1",
                          value: "Document attached",
                          condition: "sf5_",
                        },
                        {
                          type: "text",
                          style: "text1",
                          value: "Document not attached",
                        },
                      ],
                    },
                  },
                ],
              },
            },
            {
              condition: "(((c14_ && c3_) || c15_ || c16_) && c79_)",
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3 center",
                        value: "GST Details",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b w12",
                        value: "GSTIN",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b w6",
                        value: "GST Status",
                      },
                      col3: {
                        type: "text",
                        style: "text1_b w10",
                        value: "Primary GSTIN",
                      },
                      col4: {
                        type: "text",
                        style: "text1_b w20",
                        value: "Reason to Select Primary GSTIN",
                      },
                      col5: {
                        type: "text",
                        style: "text1_b Note",
                        value: "Address",
                      },
                      col6: {
                        type: "text",
                        style: "text1_b",
                        value: "Pincode",
                      },
                    },
                  },
                ],
                details: { id: "GSTIN_Details" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  field: "Primary_GST_Data",
                },
                datalist: [
                  {
                    data: {
                      col1: {
                        type: "object",
                        style: "text1",
                        field: "GSTIN",
                      },
                      col2: {
                        type: "object",
                        style: "text1",
                        field: "GST_Status",
                      },
                      col3: [
                        {
                          type: "text",
                          style: "text1",
                          value: "Yes",
                          condition: "sf8_",
                        },
                        { type: "text", style: "text1", value: "" },
                      ],
                      col4: {
                        type: "object",
                        style: "text1",
                        field: "Reason_for_Selecting_Primary_G",
                      },
                      col5: {
                        type: "object",
                        style: "text1 Note",
                        field: "Address",
                      },
                      col6: {
                        type: "object",
                        style: "text1",
                        field: "Pincode",
                      },
                    },
                  },
                ],
              },
            },
          ],
        },
      },
      {
        data: {
          row24_col1: {
            type: "text",
            style: "header3",
            value: "Group Exposure",
          },
        },
      },
      {
        data: {
          col1: [
            {
              type: "text",
              style: "text1_b",
              value: "Group Exposure (in Rs.)",
              condition: "c3_",
            },
            {
              type: "text",
              style: "text1_b",
              value: "Overall Group Exposure (in Rs.)",
            },
          ],
          col2: {
            type: "object",
            style: "text1",
            module: "Overall_Eligibility",
            field: "CSEL_Group_Exposure",
          },
          col3: {
            type: "text",
            style: "text1_b",
            value: "POS Waiver (in ₹)",
          },
          col4: {
            type: "object",
            style: "text1",
            module: "Overall_Eligibility",
            field: "Total_POS_waiver",
          },
        },
      },
      {
        condition: "(c1_ && c2_)",
        data: {
          col1: {
            type: "text",
            style: "text1_b",
            value: "Group Exposure CSEL (in ₹)",
          },
          col2: {
            type: "Text",
            style: "text1",
            value: "Not Available",
            field: "CSEL_Group_Exposure",
          },
          col3: { type: "text", style: "text1", value: "" },
          col4: { type: "text", style: "text1", value: "" },
        },
      },
      {
        data: {
          col1: {
            type: "text",
            style: "text1_b",
            value: "Group Exposure Approved by",
          },
          col2: [
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "COE_User",
              condition: "r_coe",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "BCOM_User",
              condition: "r_bcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "ACOM_User",
              condition: "r_acom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "RCOM_User",
              condition: "r_rcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "ZCOM_User",
              condition: "r_zcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "NCM_User",
              condition: "r_ncm",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "CH_User",
              condition: "r_ch",
            },
          ],
          col3: {
            type: "text",
            style: "text1_b",
            value: "POS Waiver Approved by",
          },
          col4: [
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "COE_User",
              condition: "r_coe",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "BCOM_User",
              condition: "r_bcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "ACOM_User",
              condition: "r_acom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "RCOM_User",
              condition: "r_rcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "ZCOM_User",
              condition: "r_zcom",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "NCM_User",
              condition: "r_ncm",
            },
            {
              type: "object",
              style: "text1",
              module: "Accounts",
              field: "CH_User",
              condition: "r_ch",
            },
          ],
        },
      },
      {
        data: {
          row24_col1: {
            type: "text",
            style: "header3",
            value: "Case Overview",
          },
        },
      },
      {
        table_data: {
          table_header: [
            {
              data: {
                col1: {
                  type: "text",
                  style: "header3 center",
                  value: "Appraiser Comments",
                },
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b w30",
                  value: "Added By",
                },
                col2: {
                  type: "text",
                  style: "text1_b w15",
                  value: "Role",
                },
                col3: {
                  type: "text",
                  style: "text1_b w55",
                  value: "Content",
                },
              },
            },
          ],
          details: { id: "Appraiser_Case_Comments" },
          repeat_criteria: {
            length: "data",
            module: "Appraiser_Comments_Master",
            field: "recorddata",
          },
          datalist: [
            {
              data: {
                col1: {
                  type: "object",
                  style: "text1 w30",
                  field: "User_Name",
                },
                col2: {
                  type: "object",
                  style: "text1 w15",
                  field: "Role",
                },
                col3: {
                  type: "object",
                  style: "text1 w55 Note",
                  field: "Notes_Comment",
                },
              },
            },
          ],
        },
      },
      {
        table_data: {
          datalist: [
            {
              data: {
                col1: {
                  type: "text",
                  style: "header3 center",
                  value: "Global Comments",
                },
              },
            },
            {
              table_data: {
                datalist: [
                  {
                    data: {
                      row23_col1: {
                        type: "text",
                        style: "text1_b w30",
                        rowSpan: 3,
                        value: "DDE Sales Comments",
                      },
                    },
                  },
                  {
                    condition: "c89_",
                    data: {
                      row1_col1: {
                        type: "object",
                        style: "text1",
                        module: "Accounts.In_principle",
                        field: "Comments",
                      },
                    },
                  },
                  {
                    condition: "c90_",
                    data: {
                      row1_col1: {
                        type: "object",
                        style: "text1",
                        module: "Accounts.In_principle",
                        field: "Comment",
                      },
                    },
                  },
                  {
                    condition: "(!c89_ && !c90_)",
                    data: {
                      row23_col1: {
                        type: "text",
                        style: "text1",
                        value: "",
                      },
                    },
                  },
                ],
                details: { id: "DDE_Sales_Comments" },
              },
            },
            {
              table_data: {
                datalist: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3",
                        value: "L1-L7 comments on the case",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b w30",
                        value: "L1 to L7 Roles",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b",
                        value: "L1 to L7 Comments",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1",
                        value: "COE",
                      },
                      col2: {
                        type: "object",
                        style: "text1 Note",
                        module: "Accounts",
                        field: "COE_Comments",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1",
                        value: "BCOM",
                      },
                      col2: {
                        type: "object",
                        style: "text1 Note",
                        module: "Accounts",
                        field: "BCOM_Comments",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1",
                        value: "ACOM",
                      },
                      col2: {
                        type: "object",
                        style: "text1 Note",
                        module: "Accounts",
                        field: "ACOM_Comments",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1",
                        value: "RCOM",
                      },
                      col2: {
                        type: "object",
                        style: "text1 Note",
                        module: "Accounts",
                        field: "RCOM_Comments",
                      },
                    },
                  },
                  {
                    data: {
                      row23_col1: {
                        type: "text",
                        style: "text1",
                        value: "ZCOM",
                      },
                      row23_col2: {
                        type: "object",
                        style: "text1 Note",
                        module: "Accounts",
                        field: "ZCOM_Comments",
                      },
                    },
                  },
                  {
                    data: {
                      row23_col1: {
                        type: "text",
                        style: "text1",
                        value: "NCM",
                      },
                      row23_col2: {
                        type: "object",
                        style: "text1 Note",
                        module: "Accounts",
                        field: "NCM_Comments",
                      },
                    },
                  },
                  {
                    data: {
                      row23_col1: {
                        type: "text",
                        style: "text1",
                        value: "CH",
                      },
                      row23_col2: {
                        type: "object",
                        style: "text1 Note",
                        module: "Accounts",
                        field: "CH_Comments",
                      },
                    },
                  },
                ],
                details: { id: "Credit_Comments" },
              },
            },
            {
  table_data: {
    table_header: [
      {
        data: {
          col1: {
            type: "text",
            style: "header3 center",
            value: "Internal User Comments"
          }
        }
      },
      {
        data: {
          col1: {
            type: "text",
            style: "text1_b w30",
            value: "Added By"
          },
          col2: {
            type: "text",
            style: "text1_b w15",
            value: "Added By Role"
          },
          col3: {
            type: "text",
            style: "text1_b",
            value: "Content"
          }
        }
      }
    ],

    details: {
      id: "Internal_User_Comments"
    },

    repeat_criteria: {
      length: "data",
      module: "Internal_User_Comments_Master",
      field: "recorddata",
    },

    datalist: [
      {
        data: {
          col1: {
            type: "object",
            style: "text1 w30",
            field: "User_Name"
          },
          col2: {
            type: "object",
            style: "text1 w15",
            field: "Role"
          },
          col3: {
            type: "object",
            style: "text1 w55 Note",
            field: "Notes_Comment"
          }
        }
      }
    ]
  }
},
            {
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3 center",
                        value: "Send Back Comments",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b w30",
                        value: "Added By",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b w15",
                        value: "Added By Role",
                      },
                      col3: {
                        type: "text",
                        style: "text1_b",
                        value: "Content",
                      },
                    },
                  },
                ],
                details: { id: "Send_Backs_Comments" },
                repeat_criteria: {
                  length: "data",
                  module: "Accounts.Send_Backs",
                },
                datalist: [
                  {
                    data: {
                      col1: {
                        type: "object",
                        style: "text1 w30",
                        field: "Send_Back_By_User",
                      },
                      col2: {
                        type: "object",
                        style: "text1 w15",
                        field: "Send_Back_By_Role",
                      },
                      col3: {
                        type: "object",
                        style: "text1 Note",
                        field: "Remarks_regarding_the_send_back",
                      },
                    },
                  },
                ],
              },
            },
            {
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b w30",
                  value: "Inprinciple Sanction Comments",
                },
                row23_col2: {
                  type: "object",
                  style: "text1 Note",
                  module: "Accounts",
                  field: "Inprinciple_Sanction_Comments",
                },
              },
            },
            {
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "BOPS Comments",
                },
                row23_col2: {
                  type: "object",
                  style: "text1 Note",
                  module: "Accounts",
                  field: "BOPS_Comments",
                },
              },
            },
            {
              data: {
                row23_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "CPU Comments",
                },
                row23_col2: {
                  type: "object",
                  style: "text1 Note",
                  module: "Accounts",
                  field: "CPU_Comments",
                },
              },
            },
          ],
          details: { id: "Other_Comments" },
        },
      },
      {
        data: {
          row24_col1: {
            type: "text",
            style: "header3",
            value: "Deviations",
          },
        },
      },
      {
        table_data: {
          table_header: [
            {
              data: {
                col1: {
                  type: "text",
                  style: "header3 center",
                  value: "Sales Deviation",
                },
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Deviations Details",
                },
                col2: {
                  type: "text",
                  style: "text1_b",
                  value: "Mitigates",
                },
                col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Deviation Level",
                },
                col4: {
                  type: "text",
                  style: "text1_b",
                  value: "Approved by",
                },
                col5: {
                  type: "text",
                  style: "text1_b",
                  value: "Approved Date & Time",
                },
              },
            },
          ],
          details: { id: "Sales Deviations" },
          repeat_criteria: {
            length: "data",
            module: "Overall_Eligibility",
            field: "Sales_Deviations",
          },
          datalist: [
            {
              data: {
                col1: {
                  type: "object",
                  style: "text1 w40",
                  field: "Deviation",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  field: "Mitigant",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  field: "Deviation_Level",
                },
                col4: {
                  type: "object",
                  style: "text1",
                  field: "Approved_By",
                },
                col5: {
                  type: "object",
                  style: "text1",
                  field: "Approved_By_Date_Time",
                },
              },
            },
          ],
        },
      },
      {
        table_data: {
          table_header: [
            {
              data: {
                col1: {
                  type: "text",
                  style: "header3 center",
                  value: "Case Level",
                },
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Deviations Details",
                },
                col2: {
                  type: "text",
                  style: "text1_b",
                  value: "Mitigates",
                },
                col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Deviation Level",
                },
                col4: {
                  type: "text",
                  style: "text1_b",
                  value: "Approved by",
                },
                col5: {
                  type: "text",
                  style: "text1_b",
                  value: "Approved Date & Time",
                },
              },
            },
          ],
          details: { id: "CASE_LEVEL" },
          repeat_criteria: {
            length: "data",
            module: "Overall_Eligibility",
            field: "Credit_Deviation",
          },
          datalist: [
            {
              data: {
                col1: {
                  type: "object",
                  style: "text1 w40",
                  field: "Deviation",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  field: "Mitigant",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  field: "Deviation_Level",
                },
                col4: {
                  type: "object",
                  style: "text1",
                  field: "Approved_By",
                },
                col5: {
                  type: "object",
                  style: "text1",
                  field: "Approved_By_Date_and_Time",
                },
              },
            },
          ],
        },
      },
      {
        table_data: {
          table_header: [
            {
              data: {
                col1: {
                  type: "text",
                  style: "header3 center",
                  value: "Manual Deviations",
                },
              },
            },
            {
              data: {
                col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Deviations Details",
                },
                col2: {
                  type: "text",
                  style: "text1_b",
                  value: "Mitigates",
                },
                col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Deviation Level",
                },
                col4: {
                  type: "text",
                  style: "text1_b",
                  value: "Approved by",
                },
                col5: {
                  type: "text",
                  style: "text1_b",
                  value: "Approved Date & Time",
                },
              },
            },
          ],
          details: { id: "Manual_Deviations" },
          repeat_criteria: {
            length: "data",
            module: "Overall_Eligibility",
            field: "Manual_Deviations",
          },
          datalist: [
            {
              data: {
                col1: {
                  type: "object",
                  style: "text1 w40",
                  field: "Deviation.name",
                },
                col2: {
                  type: "object",
                  style: "text1",
                  field: "Mitigant",
                },
                col3: {
                  type: "object",
                  style: "text1",
                  field: "DeviationLevel",
                },
                col4: {
                  type: "object",
                  style: "text1",
                  field: "Approved_By",
                },
                col5: {
                  type: "object",
                  style: "text1",
                  field: "Approved_By_Date_and_Time",
                },
              },
            },
          ],
        },
      },
      {
        data: {
          row25_col1: {
            type: "text",
            style: "header2",
            value: "Reports & Verifications attached",
          },
        },
      },
      {
        list_data: {
          repeat_criteria: { length: "key", module: "Contacts" },
          datalist: [
            {
              data: {
                row1_col1: {
                  type: "key",
                  style: "header3",
                  module: "Contacts",
                },
              },
            },
            {
              data: {
                row25_col1: {
                  type: "text",
                  style: "header3",
                  value: "Documents Uploaded",
                },
              },
            },
            {
              data: {
                row25_col1: {
                  type: "text",
                  style: "text1_b",
                  value: "Attachment",
                },
                row25_col2: {
                  type: "text",
                  style: "text1_b",
                  value: "Attached - YES / NO",
                },
                row25_col3: {
                  type: "text",
                  style: "text1_b",
                  value: "Attachment",
                },
                row25_col4: {
                  type: "text",
                  style: "text1_b",
                  value: "Attached - YES / NO",
                },
              },
            },
            {
              condition: "(c1_||c2_)",
              data: {
                row25_col1: {
                  type: "text",
                  style: "text1",
                  value: "Consumer CIBIL Report",
                },
                row25_col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c24_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No",
                    condition: "c25_",
                  },
                ],
                row25_col3: {
                  type: "text",
                  style: "text1",
                  value: "Perfios Report",
                },
                row25_col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c30_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No",
                    condition: "c31_",
                  },
                ],
              },
            },
            {
              data: {
                row25_col1: {
                  type: "text",
                  style: "text1",
                  value: "GST Report (Karza)",
                },
                row25_col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c32_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No",
                    condition: "c33_",
                  },
                ],
                row25_col3: {
                  type: "text",
                  style: "text1",
                  value: "Current Address Proof",
                },
                row25_col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c34_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No",
                    condition: "c35_",
                  },
                ],
              },
            },
            {
              data: {
                row25_col1: {
                  type: "text",
                  style: "text1",
                  value: "Ownership Proof",
                },
                row25_col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c36_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No",
                    condition: "c37_",
                  },
                ],
                row25_col3: {
                  type: "text",
                  style: "text1",
                  value: "Proof of relationship with Owner",
                },
                row25_col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c38_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No",
                    condition: "c39_",
                  },
                ],
              },
            },
            {
              condition: "(c1_ || c2_)",
              data: {
                row25_col1: {
                  type: "text",
                  style: "text1",
                  value: "Professional degree certification",
                },
                row25_col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c40_",
                  },
                  { type: "text", style: "text1", value: "No" },
                ],
                row25_col3: {
                  type: "text",
                  style: "text1",
                  value: "Salary Slip",
                },
                row25_col4: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c42_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No",
                    condition: "c43_",
                  },
                ],
              },
            },
            {
              condition: "c3_",
              data: {
                row25_col1: {
                  type: "text",
                  style: "text1",
                  value: "Udyam Proof",
                },
                row25_col2: [
                  {
                    type: "text",
                    style: "text1",
                    value: "Yes",
                    condition: "c28_",
                  },
                  {
                    type: "text",
                    style: "text1",
                    value: "No",
                    condition: "c29_",
                  },
                ],
                row25_col3: { type: "text", style: "text1", value: "" },
                row25_col4: {
                  type: "text",
                  style: "text1_b",
                  value: "",
                },
              },
            },
            {
              table_data: {
                table_header: [
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "header3",
                        value: "Photograph uploaded",
                      },
                    },
                  },
                  {
                    data: {
                      col1: {
                        type: "text",
                        style: "text1_b",
                        value: "Fi Address Type",
                      },
                      col2: {
                        type: "text",
                        style: "text1_b",
                        value: "Attachment Status",
                      },
                    },
                  },
                ],
                details: { id: "Field_Investigation" },
                repeat_criteria: {
                  length: "data",
                  module: "Contacts",
                  path: "Field_Investigation",
                },
                datalist: [
                  {
                    data: {
                      col1: {
                        type: "object",
                        style: "text1",
                        field: "Address_Type",
                      },
                      col2: [
                        {
                          type: "text",
                          style: "text1",
                          value: "Yes",
                          condition: "c44_",
                        },
                        { type: "text", style: "text1", value: "No" },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    ],
    details: { id: "main" },
  },
};
var condition_keys = {
  c1_: {
    condition_list: [
      {
        1: {
          module: "Accounts",
          field: "Loan_Product_Type",
          operator: "equal",
          value: "Personal Loan",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c2_: {
    condition_list: [
      {
        1: {
          module: "Accounts",
          field: "Loan_Product_Type",
          operator: "equal",
          value: "Professional Loan",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c3_: {
    condition_list: [
      {
        1: {
          module: "Accounts",
          field: "Loan_Product_Type",
          operator: "equal",
          value: "Business Loan",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c4_: {
    condition_list: [
      {
        1: {
          module: "Accounts",
          field: "Loan_Product_Type",
          operator: "equal",
          value: "Business Loan",
        },
      },
      {
        2: {
          module: "Accounts",
          field: "Loan_Product_Type",
          operator: "equal",
          value: "Business Loan2",
        },
      },
    ],
    condition_pattern: "(1 && 2)",
  },
  c5_: {
    condition_list: [
      {
        1: {
          module: "Accounts",
          field: "Product_Program",
          operator: "strict_equal",
          value: "VF Repayment Surrogate",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c6_: {
    condition_list: [
      {
        1: {
          field: "Dedupe_Consideration",
          operator: "equal",
          value: "Yes",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c7_: {
    condition_list: [
      {
        1: { field: "isActive", operator: "equal", value: true },
        2: { field: "additional_row", operator: "equal", value: true },
      },
    ],
    condition_pattern: "(1||2)",
  },
  c8_: {
    condition_list: [
      {
        1: {
          field: "Amber_industry",
          module: "Contacts",
          operator: "equal",
          value: "Y",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c9_: {
    condition_list: [
      {
        1: {
          field: "Amber_industry",
          module: "Contacts",
          operator: "equal",
          value: "N",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c10_: {
    condition_list: [
      { 1: { field: "Verified", operator: "equal", value: "Yes" } },
    ],
    condition_pattern: "(1)",
  },
  c11_: {
    condition_list: [
      { 1: { field: "Verified", operator: "equal", value: "No" } },
    ],
    condition_pattern: "(1)",
  },
  c12_: {
    condition_list: [
      {
        1: {
          field: "OTP_Verified",
          module: "Contacts",
          operator: "equal",
          value: "OTP verified successfully",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c13_: {
    condition_list: [
      {
        1: {
          field: "OTP_Verified",
          module: "Contacts",
          operator: "equal",
          value: "OTP not verified",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  ca12_: {
    condition_list: [
      {
        1: {
          field: "OTP_Verified",
          module: "Accounts",
          operator: "equal",
          value: "OTP verified successfully",
        },
      },
    ],
    condition_pattern: "(c14_&&1)",
  },
  ca13_: {
    condition_list: [
      {
        1: {
          field: "OTP_Verified",
          module: "Accounts",
          operator: "equal",
          value: "OTP not verified",
        },
      },
    ],
    condition_pattern: "(c14_&&1)",
  },
  c14_: {
    condition_list: [
      {
        1: {
          field: "Applicants_Type",
          module: "Contacts",
          operator: "equal",
          value: "Applicant",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c15_: {
    condition_list: [
      {
        1: {
          field: "Applicants_Type",
          module: "Contacts",
          operator: "equal",
          value: "Co-applicant",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c16_: {
    condition_list: [
      {
        1: {
          field: "Applicants_Type",
          module: "Contacts",
          operator: "equal",
          value: "Guarantor",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c17_: {
    condition_list: [
      {
        1: {
          field: "EPFO_Status",
          module: "Contacts.Employment_Details",
          operator: "equal",
          value: "EPFO Active",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c18_: {
    condition_list: [
      {
        1: {
          field: "EPFO_Status",
          module: "Contacts.Employment_Details",
          operator: "equal",
          value: "EPFO not active for this company",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c19_: {
    condition_list: [
      {
        1: {
          field: "GSTIN_Data",
          module: "Contacts.Bank_Details",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf7_: {
    condition_list: [
      {
        1: {
          field: "Consider_for_Eligibility",
          operator: "equal",
          value: true,
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c20_: {
    condition_list: [
      {
        1: {
          field: "Annual_Turnover_CY",
          module: "Contacts.Financial_Analysis",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c21_: {
    condition_list: [
      {
        1: {
          field: "Turnover_PY_in_Lakhs",
          module: "Contacts.Bank_Details",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c22_: {
    condition_list: [
      {
        1: {
          field: "Previous_year_Turnover_PY",
          module: "Contacts.Financial_Analysis",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c23_: {
    condition_list: [
      {
        1: {
          field: "Account_Name.Created_Time",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c24_: {
    condition_list: [
      {
        1: {
          field: "CIBIL_Report_Details",
          module: "Contacts.CIBIL_Details",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c25_: {
    condition_list: [
      {
        1: {
          field: "CIBIL_Report_Details",
          module: "Contacts.CIBIL_Details",
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c28_: {
    condition_list: [
      {
        1: {
          field: "Upload_Proof_of_Current_Address",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c29_: {
    condition_list: [
      {
        1: {
          field: "Upload_Proof_of_Current_Address",
          module: "Contacts",
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c30_: {
    condition_list: [
      {
        1: {
          field: "Bank_account_informations",
          module: "Contacts.Bank_Details",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c31_: {
    condition_list: [
      {
        1: {
          field: "Bank_account_informations",
          module: "Contacts.Bank_Details",
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c32_: {
    condition_list: [
      {
        1: {
          field: "GSTIN_Data",
          module: "Contacts.Bank_Details",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c33_: {
    condition_list: [
      {
        1: {
          field: "GSTIN_Data",
          module: "Contacts.Bank_Details",
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c34_: {
    condition_list: [
      {
        1: {
          field: "Upload_Proof_of_Current_Address",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c35_: {
    condition_list: [
      {
        1: {
          field: "Upload_Proof_of_Current_Address",
          module: "Contacts",
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c36_: {
    condition_list: [
      {
        1: {
          field: "KYC_Upload_Ownership_Proof",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c37_: {
    condition_list: [
      {
        1: {
          field: "KYC_Upload_Ownership_Proof",
          module: "Contacts",
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c38_: {
    condition_list: [
      {
        1: {
          field: "Relationship_with_Owner",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c39_: {
    condition_list: [
      {
        1: {
          field: "Relationship_with_Owner",
          module: "Contacts",
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c40_: {
    condition_list: [
      {
        1: {
          field: "Educational_Degree_Proof",
          module: "Contacts.Employment_Details",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c41_: {
    condition_list: [
      {
        1: {
          field: "Educational_Degree_Proof",
          module: "Contacts.Employment_Details",
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c42_: {
    condition_list: [
      {
        1: {
          field: "File_Upload",
          module: "Contacts.Employment_Details",
          subform: {
            name: "Employment_Proof",
            type: "locate_row",
            condition: "sf1_",
          },
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c43_: {
    condition_list: [
      {
        1: {
          field: "File_Upload",
          module: "Contacts.Employment_Details",
          subform: {
            name: "Employment_Proof",
            type: "locate_row",
            condition: "sf1_",
          },
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf1_: {
    condition_list: [
      {
        1: {
          field: "Employment_Proof",
          operator: "equal",
          value: "Salaryslip",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c26_: {
    condition_list: [
      {
        1: {
          field: "Outside_Front",
          module: "Contacts.Field_Investigation",
          subform: { type: "locate_row", condition: "sf1_" },
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c27_: {
    condition_list: [
      {
        1: {
          field: "Outside_Front",
          module: "Contacts.Field_Investigation",
          subform: { type: "locate_row", condition: "sf2_" },
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf2_: {
    condition_list: [
      { 1: { field: "FI_Type", operator: "equal", value: "KYC FI" } },
    ],
    condition_pattern: "(1)",
  },
  c44_: {
    condition_list: [
      { 1: { field: "Outside_Front", operator: "is_not_empty" } },
    ],
    condition_pattern: "(1)",
  },
  c45_: {
    condition_list: [
      {
        1: {
          field: "Financial_Co_applicant",
          module: "Contacts",
          operator: "equal",
          value: true,
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c46_: {
    condition_list: [
      {
        1: {
          field: "Posidex",
          module: "Contacts.Applicants_Details",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c47_: {
    condition_list: [
      {
        1: {
          module: "Contacts.internal_dedupe",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  r_coe: {
    condition_list: [
      {
        1: {
          field: "Required_Approval_stage",
          module: "Accounts",
          operator: "equal",
          value: "COE",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  r_bcom: {
    condition_list: [
      {
        1: {
          field: "Required_Approval_stage",
          module: "Accounts",
          operator: "equal",
          value: "BCOM",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  r_acom: {
    condition_list: [
      {
        1: {
          field: "Required_Approval_stage",
          module: "Accounts",
          operator: "equal",
          value: "ACOM",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  r_rcom: {
    condition_list: [
      {
        1: {
          field: "Required_Approval_stage",
          module: "Accounts",
          operator: "equal",
          value: "RCOM",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  r_zcom: {
    condition_list: [
      {
        1: {
          field: "Required_Approval_stage",
          module: "Accounts",
          operator: "equal",
          value: "ZCOM",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  r_ncm: {
    condition_list: [
      {
        1: {
          field: "Required_Approval_stage",
          module: "Accounts",
          operator: "equal",
          value: "NCM",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  r_ch: {
    condition_list: [
      {
        1: {
          field: "Required_Approval_stage",
          module: "Accounts",
          operator: "equal",
          value: "CH",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf3_: {
    condition_list: [
      {
        1: {
          field: "Choose_Repayment_Bank_A_C",
          operator: "equal",
          value: true,
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c48_: {
    condition_list: [
      {
        1: {
          field: "PAN_verification_Status",
          module: "Contacts",
          operator: "equal",
          value: "Yes",
        },
        2: {
          field: "PAN_Verified1",
          module: "Accounts",
          operator: "equal",
          value: "Yes",
        },
      },
    ],
    condition_pattern: "((1 && (c15_||c16_))||(2 && c14_))",
  },
  c49_: {
    condition_list: [
      {
        1: {
          field: "Upload_PAN",
          module: "Accounts",
          operator: "is_not_empty",
        },
        2: {
          field: "Upload_PAN",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "((c14_ && 1)||((c15_ || c16_) && 2))",
  },
  c50_: {
    condition_list: [
      {
        1: {
          field: "Consolidated_totalCredits",
          module: "Contact.Bank_Details",
          operator: "is_not_empty",
        },
        2: {
          field: "Consolidated_totalCredits",
          module: "Contact.Bank_Details",
          operator: "equal",
          value: 0,
        },
        3: {
          field: "Consolidated_totalCredits",
          module: "Contact.Bank_Details",
          operator: "equal",
          value: "0",
        },
      },
    ],
    condition_pattern: "(1 && !(2 || 3))",
  },
  c51_: {
    condition_list: [
      {
        1: {
          field: "Eligible_Loan_Amount",
          module: "Overall_Eligibility",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c52_: {
    condition_list: [
      {
        1: {
          field: "File_Upload_Front",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  IT1_: {
    condition_list: [
      {
        1: {
          field: "Identification_Type",
          module: "Contacts",
          operator: "equal",
          value: "Aadhar",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  IT2_: {
    condition_list: [
      {
        1: {
          field: "Identification_Type",
          module: "Contacts",
          operator: "equal",
          value: "Voter ID",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  IT3_: {
    condition_list: [
      {
        1: {
          field: "Identification_Type",
          module: "Contacts",
          operator: "equal",
          value: "Passport No",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  IT4_: {
    condition_list: [
      {
        1: {
          field: "Identification_Type",
          module: "Contacts",
          operator: "equal",
          value: "Driving License",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  IT5_: {
    condition_list: [
      {
        1: {
          field: "CA_Enter_Type_of_Rental_Proof_to_Upload",
          module: "Contacts",
          operator: "equal",
          value: "Gas cylinder bill",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  IT6_: {
    condition_list: [
      {
        1: {
          field: "CA_Enter_Type_of_Rental_Proof_to_Upload",
          module: "Contacts",
          operator: "equal",
          value: "Piped gas bill",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c53_: {
    condition_list: [
      {
        1: {
          field: "Com_Enter_type_of_ownership_to_be_uploaded",
          module: "Contacts",
          operator: "equal",
          value: "Electricity Bill",
        },
        2: {
          field: "Is_Communication_address_is_Rented_or_Owned",
          module: "Contacts",
          operator: "equal",
          value: "Owned",
        },
      },
    ],
    condition_pattern: "(1 && 2)",
  },
  c54_: {
    condition_list: [
      {
        1: {
          field: "Com_Enter_type_of_ownership_to_be_uploaded",
          module: "Contacts",
          operator: "equal",
          value: "Property Tax Receipt",
        },
        2: {
          field: "Is_Communication_address_is_Rented_or_Owned",
          module: "Contacts",
          operator: "equal",
          value: "Owned",
        },
      },
    ],
    condition_pattern: "(1 && 2)",
  },
  c55_: {
    condition_list: [
      {
        1: {
          field: "Enter_type_of_ownership_to_be_uploaded",
          module: "Contacts",
          operator: "equal",
          value: "Electricity Bill",
        },
        2: {
          field: "Is_KYC_address_is_Rented_or_Owned",
          module: "Contacts",
          operator: "equal",
          value: "Owned",
        },
      },
    ],
    condition_pattern: "(1 && 2)",
  },
  c56_: {
    condition_list: [
      {
        1: {
          field: "Enter_type_of_ownership_to_be_uploaded",
          module: "Contacts",
          operator: "equal",
          value: "Property Tax Receipt",
        },
        2: {
          field: "Is_KYC_address_is_Rented_or_Owned",
          module: "Contacts",
          operator: "equal",
          value: "Owned",
        },
      },
    ],
    condition_pattern: "(1 && 2)",
  },
  c57_: {
    condition_list: [
      {
        1: {
          field: "Permanent_Enter_type_of_ownership_to_be_uploaded",
          module: "Contacts",
          operator: "equal",
          value: "Electricity Bill",
        },
        2: {
          field: "Is_Permanent_address_is_Rented_or_Owned",
          module: "Contacts",
          operator: "equal",
          value: "Owned",
        },
      },
    ],
    condition_pattern: "(1 && 2)",
  },
  c58_: {
    condition_list: [
      {
        1: {
          field: "Permanent_Enter_type_of_ownership_to_be_uploaded",
          module: "Contacts",
          operator: "equal",
          value: "Property Tax Receipt",
        },
        2: {
          field: "Is_Permanent_address_is_Rented_or_Owned",
          module: "Contacts",
          operator: "equal",
          value: "Owned",
        },
      },
    ],
    condition_pattern: "(1 && 2)",
  },
  c59_: {
    condition_list: [
      {
        1: {
          field: "Upload_Document",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  Public_Pvt_LLP: {
    condition_list: [
      {
        1: {
          field: "Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Private Ltd",
        },
        2: {
          field: "Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Public Ltd",
        },
        3: {
          field: "Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Limited Liability Partnership",
        },
        4: {
          field: "Co_Applicant_Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Private Ltd",
        },
        5: {
          field: "Co_Applicant_Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Public Ltd",
        },
        6: {
          field: "Co_Applicant_Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Limited Liability Partnership",
        },
        7: {
          field: "Guarantor_Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Private Ltd",
        },
        8: {
          field: "Guarantor_Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Public Ltd",
        },
        9: {
          field: "Guarantor_Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Limited Liability Partnership",
        },
      },
    ],
    condition_pattern: "((1||2||3) || (4||5||6) || (7||8||9))",
  },
  Partnership: {
    condition_list: [
      {
        1: {
          field: "Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Partnership",
        },
        2: {
          field: "Co_Applicant_Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Partnership",
        },
        3: {
          field: "Guarantor_Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Partnership",
        },
      },
    ],
    condition_pattern: "(1 || 2 || 3)",
  },
  individual: {
    condition_list: [
      {
        1: {
          field: "Constitution_Type",
          module: "Contacts",
          operator: "is_empty",
        },
        2: {
          field: "Co_Applicant_Constitution_Type",
          module: "Contacts",
          operator: "is_empty",
        },
        3: {
          field: "Guarantor_Constitution_Type",
          module: "Contacts",
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "(((c14_&&1) || (c15_&&2) || (c16_&&3)) || Sole)",
  },
  individual_without_sole: {
    condition_list: [
      {
        1: {
          field: "Constitution_Type",
          module: "Contacts",
          operator: "is_empty",
        },
        2: {
          field: "Co_Applicant_Constitution_Type",
          module: "Contacts",
          operator: "is_empty",
        },
        3: {
          field: "Guarantor_Constitution_Type",
          module: "Contacts",
          operator: "is_empty",
        },
      },
    ],
    condition_pattern: "((c14_&&1) || (c15_&&2) || (c16_&&3))",
  },
  c60_: {
    condition_list: [
      {
        1: {
          field: "Entity_Enter_type_of_ownership_to_be_uploaded",
          module: "Contacts",
          operator: "equal",
          value: "Electricity Bill",
        },
        2: {
          field: "Is_Business_Address_is_Owned_or_Rented",
          module: "Contacts",
          operator: "equal",
          value: "Owned",
        },
      },
    ],
    condition_pattern: "(1 && 2)",
  },
  c61_: {
    condition_list: [
      {
        1: {
          field: "Entity_Enter_type_of_ownership_to_be_uploaded",
          module: "Contacts",
          operator: "equal",
          value: "Property Tax Receipt",
        },
        2: {
          field: "Is_Business_Address_is_Owned_or_Rented",
          module: "Contacts",
          operator: "equal",
          value: "Owned",
        },
      },
    ],
    condition_pattern: "(1 && 2)",
  },
  EP1_: {
    condition_list: [
      {
        1: {
          field: "Entity_proof",
          module: "Contacts",
          operator: "equal",
          value: "IT Returns",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  EP2_: {
    condition_list: [
      {
        1: {
          field: "Entity_proof",
          module: "Contacts",
          operator: "equal",
          value: "Shop & Establishment License",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  EP3_: {
    condition_list: [
      {
        1: {
          field: "Entity_proof",
          module: "Contacts",
          operator: "equal",
          value: "Importer-Exporter Code",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  EP4_: {
    condition_list: [
      {
        1: {
          field: "Entity_proof",
          module: "Contacts",
          operator: "equal",
          value: "FDA License",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  EP5_: {
    condition_list: [
      {
        1: {
          field: "Entity_proof",
          module: "Contacts",
          operator: "equal",
          value: "FSSAI License",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  EP6_: {
    condition_list: [
      {
        1: {
          field: "Entity_proof",
          module: "Contacts",
          operator: "equal",
          value: "Udhyog Aadhar",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  EP7_: {
    condition_list: [
      {
        1: {
          field: "Entity_proof",
          module: "Contacts",
          operator: "equal",
          value: "GST Certificate",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  EP8_: {
    condition_list: [
      {
        1: {
          field: "Entity_proof",
          module: "Contacts",
          operator: "equal",
          value: "Vehicle RC",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  EP9_: {
    condition_list: [
      {
        1: {
          field: "Entity_proof",
          module: "Contacts",
          operator: "equal",
          value: "Udyam",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf4_: {
    condition_list: [
      { 1: { field: "Verified", operator: "equal", value: "Yes" } },
    ],
    condition_pattern: "(1)",
  },
  sf5_: {
    condition_list: [
      { 1: { field: "Upload_Document", operator: "is_not_empty" } },
    ],
    condition_pattern: "(1)",
  },
  sf9_: {
    condition_list: [
      {
        1: {
          field: "Address_proof_Front_and_Back",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf10_: {
    condition_list: [
      { 1: { field: "Address_proof_Back", operator: "is_not_empty" } },
    ],
    condition_pattern: "(1)",
  },
  sf11_: {
    condition_list: [
      { 1: { field: "Pan_Doc_upload1", operator: "is_not_empty" } },
    ],
    condition_pattern: "(1)",
  },
  sf12_: {
    condition_list: [
      { 1: { field: "Document_Image", operator: "is_not_empty" } },
    ],
    condition_pattern: "(1)",
  },
  sf13_: {
    condition_list: [
      {
        1: {
          field: "Address_Type",
          operator: "equal",
          value: "Communication Address",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf14_: {
    condition_list: [
      {
        1: {
          field: "Address_Type",
          operator: "equal",
          value: "Office Address",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf15_: {
    condition_list: [
      {
        1: {
          field: "Address_Type",
          operator: "equal",
          value: "Business Address",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf16_: {
    condition_list: [
      { 1: { field: "Created_Time", operator: "is_not_empty" } },
    ],
    condition_pattern: "(1)",
  },
  sf17_: {
    condition_list: [
      {
        1: {
          field: "Address_Type",
          operator: "equal",
          value: "Office Address",
        },
        2: {
          field: "Address_Type",
          operator: "equal",
          value: "Business Address",
        },
        3: {
          field: "Address_Type",
          operator: "equal",
          value: "Professional Address",
        },
        4: {
          field: "Type_of_Employment",
          operator: "equal",
          value: "Salaried",
        },
        5: {
          field: "Type_of_Employment",
          operator: "equal",
          value: "Self Employed Non Professional",
        },
        6: {
          field: "Type_of_Employment",
          operator: "equal",
          value: "Self Employed Professional",
        },
        7: { field: "Constitution_Type", operator: "is_not_empty" },
      },
    ],
    condition_pattern: "((1 && 4)||(2 && (5 || 7))||(3 && 6))",
  },
  sf18_: {
    condition_list: [
      { 1: { field: "Gross_Receipts", operator: "is_not_empty" } },
    ],
    condition_pattern: "(1)",
  },
  c62_: {
    condition_list: [
      {
        1: {
          field: "BP_Name",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c63_: {
    condition_list: [
      {
        1: {
          field: "Upload_Proof_of_Current_Address",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c64_: {
    condition_list: [
      {
        1: {
          field: "Com_Consumer_Name",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c65_: {
    condition_list: [
      {
        1: {
          field: "Com_Customer_Name",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c66_: {
    condition_list: [
      {
        1: {
          field: "Is_Business_GST_Registered",
          module: "Contacts",
          operator: "equal",
          value: true,
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf6_: {
    condition_list: [
      { 1: { field: "Reassigned", operator: "equal", value: false } },
    ],
    condition_pattern: "(1)",
  },
  c67_: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Accounts",
          operator: "not_equal",
          value: "VF Repayment Surrogate",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c68_: {
    condition_list: [
      {
        1: {
          field: "Landline_Number",
          module: "Contacts.Employment_Details",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  Sole: {
    condition_list: [
      {
        1: {
          field: "Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Sole Proprietor",
        },
        2: {
          field: "Co_Applicant_Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Sole Proprietor",
        },
        3: {
          field: "Guarantor_Constitution_Type",
          module: "Contacts",
          operator: "equal",
          value: "Sole Proprietor",
        },
      },
    ],
    condition_pattern: "((c14_ && 1) || (c15_ && 2) || (c16_ && 3))",
  },
  Non_Sole: {
    condition_list: [
      {
        1: {
          field: "Constitution_Type",
          module: "Contacts",
          operator: "not_equal",
          value: "Sole Proprietor",
        },
        2: {
          field: "Co_Applicant_Constitution_Type",
          module: "Contacts",
          operator: "not_equal",
          value: "Sole Proprietor",
        },
        3: {
          field: "Guarantor_Constitution_Type",
          module: "Contacts",
          operator: "not_equal",
          value: "Sole Proprietor",
        },
      },
    ],
    condition_pattern: "((c14_ && 1) || (c15_ && 2) || (c16_ && 3))",
  },
  SENP: {
    condition_list: [
      {
        1: {
          field: "Applicant_Employment_Type",
          module: "Contacts",
          operator: "equal",
          value: "Self Employed Non Professional",
        },
        2: {
          field: "Co_Applicant_Employment_Type",
          module: "Contacts",
          operator: "equal",
          value: "Self Employed Non Professional",
        },
        3: {
          field: "Guarantor_Employment_Type",
          module: "Contacts",
          operator: "equal",
          value: "Self Employed Non Professional",
        },
      },
    ],
    condition_pattern: "((c14_ && 1) || (c15_ && 2) || (c16_ && 3))",
  },
  SEP: {
    condition_list: [
      {
        1: {
          field: "Applicant_Employment_Type",
          module: "Contacts",
          operator: "equal",
          value: "Self Employed Professional",
        },
        2: {
          field: "Co_Applicant_Employment_Type",
          module: "Contacts",
          operator: "equal",
          value: "Self Employed Professional",
        },
        3: {
          field: "Guarantor_Employment_Type",
          module: "Contacts",
          operator: "equal",
          value: "Self Employed Professional",
        },
      },
    ],
    condition_pattern: "((c14_ && 1) || (c15_ && 2) || (c16_ && 3))",
  },
  gov: {
    condition_list: [
      {
        1: {
          field: "Company_Category",
          module: "Contacts.Employment_Details",
          operator: "equal",
          value: "Government",
        },
      },
    ],
    condition_pattern: "((c14_ && 1) || (c15_ && 2) || (c16_ && 3))",
  },
  SAL: {
    condition_list: [
      {
        1: {
          field: "Applicant_Employment_Type",
          module: "Contacts",
          operator: "equal",
          value: "Salaried",
        },
        2: {
          field: "Co_Applicant_Employment_Type",
          module: "Contacts",
          operator: "equal",
          value: "Salaried",
        },
        3: {
          field: "Guarantor_Employment_Type",
          module: "Contacts",
          operator: "equal",
          value: "Salaried",
        },
      },
    ],
    condition_pattern: "((c14_ && 1) || (c15_ && 2) || (c16_ && 3))",
  },
  FINANCIAL: {
    condition_list: [
      {
        1: {
          field: "Financial_Co_applicant",
          module: "Contacts",
          operator: "equal",
          value: true,
        },
      },
    ],
    condition_pattern: "((c14_ && true) || (c15_ && 1) || (c16_ && 1))",
  },
  ge_coe: {
    condition_list: [
      {
        1: {
          field: "Group_Exposure",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "L1",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  ge_bcom: {
    condition_list: [
      {
        1: {
          field: "Group_Exposure",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "L2",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  ge_acom: {
    condition_list: [
      {
        1: {
          field: "Group_Exposure",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "L3",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  ge_rcom: {
    condition_list: [
      {
        1: {
          field: "Group_Exposure",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "L4",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  ge_zcom: {
    condition_list: [
      {
        1: {
          field: "Group_Exposure",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "L5",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  ge_ncm: {
    condition_list: [
      {
        1: {
          field: "Group_Exposure",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "L6",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  ge_ch: {
    condition_list: [
      {
        1: {
          field: "Group_Exposure",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "L7",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c69_: {
    condition_list: [
      {
        1: {
          field: "Sherlock_output_details",
          module: "Contacts.Applicants_Details",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c70_: {
    condition_list: [
      {
        1: {
          field: "Business_address_proof_failed",
          module: "Contacts",
          operator: "equal",
          value: false,
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c71_: {
    condition_list: [
      {
        1: {
          field: "Createdby_Role",
          module: "Accounts",
          operator: "contain",
          value: "DSA",
        },
        2: {
          field: "Createdby_Role",
          module: "Accounts",
          operator: "contain",
          value: "DST",
        },
      },
    ],
    condition_pattern: "(1 || 2)",
  },
  c72_: {
    condition_list: [
      {
        1: {
          field: "KYC_Validated",
          module: "Contacts",
          operator: "equal",
          value: "OCR Check",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c73_: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c74_: {
    condition_list: [
      {
        1: {
          field: "DSA_DST_Name",
          module: "Accounts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c75_: {
    condition_list: [
      {
        1: {
          field: "DSA_DST_Mobile",
          module: "Accounts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c76_: {
    condition_list: [
      {
        1: {
          field: "DSA_DST_Email_ID",
          module: "Accounts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  sf8_: {
    condition_list: [
      { 1: { field: "Primary_GST", operator: "equal", value: true } },
    ],
    condition_pattern: "(1)",
  },
  c77_: {
    condition_list: [
      {
        1: {
          field: "MCA_detail",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c78_: {
    condition_list: [
      {
        1: {
          field: "Sole_Proprietor_Docs",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c79_: {
    condition_list: [
      {
        1: {
          field: "Primary_GST_Data",
          module: "Contacts",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c80_: {
    condition_list: [
      {
        1: {
          field: "Employer_name",
          module: "Contacts.Employment_Details",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c81_: {
    condition_list: [
      {
        1: {
          field: "countDebits",
          module: "Overall_Eligibility",
          operator: "is_not_empty",
        },
        2: {
          field: "countDebits",
          module: "Overall_Eligibility",
          operator: "not_equal",
          value: "0",
        },
      },
    ],
    condition_pattern: "(1&&2)",
  },
  c82_: {
    condition_list: [
      {
        1: {
          field: "Type_of_Profession",
          module: "Contacts.Employment_Details",
          operator: "equal",
          value: "Doctor",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c83_: {
    condition_list: [
      {
        1: {
          field: "Type_of_Profession",
          module: "Contacts.Employment_Details",
          operator: "equal",
          value: "CS",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c84_: {
    condition_list: [
      {
        1: {
          field: "Type_of_Profession",
          module: "Contacts.Employment_Details",
          operator: "equal",
          value: "CA",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c85_: {
    condition_list: [
      {
        1: {
          field: "Type_of_Profession",
          module: "Contacts.Employment_Details",
          operator: "equal",
          value: "CMA",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c86_: {
    condition_list: [
      {
        1: {
          field: "Professional_Verification_Yes_No",
          module: "Contacts.Employment_Details",
          operator: "equal",
          value: "Yes",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c87_: {
    condition_list: [
      {
        1: {
          field: "Type_of_Profession",
          module: "Contacts.Employment_Details",
          operator: "not_equal",
          value: "Doctor",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  re_GST: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "GST",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  re_BTO: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "Banking Turnover product",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  re_NonMetro: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "Banking Product Non-Metro",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  re_CashFlow: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "Cash Flow based assessment program",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  re_FSA: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "Income Program (Financials based)",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  re_Income: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "Income",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  re_VF: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "VF Repayment Surrogate",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  re_ABB: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "ABB",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  re_template: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "Template Product",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  re_CIFCL: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Overall_Eligibility",
          operator: "equal",
          value: "CIFCL Employee Loan",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c88_: {
    condition_list: [
      {
        1: {
          field: "KYC_Validated",
          module: "Contacts",
          operator: "equal",
          value: "Aadhar KYC Digilocker",
        },
      },
    ],
    condition_pattern: "(1)",
  },

  c89_: {
    condition_list: [
      {
        1: {
          field: "Comments",
          module: "Accounts.In_principle",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c90_: {
    condition_list: [
      {
        1: {
          field: "Comment",
          module: "Accounts.In_principle",
          operator: "is_not_empty",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c91_: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Accounts",
          operator: "not_equal",
          value: "VF Repayment Surrogate",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c92_: {
    condition_list: [
      {
        1: {
          field: "Product_Program",
          module: "Accounts",
          operator: "not_equal",
          value: "VF Repayment Surrogate",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c93_: {
    condition_list: [
      {
        1: {
          field: "UDYAM_Registered",
          module: "Contacts.Borrower",
          operator: "equal",
          value: "Yes",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  c94_: {
    condition_list: [
      {
        1: {
          field: "Lead_Source",
          module: "Contacts.Borrower",
          operator: "equal",
          value: "Yes",
        },
      },
    ],
    condition_pattern: "(1)",
  },
  // Appraiser_Comments condition key removed – no longer needed.
  // New Appraiser Comments table reads pre-filtered Appraiser_Comments_Master array.
  sf219_:{
        condition_list: [
            {
                1: {
                field: "Comments_Type",
                operator: "contain",
                value: "Internal User Comment"
              }
            }
        ],
        condition_pattern: "(1)"
    }
};
export default function Report_Keys({ cur_record_id }) {
  const [reportKeys, setReportKeys] = useState(report_keys_local);
  const [conditionKeys, setConditionKeys] = useState(condition_keys);
  const [loading, setLoading] = useState(true);

  async function getrl_ext(parent_module, rl_name, parent_id, ext_name) {
    var related_out = {};
    try {
      const Banking_recs = await window.ZOHO.CRM.CONNECTION.invoke(
        "zohocrmall",
        {
          method: "GET",
          url:
            "https://www.zohoapis.in/crm/v2.1/" +
            parent_module +
            "/" +
            parent_id +
            "/" +
            rl_name,
          param_type: 1,
          headers: { "X-EXTERNAL": parent_module + "." + ext_name },
        }
      );
      var related = Banking_recs.details.statusMessage;

      if (related) {
        if (Object.keys(related).includes("data")) {
          related_out = related.data;
        } else {
          let related_keys = Object.keys(related);
          var related_key = "";
          for (let rr_i = 0; rr_i < related_keys.length; rr_i++) {
            const rr_e = related_keys[rr_i];
            if (related_keys[rr_i] !== "$responseHeaders")
              related_key = related_keys[rr_i];
          }
          if (related_key) related_out = related[related_key][0];
        }
      }
    } catch (err) {
      if (window.debugging) console.log("getrecord", err);
      related_out = {};
    }
    return related_out;
  }
  function checkKeys(obj, keys) {
    // Get the keys of the object
    const objectKeys = Object.keys(obj);

    // Check if every key in the list is present in the object keys
    return keys.every((key) => objectKeys.includes(key));
  }
  async function download_file(file_id) {
    // const file = await window.ZOHO.CRM.CONNECTION.invoke("zohocrmall", {
    //     "method": "GET", "url": "https://www.zohoapis.in/crm/v6/files?id=" + file_id,
    //     "param_type": 1,
    // });
    var config = {
      id: file_id,
    };
    const file = await window.ZOHO.CRM.API.getFile(config);
    if (window.debugging) console.log("file", file);
    return JSON.parse(await file.text());
  }

  const isObject = (value) => {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  };

  const getType = (value) => {
    if (Array.isArray(value)) {
      return "array";
    } else if (isObject(value)) {
      return "object";
    } else {
      return typeof value;
    }
  };

  async function load_keys(params) {
    try {
      var keys = await getrl_ext(
        "Settings_Module",
        "Attachments",
        "CAM",
        "API_Name"
      );
      //console.log(keys);
      var temp_report_keys = {};
      var temp_condition_keys = {};
      keys.forEach(async (attele) => {
        // const attele = keys[ati];
        const att_keys = ["File_Name", "$file_id"];
        if (checkKeys(attele, att_keys)) {
          if (window.debugging) console.log(attele["$file_id"]);
          if (attele["File_Name"] == "report_keys.json") {
            let downloaded_file = await download_file(attele["$file_id"]);
            temp_report_keys =
              getType(downloaded_file) != "object"
                ? JSON.parse(downloaded_file)
                : downloaded_file;
            let report_keys_loc = { ...temp_report_keys };
            report_keys_local = report_keys_loc;
            setReportKeys(temp_report_keys);
            // setreport_keys_local(report_keys_loc);
          } else if (attele["File_Name"] == "condition_keys.json") {
            let downloaded_file = await download_file(attele["$file_id"]);
            temp_condition_keys =
              getType(downloaded_file) != "object"
                ? JSON.parse(downloaded_file)
                : downloaded_file;
            let condition_key = { ...temp_condition_keys };
            // setcondition_keys(condition_key);
            condition_keys = condition_key;
            setConditionKeys(temp_condition_keys);
          }
        }
      });

      setLoading(false);
    } catch (error) {
      //console.error("Error loading keys:", error);
      setLoading(false);
    }
  }
  useEffect(() => {
    //console.log("useEffect triggered!");
    load_keys();
    //console.log("reportKeys ",reportKeys,"conditionKeys ",conditionKeys);
  }, [cur_record_id]);
  if (window.debugging)
    console.log(
      "condition_keys",
      condition_keys,
      "report_keys_local",
      report_keys_local
    );
  // if (window.debugging)
  console.log(
    "Rendering with data:",
    cur_record_id,
    report_keys_local,
    condition_keys
  );
  if (loading) return <div>Loading...</div>;
  if (!cur_record_id || !reportKeys || !conditionKeys)
    return (
      <center>
        <div>No data available</div>
      </center>
    );

  // return <TableJS cur_record_id={cur_record_id} report_keys={reportKeys} condition_keys={conditionKeys} />;
  return cur_record_id && report_keys_local != {} && condition_keys != {} ? (
    <TableJS
      cur_record_id={cur_record_id}
      report_keys={report_keys_local}
      condition_keys={condition_keys}
    />
  ) : (
    // <>Test</>
    <></>
  );
}