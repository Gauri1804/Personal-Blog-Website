import { TextField,Button } from '@mui/material';
import React, { useState , useEffect} from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';
import UpdateIcon from '@mui/icons-material/Upload';
import CancelIcon from '@mui/icons-material/Cancel';
const EditBlogPopup = ({modal, toggle, updateTask, blogObj}) => {
    const [heading, updateHeading] = useState('');
    const [date, updateDate] = useState('');
    const [description, updateDescription] = useState('');
    const [image, setImage ] = useState('');

    const handleChange = (e) => {
        
        const {name, value} = e.target

        if(name === "Heading"){
            updateHeading(value)
        }
        else if (name === "Date")
        {
            updateDate(value);
        }
        else{
            updateDescription(value)
        }


    }

    useEffect(() => {
        updateHeading(blogObj.Heading)
        updateDate(blogObj.Date)
        updateDescription(blogObj.Description)
    },[blogObj])

    const handleUpdate = (e) => {
        e.preventDefault();
        if(heading && description){
        let updateObj = {}
        updateObj['Heading'] = heading
        updateObj['Date'] = date
        updateObj["image"] =image
        updateObj['Description'] = description
        updateTask(updateObj)
        }
        else{
alert("Enter Valid Inout");
        }
    }

    return (
        <Modal isOpen={modal} toggle={toggle}>
            <ModalHeader toggle={toggle}>Update Blog</ModalHeader>
            <ModalBody>
            
                    <div className = "form-group" style={{marginTop:20}}>
            <TextField type="text" label="Heading" className = "form-control" value = {heading} onChange = {handleChange} name = "Heading"/>
                    </div>
                    <div className='form-group' style={{marginTop:20}}>
                        <TextField type="date" focused label="Date" className='form-control' value={date} onChange={handleChange} name="Date"/>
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
                    
                    <div className = "form-group" style={{marginTop:20}}>
                        <TextField label="Description" multiline fullWidth={true} rows={4} id="outlined-multiline-static"  className = "form-control" value = {description} onChange = {handleChange} name = "Description"/>
                    </div>
                
            </ModalBody>
            <ModalFooter style={{marginTop:10}}>
            <Button 
          size="medium"
          color="primary"
         onClick={handleUpdate}
          loadingPosition="start"
          endIcon={<UpdateIcon />}
          variant="contained"
        >
          Update
        </Button>
            <Button style={{marginLeft:20}} endIcon={<CancelIcon/>} color="primary" onClick={toggle}>Cancel</Button>
            </ModalFooter>
      </Modal>
    );
};

export default EditBlogPopup;