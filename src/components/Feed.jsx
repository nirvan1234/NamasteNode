import axios from 'axios'
import React, { useEffect , useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addFeed } from '../utils/feedSlice'
import UserCard from './userCard'
import { BASE_URL } from '../utils/Constants'

const Feed = () => {
    const dispatch = useDispatch()
    const feed = useSelector(store => store.feed);
 

    const feedUser = async () =>{
       if(feed) return;
       try{
        const result = await axios.get(BASE_URL+ "/feed",{withCredentials: true});
        dispatch(addFeed(result.data))
        console.log(result.data);
       }catch(error){
        console.log(error);
       }
      
    }

    useEffect(() =>{
      feedUser();
    },[])


    if (!feed) return;

    if (feed.length === 0) return <h1>No Connection found</h1>;


  return (
    <div className='flex flex-row justify-center items-center'>
     {feed && (<UserCard user={feed[0]} />)} 
    </div>
  )
}

export default Feed
