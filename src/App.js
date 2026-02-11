import React from "react";
import ReactDOM from "react-dom/client";
import CoursePage from "./components/CoursePage";
const App = () =>{
    return(
        <div>
           <CoursePage/>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>)