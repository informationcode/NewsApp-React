const Alert =(props)=>{

const capitalize=(word)=>{
const lower=word.toLowerCase();
return lower.charAt(0).toUpperCase()+lower.slice(1); }    

return (
props.alert && <div className="container text-center d-flex justify-content-center">

<div className={`alert alert-${props.alert.type} alert-dismissible fade show text-center`} role="alert" 
 style={{margin:"75px 0px -40px 0px", minWidth : "60%"}}>
 <strong>{capitalize(props.alert.type)} </strong>{props.alert.msg}
</div></div>
)}

export default Alert;