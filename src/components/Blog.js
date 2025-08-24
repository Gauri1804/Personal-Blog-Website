import React, {useEffect, useState} from 'react';
import CreateBlog from '../modals/CreateBlog'
import {useNavigate} from 'react-router-dom';
import Cards from './Cards';
import '../Css/Card.css';
import { ToastContainer,toast } from 'react-toastify';
import Grid from '@mui/material/Grid';
const TodoList = () => {
    const [modal, setModal] = useState(false);
    const [blog, setBlog] = useState([]);
    const navigate = useNavigate();
    
    useEffect(() => {
        let arr = localStorage.getItem("blogList")
       
        if(arr){
            let obj = JSON.parse(arr)
            setBlog(obj)
        }
    }, [])


    const deleteTask = (index) => {
        let blogList = blog
        blogList.splice(index, 1)
        localStorage.setItem("blogList", JSON.stringify(blogList))
        setBlog(blogList)
        window.location.reload()
    }

    const updateListArray = (obj, index) => {
        let blogList = blog
        blogList[index] = obj
        localStorage.setItem("blogList", JSON.stringify(blogList))
        setBlog(blogList)
        window.location.reload()
        navigate('/blogs')
    }

    const toggle = () => {
        setModal(!modal);
    }

    const saveTask = (blogObj) => {
        if( blogObj === "" ){
            toast.error('Please Fill The All textFeilds  !', {
                position: toast.POSITION.TOP_CENTER
            });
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

    return (
        <>
            <div className = "header text-center">
                <h3>Blog Website</h3>
                <button className = "btn btn-primary mt-2" onClick = {() => setModal(true)} >Create Blog</button>
            </div>
            <div className = "task-container">
            {blog && blog.map((obj , index) =>   <Cards  blogObj = {obj} index = {index} deleteTask = {deleteTask} updateListArray = {updateListArray}/> )}
            </div>
            <CreateBlog toggle = {toggle} modal = {modal} save = {saveTask}/>
        </>
    );
};

export default TodoList;