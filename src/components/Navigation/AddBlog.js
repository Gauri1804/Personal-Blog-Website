import React, {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import CreateIcon from '@mui/icons-material/Add';
import { TextField,Button,Box, InputLabel, Select, MenuItem, FormControl } from '@mui/material';
import '../../Css/Card.css';
import {} from '@mui/material';
import { ToastContainer,toast } from 'react-toastify';
const AddBlog = () => {
    const [modal, setModal] = useState(true);
    const [blog, setBlog] = useState([])
    const [heading, setHeading] = useState('');
    const [date, setDate] = useState('');
    const [image, setImage ] = useState('');
    const [description, setDescription] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        let arr = localStorage.getItem("blogList")
       
        if(arr){
            let obj = JSON.parse(arr)
            setBlog(obj)
        }
    }, [])


   

    const toggle = () => {
      navigate('/blogs')
    }



    const save = (blogObj) => {
        if( blogObj === "" ){
alert("Fill The Text Feild");
        }
        else{

        
        let blogList = blog
        blogList.push(blogObj)
        localStorage.setItem("blogList", JSON.stringify(blogList))
        setBlog(blog)
        setModal(false)
        navigate('/blogs')
    }
    }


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
  
        if (heading && date && description) {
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

            toast.error('Please Fill The All TextFeilds  !', {
                position: toast.POSITION.TOP_CENTER
            });
        }
    }
    return (
        <>
            {/* <div className = "header text-center">
                <h3>Add Blog</h3>
                <button className = "btn btn-primary mt-2" onClick = {() => setModal(true)} >Add +</button>
            </div>
           
            <CreateBlog toggle = {toggle} modal = {modal} save = {saveTask}/> */}
<div  >
    <ToastContainer/>
    <h1 style={{textAlign:'center',fontSize:25,textShadow:20}}>Add Vlog</h1>
</div>
<Box 
sx={{width:'50%',
maxWidth:'100%',
margin:15,
marginTop:-0.1,marginTop:5,
marginLeft:50}}
>
        
<div className="form-group" style={{ marginTop: 20 }}>


    
            <TextField label="Heading" type="text" className="form-control" id='input1' value={heading} onChange={handleChange} name="heading" />
                </div>
                <div className="form-group" style={{ marginTop: 25 }}>

                    <TextField focused type="date" label="Date" className="form-control" id='input' value={date} onChange={handleChange} name="date" />
                </div>

                <div className="form-group" style={{ marginTop: 25 }}>
                <FormControl fullWidth  >
                <InputLabel id="demo-multiple-name-label">Category</InputLabel>
  <Select
    labelId="demo-multiple-name-label"
    id="demo-multiple-name"
    value={image}
    label="Category"
    onChange={(e)=>setImage(e.target.value)}
  >
    <MenuItem value="Food" >Food</MenuItem>
    <MenuItem value="Tech">Tech</MenuItem>
    <MenuItem value="Fitness">Fitness</MenuItem>
    <MenuItem value="Lifestyle">Lifestyle</MenuItem>
    <MenuItem value="Corporate">Corporate</MenuItem>
    <MenuItem value="Fashion" >Fashion</MenuItem>
    <MenuItem value="Sports">Sports</MenuItem>
  </Select>
  </FormControl>
                </div>

                <div className="form-group" style={{ marginTop: 25 }}>

                    <TextField label="Description" fullWidth rows={4} className="form-control" multiline id="outlined-multiline-static" value={description} onChange={handleChange} name="description" />
                </div>

                <Button
                sx={{marginTop:5}}
                    size="medium"
                    color="primary"
                    onClick={handleSave}
                    loadingPosition="start"
                    endIcon={<CreateIcon />}
                    variant="contained"
                >
                    Create
                </Button>
                </Box>
        </>
    );
};

export default AddBlog;