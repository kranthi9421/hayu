import { useLocation, useNavigate, Navigate, useParams } from "react-router-dom";


const Post = () => {
    const {state} = useLocation()
    const navigate = useNavigate()
   const {id} = useParams()
    if(!state){
       return <Navigate to="/"/>
    }
    return (
        <div>
            Post - {state.name}
             <button onClick={()=> navigate('/')}>Click</button>
             
             {id}

        </div>
    );
};

export default Post;