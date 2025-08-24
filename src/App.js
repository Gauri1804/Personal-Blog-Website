import './App.css';
import Blog from './components/Blog'
import 'bootstrap/dist/css/bootstrap.min.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import AddBlog from './components/Navigation/AddBlog';
import Header from './components/Header';
import Blogs from './components/Navigation/Blogs';
import Contact from './components/Navigation/Contact';
import 'react-toastify/dist/ReactToastify.css';

// import 'font-awesome/css/font-awesome.min.css'

function App() {
  return (
    <>
    
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route exact path='/' element={<Blog/>}/>
      <Route  path='/add' element={<AddBlog/>}/>
      <Route path="/blogs" element={<Blogs/>  }/>
      <Route path="/contact" element={<Contact/>  }/>
    </Routes>
    </BrowserRouter>
    </>
      
    
  );
}

export default App;
