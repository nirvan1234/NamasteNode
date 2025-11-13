import { useSelector } from 'react-redux';
import EditProfile from './EditProfile';

const Profile = () => {
  const feed = useSelector(store => store.feed)
  const user = useSelector(store => store.user)
  return (
    <div className='flex justify-center mx-10'>
     { feed && <EditProfile  user={user}/>} 
    </div>
  )
}

export default Profile
