import React, {useState,useEffect} from 'react';
import EditBlog from '../modals/EditBlog'
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Delete from '@mui/icons-material/Delete'
import Edit from '@mui/icons-material/Edit'
import img from '../1.jpg';
import Grid from '@mui/material/Grid';
import '../App.css';

//Tech Category Images
import tech0 from '../Images/tech0.jpg';
import tech1 from '../Images/tech1.jpg';
import tech2 from '../Images/tech2.png';
import tech3 from '../Images/tech3.jpg';
import tech4 from '../Images/tech4.jpg';

// Fashion Category Images
import fashion0 from '../Images/fashion0.jpeg';
import fashion1 from '../Images/fashion1.jpg';
import fashion2 from '../Images/fashion2.jpg';
import fashion3 from '../Images/fashion3.jpeg';
import fashion4 from '../Images/fashion4.jpg';
// Corporate Category Images
import corporate0 from '../Images/corporate0.jpg';
import corporate1 from '../Images/corporate1.jpg';
import corporate2 from '../Images/corporate2.jpeg';
import corporate3 from '../Images/corporate3.jpg';
import corporate4 from '../Images/corporate4.jpg';
// Sports Category Images
import sports0 from '../Images/sports0.jpg';
import sports1 from '../Images/sports1.jpg';
import sports2 from '../Images/sports2.jpg';
import sports3 from '../Images/sports3.jpg';
import sports4 from '../Images/sports4.jpg';

// Fitness Category Images
import fitness0 from '../Images/fitness0.jpg';
import fitness1 from '../Images/fitness1.jpg';
import fitness2 from '../Images/fitness2.jpg';
import fitness3 from '../Images/fitness3.jpg';
import fitness4 from '../Images/fitness4.png';

// Lifestyle Category Images
import lifestyle0 from '../Images/lifestyle0.jpg';
import lifestyle1 from '../Images/lifestyle1.jpg';
import lifestyle2 from '../Images/lifestyle2.jpg';
import lifestyle3 from '../Images/lifestyle3.jpg';
import lifestyle4 from '../Images/lifestyle4.jpg';

//Food Category Images
import food0 from '../Images/food0.jpg';
import food1 from '../Images/food1.jpg';
import food2 from '../Images/food2.jpg';
import food3 from '../Images/food3.jpg';
import food4 from '../Images/food4.jpg';










const Cards = ({blogObj, index, deleteTask, updateListArray,toastt}) => {
    const [modal, setModal] = useState(false);
const [img , setImg ] =useState();
   useEffect(()=>{
    getImg(); 
   },[])
    const toggle = () => {
        setModal(!modal);
    }

    const updateTask = (obj) => {
        updateListArray(obj, index)
    }

    const handleDelete = () => {
        deleteTask(index)
    }



const getImg = () => {
  let imgf= blogObj.image;
if(imgf==="Fitness"){
 let Fit = Math.floor(Math.random()*6);
 if(Fit===0){
  setImg(fitness0);
 }
 else if(Fit===1){
setImg(fitness1)
 }
 else if(Fit===2){
  setImg(fitness2)
   }
   else if(Fit===3){
    setImg(fitness3)
     }
     else{
      setImg(fitness4)
     }
}
else if(imgf==="Corporate"){
    let Cor = Math.floor(Math.random()*6);
    if(Cor===0){
     setImg(corporate0);
    }
    else if(Cor===1){
   setImg(corporate1)
    }
    else if(Cor===2){
     setImg(corporate2)
      }
      else if(Cor===3){
       setImg(corporate3)
        }
        else{
         setImg(corporate4)
        }
}
else if(imgf==="Lifestyle"){
    let Life  = Math.floor(Math.random()*6);
    if(Life===0){
     setImg(lifestyle0);
    }
    else if(Life===1){
   setImg(lifestyle1)
    }
    else if(Life===2){
     setImg(lifestyle2)
      }
      else if(Life===3){
       setImg(lifestyle3)
        }
        else{
         setImg(lifestyle4)
        }
}
else if(imgf==="Sports"){
    let Sport  = Math.floor(Math.random()*6);
    if(Sport ===0){
     setImg(sports0);
    }
    else if(Sport ===1){
   setImg(sports1)
    }
    else if(Sport ===2){
     setImg(sports2)
      }
      else if(Sport ===3){
       setImg(sports3)
        }
        else{
         setImg(sports4)
        }
}
else if(imgf==="Food"){
    let foodc = Math.floor(Math.random()*6);
    if(foodc ===0){
     setImg(food0);
    }
    else if(foodc ===1){
   setImg(food1)
    }
    else if(foodc ===2){
     setImg(food2)
      }
      else if(foodc ===3){
       setImg(food3)
        }
        else{
         setImg(food4)
        }
}
else if(imgf==="Tech"){
    let techc = Math.floor(Math.random()*6);
    if(techc===0){
     setImg(tech0);
    }
    else if(techc===1){
   setImg(tech1)
    }
    else if(techc===2){
     setImg(tech2)
      }
      else if(techc===3){
       setImg(tech3)
        }
        else{
         setImg(tech4)
        }
}
else if(imgf==="Fashion"){
    let Fashionc = Math.floor(Math.random()*6);
    if(Fashionc ===0){
     setImg(fashion0);
    }
    else if(Fashionc ===1){
   setImg(fashion1)
    }
    else if(Fashionc ===2){
     setImg(fashion2)
      }
      else if(Fashionc ===3){
       setImg(fashion3)
        }
        else{
         setImg(fashion4)
        }
}
console.log("Card "+imgf);

}

  

    return (
        <>
        <EditBlog modal = {modal} toggle = {toggle} updateTask = {updateTask} blogObj = {blogObj}/>
        


      
        <Grid item xs={10} md={81}>
<Card className='cardss' sx={{ width: 359.73    ,maxWidth:500,maxHeight:800, margin:5, OAnimation:'ease-in' ,borderRadius:5,boxShadow:15 }}>

<CardMedia
  component="img"
  height={300}
  width={300}
  image={img}
  alt={blogObj.image}
/>
<CardHeader

  title={blogObj.Heading}
  subheader={blogObj.Date}
/>

<CardContent>
  <p onScroll={true}>
    {blogObj.Description}
  </p>
</CardContent>
<CardActions disableSpacing>
  <IconButton aria-label="add to favorites" 
  onClick = {() => setModal(true)}>
    <Edit />
  </IconButton >
  <IconButton aria-label="share"
  onClick = {handleDelete}>
    <Delete />
  </IconButton>
  </CardActions>
</Card> 
</Grid>

</>
    );
};

export default Cards;