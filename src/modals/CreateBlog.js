import React, { useState} from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';
import { TextField, Button } from '@mui/material';
import CreateIcon from '@mui/icons-material/Add';
import CancelIcon from '@mui/icons-material/Cancel';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';




const CreateTaskPopup = ({ modal, toggle, save }) => {
    const [heading, setHeading] = useState('');
    const [date, setDate] = useState('');
    const [image, setImage ] = useState('');
    const [description, setDescription] = useState('');
 


    const handleChange = (e) => {

        const { name, value } = e.target

        if (name === "heading") {
            setHeading(value)
        } else if (name === "date") {
            setDate(value)
        }
    
        else {
            setDescription(value)
        }


    }




    const handleSave = (e) => {
     
    
        if (heading && date && description && image) {
            

            let blogObj = {}
            blogObj["Heading"] = heading
            blogObj["Date"] = date
            blogObj["image"] =image
            blogObj["Description"] = description
            save(blogObj)
            // window.location.reload();
            console.log(image)
            setHeading("");
            setDate("")
            setDescription('')
        }
        else {

            toast.error('Please Fill The All textFeilds  !', {
                position: toast.POSITION.TOP_CENTER
            });
        }
    }

    return (
        <Modal isOpen={modal} toggle={toggle}>
            <ModalHeader toggle={toggle}>Create Blog</ModalHeader>
            <ModalBody >
<ToastContainer/>
                <div className="form-group" style={{ marginTop: 20 }}>

                    <TextField label="Heading"  type="text" className="form-control" id='input1' value={heading} onChange={handleChange} name="heading" />
                </div>
                <div className="form-group" style={{ marginTop: 25 }}>

                    <TextField focused type="date" label="Date" className="form-control" id='input' value={date} onChange={handleChange} name="date" />
                </div>

                <div className="form-group" style={{ marginTop: 25 }}>
<select value={image} onChange={(e)=>setImage(e.target.value)}>
<option>Category</option>
    <option>Food</option>
    <option>Tech</option>
    <option>Fitness</option>
    <option>Lifestyle</option>
    <option>Corporate</option>
    <option>Fashion</option>
    <option>Sports</option>
</select>
</div>
                <div className="form-group" style={{ marginTop: 25 }}>

                </div>

                <div className="form-group" style={{ marginTop: 25 }}>

                    <TextField type="text" label="Description" fullWidth rows={5} className="form-control" multiline id="outlined-multiline-static" value={description} onChange={handleChange} name="description" />
                </div>

            </ModalBody>
            <ModalFooter style={{ marginTop: 10 }}>
                <Button
                    size="medium"
                    color="primary"
                    onClick={handleSave}
                    loadingPosition="start"
                    endIcon={<CreateIcon />}
                    variant="contained"
                >
                    Create
                </Button>
                <Button style={{ marginLeft: 20 }} variant="outlined" color="primary" endIcon={<CancelIcon />} onClick={toggle}>Cancel</Button>
            </ModalFooter>
        </Modal>
    );
};

export default CreateTaskPopup;