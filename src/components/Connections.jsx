import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addConnection } from '../utils/ConnectionSlice'


const Connections = () => {

    const connections = useSelector((store) => store.Connections);
    const [connectionData, setConnectionData] = useState([]);
    const imageUrl = "https://i.pinimg.com/474x/92/46/51/92465149dc1c6b6de57fe8d343d08eff.jpg"

    const dispatch = useDispatch()

    const fetchConnection = async () => {
        try {
            const result = await axios.get("http://localhost:4000/connections", { withCredentials: true })
            dispatch(addConnection(result.data.data))
            console.log("connection", result.data.data);
            setConnectionData(result.data.data)
        } catch (error) {
            console.log(error);
        }
    }

    console.log("connections", connections)

    useEffect(() => {
        fetchConnection();
    }, [])

    if (!connectionData) return;

    if (connectionData.length === 0) return <h1>No Connection found</h1>;


    return (
        <div className='text-center my-10'>
            {connectionData?.map((item) => {
                return (
                    <div key={item._id} className="card card-side bg-base-100 shadow-sm">
                        <figure>
                            <img
                                src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
                                alt="Movie" />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">{item.fromUserId.name}</h2>
                            <p> I am {item.fromUserId.name} and my email is {item.fromUserId.email}. I am working as a Software Engineer from past 5 years in India.
                                I am a quick learner and I am always looking for new challenges.
                            </p>
                            <div className="card-actions justify-center">
                                <button className="btn btn-primary">Chat</button>
                            </div>
                        </div>
                    </div>
                )
            }
            )
            }
        </div>
    )
}

export default Connections
