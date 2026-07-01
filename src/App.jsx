import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import LoadingBar from "react-top-loading-bar";
import Navbar from './components/Navbar';
import Alert from './components/Alert';
import News from './components/News';
import { useState } from "react";
import './App.css'

function App() {
const pageSize=5; 
const [progress,setProgress]=useState(0);

const [myStyle,setMyStyle]=useState("light");  
const [btnText,setBtnText]=useState("Enabled Dark-Mode");
const [selectedTab,setSelectedTab]=useState("Home");
const [alert,setAlert] = useState(null);

const showAlert=(message,type)=>{
setAlert({
  msg: message,
  type: type, })
  setTimeout(() => {
    setAlert(null);
  }, 1500);}

const toggleStyle=()=>{
if(myStyle==='light'){
setMyStyle("dark")
setBtnText("Enabled Light-Mode");
document.body.style.backgroundColor = "black";
document.body.style.color = "white";
showAlert("Dark mode has been enables","success");}

else{
setMyStyle("light")
setBtnText("Enabled Dark-Mode");
document.body.style.backgroundColor = "white";
document.body.style.color = "black";
showAlert("Light mode has been enables","success");} }

return (
 <Router>
 <LoadingBar color="#f11946" progress={progress} onLoaderFinished={() => setProgress(0)}/>

<Navbar btnText={btnText} myStyle={myStyle} toggleStyle={toggleStyle} setSelectedTab={setSelectedTab} selectedTab={selectedTab}></Navbar> 
<Alert alert={alert}></Alert>
 <Routes> 
  <Route path='/'              element={ <News key="general"       setProgress={setProgress} pageSize={pageSize} category="general"></News>} />
  <Route path='/business'      element={ <News key="business"      setProgress={setProgress} pageSize={pageSize} category="business"></News>} />
  <Route path='/entertainment' element={ <News key="entertainment" setProgress={setProgress} pageSize={pageSize} category="entertainment"></News>} />
  <Route path='/health'        element={ <News key="health"        setProgress={setProgress} pageSize={pageSize} category="health"></News>} />
  <Route path='/science'       element={ <News key="science"       setProgress={setProgress} pageSize={pageSize} category="science"></News>} />
  <Route path='/sports'        element={ <News key="sports"        setProgress={setProgress} pageSize={pageSize} category="sports"></News>} />
  <Route path='/technology'    element={ <News key="technology"    setProgress={setProgress} pageSize={pageSize} category="technology"></News>} />
 </Routes>
</Router>

)}

export default App;