import { Link } from "react-router-dom";

const Navbar=({btnText,myStyle,toggleStyle,setSelectedTab,selectedTab})=>{

return (
<nav className={`navbar navbar-expand-lg navbar-${myStyle} bg-${myStyle} fixed-top`}>
 <div className="container-fluid">
 <Link className="navbar-brand" to="/">NewsMonkey</Link>
 
 <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
 <span className="navbar-toggler-icon"></span> </button>

 <div className="collapse navbar-collapse" id="navbarSupportedContent">
 <ul className="navbar-nav me-auto mb-2 mb-lg-0">
  <li className="nav-item" onClick={() =>setSelectedTab("Home")}>          <Link className={`nav-link ${selectedTab === "Home" ? "active" : ""}`} aria-current="page" to="/">Home</Link> </li>
  <li className="nav-item" onClick={() =>setSelectedTab("Business")} >     <Link className={`nav-link ${selectedTab === "Business" ? "active" : ""}`} aria-current="page" to="/business">Business</Link> </li>
  <li className="nav-item" onClick={() =>setSelectedTab("Entertainment")}> <Link className={`nav-link ${selectedTab === "Entertainment" ? "active" : ""}`} aria-current="page" to="/entertainment">Entertainment</Link> </li>
  <li className="nav-item" onClick={() =>setSelectedTab("Health")}>        <Link className={`nav-link ${selectedTab === "Health" ? "active" : ""}`} aria-current="page" to="/health">Health</Link> </li>
  <li className="nav-item" onClick={() =>setSelectedTab("Science")}>       <Link className={`nav-link ${selectedTab === "Science" ? "active" : ""}`} aria-current="page" to="/science">Science</Link> </li>
  <li className="nav-item" onClick={() =>setSelectedTab("Sports")}>        <Link className={`nav-link ${selectedTab === "Sports" ? "active" : ""}`} aria-current="page" to="/sports">Sports</Link> </li>
  <li className="nav-item" onClick={() =>setSelectedTab("Technology")}>    <Link className={`nav-link ${selectedTab === "Technology" ? "active" : ""}`} aria-current="page" to="/technology">Technology</Link> </li>
</ul>

   <div className="form-check form-switch">
  <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" onClick={()=>toggleStyle()}/>
  <label className="form-check-label" htmlFor="switchCheckDefault">{btnText}</label> </div>
 </div> </div>
</nav>

);}

export default Navbar;