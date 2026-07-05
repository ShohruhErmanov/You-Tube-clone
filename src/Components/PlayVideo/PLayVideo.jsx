import { useStatem, useEffect, useState } from "react";
import user from "../../assets/user.png";
import { useParams } from "react-router-dom";
import { API_KEY } from "../../data";

function PLayVideo({ videoId }) {
  const [ApiData, setApiData] = useState(null);
  const [channel, setChannel] = useState(null);
  const [comments, setComment] = useState([]);

  const fetchData = async () => {
    let data = await fetch(
      `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`,
    );
    let res = await data.json();
    setApiData(res.items[0]);
  };

  const channelData = async () => {
    let channel = await fetch(
      ` https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${ApiData ? ApiData.snippet.channelId : ""}&key=${API_KEY}`,
    );
    let res = await channel.json();
    setChannel(res.items[0]);

    let commentData = await fetch(
      `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&videoId=${videoId}&key=${API_KEY}`,
    );
    let commentRes = await commentData.json();
    
    setComment(commentRes.items);
  };

  useEffect(() => {
    fetchData();
  }, [videoId]);

  useEffect(() => {
    channelData();
  }, [ApiData]);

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
      <div className="flex flex-col  gap-y-[20px] w-[60%] mt-[20px] ml-[20px]">
        <iframe
          width="900"
          height="500"
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
        <h2 className="text-3xl">
          <b>{ApiData ? ApiData.snippet.title : ""}</b>
        </h2>
        <div className="flex  justify-between items-center">
          <p>
            {" "}
            {ApiData ? ApiData.statistics.viewCount : 0} Views •{" "}
            {ApiData ? timeAgo(ApiData.snippet.publishedAt) : 0}
          </p>
          <div className="flex items-center gap-x-[15px]">
            <div className="flex items-center gap-x-[10px]">
              <i class="fas fa-thumbs-up"></i>
              <p>{ApiData ? ApiData.statistics.likeCount : 0}</p>
            </div>
            <div className="flex items-center gap-x-[10px]">
              <i class="fas fa-thumbs-down"></i>
              <p>820500</p>
            </div>
            <div className="flex items-center gap-x-[10px]">
              <i class="fas fa-share"></i>
              <p>820500</p>
            </div>
            <div className="flex items-center gap-x-[10px]">
              <i class="far fa-bookmark"></i>
              <p>820500</p>
            </div>
          </div>
        </div>
        <hr />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-x-[15px]">
            <img
              src={channel ? channel.snippet.thumbnails.default.url : user}
              alt=""
              className="w-[50px] rounded-full"
            />
            <div className="flex flex-col">
              <span>{channel ? channel.snippet.title : ""}</span>
              <span>
                {channel ? channel.statistics.subscriberCount : ""} Subscribers
              </span>
            </div>
          </div>
          <div>
            <button className="bg-red-500 text-white py-[8px] px-[40px] rounded-[20px]">
              Subscribe
            </button>
          </div>
        </div>

        <hr />

        {comments.map((comment) => (
          <div className="flex items-center gap-x-[15px]">
            <img src={comment.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" className="w-[50px] rounded-full" />
            <div>
              <span>
                <b>{comment.snippet.topLevelComment.snippet.authorDisplayName}</b>  {timeAgo(
                        comment.snippet.topLevelComment.snippet.publishedAt,
                      )}
              </span>
              <p>
                {comment.snippet.topLevelComment.snippet.textOriginal}
              </p>
              <div className="flex gap-x-[10px]">
                <div>
                  <i class="fas fa-thumbs-up"></i>
                  <span>{comment.snippet.topLevelComment.snippet.likeCount}</span>
                </div>
                <div>
                  <i class="fas fa-thumbs-down"></i>
                  <span>0</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default PLayVideo;
