import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes ,Route} from 'react-router-dom';
import DigitalClockCard from './Components/card/DigitalClockCard';
import ExpenseTracker from './Components/card/ExpenseTracker';
import ProfileCard from './Components/card/ProfileCard';
import ProgressBarCard from './Components/card/ProgressBarCard';
import StarRatingComponentCard from './Components/card/StarRatingComponentCard';
import Navbar from './Components/sections/Navbar';

function App() {
  return (
    <BrowserRouter>
        <Navbar/>
        <Routes>
            <Route path="/path1" element={<DigitalClockCard/>}> </Route>
            <Route path="/path2" element={<ExpenseTracker/>}> </Route>
            <Route path="/path3" element={<ProfileCard name="Shivam" roll="2303610130051" branch="Information Technology"/>}> </Route>
            <Route path="/path4" element={<ProgressBarCard/>}> </Route>
            <Route path="/path5" element={<StarRatingComponentCard/>}> </Route>
        </Routes>
    </BrowserRouter>
  );
}

export default App;
