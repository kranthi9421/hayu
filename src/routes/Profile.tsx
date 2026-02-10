// import { useAuth } from "./AuthUser";


// import { useAuth } from "../AuthUser";

// const Profile = () => {

//   const data = useAuth();

//   return (
//     <div
//       style={{
//         background: data?.theme === "light" ? "green" : "red",
//         color: data?.theme === "light" ? "red" : "green",
//       }}
//     >
//       Profile - {data?.theme}
//       <button onClick={() => data?.toggleTheme()}>Toggle</button>
//     </div>
//   );
// };

// export default Profile;

// import { useState } from "react";
// import { useAuth } from "../AuthUser";

// const Profile = () => {
//   const { user, login, logout } = useAuth();

//   const [input, setInput] = useState({
//     firstname: "",
//     firstemail: "",
//   });

//   const handle = () => {
//     login({
//       name: input.firstname,
//       email: input.firstemail,
//     });

//     setInput({
//       firstname: "",
//       firstemail: "",
//     });
//   };

//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="name"
//         value={input.firstname}
//         onChange={(e) => setInput({ ...input, firstname: e.target.value })}
//       />
//       <input
//         type="text"
//         placeholder="email"
//         value={input.firstemail}
//         onChange={(e) => setInput({ ...input, firstemail: e.target.value })}
//       />
//       <div>
//         Profile - {user?.name} - {user?.email}
//       </div>
//       <button onClick={handle}>Login</button>
//       <button onClick={() => logout()}>LogOut</button>
//     </div>
//   );
// };

// export default Profile;

// const Profile = () => {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//   });

//   const { login, logout, user } = useAuth();

//   const handleLogin = () => {
//     login({
//       name: form.name,
//       email: form.email,
//     });
//     setForm({
//       name: "",
//       email: "",
//     });
//   };

//   return (
//     <div>
//       <h1>
//         {user?.name} - {user?.email}
//       </h1>
//       <label htmlFor="name">Name</label>
//       <input
//         type="text"
//         value={form.name}
//         onChange={(e) => setForm({ ...form, name: e.target.value })}
//       />
//       <label htmlFor="email">Email</label>
//       <input
//         type="text"
//         value={form.email}
//         onChange={(e) => setForm({ ...form, email: e.target.value })}
//       />
//       <button onClick={handleLogin}>Login</button>
//       <button onClick={logout}>LogOut</button>
//     </div>
//   );
// };

// export default Profile;




// const Profile = ()=>{
//  const {user, setUser} =  useAuth()
//   return(
//     <>
//     <h1>Hello - {user}</h1>
//     <button onClick={() => setUser("changed")}>Click</button>
//     </>
//   )
// }

// export default Profile





// const Profile = () => {
//  const {theme, onThemeToggle} = useAuth()
//   return (
//     <div style={{
//       background : theme === 'light' ? 'red' : 'blue',
//       color : theme === 'light' ? 'blue' : 'red'
//     }}>
//        hayu is king
//        <button onClick={onThemeToggle}>Click</button>
//     </div>
//   );
// };

// export default Profile;