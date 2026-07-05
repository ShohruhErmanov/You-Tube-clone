import { useState, useEffect } from "react";
import { API_KEY } from "../../data";
import { Link } from "react-router-dom";

function Recomended() {
  const [recVideos, setRecVideo] = useState([]);
  
  const recomendedVideos = async () => {
    let data = await fetch(
      `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&regionCode=US&key=${API_KEY}`,
    );
    let res = await data.json();
    console.log(res);
    
    setRecVideo(res.items);
  };

  useEffect(() => {
    recomendedVideos();
  }, []);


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
      <div className="mt-[20px] flex flex-col gap-y-[15px]">
        {recVideos.map((video) => (
          <Link to={`/video/${video.snippet.categoryId}/${video.id}`} className="flex gap-x-[10px]">
            <iframe
              width="300"
              height="200"
              src={`https://www.youtube.com/embed/${video.id}`}
              title="YouTube video player"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
            <div>
              <p>
                <b>
                 {video.snippet.title}
                </b>
              </p>
              <h2>
                <b>{video.snippet.channelTitle}</b>
              </h2>
              <p>{video.statistics.viewCount} Views • { timeAgo(video.snippet.publishedAt) }</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default Recomended;
