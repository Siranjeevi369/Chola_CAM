import React from 'react';
import { useEffect, useState } from 'react';
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';


export default function Preview_Image1({ file_obj }) {
    const [fileURL, setFileURL] = useState(null);
    const [fileType, setFileType] = useState('');
    useEffect(() => {
        console.log("PreviewImage",file_obj); 
        const fetchFile = async () => {
            try {
                // if (file_obj[0].extn !== "png") {
                var file_id  = file_obj[0].file_Id?file_obj[0].file_Id:file_obj[0].File_Id__s;
                const file = await window.ZOHO.CRM.API.getFile({
                    id:file_id
                });

                // console.log('file data:', file);

                let reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onloadend = function () {
                    let base64String = reader.result;
                    // console.log('Base64 String - ', base64String);

                    // Simply Print the Base64 Encoded String, 
                    // without additional data: Attributes. 
                    // console.log('Base64 String without Tags- ',
                    //     base64String.substr(base64String.indexOf(', ') + 1));
                }

                setFileType(file.type);

                // if (file.type === 'application/pdf') {
                const url = URL.createObjectURL(file);

                setFileURL(url);
                // console.log("base 64 url:", url);
                // } else {
                //     setFileURL("https://crm.zoho.in" + file_obj[0].preview_Url);

                // }
                // }
            } catch (error) {
                console.error('Error:', error);
            }
        };

        fetchFile();
    }, [file_obj])

    return (
        <div>
            {
                fileURL !== null ?
                    <img
                        alt="image"
                        src={fileURL}
                        width='300px'
                        height='200px'

                    />
                    :
                    <Backdrop
                        sx={{ color: 'black', backgroundColor: 'white' }}
                        open={true}
                    // onClick={handleClose}
                    >
                        <CircularProgress color="primary" /> Loading images...
                    </Backdrop>
            }

        </div>
    )
}
