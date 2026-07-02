import TweetList from "./TweetList";

import AddTweet from "./AddTweet";
import { useState,useCallback } from "react";
import {memo} from'react';

const initialTweets = [
        { id: 1, content: 'This is the first tweet', likeCount: 5 ,createdAt:new Date()},
        { id: 2, content: 'This is the second tweet', likeCount: 10 ,createdAt:new Date()},
        { id: 3, content: 'This is the third tweet', likeCount: 2 ,createdAt:new Date()},
    ];

const MemoisedAddTweet=memo(AddTweet);

function Twitter(){
    const [tweets,setTweets]=useState(initialTweets);
    const handledTweet=useCallback((text)=>{
        let nextId=(initialTweets.length>0) ? tweets[tweets.length-1].id+1 :0;
        setTweets([...tweets,{
            content:text,
            likeCount:Math.floor(Math.random()*10),
            id:nextId,
            createdAt: new Date()
        }]);
    },[tweets]);

    const handleEditTweet=useCallback((tweet)=>{
        setTweets(
            tweets.map((currentTweet)=>{
                if(currentTweet.id==tweet.id){
                    return tweet;
                }
                else return currentTweet;
            })
        )
    },[tweets]);

    const sortTweets=useCallback(()=>{
        tweets.sort((t1,t2)=>t2.createdAt.getTime() - t1.createdAt.getTime());
        setTweets([...tweets]);
    },[tweets]);
    return(
        <>
            <MemoisedAddTweet onAddTweet={handledTweet}/>
            <button onClick={sortTweets}>
                Sort Tweet By Date 
            </button>
            <TweetList tweets={tweets} onEditTweet={handleEditTweet} />
        </>
    )
}
export default Twitter;