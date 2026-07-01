import NewsItem from "./NewsItem";
import { useEffect,useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

const News=(props)=>{
const [articles,setArticles]=useState([]);
const [totalResults,setTotalResults]=useState(0);
const [page,setPage]=useState(1);

const fetchNews= async() =>{
const url=`https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=b19eaef51ee64f98b5f76ba53ca13055&page=1&pageSize=${props.pageSize}`;
  props.setProgress(30);
const response=await fetch(url);
  props.setProgress(60);
const data=await response.json();
  props.setProgress(90);
setArticles(data.articles); 
setTotalResults(data.totalResults)
  props.setProgress(100);}

useEffect(() => {
 fetchNews();
 }, [props.category, props.pageSize]);

const fetchMoreData=async()=>{
 const nextPage=page+1;
 const url =`https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&page=${nextPage}&pageSize=${props.pageSize}&apiKey=b19eaef51ee64f98b5f76ba53ca13055`;
const response=await fetch(url); 
 const data=await response.json();

  setArticles((prevArticles) => [
    ...prevArticles,
    ...data.articles,]);
  setPage(nextPage); };

 return (
 <>
  <h2 className="text-center" style={{marginTop:"60px"}}>NewsMonkey Top-Headlines</h2>

<InfiniteScroll dataLength={articles.length} next={fetchMoreData}  hasMore={articles.length < totalResults}
  loader={<h4 className="text-center">Loading...</h4>}>
 
 <div className="container">
<div className="row">

 {articles.map((element)=>(
   <div className="col-md-4" key={element.url}>
 <NewsItem title={element.title} description={element.description} imageUrl={element.urlToImage} newsUrl={element.url}
 author={element.author} date={element.publishedAt}></NewsItem> </div>
))} </div> </div>
</InfiniteScroll>
</> 
);}

export default News;