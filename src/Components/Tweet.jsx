import { useState } from 'react';
import '../CSS/Tweet.css'
function Tweet({tweetId,content, likeCount,createdAt,onEdit}){

    const [isEditing,setIsEditing]=useState(false);
    return(
        <div className="tweet-wrapper">
            <div className="tweet-edit-wrapper"> 
                <div className="tweet-content">
                    {(isEditing) ? (<input 
                                    type='text' 
                                    value={content}
                                    onChange={(e)=>{
                                        onEdit({
                                            id:tweetId,
                                            content:e.target.value,
                                            likeCount:likeCount,
                                            createdAt:createdAt
                                        })
                                    }}
                                />) : content}
                </div>
                <div>
                    <button onClick={()=>setIsEditing(!isEditing)}>
                        {(isEditing) ?'Save' : 'Edit'}
                    </button>
                </div>
            </div>
            <div className='likes-createdAt-wrapper'>
                <div className="likes">
                    {likeCount} Likes
                </div>
                <div className="created-at">
                    <b>Tweeted at</b> {createdAt.toLocaleString()}
                </div>
            </div>

        </div>
    )
}
export default Tweet;