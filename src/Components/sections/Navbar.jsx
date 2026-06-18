import { Link } from "react-router-dom";

function Navbar(){
    return(
       <div className="d-flex justify-content-evenly mb-4">
            <Link className="btn btn-primary comic-button" to="/path1">DigitalClockCard</Link>
            <Link className="btn btn-primary" to="/path2">ExpenseTrackerCard</Link>
            <Link className="btn btn-primary" to="/path3">ProfileCard</Link>
            <Link className="btn btn-primary" to="/path4">ProgressBarCard</Link>
            <Link className="btn btn-primary" to="/path5">StarRatingComponentCard</Link>
       </div> 
    );
}
export default Navbar;