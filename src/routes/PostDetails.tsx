
import { useParams } from 'react-router-dom';

const PostDetails = () => {
   const {id} =  useParams()
    return (
        <div>
            Details of {id}
        </div>
    );
};

export default PostDetails;