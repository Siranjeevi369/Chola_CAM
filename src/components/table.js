/* eslint-disable no-loop-func */
import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
// import TableHead from '@mui/material/TableHead';
import TableRow from "@mui/material/TableRow";
import Box from "@mui/material/Box";
import { useEffect, useState, useRef } from "react";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import LinearProgress from "@mui/material/LinearProgress";
import Typography from "@mui/material/Typography";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
// import Stack from '@mui/material/Stack';
import jsPDF from "jspdf";
import "jspdf-autotable";
import { type } from "@testing-library/user-event/dist/type";
import conditions from "./condition_keys";
import Preview_Image1 from "./Preview_Image1";
import { Button } from "@mui/material";

function ec(params) {
  return window.ZSEC.Encoder.encodeForHTML(params);
}

//========== NOTES MERGE LOGIC START =================

function decodeHtml(encoded) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = encoded;
  return textarea.value;
}

const decodeBase64 = (str) => {
  try {
    // atob can throw for invalid base64
    const binary = atob(str);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch (e) {
    return str;
  }
};

function normalizeNoteHtml(raw) {
  if (!raw && raw !== "") return "";
  let s = raw;
  try {
    s = decodeHtml(s);
  } catch (_) {}

  // try base64 decode if it decodes to something different
  try {
    const b = decodeBase64(s);
    if (b && b !== s) s = b;
  } catch (_) {}

  // if JSON encoded, extract common fields
  try {
    const parsed = JSON.parse(s);
    if (!parsed) return "";
    if (Array.isArray(parsed)) {
      return parsed
        .map((it) => it?.Notes_Comment || it?.Note_Content || it?.Content || JSON.stringify(it))
        .join("<br><br>");
    }
    return (
      parsed?.Notes_Comment || parsed?.Note_Content || parsed?.Content || JSON.stringify(parsed)
    );
  } catch (_) {
    return s;
  }
}

// Helper: cache and fetch Notes for an Account and normalize structure
const __notesCache = {};
async function fetchNotesForAccount(accId) {
  if (!accId) return [];
  if (__notesCache[accId]) return __notesCache[accId];
  try {
    const NotesResp = await window.ZOHO.CRM.API.getRelatedRecords({
      Entity: "Accounts",
      RecordID: accId,
      RelatedList: "Notes",
      page: 1,
      per_page: 200,
      sort_order: "desc",
      sort_by: "Created_Time",
    });
    let extractedNotes = Array.isArray(NotesResp?.data) ? NotesResp.data : [];
    // normalize note shape
    extractedNotes = extractedNotes.map((n) => ({
      id: n?.id,
      Note_Content: n?.Note_Content || n?.Content || n?.note_content || "",
    }));
    __notesCache[accId] = extractedNotes;
    return extractedNotes;
  } catch (e) {
    if (window.debugging) console.log("fetchNotesForAccount", e);
    return [];
  }
}

function mergeCommentWithNotes(commentStr, notesArray) {
  if (!commentStr) return commentStr;
  let parsed;
  try {
    parsed = JSON.parse(commentStr);
  } catch {
    return commentStr;
  }
  if (!Array.isArray(parsed.Notes)) return commentStr;
  const contents = [];
  parsed.Notes.forEach((noteId) => {
    const matchedNote = notesArray.find((note) => String(note.id) === String(noteId));
    if (matchedNote) {
      const normalized = normalizeNoteHtml(matchedNote.Note_Content || matchedNote.Content || matchedNote.note_content || "");
      if (normalized) contents.push(normalized);
    }
  });
  return contents.length > 0 ? contents.join("<br><br>") : commentStr;
}

//========== NOTES MERGE LOGIC END =================

if (typeof window === "object") {
  if (Object.keys(window).includes("debug")) {
    if (window.debug) window.debugging = true;
  }
}
function checkKeys(obj, keys) {
  // Get the keys of the object
  const objectKeys = Object.keys(obj);

  // Check if every key in the list is present in the object keys
  return keys.every((key) => objectKeys.includes(key));
}
function CircularProgressWithLabel(props) {
  return (
    <Box sx={{ position: "relative", display: "inline-flex" }}>
      <CircularProgress size={50} {...props} />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          variant="caption"
          className="processpercent"
          component="div"
          color="text.secondary"
        >
          {`${Math.round(props.value)}%`}
        </Typography>
      </Box>
    </Box>
  );
}
const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});
var maxColumns = 0;
var parent_tbody = {};
export default function TableJS({
  cur_record_id,
  report_keys,
  condition_keys,
}) {
  if (window.debugging)
    console.log(
      "cur_record_id",
      cur_record_id,
      "report_keys",
      report_keys,
      "condition_keys",
      condition_keys
    );
  const [dataobject, setdataobject] = useState(null);
  const [summations, setsummations] = useState(null);
  const [progress, setProgress] = React.useState(5);
  const [snackProps, setSnackProps] = useState({
    open: false,
    msg: "",
    severity: "",
  });
  // const allow_states = ["Agent - Pending Final Submit", "Completed", "Pending Final Submit"];
  // const img_fields = ["Outside picture with business name board(Photo)", "Outside Front", "Outside Right Side", "Outside Left Side", "Other photo", "Agency Stamp & Sign", "Outside picture with Office name board", "Other photo (of interiors of house, vehicle, society board showing customer name etc..)", "Outside picture with name plate/plot no.", "Other Photo(Interior / Vehicle / Society Board) 1", "Other Photo(Interior / Vehicle / Society Board)", "Outside Picture with Office/Business Name Board", "Outside Picture with Name Plate / Plot No"];
  const table1Ref = useRef(null);
  const table2Ref = useRef(null);
  const isMobile = window.innerWidth <= 600;
  // var progress = 5;
  // const setProgress = (val) => {
  //     progress = progress + val;
  // }
  // var report_keys = {};
  // var condition_keys = {};
  useEffect(() => {
    setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 2));
    const fetchData = async () => {
      // var keys = await getrl_ext("Settings_Module","Attachments","CAM","API_Name");
      // console.log(keys);
      // for (let ati = 0; ati < keys.length; ati++) {
      //     const attele = keys[ati];
      //     const att_keys = ["File_Name","$file_id"];
      //     if(checkKeys(attele,att_keys)){
      //         console.log(attele["$file_id"]);
      //         if(attele["File_Name"]=="report_keys.json"){
      //             let downloaded_file = await download_file(attele["$file_id"]);
      //             // report_keys = {...temp_report_keys};
      //             report_keys = getType(downloaded_file)!="object"?JSON.parse(downloaded_file):downloaded_file;
      //         }else if(attele["File_Name"]=="condition_keys.json"){
      //             let downloaded_file = await download_file(attele["$file_id"]);
      //             condition_keys = {...temp_condition_keys};
      //             condition_keys = getType(downloaded_file)!="object"?JSON.parse(downloaded_file):downloaded_file;
      //         }
      //     }
      // }
      maxColumns =
        report_keys && report_keys.table_data && report_keys.table_data.datalist
          ? getMaxColumns(report_keys.table_data.datalist)
          : 0;
      parent_tbody =
        report_keys && report_keys.table_data && report_keys.table_data.details
          ? { details: report_keys.table_data.details }
          : {};
      try {
        var dataobject_copy = {};
        var constact_related = {};
        // setSnackProps({ "msg": "Hi", "open": true, "severity": "info" });
        if (window.debugging) console.log("cur_rec_id: ", cur_record_id);
        const get_rec_res = await window.ZOHO.CRM.API.getRecord({
          Entity: "Accounts",
          approved: "both",
          RecordID: cur_record_id,
        });
        let la_data = get_rec_res.data[0];
        var account_object = {};
        setProgress((prevProgress) =>
          prevProgress >= 100 ? 0 : prevProgress + 3
        );
        var cibilobject = {};
        try {
          const cIBILdata = await getRelatedRecords(
            "Accounts",
            cur_record_id,
            "CIBIL",
            "CIBIL_Details",
            true,
            false
          );
          //  window.ZOHO.CRM.API.getRelatedRecords({
          //     Entity: "Accounts", RecordID: cur_record_id, RelatedList: "CIBIL", page: 1, per_page: 200, sort_order: "desc", sort_by: "Created_Time"
          // });
          // cibilobject = await makeaoject("CIBIL_Details", cIBILdata.data);
          cibilobject = cIBILdata;
          constact_related = { ...cibilobject, ...constact_related };
          account_object = { ...cibilobject, ...account_object };
        } catch (errr) {
          if (window.debugging) console.log("CIBIL", false);
        }
        // setProgress(progress+1);
        setProgress((prevProgress) =>
          prevProgress >= 100 ? 0 : prevProgress + 2
        );
        try {
          const FI = await getRelatedRecords(
            "Accounts",
            cur_record_id,
            "FI",
            "Field_Investigation",
            true,
            false
          );
          constact_related = { ...FI, ...constact_related };
          account_object = { ...FI, ...account_object };
        } catch (errr) {
          if (window.debugging) console.log("FI", false);
        }
        // setProgress(progress+1);
        setProgress((prevProgress) =>
          prevProgress >= 100 ? 0 : prevProgress + 2
        );
        try {
          const fcu = await getRelatedRecords(
            "Accounts",
            cur_record_id,
            "FCU1",
            "Fraud_Control_Unit_1",
            false,
            false
          );
          constact_related = { ...fcu, ...constact_related };
          account_object = { ...fcu, ...account_object };
        } catch (errr) {
          if (window.debugging) console.log("FCU", false);
        }
        // setProgress(progress+1);
        setProgress((prevProgress) =>
          prevProgress >= 100 ? 0 : prevProgress + 2
        );
        try {
          const In_principle = await getRelatedRecords(
            "Accounts",
            cur_record_id,
            "In_principle",
            "In_principle",
            false,
            true
          );
          if (In_principle)
            if (getType(In_principle) === "array") {
              if (In_principle.length > 0)
                account_object = { ...In_principle[0], ...account_object };
            } else if (getType(In_principle) === "object") {
              account_object = { ...In_principle, ...account_object };
            }
        } catch (errr) {
          if (window.debugging) console.log("FCU", false);
        }
        // setProgress(progress+1);
        setProgress((prevProgress) =>
          prevProgress >= 100 ? 0 : prevProgress + 2
        );
        try {
          const Beneficiary_Owner = await getRelatedRecords(
            "Accounts",
            cur_record_id,
            "Beneficiary_Owner",
            "Beneficiary_details",
            true,
            false
          );
          constact_related = { ...Beneficiary_Owner, ...constact_related };
          account_object = { ...Beneficiary_Owner, ...account_object };
        } catch (errr) {
          if (window.debugging) console.log("Beneficiary_Owner", false);
        }
        // setProgress(progress+1);
        setProgress((prevProgress) =>
          prevProgress >= 100 ? 0 : prevProgress + 2
        );
        try {
          const Send_Backs = await getRelatedRecords(
            "Accounts",
            cur_record_id,
            "Send_Back",
            "Send_Backs",
            false,
            false
          );
          account_object = { ...Send_Backs, ...account_object };
        } catch (errr) {
          if (window.debugging) console.log("Send_Back", false);
        }
        // setProgress(progress+1);
        setProgress((prevProgress) =>
          prevProgress >= 100 ? 0 : prevProgress + 2
        );
        try {
          const att_and_notes = await getRelatedRecords(
            "Accounts",
            cur_record_id,
            "Attachments_and_Notes",
            "Attachment_and_Notes",
            true,
            false
          );
          constact_related = { ...att_and_notes, ...constact_related };
          account_object = { ...att_and_notes, ...account_object };
        } catch (errr) {
          if (window.debugging) console.log("Attachments_and_Notes", false);
        }
        try {
          const TVRs = await getRelatedRecords(
            "Accounts",
            cur_record_id,
            "TVR1",
            "TVR",
            false,
            false
          );
          constact_related = { ...TVRs, ...constact_related };
          account_object = { ...TVRs, ...account_object };
        } catch (errr) {
          if (window.debugging) console.log("Attachments_and_Notes", false);
        }
        try {
          const PDs = await getRelatedRecords(
            "Accounts",
            cur_record_id,
            "PD",
            "PD",
            false,
            false
          );
          constact_related = { ...PDs, ...constact_related };
          account_object = { ...PDs, ...account_object };
        } catch (errr) {
          if (window.debugging) console.log("Attachments_and_Notes", false);
        }
        // setProgress(progress+1);
        setProgress((prevProgress) =>
          prevProgress >= 100 ? 0 : prevProgress + 2
        );
        try {
          const cdata = await window.ZOHO.CRM.API.getRelatedRecords({
            Entity: "Accounts",
            RecordID: cur_record_id,
            RelatedList: "Notes",
            page: 1,
            per_page: 200,
            sort_order: "desc",
            sort_by: "Created_Time",
          });
          let makeaoject3 = { Notes: cdata.data };
          account_object = { ...makeaoject3, ...account_object };
        } catch (errr) {
          if (window.debugging) console.log("Notes", false);
        }
        // setProgress(progress+1);
        setProgress((prevProgress) =>
          prevProgress >= 100 ? 0 : prevProgress + 2
        );
        try {
          if (la_data)
            if (getType(la_data) === "object")
              if (
                Object.keys(la_data).includes("Created_By") &&
                Object.keys(la_data).includes("Createdby_Role")
              )
                if (la_data.Created_By && !la_data.Createdby_Role)
                  if (getType(la_data.Created_By) === "object")
                    if (Object.keys(la_data.Created_By).includes("id"))
                      if (la_data.Created_By.id) {
                        const rcby = await getrecord(
                          "users",
                          la_data.Created_By.id
                        );
                        //console.log("rcby ",la_data.Created_By.id,rcby);
                        if (rcby)
                          if (getType(rcby) === "object")
                            if (Object.keys(rcby).includes("profile"))
                              if (rcby.profile)
                                if (getType(rcby.profile) === "object")
                                  if (
                                    Object.keys(rcby.profile).includes("name")
                                  )
                                    if (rcby.profile.name) {
                                      la_data["Createdby_Role"] =
                                        rcby.profile.name;
                                    }
                      }
        } catch (errr) {
          if (window.debugging) console.log("users", false);
        }
        let la_object = await makeaoject("recorddata", la_data);

        try {
          // const data1 = await window.ZOHO.CRM.API.getRelatedRecords({
          //     Entity: "Accounts", RecordID: cur_record_id, RelatedList: "Overall_Eligibility", page: 1, per_page: 200
          // });
          const data1 = await getRelatedRecords(
            "Accounts",
            cur_record_id,
            "Overall_Eligibility",
            "Overall_Eligibility",
            true,
            true
          );
          console.log("Overall_Eligibility >>>", data1);
          if (data1) {
            if (Object.keys(data1).includes("Overall_Eligibility")) {
              let makeaoject2 = await makeaoject("Overall_Eligibility", {
                recorddata: data1.Overall_Eligibility,
              });
              dataobject_copy = { ...makeaoject2, ...dataobject_copy };
              if (Object.keys(data1.Overall_Eligibility).includes("Red_Flag")) {
                let makeaoject_Red_Flag = await makeaoject(
                  "Red_Flag",
                  data1.Overall_Eligibility.Red_Flag
                );
                constact_related = {
                  ...makeaoject_Red_Flag,
                  ...constact_related,
                };
              }
              
              // Fetch Notes from Overall_Eligibility for Internal User Comments fallback
              try {
                const overallEligibilityRecord = data1.Overall_Eligibility;
                let overallEligibilityId = null;
                
                // Get the Overall_Eligibility record ID
                // Structure can be: { recorddata: {...} } or direct record object
                if (overallEligibilityRecord) {
                  // Try recorddata.id first (when wrapped)
                  if (overallEligibilityRecord.recorddata) {
                    if (overallEligibilityRecord.recorddata.id) {
                      overallEligibilityId = overallEligibilityRecord.recorddata.id;
                    } else if (Array.isArray(overallEligibilityRecord.recorddata) && overallEligibilityRecord.recorddata.length > 0) {
                      overallEligibilityId = overallEligibilityRecord.recorddata[0].id;
                    }
                  }
                  
                  // Try direct id
                  if (!overallEligibilityId && overallEligibilityRecord.id) {
                    overallEligibilityId = overallEligibilityRecord.id;
                  }
                  
                  // Try nested structure
                  if (!overallEligibilityId && typeof overallEligibilityRecord === "object") {
                    const keys = Object.keys(overallEligibilityRecord);
                    for (let key of keys) {
                      if (key !== "recorddata" && overallEligibilityRecord[key]) {
                        if (overallEligibilityRecord[key].id) {
                          overallEligibilityId = overallEligibilityRecord[key].id;
                          break;
                        } else if (Array.isArray(overallEligibilityRecord[key]) && overallEligibilityRecord[key].length > 0) {
                          if (overallEligibilityRecord[key][0].id) {
                            overallEligibilityId = overallEligibilityRecord[key][0].id;
                            break;
                          }
                        }
                      }
                    }
                  }
                }
                
                if (overallEligibilityId) {
                  if (window.debugging) {
                    console.log("Fetching Notes for Overall_Eligibility ID:", overallEligibilityId);
                  }
                  
                  const overallEligibilityNotes = await window.ZOHO.CRM.API.getRelatedRecords({
                    Entity: "Overall_Eligibility",
                    RecordID: overallEligibilityId,
                    RelatedList: "Notes",
                    page: 1,
                    per_page: 200,
                    sort_order: "desc",
                    sort_by: "Created_Time",
                  });
                  
                  if (window.debugging) {
                    console.log("Overall_Eligibility Notes response:", overallEligibilityNotes);
                  }
                  
                  if (overallEligibilityNotes && overallEligibilityNotes.data && overallEligibilityNotes.data.length > 0) {
                    // Store Notes similar to Accounts.Notes structure
                    // Store at Overall_Eligibility.Notes (same level as Overall_Eligibility.recorddata)
                    if (!dataobject_copy.Overall_Eligibility) {
                      dataobject_copy.Overall_Eligibility = {};
                    }
                    
                    // Store Notes array directly
                    dataobject_copy.Overall_Eligibility.Notes = overallEligibilityNotes.data;
                    
                    if (window.debugging) {
                      console.log("Fetched Notes from Overall_Eligibility:", overallEligibilityNotes.data.length);
                      console.log("Sample Note:", overallEligibilityNotes.data[0]);
                      console.log("Stored at dataobject_copy.Overall_Eligibility.Notes");
                    }
                  } else {
                    if (window.debugging) {
                      console.log("No Notes found for Overall_Eligibility");
                    }
                  }
                } else {
                  if (window.debugging) {
                    console.log("Could not find Overall_Eligibility ID");
                    console.log("Overall_Eligibility record structure:", overallEligibilityRecord);
                  }
                }
              } catch (notesError) {
                if (window.debugging) {
                  console.log("Error fetching Notes from Overall_Eligibility:", notesError);
                }
              }
            }
          }
        } catch (errr) {
          if (window.debugging) console.log("Overall_Eligibility", false);
        }
        // setProgress(progress+1);
        setProgress((prevProgress) =>
          prevProgress >= 100 ? 0 : prevProgress + 2
        );
        try {
          const cdata = await window.ZOHO.CRM.API.getRelatedRecords({
            Entity: "Accounts",
            RecordID: cur_record_id,
            RelatedList: "Contacts",
            page: 1,
            per_page: 200,
            sort_order: "asc",
            sort_by: "Created_Time",
          });
          var makeaoject_app = await processCdata(cdata, constact_related);
          account_object = {
            ...{ Employment_Details: makeaoject_app.Employment_Details_rec },
            ...account_object,
          };
          var Basic_detail = [];
          if (makeaoject_app.Bank_Details_rec) {
            if (getType(makeaoject_app.Bank_Details_rec) === "array") {
              let bd_rec = makeaoject_app.Bank_Details_rec;
              for (let b_sf = 0; b_sf < bd_rec.length; b_sf++) {
                const bd_r = bd_rec[b_sf];
                if (bd_r)
                  if (getType(bd_r) === "object")
                    if (Object.keys(bd_r).includes("Basic_details"))
                      if (getType(bd_r.Basic_details) === "array")
                        Basic_detail = [...Basic_detail, ...bd_r.Basic_details];
              }
            }
          }
          account_object = {
            ...{ Bank_Details: { Basic_details: Basic_detail } },
            ...account_object,
          };
          //account_object = { ...{ "Bank_Details": makeaoject_app.Bank_Details_rec }, ...account_object };
          account_object = { ...la_object, ...account_object };
          const makeaoject1 = await makeaoject("Accounts", account_object);
          dataobject_copy = { ...makeaoject1, ...dataobject_copy };
          let makeaoject3 = await makeaoject(
            "Contacts",
            makeaoject_app.processCdata
          );
          dataobject_copy = { ...makeaoject3, ...dataobject_copy };
        } catch (errr) {
          if (window.debugging) console.log("Contacts", errr);
        }

          // ---------- COE COMMENTS + NOTES MERGE LOGIC Start ----------

               

          console.log("root 1");
          async function updateCommentsFromNotes(dataobject_copy, commentKey) {
            if (!dataobject_copy) return;

            const commentStr =
              dataobject_copy?.Accounts?.recorddata?.[commentKey];

            let notesArray = dataobject_copy?.Accounts?.Notes;

            if (!commentStr) return;

            if (!Array.isArray(notesArray)) {
              const accId = dataobject_copy?.Accounts?.recorddata?.id;
              if (accId) {
                notesArray = await fetchNotesForAccount(accId);
              }
            }

            if (!Array.isArray(notesArray)) return;

            let parsed;
            try {
              parsed = JSON.parse(commentStr);
            } catch {
              return; // not valid JSON, skip update
            }

            if (!Array.isArray(parsed.Notes)) return;

            const updatedComments = [];

            parsed.Notes.forEach((noteId) => {
              const matchedNote = notesArray.find(
                (note) => String(note.id) === String(noteId)
              );

              if (matchedNote?.Note_Content) {
                const decodedContent = decodeHtml(matchedNote.Note_Content);
                updatedComments.push(decodedContent);
              }
            });

            if (updatedComments.length > 0) {
              dataobject_copy.Accounts.recorddata[commentKey] =
                updatedComments.join("<br><br>");
            }
          }

          await Promise.all([
            "COE_Comments",
            "BCOM_Comments",
            "ACOM_Comments",
            "RCOM_Comments",
            "ZCOM_Comments",
            "NCM_Comments",
            "CH_Comments",
          ].map((commentKey) => updateCommentsFromNotes(dataobject_copy, commentKey)));
         

// ---------- NOTES MERGE LOGIC END ----------

        setdataobject(dataobject_copy);
        window.data_object = dataobject_copy;
        // window.ZOHO.CRM.CONFIG.getCurrentUser().then(function (user_data) {
        //     const profile = user_data.users[0].profile.name;
        // }).catch(e => {
        //     //console.log("catch in getCurrentUser:", e);
        // });
        // setProgress(100);
        setProgress((prevProgress) => (prevProgress >= 100 ? 95 : 95));
      } catch (errr) {
        if (window.debugging) console.log("Accounts Overall", false);
      }
    };
    fetchData();
  }, []);
  async function getrecord(parent_module, parent_id, withsubform) {
    var related_out = {};
    try {
      if (withsubform) {
        const Banking_recs = await window.ZOHO.CRM.CONNECTION.invoke(
          "zohocrmall",
          {
            method: "GET",
            url:
              "https://www.zohoapis.in/crm/v6/" +
              parent_module +
              "/" +
              parent_id +
              "",
            param_type: 1,
          }
        );
        var related = Banking_recs.details.statusMessage;
      } else {
        var related = await window.ZOHO.CRM.API.getRecord({
          Entity: parent_module,
          approved: "both",
          RecordID: parent_id,
        });
      }
      if (related) {
        if (Object.keys(related).includes("data")) {
          related_out = related.data[0];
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
  async function download_file(file_id) {
    // const file = await window.ZOHO.CRM.CONNECTION.invoke("zohocrmall", {
    //     "method": "GET", "url": "https://www.zohoapis.in/crm/v6/files?id=" + file_id,
    //     "param_type": 1,
    // });
    var config = {
      id: file_id,
    };
    const file = await window.ZOHO.CRM.API.getFile(config);
    console.log("file", file);
    return JSON.parse(await file.text());
  }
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

  async function getRelatedRecords(
    parent_module,
    parent_id,
    related_api,
    r_module_api,
    withsubform = false,
    getfirst = false
  ) {
    try {
      if (getfirst) {
        var Banking_recs_temp = await window.ZOHO.CRM.API.getRelatedRecords({
          Entity: parent_module,
          RecordID: parent_id,
          RelatedList: related_api,
          page: 1,
          per_page: 1,
          sort_order: "desc",
          sort_by: "Created_Time",
        });
      } else {
        var Banking_recs_temp = await window.ZOHO.CRM.API.getRelatedRecords({
          Entity: parent_module,
          RecordID: parent_id,
          RelatedList: related_api,
          page: 1,
          per_page: 200,
          sort_order: "desc",
          sort_by: "Created_Time",
        });
      }
      var related_out = [];
      if (withsubform) {
        if (!Object.keys(Banking_recs_temp).includes("status")) {
          if (typeof Banking_recs_temp.data === "object") {
            if (Banking_recs_temp.data.length !== undefined) {
              if (getfirst) {
                var rrl = 1;
              } else {
                var rrl = Banking_recs_temp.data.length;
              }
              for (let rr_i = 0; rr_i < rrl; rr_i++) {
                let e_data = Banking_recs_temp.data[rr_i];
                const Banking_recs = await getrecord(
                  r_module_api,
                  e_data.id,
                  true
                );
                if (getfirst) {
                  related_out = Banking_recs;
                } else {
                  related_out = [...related_out, ...[Banking_recs]];
                }
              }
            }
          }
        }
      } else {
        if (!Object.keys(Banking_recs_temp).includes("status")) {
          related_out = related_out.concat(Banking_recs_temp.data);
        }
      }
      if (related_out) {
        if (getType(related_out) === "array")
          if (related_out.length > 0)
            if (Object.keys(related_out[0]).includes("Created_Time"))
              related_out = related_out.sort(
                await dynamicSort(["Created_Time"], "asc")
              );
      }
      var related_list_out = {};
      if (typeof related_out === "object") {
        if (related_out.length !== undefined) {
          if (related_out.length > 0) {
            if (getfirst) {
              related_list_out[r_module_api] = { recorddata: related_out[0] };
            } else {
              related_list_out[r_module_api] = related_out;
            }
          }
        } else {
          related_list_out[r_module_api] = related_out;
        }
      } else {
        related_list_out[r_module_api] = related_out;
      }
    } catch (c_error) {
      if (window.debugging) console.log("getRelatedRecords", c_error);
      related_list_out = {};
    }
    return related_list_out;
  }
  const isDateColumn = (val) => {
    return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+\d{2}:\d{2}$/.test(val);
  };
  const dynamicSort = async (keys, order = "asc") => {
    return function (a, b) {
      let result = 0;
      for (let key of keys) {
        // Check if the key corresponds to a date column
        if (isDateColumn(a[key])) {
          const dateA = new Date(a[key]);
          const dateB = new Date(b[key]);
          if (dateA < dateB) result = -1;
          if (dateA > dateB) result = 1;
        } else {
          if (a[key] < b[key]) result = -1;
          if (a[key] > b[key]) result = 1;
        }
        if (result !== 0) break;
      }
      return order === "desc" ? -result : result;
    };
  };
  const deduplicate = (array, key, alter_key = "id") => {
    var out = {};
    array.forEach((obb) => {
      if (getType(obb) === "object") {
        let alter = true;
        if (Object.keys(obb).includes(key)) {
          if (obb[key]) {
            out[obb[key]] = obb;
            alter = false;
          }
        }
        if (alter) {
          if (Object.keys(obb).includes(alter_key)) {
            if (obb[alter_key]) {
              out[obb[alter_key]] = obb;
            }
          }
        }
      }
    });
    let out_array = [];
    Object.keys(out).forEach((o_key) => {
      out_array.push(out[o_key]);
    });
    return out_array;
  };
  const internal_dedupe = async (pan, appPhone, appMobile, app_no) => {
    var output_array = [];
    try {
      var flag = true;
      var count = 0;

      var internal_dedupe_out = {};
      var appPanlms = [];
      var appPanINP = [];
      var appPanReject = [];
      var appPhonelms = [];
      var appPhoneINP = [];
      var appPhoneReject = [];
      var co_appPanlms = [];
      var co_appPanINP = [];
      var co_appPanReject = [];
      var co_appPhonelms = [];
      var co_appPhoneINP = [];
      var co_appPhoneReject = [];
      var guaraPanlms = [];
      var guaraPanINP = [];
      var guaraPanReject = [];
      var guaraPhonelms = [];
      var guaraPhoneINP = [];
      var guaraPhoneReject = [];

        // notes merge handled by shared helpers (fetchNotesForAccount + mergeCommentWithNotes)

    //======================== NOTES MERGE LOGIC END ========================

      while (flag == true) {
        //console.log("sts1", count);
        //======================== NOTES MERGE LOGIC START ========================
        var coqlquery = {
          select_query:
            "select Account_Name.id,Account_Name.Application_Stage,Account_Name.Rejected_Stage,Account_Name.Loan_Application_No,Account_Name.Loan_ID_LMS,Account_Name.Constitution_Type,Account_Name.Account_Name,Account_Name.Created_Time,Account_Name.Entity_PAN,Account_Name.Disbursal_Date_and_Time,Account_Name.Date_of_Birth,Account_Name.Date_of_Incorporation_Inception,Account_Name.Phone,Account_Name.Loan_Product_Type,Account_Name.Requested_Loan_Amount,Account_Name.Product_Program,Account_Name.Sanctioned_Loan_Amount,Account_Name.Sanctioned_Tenure,Account_Name.Sanctioned_ROI,Account_Name.Total_EMI,Account_Name.Applicant_Consumer_Cibil_Score,Account_Name.COE_Comments,Account_Name.ACOM_Comments,Account_Name.BCOM_Comments,Account_Name.CH_Comments,Account_Name.NCM_Comments,Account_Name.RCOM_Comments,Account_Name.ZCOM_Comments,Applicants_Type,Co_Applicant_Name,Co_App_Date_of_Birth,CIBIL_Score,Date_of_Incorporation_Inception,Mobile_No,Co_App_PAN_No,Guarantor_Name,Guarantor_Date_of_Birth,Guarantor_PAN_No,Account_Name.Rejection_reason.Name,Account_Name.Rejected_Date_and_Tisme,Account_Name.Rejected_By,Account_Name.Rejected_Comments from Contacts where (((((Applicant_PAN_No='" +
            pan +
            "' or Co_App_PAN_No='" +
            pan +
            "') or Guarantor_PAN_No='" +
            pan +
            "')) or (Primary_Applicant_Phone='" +
            appPhone +
            "' or Mobile_No='" +
            appMobile +
            "')) and LAN_NO!='" +
            app_no +
            "') limit " +
            count +
            ",200",
        };

        //======================== NOTES MERGE LOGIC END ========================
        var req_data = {
          parameters: coqlquery,
          method: "POST",
          url: "https://www.zohoapis.in/crm/v5/coql",
        };
        var dummyArr = [];

        var reLenth = 0;

        await window.ZOHO.CRM.CONNECTION.invoke("zohocrmall", req_data).then(
          async function (loan_applications) {
            //console.log("main", loan_applications)
            flag = false;
            if (loan_applications) {
              if (getType(loan_applications) === "object") {
                if (Object.keys(loan_applications).includes("details")) {
                  if (getType(loan_applications.details) === "object") {
                    if (loan_applications.details) {
                      if (
                        Object.keys(loan_applications.details).includes(
                          "statusMessage"
                        )
                      ) {
                        if (
                          getType(loan_applications.details.statusMessage) ===
                          "object"
                        ) {
                          if (loan_applications.details.statusMessage) {
                            var coqlStatus = false;
                            if (
                              Object.keys(
                                loan_applications.details.statusMessage
                              ).includes("info")
                            ) {
                              if (
                                loan_applications.details.statusMessage.info
                              ) {
                                if (
                                  getType(
                                    loan_applications.details.statusMessage.info
                                  ) === "object"
                                ) {
                                  if (
                                    Object.keys(
                                      loan_applications.details.statusMessage
                                        .info
                                    ).includes("more_records")
                                  ) {
                                    coqlStatus =
                                      loan_applications.details.statusMessage
                                        .info["more_records"];
                                  }
                                }
                              }
                            }
                            var result =
                              loan_applications.details.statusMessage.data;
                            //console.log(coqlStatus);
                            //console.log("sts", count)
                            var d = result.length;
                            //console.log("result", result);
                            if (result.length > 0) {
                              reLenth = reLenth + result.length;
                                            // Notes merge: fetch normalized notes via shared helper
                                            for (var i = 0; i < result.length; i++) {
                                            var local_object = { ...result[i] };

                                            let notesArray = [];
                                            const accId = result[i]["Account_Name.id"];

                                            if (accId) {
                                              notesArray = await fetchNotesForAccount(accId);
                                            }

                                            local_object["COE_Comments"] = mergeCommentWithNotes(
                                              result[i]["Account_Name.COE_Comments"],
                                              notesArray
                                            );

                                local_object["Loan_Application_No"] =
                                  result[i]["Account_Name.Loan_Application_No"];
                                local_object["Loan_ID_LMS"] =
                                  result[i]["Account_Name.Loan_ID_LMS"];
                                local_object["Constitution_Type"] =
                                  result[i]["Account_Name.Constitution_Type"];
                                local_object["Account_Name"] =
                                  result[i]["Account_Name.Account_Name"];
                                local_object["Created_Time"] =
                                  result[i]["Account_Name.Created_Time"];
                                local_object["Application_Stage"] =
                                  result[i]["Account_Name.Application_Stage"];
                                local_object["Entity_PAN"] =
                                  result[i]["Account_Name.Entity_PAN"];
                                local_object["Date_of_Birth"] =
                                  result[i]["Account_Name.Date_of_Birth"];
                                local_object[
                                  "Date_of_Incorporation_Inception"
                                ] =
                                  result[i][
                                    "Account_Name.Date_of_Incorporation_Inception"
                                  ];
                                local_object["Phone"] =
                                  result[i]["Account_Name.Phone"];
                                local_object["Loan_Product_Type"] =
                                  result[i]["Account_Name.Loan_Product_Type"];
                                local_object["Product_Program"] =
                                  result[i]["Account_Name.Product_Program"];
                                local_object["Requested_Loan_Amount"] =
                                  result[i][
                                    "Account_Name.Requested_Loan_Amount"
                                  ];
                                local_object["Sanctioned_Loan_Amount"] =
                                  result[i][
                                    "Account_Name.Sanctioned_Loan_Amount"
                                  ];
                                local_object["Rejection_reason"] =
                                  result[i][
                                    "Account_Name.Rejection_reason.Name"
                                  ];
                                local_object["Sanctioned_Tenure"] =
                                  result[i]["Account_Name.Sanctioned_Tenure"];
                                local_object["Sanctioned_ROI"] =
                                  result[i]["Account_Name.Sanctioned_ROI"];
                                local_object["Total_EMI"] =
                                  result[i]["Account_Name.Total_EMI"];
                                local_object["Applicant_Consumer_Cibil_Score"] =
                                  result[i][
                                    "Account_Name.Applicant_Consumer_Cibil_Score"
                                  ];
                                // local_object["COE_Comments"] =
                                  // result[i]["Account_Name.COE_Comments"];
                                local_object["BCOM_Comments"] =
                                  result[i]["Account_Name.BCOM_Comments"];
                                local_object["ACOM_Comments"] =
                                  result[i]["Account_Name.ACOM_Comments"];
                                local_object["RCOM_Comments"] =
                                  result[i]["Account_Name.RCOM_Comments"];
                                local_object["ZCOM_Comments"] =
                                  result[i]["Account_Name.ZCOM_Comments"];
                                local_object["NCM_Comments"] =
                                  result[i]["Account_Name.NCM_Comments"];
                                local_object["CH_Comments"] =
                                  result[i]["Account_Name.CH_Comments"];

                                output_array.push(local_object);
                                /*if (result[i]["Account_Name.Application_Stage"] == "LMS") {
                                                                if (result[i]["Account_Name.Entity_PAN"] == pan && result[i].Applicants_Type == "Applicant") {
                                                                    //console.log(result[i]["Account_Name.Loan_Application_No"])
                                                                    appPanlms.push(result[i]);
                                                                }
                                                                else if (result[i].Co_App_PAN_No == pan && result[i].Applicants_Type == "Co-applicant") {
                                                                    co_appPanlms.push(result[i]);
                                                                }
                                                                else if (result[i].Guarantor_PAN_No == pan && result[i].Applicants_Type == "Guarantor") {
                                                                    guaraPanlms.push(result[i]);
                                                                }
                                                                if (result[i]["Account_Name.Phone"] == appPhone && result[i].Applicants_Type == "Applicant") {
                                                                    appPhonelms.push(result[i]);
                                                                }
                                                                else if (result[i].Mobile_No == appMobile && result[i].Applicants_Type == "Co-applicant") {
                                                                    co_appPhonelms.push(result[i]);
                                                                }
                                                                else if (result[i].Mobile_No == appMobile && result[i].Applicants_Type == "Guarantor") {
                                                                    guaraPhonelms.push(result[i]);
                                                                }
                                                            }
                                                            else if (result[i]["Account_Name.Application_Stage"] == "Rejected" || result[i]["Account_Name.Application_Stage"] == "Dropped" || result[i]["Account_Name.Application_Stage"] == "Closed") {
                                                                if (result[i]["Account_Name.Entity_PAN"] == pan && result[i].Applicants_Type == "Applicant") {
                                                                    appPanReject.push(result[i]);
                                                                }
                                                                else if (result[i].Co_App_PAN_No == pan && result[i].Applicants_Type == "Co-applicant") {
                                                                    co_appPanReject.push(result[i]);
                                                                }
                                                                else if (result[i].Guarantor_PAN_No == pan && result[i].Applicants_Type == "Guarantor") {
                                                                    guaraPanReject.push(result[i]);
                                                                }
                                                                if (result[i]["Account_Name.Phone"] == appPhone && result[i].Applicants_Type == "Applicant") {
                                                                    appPhoneReject.push(result[i]);
                                                                }
                                                                else if (result[i].Mobile_No == appMobile && result[i].Applicants_Type == "Co-applicant") {
                                                                    co_appPhoneReject.push(result[i]);
                                                                }
                                                                else if (result[i].Mobile_No == appMobile && result[i].Applicants_Type == "Guarantor") {
                                                                    guaraPhoneReject.push(result[i]);
                                                                }
                                                            }
                                                            else {
                                                                if (result[i]["Account_Name.Entity_PAN"] == pan && result[i].Applicants_Type == "Applicant") {
                                                                    appPanINP.push(result[i]);
                                                                }
                                                                else if (result[i].Co_App_PAN_No == pan && result[i].Applicants_Type == "Co-applicant") {
                                                                    //console.log("ji", result[i]["Account_Name.Loan_Application_No"])
                                                                    co_appPanINP.push(result[i]);
                                                                }
                                                                else if (result[i].Guarantor_PAN_No == pan && result[i].Applicants_Type == "Guarantor") {
                                                                    guaraPanINP.push(result[i]);
                                                                }
                                                                if (result[i]["Account_Name.Phone"] == appPhone && result[i].Applicants_Type == "Applicant") {
                                                                    appPhoneINP.push(result[i]);
                                                                }
                                                                else if (result[i].Mobile_No == appMobile && result[i].Applicants_Type == "Co-applicant") {
                                                                    co_appPhoneINP.push(result[i]);
                                                                }
                                                                else if (result[i].Mobile_No == appMobile && result[i].Applicants_Type == "Guarantor") {
                                                                    guaraPhoneINP.push(result[i]);
                                                                }
                                                            }*/
                              }
                            }
                            //Increase the Limit for coql -------------------

                            if (coqlStatus == true) {
                              flag = true;
                              count = count + 200;
                              //console.log(count, "ji");
                              for (var j = 0; j <= result.length; j++) {
                                dummyArr.push("hi", result[j]);
                                // flag = false;
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        );
      }
      // internal_dedupe_out["app_Pan_lms"]=appPanlms;
      // internal_dedupe_out["app_Pan_INP"]=appPanINP;
      // internal_dedupe_out["app_Pan_Reject"]=appPanReject;

      // internal_dedupe_out["app_Phone_lms"]=appPhonelms;
      // internal_dedupe_out["app_Phone_INP"]=appPhoneINP;
      // internal_dedupe_out["app_Phone_Reject"]=appPhoneReject;

      // internal_dedupe_out["co_app_Pan_lms"]=co_appPanlms;
      // internal_dedupe_out["co_app_Pan_INP"]=co_appPanINP;
      // internal_dedupe_out["co_app_Pan_Reject"]=co_appPanReject;

      // internal_dedupe_out["co_app_Phone_lms"]=co_appPhonelms;
      // internal_dedupe_out["co_app_Phone_INP"]=co_appPhoneINP;
      // internal_dedupe_out["co_app_Phone_Reject"]=co_appPhoneReject;

      // internal_dedupe_out["guara_Pan_lms"]=guaraPanlms;
      // internal_dedupe_out["guara_Pan_INP"]=guaraPanINP;
      // internal_dedupe_out["guara_Pan_Reject"]=guaraPanReject;

      // internal_dedupe_out["guara_Phone_lms"]=guaraPhonelms;
      // internal_dedupe_out["guara_Phone_INP"]=guaraPhoneINP;
      // internal_dedupe_out["guara_Pan_INP"]=guaraPanINP;
      output_array = deduplicate(
        output_array,
        "Loan_Application_No",
        "Loan_ID_LMS"
      );
    } catch (i_d_err) {
      if (window.debugging)
        console.log(
          "internal_dedupe",
          pan,
          appPhone,
          appMobile,
          app_no,
          " Error >>>> ",
          i_d_err
        );
    }
    return {
      internal_dedupe: output_array.sort(
        await dynamicSort(["Applicants_Type"], "asc")
      ),
    };
  };

  async function processCdata(cdata, constact_relateds) {
    let makeaoject_local = {}; // Initialize the result object
    let Employment_Details_rec = [];
    let Bank_Details_rec = [];
    let co_app_count = 1;
    let guarantor_count = 1;
    var cibil_data = {};
    let red_flag_app = {};
    let fi_app = {};
    let tvr_app = {};
    let pd_app = {};
    let atn_app = {};
    let fcu_app = {};
    let ben_own_app = {};
    if (constact_relateds) {
      try {
        if (Object.keys(constact_relateds).includes("CIBIL_Details")) {
          let CIBIL_Details = constact_relateds.CIBIL_Details;
          if (CIBIL_Details) {
            for (const cibil_i of Object.keys(CIBIL_Details)) {
              if (cibil_i) {
                if (CIBIL_Details[cibil_i]) {
                  if (
                    Object.keys(CIBIL_Details[cibil_i]).includes("Applicant")
                  ) {
                    if (CIBIL_Details[cibil_i].Applicant) {
                      if (
                        Object.keys(CIBIL_Details[cibil_i].Applicant).includes(
                          "id"
                        )
                      ) {
                        let temp_cibil_trade_oject = await getRelatedRecords(
                          "CIBIL_Details",
                          CIBIL_Details[cibil_i].id,
                          "RTR_cibil",
                          "CIBIL_Tradelines",
                          false,
                          false
                        );
                        let cibil_rec = await makeaoject(
                          "recorddata",
                          CIBIL_Details[cibil_i]
                        );
                        let cibil = {
                          ...{ CIBIL_Details: cibil_rec },
                          ...temp_cibil_trade_oject,
                        };
                        cibil_data[CIBIL_Details[cibil_i].Applicant.id] = cibil;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } catch (CIBIL_err) {
        if (window.debugging)
          console.log("CIBIL_Details", " Error >>>> ", CIBIL_err);
      }
      if (Object.keys(constact_relateds).includes("Red_Flag")) {
        let Red_Flags = constact_relateds.Red_Flag;
        if (Red_Flags) {
          for (const Red_Flag of Object.keys(Red_Flags)) {
            if (Red_Flag) {
              if (Red_Flags[Red_Flag]) {
                if (
                  Object.keys(Red_Flags[Red_Flag]).includes("Applicant_Name")
                ) {
                  let rf_a_id = Red_Flags[Red_Flag].Applicant_Name;
                  if (rf_a_id) {
                    if (Object.keys(rf_a_id).includes("id")) {
                      if (rf_a_id.id) {
                        let rf_temp_l = [Red_Flags[Red_Flag]];
                        if (Object.keys(red_flag_app).includes(rf_a_id.id)) {
                          red_flag_app[rf_a_id.id] =
                            red_flag_app[rf_a_id.id].concat(rf_temp_l);
                        } else {
                          red_flag_app[rf_a_id.id] = rf_temp_l;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (Object.keys(constact_relateds).includes("Field_Investigation")) {
        let Field_Investigation = constact_relateds.Field_Investigation;
        if (Field_Investigation) {
          for (const fi of Object.keys(Field_Investigation)) {
            if (fi) {
              if (Field_Investigation[fi]) {
                if (
                  Object.keys(Field_Investigation[fi]).includes("Applicant")
                ) {
                  let rf_a_id = Field_Investigation[fi].Applicant;
                  if (rf_a_id) {
                    if (Object.keys(rf_a_id).includes("id")) {
                      if (rf_a_id.id) {
                        let rf_temp_l = [Field_Investigation[fi]];
                        if (Object.keys(fi_app).includes(rf_a_id.id)) {
                          fi_app[rf_a_id.id] =
                            fi_app[rf_a_id.id].concat(rf_temp_l);
                        } else {
                          fi_app[rf_a_id.id] = rf_temp_l;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (Object.keys(constact_relateds).includes("TVR")) {
        let TVR = constact_relateds.TVR;
        if (TVR) {
          for (const fi of Object.keys(TVR)) {
            if (fi) {
              if (TVR[fi]) {
                if (Object.keys(TVR[fi]).includes("Applicant")) {
                  let rf_a_id = TVR[fi].Applicant;
                  if (rf_a_id) {
                    if (Object.keys(rf_a_id).includes("id")) {
                      if (rf_a_id.id) {
                        let rf_temp_l = [TVR[fi]];
                        if (Object.keys(tvr_app).includes(rf_a_id.id)) {
                          tvr_app[rf_a_id.id] =
                            tvr_app[rf_a_id.id].concat(rf_temp_l);
                        } else {
                          tvr_app[rf_a_id.id] = rf_temp_l;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (Object.keys(constact_relateds).includes("PD")) {
        let PD = constact_relateds.PD;
        if (PD) {
          for (const fi of Object.keys(PD)) {
            if (fi) {
              if (PD[fi]) {
                if (Object.keys(PD[fi]).includes("Applicant")) {
                  let rf_a_id = PD[fi].Applicant;
                  if (rf_a_id) {
                    if (Object.keys(rf_a_id).includes("id")) {
                      if (rf_a_id.id) {
                        let rf_temp_l = [PD[fi]];
                        if (Object.keys(pd_app).includes(rf_a_id.id)) {
                          pd_app[rf_a_id.id] =
                            pd_app[rf_a_id.id].concat(rf_temp_l);
                        } else {
                          pd_app[rf_a_id.id] = rf_temp_l;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }

      if (Object.keys(constact_relateds).includes("Fraud_Control_Unit_1")) {
        let Fraud_Control_Unit_1 = constact_relateds.Fraud_Control_Unit_1;
        if (Fraud_Control_Unit_1) {
          for (const fcu of Object.keys(Fraud_Control_Unit_1)) {
            if (fcu) {
              if (Fraud_Control_Unit_1[fcu]) {
                if (
                  Object.keys(Fraud_Control_Unit_1[fcu]).includes("Applicant")
                ) {
                  let rf_a_id = Fraud_Control_Unit_1[fcu].Applicant;
                  if (rf_a_id) {
                    if (Object.keys(rf_a_id).includes("id")) {
                      if (rf_a_id.id) {
                        let rf_temp_l = [Fraud_Control_Unit_1[fcu]];
                        if (Object.keys(fcu_app).includes(rf_a_id.id)) {
                          fcu_app[rf_a_id.id] =
                            fcu_app[rf_a_id.id].concat(rf_temp_l);
                        } else {
                          fcu_app[rf_a_id.id] = rf_temp_l;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (Object.keys(constact_relateds).includes("Beneficiary_details")) {
        let Beneficiary_Owner = constact_relateds.Beneficiary_details;
        for (const ben_own of Object.keys(Beneficiary_Owner)) {
          if (ben_own) {
            if (Beneficiary_Owner[ben_own]) {
              if (
                Object.keys(Beneficiary_Owner[ben_own]).includes("Applicant")
              ) {
                let rf_a_id = Beneficiary_Owner[ben_own].Applicant;
                if (rf_a_id) {
                  if (Object.keys(rf_a_id).includes("id")) {
                    if (rf_a_id.id) {
                      let rf_temp_l = Beneficiary_Owner[ben_own];
                      if (Object.keys(ben_own_app).includes(rf_a_id.id)) {
                        if (getType(ben_own_app[rf_a_id.id]) === "array") {
                          ben_own_app[rf_a_id.id] =
                            ben_own_app[rf_a_id.id].concat(rf_temp_l);
                        } else {
                          let tmp_rl = [ben_own_app[rf_a_id.id]];
                          ben_own_app[rf_a_id.id] = tmp_rl.concat(rf_temp_l);
                        }
                      } else {
                        ben_own_app[rf_a_id.id] = rf_temp_l;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (Object.keys(constact_relateds).includes("Attachment_and_Notes")) {
        let att_and_notes = constact_relateds.Attachment_and_Notes;
        for (const fi of Object.keys(att_and_notes)) {
          if (fi) {
            if (att_and_notes[fi]) {
              if (Object.keys(att_and_notes[fi]).includes("Applicant")) {
                let rf_a_id = att_and_notes[fi].Applicant;
                if (rf_a_id) {
                  if (Object.keys(rf_a_id).includes("id")) {
                    if (rf_a_id.id) {
                      let rf_temp_l = att_and_notes[fi];
                      if (Object.keys(atn_app).includes(rf_a_id.id)) {
                        atn_app[rf_a_id.id] =
                          atn_app[rf_a_id.id].concat(rf_temp_l);
                      } else {
                        atn_app[rf_a_id.id] = rf_temp_l;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    if (cdata) {
      if (getType(cdata) === "object") {
        if (Object.keys(cdata).includes("data")) {
          if (cdata.data) {
            if (getType(cdata.data) === "array") {
              let progress_for_per_contact = 75 / (cdata.data.length * 6);

              for (const ckey of Object.keys(cdata.data)) {
                let applicant_data = {};

                applicant_data = {
                  ...applicant_data,
                  ...cibil_data[cdata.data[ckey].id],
                };
                let Red_Flag = { Red_Flag: red_flag_app[cdata.data[ckey].id] };
                let Overall_Eligibility = await makeaoject(
                  "Overall_Eligibility",
                  Red_Flag
                );
                applicant_data = { ...applicant_data, ...Overall_Eligibility };

                let Fraud_Control_Unit_1 = {
                  Fraud_Control_Unit_1: fcu_app[cdata.data[ckey].id],
                };
                applicant_data = { ...applicant_data, ...Fraud_Control_Unit_1 };

                let Beneficiary_details = {
                  Beneficiary_details: ben_own_app[cdata.data[ckey].id],
                };
                applicant_data = { ...applicant_data, ...Beneficiary_details };

                let tvr_r = { TVR: tvr_app[cdata.data[ckey].id] };
                applicant_data = { ...applicant_data, ...tvr_r };

                let pd_r = { PD: pd_app[cdata.data[ckey].id] };
                applicant_data = { ...applicant_data, ...pd_r };

                let Field_Investigation = {
                  Field_Investigation: fi_app[cdata.data[ckey].id],
                };
                applicant_data = { ...applicant_data, ...Field_Investigation };
                let atn = {
                  Attachment_and_Notes: {
                    recorddata: atn_app[cdata.data[ckey].id],
                  },
                };
                applicant_data = { ...applicant_data, ...atn };
                try {
                  if (cdata.data[ckey].Bank_Details_Record_Status === 2) {
                    let temp_bankoject = await getRelatedRecords(
                      "Contacts",
                      cdata.data[ckey].id,
                      "Related_List_Name_3",
                      "Bank_Details",
                      true,
                      true
                    );
                    if (temp_bankoject) {
                      if (
                        Object.keys(temp_bankoject).includes("Bank_Details")
                      ) {
                        if (temp_bankoject.Bank_Details) {
                          if (
                            Object.keys(temp_bankoject.Bank_Details).includes(
                              "recorddata"
                            )
                          ) {
                            if (temp_bankoject.Bank_Details.recorddata) {
                              Bank_Details_rec.push(
                                temp_bankoject.Bank_Details.recorddata
                              );
                            }
                          } else {
                            Bank_Details_rec.push(temp_bankoject.Bank_Details);
                          }
                        }
                      }
                    }
                    applicant_data = { ...applicant_data, ...temp_bankoject };
                  }
                } catch (errr) {
                  if (window.debugging) console.log("Bank_Details", errr);
                }
                // setProgress(progress+progress_for_per_contact);
                setProgress((prevProgress) =>
                  prevProgress >= 100
                    ? 0
                    : prevProgress + progress_for_per_contact
                );
                try {
                  let temp_bankoject = await getRelatedRecords(
                    "Contacts",
                    cdata.data[ckey].id,
                    "Related_List_Name_2",
                    "Financial_Analysis",
                    true,
                    true
                  );
                  applicant_data = { ...applicant_data, ...temp_bankoject };
                } catch (errr) {
                  if (window.debugging) console.log("Financial_Analysis", errr);
                }
                // setProgress(progress+progress_for_per_contact);
                setProgress((prevProgress) =>
                  prevProgress >= 100
                    ? 0
                    : prevProgress + progress_for_per_contact
                );
                try {
                  if (cdata.data[ckey].Liveliness_Check_Record_Status === 2) {
                    let temp_bankoject = await getRelatedRecords(
                      "Contacts",
                      cdata.data[ckey].id,
                      "Liveliness_Check",
                      "Image_Capture",
                      false,
                      true
                    );
                    applicant_data = { ...applicant_data, ...temp_bankoject };
                  }
                } catch (errr) {
                  if (window.debugging) console.log("Image_Capture", errr);
                }
                // setProgress(progress+progress_for_per_contact);
                setProgress((prevProgress) =>
                  prevProgress >= 100
                    ? 0
                    : prevProgress + progress_for_per_contact
                );
                try {
                  if (cdata.data[ckey].Employment_Details_Record_Status === 2) {
                    let temp_bankoject = await getRelatedRecords(
                      "Contacts",
                      cdata.data[ckey].id,
                      "Applicant",
                      "Employment_Details",
                      true,
                      true
                    );
                    if (temp_bankoject) {
                      if (
                        Object.keys(temp_bankoject).includes(
                          "Employment_Details"
                        )
                      ) {
                        if (temp_bankoject.Employment_Details) {
                          if (
                            Object.keys(
                              temp_bankoject.Employment_Details
                            ).includes("recorddata")
                          ) {
                            if (temp_bankoject.Employment_Details.recorddata) {
                              Employment_Details_rec.push(
                                temp_bankoject.Employment_Details.recorddata
                              );
                            }
                          } else {
                            Employment_Details_rec.push(
                              temp_bankoject.Employment_Details
                            );
                          }
                        }
                      }
                    }
                    applicant_data = { ...applicant_data, ...temp_bankoject };
                  }
                } catch (errr) {
                  if (window.debugging) console.log("Employment_Details", errr);
                }
                // setProgress(progress+progress_for_per_contact);
                setProgress((prevProgress) =>
                  prevProgress >= 100
                    ? 0
                    : prevProgress + progress_for_per_contact
                );
                try {
                  let temp_veriobject = await getRelatedRecords(
                    "Contacts",
                    cdata.data[ckey].id,
                    "Applicants_Details",
                    "Applicants_Details",
                    true,
                    true
                  );
                  applicant_data = { ...applicant_data, ...temp_veriobject };
                } catch (errr) {
                  if (window.debugging) console.log("Applicants_Details", errr);
                }

                // setProgress(progress+progress_for_per_contact);
                setProgress((prevProgress) =>
                  prevProgress >= 100
                    ? 0
                    : prevProgress + progress_for_per_contact
                );
                let applicant_data_temp = await makeaoject(
                  "recorddata",
                  await getrecord("Contacts", cdata.data[ckey].id, true)
                );

                if (cdata.data[ckey].Applicants_Type === "Guarantor") {
                  let internal_dedupe_data = await internal_dedupe(
                    cdata.data[ckey].Applicant_PAN_No,
                    cdata.data[ckey].Mobile_No,
                    cdata.data[ckey].Mobile_No,
                    cdata.data[ckey].LAN_NO
                  );
                  applicant_data = {
                    ...applicant_data,
                    ...internal_dedupe_data,
                  };
                  applicant_data = {
                    ...applicant_data,
                    ...applicant_data_temp,
                  };
                  var temp_makeaobject = await makeaoject(
                    "Guarantor " + guarantor_count,
                    applicant_data
                  );
                  guarantor_count++;
                } else if (
                  cdata.data[ckey].Applicants_Type === "Co-applicant"
                ) {
                  let internal_dedupe_data = await internal_dedupe(
                    cdata.data[ckey].Co_App_PAN_No,
                    cdata.data[ckey].Mobile_No,
                    cdata.data[ckey].Mobile_No,
                    cdata.data[ckey].LAN_NO
                  );
                  applicant_data = {
                    ...applicant_data,
                    ...internal_dedupe_data,
                  };
                  applicant_data = {
                    ...applicant_data,
                    ...applicant_data_temp,
                  };
                  var temp_makeaobject = await makeaoject(
                    "Co-Borrower " + co_app_count,
                    applicant_data
                  );
                  co_app_count++;
                } else if (cdata.data[ckey].Applicants_Type === "Applicant") {
                  let internal_dedupe_data = await internal_dedupe(
                    cdata.data[ckey].Guarantor_PAN_No,
                    cdata.data[ckey].Primary_Applicant_Phone,
                    cdata.data[ckey].Mobile_No,
                    cdata.data[ckey].LAN_NO
                  );
                  applicant_data = {
                    ...applicant_data,
                    ...internal_dedupe_data,
                  };
                  applicant_data = {
                    ...applicant_data,
                    ...applicant_data_temp,
                  };
                  var temp_makeaobject = await makeaoject(
                    "Borrower",
                    applicant_data
                  );
                }
                // setProgress(progress+progress_for_per_contact);
                setProgress((prevProgress) =>
                  prevProgress >= 100
                    ? 0
                    : prevProgress + progress_for_per_contact
                );
                makeaoject_local = { ...makeaoject_local, ...temp_makeaobject };
              }
            }
          }
        }
      }
    }

    //console.log("Final makeaoject_local:", makeaoject_local);
    let processCdata_out = {
      processCdata: makeaoject_local,
      Employment_Details_rec: Employment_Details_rec,
      Bank_Details_rec: Bank_Details_rec,
    };
    return processCdata_out;
  }

  const handleSnackClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    // setSnackProps({ "msg": "", "open": false, "severity": "" });
  };

  const getMaxColumns = (data) => {
    let maxColumns = 0;
    // //console.log("getMaxColumns_data",data);
    data.forEach((row) => {
      if (Object.keys(row).includes("data")) {
        const numColumns = Object.keys(row.data).length;
        if (numColumns > maxColumns) {
          maxColumns = numColumns;
        }
      }
    });

    return maxColumns;
  };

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

  const makeaoject = async (mod, data) => {
    // Create a new object based on the existing state object
    const updatedObject = { ...dataobject };
    ////console.log("updatedObject _ 1",updatedObject);
    // Iterate over the keys of the data object and update the updatedObject
    Object.keys(data).forEach((dkey) => {
      updatedObject[mod] = { ...updatedObject[mod], [dkey]: data[dkey] };
    });
    ////console.log("updatedObject _ 2",updatedObject);
    // Update the state with the updatedObject
    ////console.log("dataobject : ", updatedObject);
    // setdataobject(updatedObject);
    return updatedObject;
  };
  const uniqueValues = (array) => {
    let map = new Map();
    array.forEach((value) => map.set(value, value));
    return [...map.values()];
  };
  var print_log = 0;

  const process_condition = (cond_act, d_f_cond) => {
    var tempcv = "true";
    if (cond_act.operator === "equal") {
      tempcv = d_f_cond === cond_act.value ? "true" : "false";
    } else if (cond_act.operator === "not_equal") {
      tempcv = d_f_cond != cond_act.value ? "true" : "false";
    } else if (cond_act.operator === "strict_equal") {
      tempcv = d_f_cond === cond_act.value ? "true" : "false";
    } else if (cond_act.operator === "strict_not_equal") {
      tempcv = d_f_cond !== cond_act.value ? "true" : "false";
    } else if (cond_act.operator === "greater_than") {
      if (
        getType(d_f_cond) === "number" &&
        getType(cond_act.value) === "number"
      ) {
        tempcv = d_f_cond > cond_act.value ? "true" : "false";
      } else {
        tempcv = "true";
      }
    } else if (cond_act.operator === "greater_than_or_equal") {
      if (
        getType(d_f_cond) === "number" &&
        getType(cond_act.value) === "number"
      ) {
        tempcv = d_f_cond >= cond_act.value ? "true" : "false";
      } else {
        tempcv = "true";
      }
    } else if (cond_act.operator === "less_than") {
      if (
        getType(d_f_cond) === "number" &&
        getType(cond_act.value) === "number"
      ) {
        tempcv = d_f_cond < cond_act.value ? "true" : "false";
      } else {
        tempcv = "true";
      }
    } else if (cond_act.operator === "less_than_or_equal") {
      if (
        getType(d_f_cond) === "number" &&
        getType(cond_act.value) === "number"
      ) {
        tempcv = d_f_cond <= cond_act.value ? "true" : "false";
      } else {
        tempcv = "true";
      }
    } else if (cond_act.operator === "is_empty") {
      if (d_f_cond) {
        if (getType(d_f_cond) === "string" || getType(d_f_cond) === "number") {
          tempcv = d_f_cond.toString().length === 0 ? "true" : "false";
        } else if (getType(d_f_cond) === "object") {
          tempcv = Object.keys(d_f_cond).length === 0 ? "true" : "false";
        } else if (getType(d_f_cond) === "array") {
          tempcv = d_f_cond.length === 0 ? "true" : "false";
        } else {
          tempcv = "true";
        }
      } else {
        tempcv = "true";
      }
    } else if (cond_act.operator === "is_not_empty") {
      if (d_f_cond) {
        if (getType(d_f_cond) === "string" || getType(d_f_cond) === "number") {
          tempcv = d_f_cond.toString().length > 0 ? "true" : "false";
        } else if (getType(d_f_cond) === "object") {
          tempcv = Object.keys(d_f_cond).length > 0 ? "true" : "false";
        } else if (getType(d_f_cond) === "array") {
          tempcv = d_f_cond.length > 0 ? "true" : "false";
        } else {
          tempcv = "true";
        }
      } else {
        tempcv = "false";
      }
    } else if (cond_act.operator === "contain") {
      if (d_f_cond) {
        if (getType(d_f_cond) === "string") {
          tempcv = d_f_cond.includes(cond_act.value);
        } else if (getType(d_f_cond) === "number") {
          tempcv = d_f_cond.toString().includes(cond_act.value);
        } else if (getType(d_f_cond) === "array") {
          d_f_cond.forEach((d_f_c) => {
            if (getType(d_f_c) === "object") {
              Object.keys(d_f_c).forEach((d_f_cc) => {
                tempcv = d_f_cond[d_f_cc].toString().includes(cond_act.value);
              });
            } else {
              tempcv = d_f_c.toString().includes(cond_act.value);
            }
          });
        } else if (getType(d_f_cond) === "object") {
          Object.keys(d_f_cond).forEach((d_f_c) => {
            tempcv = d_f_cond[d_f_c].toString().includes(cond_act.value);
          });
        }
      } else {
        tempcv = "false";
      }
    } else if (cond_act.operator === "not_contains") {
      // if (d_f_cond) {
      // } else {
      //   tempcv = "true";
      // }
        //============= NOTES MERGE CONTENT START ==============


            if (d_f_cond) {
              if ( d_f_cond.toLowerCase().includes(cond_act.value.toLowerCase())){

                  console.log("");
                  
                  tempcv = "false";
              }else{
                  tempcv = "true";
              }
          } else {
              tempcv = "true";
          }

          //============= NOTES MERGE CONTENT END ==============
    } else {
      tempcv = "false";
    }
    return tempcv;
  };

  const operate_conditions = (
    report_keys_condition,
    datamap,
    sub_mod_key = ""
  ) => {
    try {
      if (
        report_keys_condition ===
        "(((c14_ && c3_) || (c15_ && FINANCIAL)) && (re_FSA ||re_GST))"
      ) {
        //console.log("report_keys_condition",report_keys_condition)
      }
      if (window.debugging)
        console.log(
          "operate_conditions ",
          report_keys_condition,
          datamap,
          sub_mod_key
        );
      const con_keys = Object.keys(condition_keys);
      if (
        report_keys_condition.includes("&&") ||
        report_keys_condition.includes("||") ||
        report_keys_condition.includes("(") ||
        report_keys_condition.includes(")")
      ) {
        if (typeof report_keys_condition === "string") {
          var report_keys_cond_l = [];
          var report_keys_conditionl = report_keys_condition
            .replaceAll("(", "")
            .replaceAll(")", "");
          report_keys_conditionl.split("&&").forEach((r_r_c) => {
            if (typeof r_r_c === "string") {
              if (r_r_c.toString().includes("||")) {
                r_r_c.split("||").forEach((r_r_c1) => {
                  if (
                    con_keys.includes(
                      r_r_c1.toString().replaceAll(" ", "").replaceAll("!", "")
                    )
                  )
                    report_keys_cond_l.push(
                      r_r_c1.toString().replaceAll(" ", "").replaceAll("!", "")
                    );
                });
              } else {
                if (
                  con_keys.includes(
                    r_r_c.toString().replaceAll(" ", "").replaceAll("!", "")
                  )
                )
                  report_keys_cond_l.push(
                    r_r_c.toString().replaceAll(" ", "").replaceAll("!", "")
                  );
              }
            }
          });
          report_keys_conditionl.split("||").forEach((r_r_c) => {
            if (typeof r_r_c === "string") {
              if (r_r_c.toString().includes("&&")) {
                r_r_c.split("||").forEach((r_r_c1) => {
                  if (
                    con_keys.includes(
                      r_r_c1.toString().replaceAll(" ", "").replaceAll("!", "")
                    )
                  )
                    report_keys_cond_l.push(
                      r_r_c1.toString().replaceAll(" ", "").replaceAll("!", "")
                    );
                });
              } else {
                if (
                  con_keys.includes(
                    r_r_c.toString().replaceAll(" ", "").replaceAll("!", "")
                  )
                )
                  report_keys_cond_l.push(
                    r_r_c.toString().replaceAll(" ", "").replaceAll("!", "")
                  );
              }
            }
          });
          var r_k_c_out = report_keys_condition;
          report_keys_cond_l = uniqueValues(report_keys_cond_l);
          if (report_keys_cond_l.length > 0) {
            report_keys_cond_l.forEach((r_k_c_l) => {
              r_k_c_out = r_k_c_out
                .toString()
                .replaceAll(
                  r_k_c_l,
                  operate_conditions(r_k_c_l, datamap, sub_mod_key).toString()
                );
            });
          }
          if (r_k_c_out.includes("true") || r_k_c_out.includes("false")) {
            return eval(r_k_c_out);
          } else {
            return false;
          }
        }
      } else {
        if (report_keys_condition === "individual_without_sole") {
          //console.log("report_keys_condition",report_keys_condition)
        }
        const act_condition = condition_keys[report_keys_condition];
        const hasCondition = act_condition.condition_list;
        if (window.debugging)
          console.log(
            "act_condition",
            act_condition,
            "hasCondition",
            hasCondition
          );
        var out_condition = {};
        Object.keys(hasCondition).forEach((chidx) => {
          Object.keys(hasCondition[chidx]).map((con_idx) => {
            var cond_act = hasCondition[chidx][con_idx];
            var d_f_cond = null;
            if (window.debugging) console.log("con_idx", con_idx, cond_act);
            if (Object.keys(cond_act).includes("module")) {
              if (sub_mod_key === undefined || sub_mod_key === "") {
                var module_data = moduleHandling(
                  cond_act.module,
                  dataobject,
                  "data"
                );
                ////console.log(report_keys_condition, " cond_act.module",cond_act.module,datamap,"data","moduleHandling ",module_data);
              } else {
                if (cond_act.module.startsWith("Contacts")) {
                  if (cond_act.module.includes(".")) {
                    var k_m_temp = "";
                    cond_act.module
                      .split(".")
                      .forEach((k_module, k_m_index) => {
                        // //console.log("k_m_index",k_m_index);
                        if (k_m_index == 0) {
                          if (sub_mod_key === undefined || sub_mod_key === "") {
                            k_m_temp = k_module;
                          } else {
                            k_m_temp = k_module + "." + sub_mod_key;
                          }
                        } else {
                          k_m_temp = k_m_temp + "." + k_module;
                        }
                      });
                    var keyss_module = k_m_temp;
                  } else {
                    if (sub_mod_key === undefined || sub_mod_key === "") {
                      var keyss_module = cond_act.module;
                    } else {
                      var keyss_module = cond_act.module + "." + sub_mod_key;
                    }
                  }
                  var module_data = moduleHandling(
                    keyss_module,
                    datamap,
                    "data"
                  );
                } else {
                  var module_data = moduleHandling(
                    cond_act.module,
                    dataobject,
                    "data"
                  );
                }
              }
              if (window.debugging)
                console.log("module_data in  Operate_condition ", module_data);
              if (module_data) {
                if (Object.keys(cond_act).includes("subform")) {
                  d_f_cond = module_data;
                } else {
                  if (Object.keys(module_data).includes(cond_act.field)) {
                    d_f_cond = module_data[cond_act.field];
                  } else {
                    d_f_cond = module_data;
                  }
                }
              } else {
                d_f_cond = null;
              }
            } else {
              if (Object.keys(datamap).includes(cond_act.field)) {
                d_f_cond = datamap[cond_act.field];
              } else {
                d_f_cond = datamap;
              }
            }
            if (window.debugging)
              console.log("d_f_cond in Operate_condition", d_f_cond);
            var tempcv = false;
            if (Object.keys(cond_act).includes("subform")) {
              if (
                Object.keys(cond_act.subform).includes("type") &&
                Object.keys(cond_act.subform).includes("condition")
              ) {
                if (cond_act.subform.type === "locate_row") {
                  if (d_f_cond) {
                    var sunform_data = null;
                    if (Object.keys(cond_act.subform).includes("name")) {
                      sunform_data = d_f_cond[cond_act.subform.name];
                    } else {
                      sunform_data = d_f_cond;
                    }
                    if (sunform_data) {
                      if (getType(sunform_data) === "array") {
                        var sunform_row = {};
                        var break_r = true;
                        sunform_data.forEach((sf_data) => {
                          if (
                            operate_conditions(
                              cond_act.subform.condition,
                              sf_data
                            )
                          ) {
                            if (break_r) {
                              sunform_row = sf_data;
                              if (
                                Object.keys(cond_act.subform).includes(
                                  "ifmultiple"
                                )
                              ) {
                                if (cond_act.subform.ifmultiple) {
                                  if (cond_act.subform.ifmultiple === "first") {
                                    break_r = false;
                                  }
                                }
                              }
                            }
                          }
                        });
                        tempcv = process_condition(cond_act, sunform_row);
                      }
                    } else {
                      tempcv = process_condition(cond_act, sunform_data);
                    }
                  } else {
                    tempcv = process_condition(cond_act, d_f_cond);
                  }
                }
              }
            } else {
              tempcv = process_condition(cond_act, d_f_cond);
            }
            out_condition[con_idx] = tempcv;
            return tempcv;
          });
        });
        var c_pattern = act_condition.condition_pattern;

        con_keys.forEach((con_key) => {
          if (c_pattern.includes(con_key)) {
            if (!c_pattern.includes(report_keys_condition)) {
              c_pattern = c_pattern.replace(
                con_key,
                operate_conditions(con_key, datamap, sub_mod_key).toString()
              );
            }
          }
        });
        // if(con_keys.some(element => c_pattern.includes(element))){
        //     if(!c_pattern.includes(report_keys_condition)){
        //         c_pattern = operate_conditions(c_pattern,datamap,sub_mod_key).toString();
        //         c_pattern = c_pattern;
        //     }
        // }
        Object.keys(out_condition).map((out_c_data) => {
          c_pattern = replaceAllOccurrences(
            c_pattern,
            out_c_data.toString(),
            out_condition[out_c_data]
          );
          return c_pattern;
        });
        if (c_pattern.includes("true") || c_pattern.includes("false")) {
          return eval(c_pattern);
        } else {
          return false;
        }
      }
    } catch (errr) {
      if (window.debugging)
        console.log(
          "operate_conditions ",
          report_keys_condition,
          datamap,
          sub_mod_key
        );
    }
  };
  const getMaxEmptyCells = (row, currentKey, maxColumns) => {
    let count = 1; // Start with at least 1 colSpan (for current cell)
    let nextKey = currentKey;

    while (
      count < maxColumns && // Limit the count to maxColumns
      row[nextKey] === undefined && // Continue while the nextKey is undefined
      nextKey.startsWith("col")
    ) {
      count++;
      const nextIndex = parseInt(nextKey.substring(3)) + 1;
      nextKey = `col${nextIndex}`;
    }

    return count;
  };
  const replaceAllOccurrences = (inputString, targetChar, replacementChar) => {
    const escapedChar = targetChar.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escapedChar, "g");
    return inputString.replace(regex, replacementChar);
  };
  const moduleHandling = (key_module, datamap, type = "data") => {
    var mod_out = "";
    if (key_module.includes(".")) {
      if (type === "data") {
        let tempval = datamap;
        ////console.log(tempval);
        var km_len = key_module.split(".").length;
        var km_len_f = km_len;
        key_module.split(".").forEach((mod) => {
          if (getType(tempval) === "object")
            if (Object.keys(tempval).includes(mod)) tempval = tempval[mod];
            else km_len_f = km_len_f - 1;
        });
        if (km_len_f == km_len) mod_out = tempval;
      } else {
        mod_out = key_module.split(".")[0];
      }
    } else {
      if (type === "data") {
        mod_out = datamap[key_module];
      } else {
        mod_out = key_module;
      }
    }
    if (mod_out) {
      if (typeof mod_out === "object") {
        if (mod_out.length === undefined) {
          if (Object.keys(mod_out).includes("recorddata")) {
            key_module = key_module + ".recorddata";
            if (key_module.includes(".")) {
              if (type === "data") {
                let tempval = datamap;
                ////console.log(tempval);
                var km_len = key_module.split(".").length;
                var km_len_f = km_len;
                key_module.split(".").forEach((mod) => {
                  if (Object.keys(tempval).includes(mod))
                    tempval = tempval[mod];
                  else km_len_f = km_len_f - 1;
                });
                if (km_len_f == km_len) mod_out = tempval;
              } else {
                mod_out = key_module.split(".")[0];
              }
            } else {
              if (type === "data") {
                mod_out = datamap[key_module];
              } else {
                mod_out = key_module;
              }
            }
          }
        }
      }
    }
    return mod_out;
  };
  const module_key = (keyss, sub_mod_key) => {
    if (!sub_mod_key) {
      var keyss_module = keyss.module;
    } else {
      if (keyss.module) {
        if (keyss.module.startsWith("Contacts")) {
          if (keyss.module.includes(".")) {
            var k_m_temp = "";
            keyss.module.split(".").forEach((k_module, k_m_index) => {
              // //console.log("k_m_index",k_m_index);
              if (k_m_index == 0) {
                k_m_temp = k_module + "." + sub_mod_key;
              } else {
                k_m_temp = k_m_temp + "." + k_module;
              }
            });
            var keyss_module = k_m_temp;
          } else {
            var keyss_module = keyss.module + "." + sub_mod_key + ".recorddata";
          }
        } else {
          var keyss_module = keyss.module;
        }
      }
    }
    return keyss_module;
  };
  function removeLastOccurrence(str, substr) {
    const index = str.lastIndexOf(substr);
    if (index === -1) {
      return str;
    }

    return str.slice(0, index) + str.slice(index + substr.length);
  }
  function listsAreEqual(list1, list2) {
    if (list1.length !== list2.length) {
      return false;
    }
    const sortedList1 = list1.slice().sort();
    const sortedList2 = list2.slice().sort();
    for (let i = 0; i < sortedList1.length; i++) {
      if (sortedList1[i] !== sortedList2[i]) {
        return false;
      }
    }
    return true;
  }
  // const API_execution = (api_object) =>{
  //     let api_keys = Object.keys(api_object);
  //     let option1 = ["endpoint","type",""]
  //     if(api_keys.includes("")){

  //     }
  // }
  maxColumns =
    report_keys && report_keys.table_data && report_keys.table_data.datalist
      ? getMaxColumns(report_keys.table_data.datalist)
      : 0;
  parent_tbody =
    report_keys && report_keys.table_data && report_keys.table_data.details
      ? { details: report_keys.table_data.details }
      : {};
  const cellHandling = (keyss, idx, sub_mod_key, datamap) => {
    let cellHandling_out = {};
    let conditionc = true;
    let keyss_module = module_key(keyss, sub_mod_key);
    //console.log("keyss_module",keyss.module,keyss_module);
    if (Object.keys(keyss).includes("condition")) {
      const report_keys_condition = keyss.condition;
      if (!sub_mod_key) {
        conditionc = operate_conditions(report_keys_condition, datamap);
      } else {
        conditionc = operate_conditions(
          report_keys_condition,
          datamap,
          sub_mod_key
        );
      }
    } else {
      conditionc = true;
    }
    let cellContent = null;
    if (keyss.type === "text") {
      cellContent = keyss.value || "";
    } else if (keyss.type === "subform") {
      if (Object.keys(keyss).includes("subform")) {
        if (
          Object.keys(keyss.subform).includes("type") &&
          Object.keys(keyss.subform).includes("condition")
        ) {
          if (
            keyss.subform.type === "locate_row" ||
            keyss.subform.type === "locate_add"
          ) {
            let d_f_cond = moduleHandling(keyss_module, datamap, "data");
            if (d_f_cond) {
              if (Object.keys(keyss.subform).includes("name")) {
                if (getType(d_f_cond) === "object") {
                  var sunform_data = d_f_cond[keyss.subform.name];
                } else {
                  var sunform_data = d_f_cond;
                }
              } else {
                var sunform_data = d_f_cond;
              }
              if (sunform_data) {
                if (getType(sunform_data) === "array") {
                  if (
                    keyss.subform.type === "locate_row" &&
                    !keyss?.subform?.index_based
                  ) {
                    var sunform_row = {};
                    sunform_data.forEach((sf_data) => {
                      if (Object.keys(keyss.subform).includes("condition")) {
                        if (
                          operate_conditions(keyss.subform.condition, sf_data)
                        ) {
                          sunform_row = sf_data;
                        }
                      } else {
                        sunform_row = sf_data;
                      }
                    });
                    if (Object.keys(sunform_row).includes(keyss.field)) {
                      cellContent = sunform_row[keyss.field];
                    }
                  } else if (keyss.subform.type === "locate_add") {
                    var sunform_row = 0;
                    sunform_data.forEach((sf_data) => {
                      if (Object.keys(keyss.subform).includes("condition")) {
                        if (
                          operate_conditions(keyss.subform.condition, sf_data)
                        ) {
                          sunform_row =
                            sunform_row + Number(sf_data[keyss.field]);
                        }
                      } else {
                        sunform_row =
                          sunform_row + Number(sf_data[keyss.field]);
                      }
                    });
                    cellContent = sunform_row;
                  }
                }
              }
            }
          }
        } else if (keyss?.subform?.index_based) {
          if (
            Object.keys(dataobject).includes(
              moduleHandling(keyss_module, datamap, "key")
            )
          ) {
            var module_data = moduleHandling(keyss_module, datamap, "data");
            var sunform_row = {};
            // sunform_data.forEach((sf_data) => {
            //   if (Object.keys(keyss.subform).includes("condition")) {
            //     if (operate_conditions(keyss.subform.condition, sf_data)) {
            //       sunform_row = sf_data;
            //     }
            //   } else {
            //     sunform_row = sf_data;
            //   }
            // });
            // if (Object.keys(sunform_row).includes(keyss.field)) {
            //   cellContent = sunform_row[keyss.field];
            // }
            cellContent =
              module_data?.[keyss.field]?.[keyss.subform.index]?.[
                keyss.subform.name
              ];
            console.log("cellContent", cellContent);
          }
        }
      }
    } else if (keyss.type === "key") {
      cellContent = sub_mod_key;
    } else if (keyss.type === "image") {
      let localcellContent = null;
      if (keyss_module) {
        if (
          Object.keys(dataobject).includes(
            moduleHandling(keyss_module, datamap, "key")
          )
        ) {
          var module_data = moduleHandling(keyss_module, datamap, "data");
          if (Object.keys(module_data).includes(keyss.field)) {
            localcellContent =
              keyss.type === "image"
                ? module_data[keyss.field] !== null
                  ? module_data[keyss.field]
                  : ""
                : "";
          }
        }
      } else {
        localcellContent = datamap[keyss.field];
      }
      if (localcellContent) {
        // cellContent = (<PreviewImage file_obj={localcellContent} />);
        cellContent = <Preview_Image1 file_obj={localcellContent} />;
        // cellContent = (<Preview_Image1 file_obj={localcellContent} />);
      } else {
        cellContent = <div></div>;
      }
    } else if (keyss.type === "calculation") {
      if (Object.keys(keyss).includes("operation")) {
        if (keyss.operation) {
          if (getType(keyss.operation) === "object") {
            if (
              Object.keys(keyss.operation).includes("fields") &&
              Object.keys(keyss.operation).includes("expression")
            ) {
              debugger;
              if (keyss.operation.fields) {
                if (getType(keyss.operation.fields) === "object") {
                  if (Object.keys(keyss.operation.fields).length > 0) {
                    let ofields = keyss.operation.fields;
                    let expression = keyss.operation.expression;
                    let of_out = {};
                    Object.keys(ofields).forEach((ofkey) => {
                      let ofk = ofields[ofkey];
                      if (getType(ofk) === "object") {
                        var cctemp = 0;
                        if (Object.keys(ofk).includes("module")) {
                          cctemp = cellHandling(
                            ofk,
                            idx,
                            sub_mod_key,
                            dataobject
                          ).cellContent;
                        } else if (Object.keys(ofk).includes("value")) {
                          cctemp = ofk?.value;
                          console.log("cctemp from value", cctemp);
                        }else{
                          cctemp = cellHandling(
                            ofk,
                            idx,
                            sub_mod_key,
                            datamap
                          ).cellContent;
                        }
                        if (cctemp) {
                          var ccontent = extractNumbers(
                            cctemp.toString(),
                            "floats"
                          );
                        } else {
                          var ccontent = 0;
                        }
                        of_out[ofkey] =
                          getType(ccontent) === "number" ? ccontent : 0;
                      }
                    });
                    Object.keys(ofields).map((out_c) => {
                      expression = replaceAllOccurrences(
                        expression,
                        out_c.toString(),
                        of_out[out_c]
                      );
                      return expression;
                    });
                    cellContent = eval(expression);
                  }
                }
              }
            }
          }
        }
      }
      if (cellContent)
        if (cellContent.toString().length > 0)
          if (cellContent.toString().toLowerCase().includes("nan"))
            cellContent = "";
    } else {
      ////console.log(Object.keys(dataobject),"______",moduleHandling(keyss_module,"data"));
      let opt = 1;
      if (getType(keyss.field) === "string") {
        if (keyss.field.includes(".")) {
          opt = 2;
        }
      }
      if (opt === 1) {
        try {
          if (keyss_module) {
            if (
              Object.keys(dataobject).includes(
                moduleHandling(keyss_module, datamap, "key")
              )
            ) {
              var module_data = moduleHandling(keyss_module, datamap, "data");
              if (getType(keyss.field) === "string") {
                if (keyss.field.includes(",")) {
                  let keyss_field = keyss.field.split(",");
                  let cc_out = "";
                  keyss_field.forEach((k_field) => {
                    if (Object.keys(module_data).includes(k_field)) {
                      cc_out =
                        cc_out +
                        (keyss.type === "object"
                          ? module_data[k_field] !== null
                            ? typeof module_data[k_field] === "object"
                              ? module_data[k_field]["name"]
                              : module_data[k_field]
                            : ""
                          : "") +
                        keyss.delimiter;
                    }
                  });
                  cellContent = removeLastOccurrence(cc_out, keyss.delimiter);
                } else {
                  if (Object.keys(module_data).includes(keyss.field)) {
                    cellContent =
                      keyss.type === "object"
                        ? module_data[keyss.field] !== null
                          ? typeof module_data[keyss.field] === "object"
                            ? module_data[keyss.field]["name"]
                            : module_data[keyss.field]
                          : ""
                        : "";
                  }
                }
              } else if (getType(keyss.field) === "object") {
                if (
                  Object.keys(keyss.field).includes("pattern") &&
                  Object.keys(keyss.field).includes("list")
                ) {
                  let cc_out = {};
                  let pattern = keyss.field.pattern;
                  let list = keyss.field.list;
                  let list_key = Object.keys(keyss.field.list);
                  if (listsAreEqual(pattern.match(/\d/g), list_key)) {
                    for (let f_l_k = 0; f_l_k < list_key.length; f_l_k++) {
                      const fl_val = list[list_key[f_l_k]];
                      cc_out[list_key[f_l_k]] =
                        keyss.type === "object"
                          ? module_data[fl_val.field] !== null
                            ? typeof module_data[fl_val.field] === "object"
                              ? module_data[fl_val.field]["name"]
                              : module_data[fl_val.field]
                            : ""
                          : "";
                    }
                    list_key.map((list_key_i) => {
                      pattern = replaceAllOccurrences(
                        pattern,
                        list_key_i.toString(),
                        cc_out[list_key_i]
                      );
                      return pattern;
                    });
                    cellContent = pattern;
                  }
                } else if (
                  Object.keys(keyss.field).includes("delimiter") &&
                  Object.keys(keyss.field).includes("list")
                ) {
                  let cc_out = "";
                  let delimiter = keyss.field.delimiter;
                  let list = keyss.field.list;
                  let list_key = Object.keys(keyss.field.list);
                  for (let f_l_k = 0; f_l_k < list_key.length; f_l_k++) {
                    const fl_val = list[list_key[f_l_k]];
                    let value = "";
                    if (Object.keys(fl_val).includes("field")) {
                      if (fl_val.field.includes(",")) {
                        let keyss_field = fl_val.field.split(",");
                        let ccc_out = "";
                        keyss_field.forEach((k_field) => {
                          if (Object.keys(module_data).includes(k_field)) {
                            let ccc_val =
                              keyss.type === "object"
                                ? module_data[k_field] !== null
                                  ? typeof module_data[k_field] === "object"
                                    ? module_data[k_field]["name"]
                                    : module_data[k_field]
                                  : ""
                                : "";
                            ccc_out =
                              ccc_out + ccc_val
                                ? ccc_val + fl_val.delimiter
                                : "";
                          }
                        });
                        value = removeLastOccurrence(ccc_out, fl_val.delimiter);
                      } else {
                        if (Object.keys(fl_val).includes("field")) {
                          value =
                            keyss.type === "object"
                              ? module_data[fl_val.field] !== null
                                ? typeof module_data[fl_val.field] === "object"
                                  ? module_data[fl_val.field]["name"]
                                  : module_data[fl_val.field]
                                : ""
                              : "";
                        } else if (Object.keys(fl_val).includes("value")) {
                          value =
                            keyss.type === "object"
                              ? fl_val.value
                                ? fl_val.value
                                : ""
                              : "";
                        }
                      }
                    } else if (Object.keys(fl_val).includes("value")) {
                      value =
                        keyss.type === "object"
                          ? fl_val.value
                            ? fl_val.value
                            : ""
                          : "";
                    }
                    if (value) {
                      cc_out = cc_out + value + delimiter;
                    }
                  }
                  cellContent = removeLastOccurrence(cc_out, delimiter);
                }
              }
            }
          } else {
            if (keyss.field.includes(",")) {
              let keyss_field = keyss.field.split(",");
              let cc_out = "";
              keyss_field.forEach((k_field) => {
                if (Object.keys(datamap).includes(k_field)) {
                  cc_out =
                    cc_out +
                    (keyss.type === "object"
                      ? datamap[k_field] !== null
                        ? typeof datamap[k_field] === "object"
                          ? datamap[k_field]["name"]
                          : datamap[k_field]
                        : ""
                      : "") +
                    keyss.delimiter;
                }
              });
              cellContent = removeLastOccurrence(cc_out, keyss.delimiter);
            } else {
              cellContent = datamap[keyss.field];
            }
          }
        } catch (err) {
          ////console.log("keyss.field", keyss.field);
          ////console.log("Object.keys(dataobject)", "______", moduleHandling(keyss_module,datamap, "data"));
        }
      } else {
        let tempval_out = "";
        if (keyss_module) {
          if (
            Object.keys(dataobject).includes(
              moduleHandling(keyss_module, datamap, "key")
            )
          ) {
            let tempval = moduleHandling(keyss_module, datamap, "data");
            keyss.field.split(".").forEach((fieldName) => {
              if (tempval) {
                if (getType(tempval) === "object") {
                  if (Object.keys(tempval).includes(fieldName)) {
                    tempval = tempval[fieldName];
                    tempval_out = tempval;
                  }
                }
              }
            });
          }
        } else {
          let tempval = datamap;
          keyss.field.split(".").forEach((fieldName) => {
            if (tempval) {
              if (getType(tempval) === "object") {
                if (Object.keys(tempval).includes(fieldName)) {
                  tempval = tempval[fieldName];
                  tempval_out = tempval;
                }
              }
            }
          });
        }
        cellContent = tempval_out;
      }
    }
    if (Object.keys(keyss).includes("action")) {
      var action = keyss.action;
      if (action.type == "replace") {
        cellContent = eval(
          'cellContent.replaceAll("' +
            action.find +
            '","' +
            action.content +
            '")'
        );
      }
    }
    // if(cellContent){
    //     if(getType(cellContent)==="object"){
    //         console.log("is a Object",cellContent);
    //         // cellContent = null;
    //     }
    // }
    // cellContent = "";
    if (Object.keys(keyss).includes("decimal")) {
      if (getType(keyss.decimal) === "number") {
        if (!isNaN(cellContent)) {
          cellContent = Number(cellContent).toFixed(keyss.decimal);
        }
      }
    }
    if (isDateColumn(cellContent)) {
      const formatter = new Intl.DateTimeFormat("en-in", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true, // Use 12-hour format
      });

      cellContent = formatter.format(new Date(cellContent));
      //console.log(cellContent);
    }
    if (Object.keys(keyss).includes("style")) {
      cellHandling_out.style = keyss.style;
      if (keyss.style.includes("crmnumber")) {
        if (cellContent) {
          if (cellContent.toString().length == 0) {
            cellContent = 0;
          }
        } else {
          cellContent = 0;
        }
      }
    }
    cellHandling_out.cellContent = cellContent;
    cellHandling_out.idx = idx;
    cellHandling_out.conditionc = conditionc;
    // //console.log("cellContent",cellContent);
    return cellHandling_out;
  };
  var rowindex = {};
  const row_handler = (keyssv, co_keys, datamap) => {
    let rindex = co_keys.index ? co_keys.index : "0";
    if (
      Number(
        rindex
          .replaceAll("internal_dedupe_Borrower_2_", "")
          .replace(/[^0-9]/g, "")
      ) > 137 &&
      Number(
        rindex
          .replaceAll("internal_dedupe_Borrower_2_", "")
          .replace(/[^0-9]/g, "")
      ) < 142
    ) {
      // //console.log("index",index);
    }
    let r_pro = true;
    //console.log("index", rindex);
    if (rindex == "__Notes_1") {
      //console.log("index", rindex);
      console.log("index", rindex);
    }
    // if(rindex == "main_Guarantor 1_36_11"){
    //     r_pro = false;
    // }
    if (r_pro) {
      let class_Name = co_keys.class_Name ? co_keys.class_Name + "_row" : "";
      let sub_mod_key = co_keys.sub_mod_key ? co_keys.sub_mod_key : null;
      let conditionr = true;
      let maxColumn = co_keys.maxColumn ? co_keys.maxColumn : 4;
      let keyss = keyssv.data;

      if (Object.keys(keyssv).includes("condition")) {
        const report_keys_condition = keyssv.condition;
        if (!sub_mod_key) {
          conditionr = operate_conditions(report_keys_condition, datamap);
        } else {
          conditionr = operate_conditions(
            report_keys_condition,
            datamap,
            sub_mod_key
          );
        }
      } else {
        conditionr = true;
      }
      if (conditionr) {
        if (Object.keys(keyssv).includes("data")) {
          var tableCells = Object.keys(keyss).map((key, idx) => {
            let cContent = {};
            var colSpan = maxColumn / Object.keys(keyss).length;
            var rowSpan = 1;
            if (getType(keyss[key]) === "object") {
              if (keyss[key].type === "key") {
                cContent = cellHandling(keyss[key], idx, sub_mod_key, datamap);
              } else {
                if (keyss[key].length === undefined) {
                  cContent = cellHandling(
                    keyss[key],
                    idx,
                    sub_mod_key,
                    datamap
                  );
                } else {
                  keyss[key].forEach((sub_keys) => {
                    cContent = cellHandling(
                      sub_keys,
                      idx,
                      sub_mod_key,
                      datamap
                    );
                  });
                }
              }
            } else {
              for (var keyss_idx in keyss[key]) {
                let conditioncc = true;
                if (Object.keys(keyss[key][keyss_idx]).includes("condition")) {
                  const report_keys_condition = keyss[key][keyss_idx].condition;
                  if (sub_mod_key === undefined) {
                    conditioncc = operate_conditions(
                      report_keys_condition,
                      datamap
                    );
                  } else {
                    conditioncc = operate_conditions(
                      report_keys_condition,
                      datamap,
                      sub_mod_key
                    );
                  }
                }
                if (conditioncc) {
                  cContent = cellHandling(
                    keyss[key][keyss_idx],
                    idx,
                    sub_mod_key,
                    datamap
                  );
                  break;
                }
              }
            }
            var cellContent = cContent.cellContent;
            ////console.log("cContent ",cContent);
            if (Object.keys(cContent).includes("style")) {
                if (cContent.style) {
                if (cContent.style.includes("Note")) {
                  let html = "";
                  try {
                    if (Array.isArray(cContent.cellContent)) {
                      html = cContent.cellContent
                        .map((it) =>
                          typeof it === "string" ? normalizeNoteHtml(it) : normalizeNoteHtml(JSON.stringify(it))
                        )
                        .join("<br><br>");
                    } else if (typeof cContent.cellContent === "object") {
                      html = normalizeNoteHtml(JSON.stringify(cContent.cellContent));
                    } else {
                      html = normalizeNoteHtml(cContent.cellContent);
                    }
                  } catch (e) {
                    html = cContent.cellContent || "";
                  }
                  cellContent = (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: html,
                      }}
                    />
                  );
                }
              }
            }

            let conditionc = cContent.conditionc;

            ////console.log("Object.keys(cContent)",Object.keys(cContent));
            let component = Object.keys(cContent).includes("style")
              ? cContent.style.includes("header")
                ? "th"
                : "td"
              : "td";
            if (Object.keys(keyss[key]).includes("span")) {
              colSpan = keyss[key].span;
            }
            if (Object.keys(keyss[key]).includes("rowSpan")) {
              rowSpan = keyss[key].rowSpan;
            }
            if (print_log) {
              //console.log("idx >> " + idx + " >>> cellContent>> ", cellContent);
            }
            let tp = { align: "inherit" };
            if (Object.keys(keyss[key]).includes("style")) {
              if (
                keyss[key].style.includes("currency") ||
                keyss[key].style.includes("crmnumber") ||
                keyss[key].style.includes("right")
              ) {
                tp["align"] = "right";
              } else if (keyss[key].style.includes("center")) {
                tp["align"] = "center";
              }
            }
            const cellout = () => {
              return conditionc ? (
                <TableCell
                  key={idx}
                  component={component}
                  scope="row"
                  colSpan={colSpan}
                  rowSpan={rowSpan}
                  className={cContent.style}
                  {...tp}
                >
                  {cellContent}
                </TableCell>
              ) : (
                <TableCell
                  key={idx}
                  component={component}
                  scope="row"
                  colSpan={colSpan}
                  rowSpan={rowSpan}
                  className={cContent.style}
                ></TableCell>
              );
            };
            return cellout();
          });
        } else if (Object.keys(keyssv).includes("table_data")) {
          //console.log("table_data started >>>> ");
          var tdata = keyssv.table_data;
          var t_datalist = [];
          if (
            Object.keys(tdata).includes("datalist") &&
            Object.keys(tdata).includes("details")
          ) {
            var thdata = tdata.table_header;
            t_datalist = tdata.datalist;
            // //console.log("tdata.table_header.length", tdata.table_header.length);
            // //console.log("t_datalist.length  ", t_datalist.length);
            // for (let i = 0; i < tdata.table_header.length; i++) {
            //     t_datalist.push(tdata.table_header[i]);
            // }
            // //console.log("t_datalist",t_datalist);
            var proceed = true;
            if (Object.keys(tdata).includes("repeat_criteria")) {
              var mh_key = "";
              if (Object.keys(tdata.repeat_criteria).includes("path")) {
                if (tdata.repeat_criteria.module === "Contacts") {
                  mh_key =
                    tdata.repeat_criteria.module +
                    "." +
                    sub_mod_key +
                    "." +
                    tdata.repeat_criteria.path;
                } else {
                  mh_key =
                    tdata.repeat_criteria.module +
                    "." +
                    tdata.repeat_criteria.path;
                }
              } else {
                if (tdata.repeat_criteria.module === "Contacts") {
                  mh_key =
                    tdata.repeat_criteria.module +
                    "." +
                    sub_mod_key +
                    ".recorddata." +
                    tdata.repeat_criteria.field;
                } else {
                  mh_key =
                    tdata.repeat_criteria.module +
                    ".recorddata." +
                    tdata.repeat_criteria.field;
                }
              }
              let t_datalist_temp = [
                {
                  list_data: {
                    datalist: t_datalist,
                    repeat_criteria: tdata.repeat_criteria,
                  },
                },
              ];
              var t_data_tot = thdata.concat(t_datalist_temp);
              var tbody = {
                repeat_criteria: tdata.repeat_criteria,
                summation_details: tdata.summation_details,
                sub_mod_key: sub_mod_key,
                details: tdata.details,
                source_idx: rindex,
              };
              var t_dataobject = moduleHandling(
                mh_key,
                dataobject,
                tdata.repeat_criteria.length
              );
              // proceed = false;
              if (t_dataobject) {
                if (getType(t_dataobject) === "array") {
                  if (t_dataobject.length > 0) {
                    proceed = true;
                  } else {
                    proceed = false;
                  }
                } else {
                  proceed = false;
                }
              } else {
                var tbody = {
                  summation_details: tdata.summation_details,
                  sub_mod_key: sub_mod_key,
                  details: tdata.details,
                  source_idx: rindex,
                };
                // proceed = false;
                var t_dataobject = dataobject;
              }
            }
            conditionr = true;
            if (Object.keys(tdata).includes("condition")) {
              const report_keys_condition = tdata.condition;
              if (!sub_mod_key) {
                conditionr = operate_conditions(report_keys_condition, datamap);
              } else {
                conditionr = operate_conditions(
                  report_keys_condition,
                  datamap,
                  sub_mod_key
                );
              }
            }
            return proceed && conditionr ? (
              <TableRow
                key={rindex + "_table_parent"}
                id={rindex + "_table_parent"}
              >
                <TableCell
                  component="th"
                  scope="row"
                  colSpan={4}
                  className={""}
                >
                  <TableContainer sx={{ overflowX: "auto" }}>
                    {thdata && t_data_tot ? (
                      <>
                        {proceed
                          ? tableoperator(
                              t_data_tot,
                              "customTableRow_child",
                              t_dataobject,
                              tbody
                            )
                          : null}
                      </>
                    ) : null}
                  </TableContainer>
                </TableCell>
              </TableRow>
            ) : null;
          }
        }
      } else {
        var tableCells = null;
      }

      const rowContent = () => {
        if (Object.keys(rowindex).includes(rindex.toString())) {
          rowindex[rindex] = eval("" + rowindex[rindex] + "+" + "1");
        } else {
          rowindex[rindex] = 1;
        }
        // console.log("TableRow index >> ", rindex);
        class_Name = rindex + " " + class_Name;
        rindex = rindex + "_parent";
        return conditionr ? (
          <TableRow key={rindex} className={class_Name} id={rindex}>
            {tableCells}
          </TableRow>
        ) : null; // Return null if condition is false
      };
      return rowContent();
    } else {
      return null;
    }
  };
  var table_summations = {};
  function extractNumbers(inputString, type = "integers") {
    // Regular expression to match both integer and float numbers
    const numberRegex = /-?\d+(\.\d+)?/g;

    // Find all matches
    const matches = inputString.toString().match(numberRegex);

    // Convert matches to numbers and categorize them
    const numbers = matches ? matches.map(Number) : [];
    if (type !== "floats") {
      var out = numbers.filter((num) => Number.isInteger(num));
    } else {
      var out = parseFloat(numbers);
      // var out = numbers.filter(num => !Number.isInteger(num));
    }
    if (getType(out) === "array") {
      var oo = out[0];
    } else {
      var oo = out;
    }
    return oo;
  }
  function addNumbers(a, b) {
    // Convert inputs to numbers
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);

    // Check if both conversions are valid numbers
    if (isNaN(num1) || isNaN(num2)) {
      throw new Error(
        "Both inputs must be numbers or strings representing numbers."
      );
    }

    return num1 + num2;
  }
  const summation_operator = (
    s_index,
    datamap,
    summations,
    data_keys,
    co_keys
  ) => {
    //console.log("summations", summations, datamap);
    var condition = co_keys.condition;
    var summation_mode = "strict";
    var sub_mod_key = "";
    if (Object.keys(co_keys).includes("sub_mod_key")) {
      sub_mod_key = co_keys.sub_mod_key;
    }
    if (Object.keys(co_keys).includes("datalist")) {
      // co_keys.datalist
    }
    if (Object.keys(summations).includes("summation_mode")) {
      summation_mode = summations.summation_mode;
    }
    var summation_columns = [];
    if (Object.keys(summations).includes("summation_columns")) {
      summation_columns = summation_columns.concat(
        summations.summation_columns
      );
    }
    //console.log("summation_columns", summation_columns);
    var summation_out = {};

    if (typeof datamap === "object") {
      if (datamap.length !== undefined) {
        datamap.forEach((datam) => {
          var sum_proceed = true;
          if (condition && datam) {
            sum_proceed = operate_conditions(condition, datam);
          }
          if (sum_proceed) {
            summation_columns.forEach((sum_coln) => {
              if (getType(sum_coln) === "string") {
                summation_out[sum_coln] = eval(
                  (summation_out[sum_coln]
                    ? summation_out[sum_coln]
                    : 0
                  ).toString() +
                    "+" +
                    (datam[sum_coln] ? datam[sum_coln] : 0).toString()
                );
              } else if (getType(sum_coln) === "object") {
                let cal_column = sum_coln;
                if (Object.keys(sum_coln).length > 0) {
                  sum_coln = Object.keys(sum_coln)[0];
                  if (
                    Object.keys(cal_column[sum_coln]).includes("fields") &&
                    Object.keys(cal_column[sum_coln]).includes("expression")
                  ) {
                    if (cal_column[sum_coln].fields) {
                      if (getType(cal_column[sum_coln].fields) === "object") {
                        if (
                          Object.keys(cal_column[sum_coln].fields).length > 0
                        ) {
                          let ofields = cal_column[sum_coln].fields;
                          let expression = cal_column[sum_coln].expression;
                          let of_out = {};
                          Object.keys(ofields).forEach((ofkey) => {
                            let ofk = ofields[ofkey];
                            if (getType(ofk) === "object") {
                              var cctemp = 0;
                              if (Object.keys(ofk).includes("module")) {
                                cctemp = cellHandling(
                                  ofk,
                                  "idx",
                                  sub_mod_key,
                                  dataobject
                                ).cellContent;
                              } else {
                                cctemp = cellHandling(
                                  ofk,
                                  "idx",
                                  sub_mod_key,
                                  datam
                                ).cellContent;
                              }
                              if (cctemp) {
                                var ccontent = extractNumbers(
                                  cctemp.toString(),
                                  "floats"
                                );
                              } else {
                                var ccontent = 0;
                              }
                              of_out[ofkey] =
                                getType(ccontent) === "number" ? ccontent : 0;
                            }
                          });
                          Object.keys(ofields).map((out_c) => {
                            expression = replaceAllOccurrences(
                              expression,
                              out_c.toString(),
                              of_out[out_c]
                            );
                            return expression;
                          });
                          var cal_val = eval(expression);
                          summation_out[sum_coln] = eval(
                            (summation_out[sum_coln]
                              ? summation_out[sum_coln]
                              : 0
                            ).toString() +
                              "+" +
                              (cal_val ? cal_val.toString() : 0).toString()
                          );
                        }
                      }
                    }
                  }
                }
              }
            });
          }
        });
      }
    }
    var summation_data = {};
    if (Object.keys(summations).includes("summation_data")) {
      summation_data = summations.summation_data[0];
    }
    return row_handler(summation_data, co_keys, summation_out);
  };
  var table_idx = {};
  const tableoperator = (report_keyss, class_Name, datamap, to_tbody) => {
    //console.log("tableoperator > ", report_keyss, class_Name, datamap, to_tbody)
    var maxColumn = 4;
    var table_id = "";
    var source_idx = "";
    var tbody = to_tbody;

    if (typeof tbody === "object") {
      var tbody_key = Object.keys(tbody);
      if (tbody_key.includes("details")) {
        var tbody_details_key = Object.keys(tbody.details);
        if (tbody_details_key.includes("id")) {
          table_id = tbody.details.id;
        }
      }
      if (tbody_key.includes("source_idx")) {
        source_idx = tbody.source_idx;
      }
    }
    if (table_id !== "") {
      if (table_id == "Bank_Details") {
        //console.log("Credit_Comments", table_id);
      }
      if (typeof report_keyss === "object") {
        if (report_keyss.length !== undefined) {
          maxColumn = getMaxColumns(report_keyss);
        } else {
          maxColumn = getMaxColumns(report_keyss.table_data.datalist);
          report_keyss = report_keyss.table_data.datalist;
        }
      }

      const tableout = () => {
        if (report_keyss) {
          table_id = source_idx + "_" + table_id;
          if (Object.keys(table_idx).includes(table_id.toString())) {
            table_idx[table_id] = eval("" + table_idx[table_id] + "+" + "1");
            table_id = Object.keys(table_idx).length + "_" + table_id;
          } else {
            table_idx[table_id] = 1;
          }
          // console.log("table_id", table_id);
          // console.log("tableidx", table_idx);
          // console.log("source_idx", source_idx);
          let tout_val = (
            <div style={{ maxWidth: "100%", margin: "0 auto" }}>
              <Table
                aria-label="simple table"
                ref={table2Ref}
                key={table_id}
                id={table_id}
                sx={{ width: "90%", margin: "0 auto" }}
                className={class_Name}
              >
                <TableBody key={table_id + "_tbody"} id={table_id + "_tbody"}>
                  {report_keyss.map((keyssv, index) => {
                    //console.log("keyssv 1516", keyssv);
                    var mh_key = "";
                    if (keyssv) {
                      if (getType(keyssv) === "object") {
                        let conditionr = true;
                        if (Object.keys(keyssv).includes("condition")) {
                          const report_keys_condition = keyssv.condition;
                          conditionr = operate_conditions(
                            report_keys_condition,
                            datamap
                          );
                        }
                        if (conditionr) {
                          if (Object.keys(keyssv).includes("data")) {
                            let co_keys = {
                              index: source_idx + "_" + table_id + "_" + index,
                              class_Name: class_Name,
                              maxColumn: maxColumn,
                            };
                            return row_handler(keyssv, co_keys, datamap);
                          } else if (
                            Object.keys(keyssv).includes("list_data")
                          ) {
                            var rc = keyssv.list_data.repeat_criteria;
                            var list_data = keyssv.list_data;

                            var has_summation = false;
                            var mod_i = "";
                            if (tbody) {
                              if (typeof tbody === "object") {
                                mod_i = Object.keys(tbody).includes(
                                  "sub_mod_key"
                                )
                                  ? tbody.sub_mod_key
                                  : null;
                                var summation_details = Object.keys(
                                  tbody
                                ).includes("summation_details")
                                  ? tbody.summation_details
                                  : null;
                                if (summation_details) {
                                  has_summation = true;
                                  let co_keys = {
                                    index:
                                      source_idx +
                                      "_" +
                                      (mod_i
                                        ? table_id +
                                          "_" +
                                          mod_i +
                                          "_" +
                                          index +
                                          "_sum"
                                        : table_id + "_" + index + "_sum"),
                                    sub_mod_key: tbody.sub_mod_key,
                                    class_Name: class_Name,
                                    maxColumn: maxColumn,
                                    condition: list_data.datalist[0].condition,
                                    datalist: list_data.datalist,
                                  };
                                  //var summation = summation_operator(mod_i ? table_id + "_" + mod_i + "_" + index : table_id + "_" + index, datamap, summation_details, list_data.datalist[0], co_keys);
                                }
                              }
                            }
                            if (rc.length === "key") {
                              mh_key = rc.module;
                              if (Object.keys(rc).includes("path")) {
                                if (rc.module === "Contacts") {
                                  mh_key =
                                    rc.module + "." + mod_i + "." + rc.path;
                                } else {
                                  mh_key = rc.module + "." + rc.path;
                                }
                              } else if (Object.keys(rc).includes("field")) {
                                if (rc.module === "Contacts") {
                                  mh_key =
                                    rc.module +
                                    "." +
                                    mod_i +
                                    ".recorddata." +
                                    rc.field;
                                } else {
                                  mh_key =
                                    rc.module + ".recorddata." + rc.field;
                                }
                              }
                              var mod_val = moduleHandling(
                                mh_key,
                                datamap,
                                "data"
                              );
                              if (mod_val) {
                                return Object.keys(mod_val)
                                  .sort()
                                  .map((mod_i) => {
                                    //console.log("list_data.datalist.length", list_data.datalist.length);
                                    return list_data.datalist.map(
                                      (list_data_keyv, key_index) => {
                                        let co_keys = {
                                          index: mod_i
                                            ? table_id +
                                              "_" +
                                              mod_i +
                                              "_" +
                                              index +
                                              "_" +
                                              key_index
                                            : table_id +
                                              "_" +
                                              index +
                                              "_" +
                                              key_index,
                                          sub_mod_key: mod_i,
                                          class_Name: class_Name,
                                          maxColumn: maxColumn,
                                          summation_details: summation_details,
                                        };
                                        return row_handler(
                                          list_data_keyv,
                                          co_keys,
                                          datamap
                                        );
                                      }
                                    );
                                  });
                              }
                              if (tbody) {
                                if (typeof tbody === "object") {
                                  mod_i = Object.keys(tbody).includes(
                                    "sub_mod_key"
                                  )
                                    ? tbody.sub_mod_key
                                    : null;
                                  var summation_details = Object.keys(
                                    tbody
                                  ).includes("summation_details")
                                    ? tbody.summation_details
                                    : null;
                                  if (summation_details) {
                                    has_summation = true;
                                    //let co_keys = { "index": source_idx + "_" + (mod_i ? table_id + "_" + mod_i + "_" + index + "_sum" : table_id + "_" + index + "_sum"), "sub_mod_key": tbody.sub_mod_key, "class_Name": class_Name, "maxColumn": maxColumn, "condition": list_data.datalist[0].condition ,"datalist":list_data.datalist};
                                    //var summation = summation_operator(mod_i ? table_id + "_" + mod_i + "_" + index : table_id + "_" + index, datamap, summation_details, list_data.datalist[0], co_keys);
                                  }
                                }
                              }
                            } else if (rc.length === "data") {
                              if (typeof datamap === "object") {
                                const rows = [1, 2];
                                var no_rows = false;
                                return rows.map((ri) => {
                                  if (ri === 1) {
                                    if (datamap) {
                                      if (datamap.length > 0) {
                                        return datamap.map(
                                          (dmap, dmap_index) => {
                                            if (dmap) {
                                              let co_keys = {
                                                index: mod_i
                                                  ? table_id +
                                                    "_" +
                                                    mod_i +
                                                    "_" +
                                                    index +
                                                    "_" +
                                                    dmap_index
                                                  : table_id +
                                                    "_" +
                                                    index +
                                                    "_" +
                                                    dmap_index,
                                                sub_mod_key: mod_i,
                                                class_Name: class_Name,
                                                maxColumn: maxColumn,
                                                summation_details:
                                                  summation_details,
                                              };
                                              if (
                                                typeof list_data.datalist ===
                                                "object"
                                              ) {
                                                if (
                                                  list_data.datalist.length !==
                                                  undefined
                                                ) {
                                                  var cout = row_handler(
                                                    list_data.datalist[0],
                                                    co_keys,
                                                    dmap
                                                  );
                                                  no_rows = true;
                                                  return cout;
                                                }
                                              }
                                            } else {
                                              let co_keys = {
                                                index: mod_i
                                                  ? table_id +
                                                    "_" +
                                                    mod_i +
                                                    "_" +
                                                    index +
                                                    "_" +
                                                    dmap_index
                                                  : table_id +
                                                    "_" +
                                                    index +
                                                    "_" +
                                                    dmap_index,
                                                sub_mod_key: mod_i,
                                                class_Name: class_Name,
                                                maxColumn: maxColumn,
                                                summation_details:
                                                  summation_details,
                                              };
                                              var no_record_found = {
                                                data: {
                                                  col1: {
                                                    type: "text",
                                                    style: "text1 center",
                                                    value: "No Records Found",
                                                  },
                                                },
                                              };
                                              return row_handler(
                                                no_record_found,
                                                co_keys,
                                                dmap
                                              );
                                            }
                                          }
                                        );
                                      } else {
                                        let co_keys = {
                                          index: mod_i
                                            ? table_id +
                                              "_" +
                                              mod_i +
                                              "_" +
                                              index +
                                              "_0"
                                            : table_id + "_" + index + "_0",
                                          sub_mod_key: mod_i,
                                          class_Name: class_Name,
                                          maxColumn: maxColumn,
                                          summation_details: summation_details,
                                        };
                                        //let co_keys = { "maxColumn": maxColumn };
                                        var no_record_found = {
                                          data: {
                                            col1: {
                                              type: "text",
                                              style: "text1 center",
                                              value: "No Records Found",
                                            },
                                          },
                                        };
                                        return row_handler(
                                          no_record_found,
                                          co_keys,
                                          datamap
                                        );
                                      }
                                    } else {
                                      let co_keys = {
                                        index: mod_i
                                          ? table_id +
                                            "_" +
                                            mod_i +
                                            "_" +
                                            index +
                                            "_0"
                                          : table_id + "_" + index + "_0",
                                        sub_mod_key: mod_i,
                                        class_Name: class_Name,
                                        maxColumn: maxColumn,
                                        summation_details: summation_details,
                                      };
                                      //let co_keys = { "maxColumn": maxColumn };
                                      var no_record_found = {
                                        data: {
                                          col1: {
                                            type: "text",
                                            style: "text1 center",
                                            value: "No Records Found",
                                          },
                                        },
                                      };
                                      return row_handler(
                                        no_record_found,
                                        co_keys,
                                        datamap
                                      );
                                    }
                                  } else {
                                    if (tbody) {
                                      if (typeof tbody === "object") {
                                        mod_i = Object.keys(tbody).includes(
                                          "sub_mod_key"
                                        )
                                          ? tbody.sub_mod_key
                                          : null;
                                        var summation_details = Object.keys(
                                          tbody
                                        ).includes("summation_details")
                                          ? tbody.summation_details
                                          : null;
                                        if (summation_details && no_rows) {
                                          has_summation = true;
                                          let co_keys = {
                                            index:
                                              source_idx +
                                              "_" +
                                              (mod_i
                                                ? table_id +
                                                  "_" +
                                                  mod_i +
                                                  "_" +
                                                  index +
                                                  "_sum"
                                                : table_id +
                                                  "_" +
                                                  index +
                                                  "_sum"),
                                            sub_mod_key: tbody.sub_mod_key,
                                            class_Name: class_Name,
                                            maxColumn: maxColumn,
                                            condition:
                                              list_data.datalist[0].condition,
                                            datalist: list_data.datalist,
                                          };
                                          var summation = summation_operator(
                                            mod_i
                                              ? table_id +
                                                  "_" +
                                                  mod_i +
                                                  "_" +
                                                  index
                                              : table_id + "_" + index,
                                            datamap,
                                            summation_details,
                                            list_data.datalist[0],
                                            co_keys
                                          );
                                        }
                                      }
                                    }
                                    if (has_summation) {
                                      return summation;
                                    } else {
                                      return null;
                                    }
                                  }
                                });
                              } else {
                                let co_keys = { maxColumn: maxColumn };
                                var no_record_found = {
                                  data: {
                                    col1: {
                                      type: "text",
                                      style: "text1 center",
                                      value: "No Records Found",
                                    },
                                  },
                                };
                                return row_handler(
                                  no_record_found,
                                  co_keys,
                                  datamap
                                );
                              }
                            }
                          } else if (
                            Object.keys(keyssv).includes("table_data")
                          ) {
                            //console.log("table_data started >>>> ");
                            var tdata = keyssv.table_data;
                            var t_datalist = [];
                            var proceed = true;
                            var thdata = [];
                            if (Object.keys(tdata).includes("table_header")) {
                              thdata = thdata.concat(tdata.table_header);
                              t_datalist = tdata.datalist;
                            }
                            if (
                              Object.keys(tdata).includes("repeat_criteria")
                            ) {
                              mh_key = "";
                              if (
                                Object.keys(tdata.repeat_criteria).includes(
                                  "field"
                                )
                              ) {
                                mh_key =
                                  tdata.repeat_criteria.module +
                                  ".recorddata." +
                                  tdata.repeat_criteria.field;
                              } else {
                                mh_key = tdata.repeat_criteria.module;
                              }
                              let t_datalist_temp = [
                                {
                                  list_data: {
                                    datalist: t_datalist,
                                    repeat_criteria: tdata.repeat_criteria,
                                  },
                                },
                              ];
                              var t_data_tot = thdata.concat(t_datalist_temp);
                              tbody = {
                                repeat_criteria: tdata.repeat_criteria,
                                summation_details: tdata.summation_details,
                                details: tdata.details,
                                source_idx: source_idx,
                              };
                              var t_dataobject = moduleHandling(
                                mh_key,
                                dataobject,
                                tdata.repeat_criteria.length
                              );
                              // if (typeof t_dataobject === "string") {
                              //   if (t_dataobject !== "") {
                              //     t_dataobject = JSON.parse(t_dataobject);
                              //   }
                              // }

                              if (
                                tdata.repeat_criteria &&
                                tdata.repeat_criteria.condition &&
                                Array.isArray(t_dataobject)
                              ) {
                                const { field, operator, value } = tdata.repeat_criteria.condition;
                                
                                 console.log("tdata ", tdata);
                                 console.log("tdata.repeat_criteria. ", tdata.repeat_criteria);
                                console.log("field ", field);
                                console.log("operator ", operator);
                                console.log("value ", value);
                                

                                

                                t_dataobject = t_dataobject.filter((row) => {
                                  if (!row || row[field] === undefined || row[field] === null) {
                                    return false;
                                  }

                                  const rowVal = String(row[field]).trim().toLowerCase();
                                  const condVal = String(value).trim().toLowerCase();

                                  if (operator === "equal") return rowVal === condVal;
                                  if (operator === "not_equal") return rowVal !== condVal;
                                  return true;
                                });
                              }

                              if (typeof t_dataobject === "string") {
                                if (t_dataobject !== "") {
                                  t_dataobject = JSON.parse(t_dataobject);
                                }
                              }
                              proceed = true;
                              if (t_dataobject) {
                                if (typeof t_dataobject === "object") {
                                  if (t_dataobject.length !== undefined) {
                                    if (t_dataobject.length > 0) {
                                      proceed = true;
                                    }
                                  } else {
                                    proceed = true;
                                  }
                                } else {
                                  proceed = true;
                                }
                              }
                            } else {
                              var t_data_tot = keyssv;
                              var t_dataobject = dataobject;
                              tbody = {
                                summation_details: tdata.summation_details,
                                details: tdata.details,
                                source_idx:
                                  source_idx + "_" + table_id + "_" + index,
                              };
                            }
                            let conditionr = true;
                            if (Object.keys(tdata).includes("condition")) {
                              const report_keys_condition = tdata.condition;
                              conditionr = operate_conditions(
                                report_keys_condition,
                                datamap
                              );
                            }
                            let source_idx_temp =
                              source_idx + "_" + table_id + "_" + index;
                            if (source_idx === "__main_33__main_34_row") {
                              console.log("source_idx", source_idx);
                            }
                            return proceed && conditionr ? (
                              <TableRow
                                key={source_idx_temp + "_row"}
                                id={source_idx_temp + "_row"}
                              >
                                <TableCell
                                  component="th"
                                  scope="row"
                                  colSpan={4}
                                  className={""}
                                >
                                  <TableContainer sx={{ overflowX: "auto" }}>
                                    {t_data_tot ? (
                                      <>
                                        {proceed
                                          ? tableoperator(
                                              t_data_tot,
                                              "customTableRow_child",
                                              t_dataobject,
                                              tbody
                                            )
                                          : null}
                                      </>
                                    ) : null}
                                  </TableContainer>
                                </TableCell>
                              </TableRow>
                            ) : null;
                          }
                        }
                      }
                    }
                  })}
                </TableBody>
              </Table>
            </div>
          );
          //console.log("tout_val",tout_val);
          return tout_val;
        } else {
          return null;
        }
      };
      if (report_keyss) {
        var table_val = tableout();
        // console.log("table_val >>> ", table_val);
        //console.log("rowindex",rowindex);
        return table_val;
      } else {
        return null;
      }
    } else {
      return null;
    }
  };
  const generatePdf = () => {
    //var doc = new jsPDF();
    const table_content = table11Ref.current;
    // const { jsPDF } = window.jspdf;

    let doc = new jsPDF("p", "px", [1480, 2093]); // Custom page size

    doc.html(table_content, {
      callback: function (doc) {
        const totalPages = doc.internal.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
          doc.setPage(i);
        }
        let pdf_file = doc.output("datauristring");
        const sizeInBytes = pdf_file.length * (3 / 4) - 2;
        const sizeInKB = sizeInBytes / 1024;

        let prefix = pdf_file.substring(0, pdf_file.indexOf(";base64,"));
        prefix = prefix.replace(
          ";filename=generated.pdf",
          ";fileName:" +
            window.data_object["Accounts"]["recorddata"][
              "Loan_Application_No"
            ] +
            "_CAM_File.pdf" +
            ";fileSize:" +
            sizeInKB +
            "KB"
        );
        const pdf_name =
          prefix + pdf_file.substring(pdf_file.indexOf(";base64,"));
        var config = {
          CONTENT_TYPE: "multipart",
          PARTS: [
            {
              headers: {
                "Content-Disposition": "file;",
              },
              content: "__FILE__",
            },
          ],
          FILE: {
            fileParam: "content",
            file: pdf_name,
          },
        };
        // window.ZOHO.CRM.API.uploadFile(config).then(function(data) {
        //     console.log(data);
        //     var config={
        //         Entity:"Test",
        //         APIData:{
        //             "id": "419602000093857682",
        //             "FIle": [{"file_id":data["data"][0]["details"]["id"]}]
        //         },
        //         Trigger:["workflow"]
        //     }
        //     window.ZOHO.CRM.API.updateRecord(config)
        //     .then(function(data){
        //         console.log(data)
        //     })
        // })
      },
      x: 0,
      y: 0,
      margin: 20,
      width: 1440,
      height: 2093,
      windowWidth: 1480,
      autoPaging: true,
      pageBreak: "avoid",
    });
  };

  const table11Ref = useRef(null);
  //console.log("report_keys", report_keys)
  return (
    <div
      style={{
        display: dataobject === null ? "initial" : "unset",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        minHeight: "40vh",
      }}
    >
      <Snackbar
        open={snackProps.open}
        autoHideDuration={3000}
        onClose={handleSnackClose}
        anchorOrigin={{ horizontal: "center", vertical: "top" }}
      >
        <Alert
          onClose={handleSnackClose}
          severity={snackProps.severity}
          sx={{ width: "100%" }}
        >
          {snackProps.msg}
        </Alert>
      </Snackbar>
      {
        <>
          {dataobject !== null ? (
            <>
              {/* <div style={{ textAlign: 'right' }}>
                                     <Button sx={{ mb: 2 }} size='small' id="printPageButton" variant='contained' onClick={e => generatePdf()}>Download</Button>
                                </div>*/}
              <br></br>
              <br></br>
              <TableContainer
                component={Box}
                sx={{ maxWidth: "100%", margin: "0 auto" }}
              >
                <Table ref={table11Ref}>
                  {report_keys ? (
                    <>
                      {tableoperator(
                        report_keys,
                        "customTableRow",
                        dataobject,
                        parent_tbody
                      )}
                    </>
                  ) : null}
                </Table>
              </TableContainer>
            </>
          ) : (
            <>
              <Backdrop
                sx={{ color: "black", backgroundColor: "white" }}
                open={true}
                // onClick={handleClose}
              >
                <CircularProgressWithLabel value={progress} />
              </Backdrop>
            </>
          )}
        </>
      }
    </div>
  );
}
