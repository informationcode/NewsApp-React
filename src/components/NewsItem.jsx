import { useState } from "react";

const NewsItem=({title,description,imageUrl,newsUrl,author,date,source,myStyle})=>{

return (

<div className="card my-3" style={myStyle}>
 <img src={imageUrl ||"https://petapixel.com/assets/uploads/2024/01/High-resolution-image-of-sun-800x420.jpg" } className="card-img-top" alt="..."/>
 <div className="card-body">
  <h5 className="card-title">{title}</h5>
  <p className="card-text">{description}</p>
  <a href={newsUrl} className="btn btn-sm btn-primary">Read More</a> </div>

 <div className="card-footer">
  <small className="text-body-secondary">By {author} on {new Date(date).toGMTString()}</small> </div>
</div>

);}

export default NewsItem;