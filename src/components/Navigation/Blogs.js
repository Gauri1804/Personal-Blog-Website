import React, {useEffect, useState} from 'react';
import Cards from '../Cards';
import '../../Css/Card.css';
const Blogs = () => {
    const [blog, setBlog] = useState([])
    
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
    }

   

   
  
    return (
        <>
            <div className = "header text-center">
                <h3>Blogs </h3>
                
            <div className = "task-container">
     
            {blog && blog.map((obj , index) =>     <Cards  blogObj = {obj} index = {index} deleteTask = {deleteTask} updateListArray = {updateListArray}/> )}
            </div>
      </div>
        </>
    );
};

export default Blogs;