import { useRef } from "react";
import { useState } from "react";
import * as React from 'react';
import { useEffect } from "react";
import './Global.css';
import './App.css';
import Report_Keys from './components/report_keys';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

function App({ data }) {
  // console.log("App useeffect 1:", data);
  const rootRef = useRef(null);

  useEffect(() => {
    
    console.log("App useffect");
  }, []);
  function printPage(){
    window.print();
  }
  function ExportToExcel(type, fn, dl) {
    var elt = document.getElementById('content-to-print');
    var wb = window.XLSX.utils.table_to_book(elt, { sheet: "sheet1" });
    return dl ?
    window.XLSX.write(wb, { bookType: type, bookSST: true, type: 'base64' }):
    window.XLSX.writeFile(wb, fn || ('MySheetName.' + (type || 'xlsx')));
 }
  return (data.EntityId[0]?
    <div id="content-to-print">
      {/* <button onClick={e=>{
        printPage()
      }}>print</button> */}
      <Stack spacing={40} direction="row" className="printbox">
        <Button className="print" variant="contained" onClick={() => {
            printPage();
          }}>Print PDF</Button>
          <Button className="print" variant="contained" onClick={() => {
            ExportToExcel('xlsx');
          }}>Export Excel</Button>
      </Stack>
      <Report_Keys cur_record_id={data.EntityId[0]} />
    </div>:<></>
  );
}
export default App;