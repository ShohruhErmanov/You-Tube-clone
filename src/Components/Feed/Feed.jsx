import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import manzara from "../../assets/manzara.jpg";
import { API_KEY } from "../../data";

function Feed({ categoryId }) {
  const [videos, setVideos] = useState([]);

  const fetchData = async () => {
    let data = await fetch(
      `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`,
    );
    let res = await data.json();
    setVideos(res.items);
  };


  useEffect(() => {
    fetchData();
  }, [categoryId]);

   const timeAgo = (publishedDate) => {
    const now = new Date();
    const published = new Date(publishedDate);

    const seconds = Math.floor((now - published) / 1000);

    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(seconds / 3600);
    const days = Math.floor(seconds / 86400);
    const months = Math.floor(seconds / 2592000); 
    const years = Math.floor(seconds / 31536000);

    if (years > 0) return years + " years ago";
    if (months > 0) return months + " months ago";
    if (days > 0) return days + " days ago";
    if (hours > 0) return hours + " hours ago";
    if (minutes > 0) return minutes + " minutes ago";

    return "Just now";
  };

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-x-4 gap-y-[30px] mt-[15px] px-[15px]">
        {videos.map((video, i) => (
          <Link to={`/video/${video.snippet.categoryId}/${video.id}`} className="max-w-[250px] w-100%">
            <img src={video.snippet.thumbnails.medium.url} alt="" />
            <p>
             {video.snippet.title}
            </p>
            <h2>{video.snippet.channelTitle}</h2>
            <p>{video.statistics.viewCount} Views • {timeAgo(video.snippet.publishedAt)}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export default Feed;
