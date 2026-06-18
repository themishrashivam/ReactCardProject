import { useState } from "react";
function ExpenseTracker(){
    const [Expenses,setExpenses] = useState([])
    const [Task,setTask]= useState("")

    function handleSubmit(){
        setExpenses([...Expenses,Task])
        //console.log("Captain I received new task")    
        setTask("")
    }    
        return(
            <div className="container col-lg-5">
                <div className="card card-body">
                        <h1 className="text-center">Expense Tracker</h1>

                        <div className="p-2 border-dark border rounded-1">
                            <h3>List of Expences : </h3>
                            <ul>
                                <li>Expenses:</li>
                                {
                                    Expenses.map((expense,index)=>(
                                        <li key={index}>{expense}</li>
                                    ))
                                }
                            </ul>

                        </div>
                        <br />
                        <input onChange={(e)=>{setTask(e.target.value)}} type="text" value={Task} className="form-control mb-4" />
                        <button onClick={handleSubmit} className="btn btn-success">Add Expense</button>
                </div>
            </div>
        );
}
export default ExpenseTracker;