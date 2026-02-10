// import { useState } from 'react';
// import { useAuth } from './AuthUser';
// import { useNavigate } from 'react-router-dom';

// const Login = () => {
//     const [input, setInput] = useState({
//         name : '', email : ''
//     })

//     const nav = useNavigate()

//     const {login} = useAuth()

//     const handleLogin = ()=>{
//      if(!input.name.trim()) return
//      if(!input.email.trim()) return
//       login({name: input.name, email: input.email})
//       setInput({name: '', email : ''})
//       nav('/profile')
//     }
//     return (
//         <div>
//             <input type='text' value={input.name} onChange={(e)=> setInput({...input, name : e.target.value})}/>
//             <input type='text' value={input.email} onChange={(e)=> setInput({...input, email : e.target.value})}/>
//             <button onClick={handleLogin}>Login</button>
//         </div>
//     );
// };

// export default Login;