import React, { useEffect, useState } from 'react'
import './PlayVideo.css';

import video1 from '../../assets/video.mp4';
import like from '../../assets/like.png';
import dislike from '../../assets/dislike.png';
import share from '../../assets/share.png';
import save from '../../assets/save.png';
import jack from '../../assets/jack.png';
import user_profile from '../../assets/user_profile.jpg';
import {API_KEY} from "../../data.js"
import {value_converter} from "../../data.js"
import moment from 'moment';
import { useParams } from 'react-router-dom';

const PlayVideo = () => {

  const {videoId} = useParams();

  const [apiData,setApiData] = useState(null);
  const[channelData,setChannelData] = useState(null);
  const[commentData ,setCommentData] = useState(null);

   const  fetchVideoData = async ()=>{
    const videoDetail_url =`https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
    await fetch(videoDetail_url).then(r=>r.json()).then(r=>setApiData(r.items[0]));
  }

  const fetchOtherData=async ()=>{
    const channelData_url =`https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;
    await fetch(channelData_url).then(r=>r.json()).then(r=>{setChannelData(r.items[0]);console.log(r.items[0]);
    });
    // fetchcomment data
    const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=50&videoId=${videoId}&key=${API_KEY}`
    await fetch(comment_url).then(r=>r.json()).then(r=>{setCommentData(r.items);console.log(r.items);
    });
    };
  

  useEffect(()=>{
    fetchVideoData();
  },[videoId])
  useEffect(()=>{
    fetchOtherData();
  },[apiData])
  return (
    <div className='play-video'>
      {/* <video src={video1} controls autoPlay muted></video> */}
      <iframe  src={`https://www.youtube.com/embed/${videoId}?autoplay=1` } frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <h3>{apiData? apiData.snippet.title:"Title here"}</h3>
      <div className="play-video-info">
        <p>{ apiData? value_converter(apiData.statistics.viewCount):"..."} viewa &bull;{apiData? moment(apiData.snippet.publishedAt).fromNow():"..."} </p>
        <div>
            <span><img src={like} alt="" />{ apiData? value_converter(apiData.statistics.likeCount):"..."}</span>
            <span><img src={dislike} alt="" />2</span>
            <span><img src={share} alt="" />share</span>
            <span><img src={save} alt="" />save</span>
        </div>
      </div>
      <hr />
      <div className="publisher">
        <img src={channelData?channelData.snippet.thumbnails.default.url:''} alt="" />
        <div>
            <p>{ apiData? apiData.snippet.channelTitle:"..."}</p>
            <span>{ channelData? value_converter(channelData.statistics.subscriberCount) :"..."} Subscribers</span>
        </div>
        <button>Subscribe</button>
      </div>
      <div className="vid-description">
        <p>{ apiData? value_converter(apiData.snippet.description.slice(0,250)):"..."}</p>
        <hr />
        <h4>{ apiData? value_converter(apiData.statistics.commentCount):"..."} comments</h4>
        { commentData? commentData.map((item,index)=>(
          <div className="comment" key={index}>
              <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
              <div>
                  <h3>{item.snippet.topLevelComment.snippet.authorDisplayName} <span>1 day ago</span></h3>
                  <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                      <div className="comment-action">
                      <img src={like} alt="" />
                      <span>{value_converter(item.snippet.topLevelComment.snippet.likeCount)}</span>
                      <img src={dislike} alt="" />
                      </div>
              </div>
          </div>
        )):""}

      </div>
    </div>
  )
}

export default PlayVideo
