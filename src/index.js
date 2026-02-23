import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
window.debugging = false;
if(typeof window === "object"){
  if(Object.keys(window).includes("debug")){
    if(window.debug)
      window.debugging = true;
  }
}
window.ZOHO.embeddedApp.on("PageLoad", function (data) {
  console.log("On load");
  window.ZOHO.CRM.UI.Resize({ height: "100%", width: "85%" }).then(function (data) {
  });
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    // <React.StrictMode>
    <App data={data} />
    // </React.StrictMode>
  );
})
window.ZOHO.embeddedApp.init();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();