import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Team from './Pages/Team';
import Testimonial from './Pages/Testimonial';
import Project from './Pages/Project';
import Service from './Pages/Service';



function App(){
  return(
   
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}></Route>
         <Route path="about" element={<About/>}></Route>
          <Route path="contact" element={<Contact/>}></Route>
           <Route path="team" element={<Team/>}></Route>
            <Route path="service" element={<Service/>}></Route>
             <Route path="project" element={<Project/>}></Route>
              <Route path="testimonial" element={<Testimonial/>}></Route>
      </Routes>
  
    <Footer />
    </BrowserRouter>
    
  )
}
export default App;

