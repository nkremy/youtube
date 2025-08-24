import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import "./Feed.css";
import {API_KEY} from "../../data.js"
import {value_converter} from "../../data.js"

import thumbnail1 from '../../assets/thumbnail1.png';
import thumbnail2 from '../../assets/thumbnail2.png';
import thumbnail3 from '../../assets/thumbnail3.png';
import thumbnail4 from '../../assets/thumbnail4.png';
import thumbnail5 from '../../assets/thumbnail5.png';
import thumbnail6 from '../../assets/thumbnail6.png';
import thumbnail7 from '../../assets/thumbnail7.png';
import thumbnail8 from '../../assets/thumbnail8.png';
import moment from 'moment';

const Feed = ({category}) => {

    const [data,setData] = useState([]);

    const fetchData = async()=>{
        const g= API_KEY
        const videoList_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`
        await fetch(videoList_url,).then(response=>response.json()).then(r=>{setData(r.items);console.log(data);
        }).catch(()=>console.log("faild")
        )
        
        
    }

    useEffect(()=>{
        fetchData();
        
    },[category])

  return (
    <div className="feed">
        {data.map((item,index)=>(
            <Link to={`/video/${item.snippet.categoryId}/${item.id}`} className='card' key={index}>
                <img src={item.snippet.thumbnails.medium.url} alt="" />
                <h2>{item.snippet.title}</h2>
                <h3>{item.snippet.channelTitle}</h3>
                <p>{value_converter(item.statistics.viewCount)} view &bull; {moment(item.snippet.publishedAt).fromNow()} days ago</p>
            </Link>
        ))}

    </div>

  )
}



export default Feed

        // <div className='card'>
        //     <img src={thumbnail3} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail4} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail5} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail6} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail7} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail8} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail1} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail2} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail3} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail4} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail5} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail6} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail7} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>
        // <div className='card'>
        //     <img src={thumbnail8} alt="" />
        //     <h2> est chanel to learn coding thaat help you to be a web developeer </h2>
        //     <h3>GreatDEv</h3>
        //     <p>15k view &bull; 2 days ago</p>
        // </div>