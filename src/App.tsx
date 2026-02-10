// const App = () => {
//   const [prog, setProg] = useState(0);

// import { useAuth } from "./AuthUser";
// import useFetch from "./useFetch";

// import Profile from "./routes/Profile";

// import { useQuery } from "@tanstack/react-query";
// import React, { useMemo } from "react";
// import { useCallback, useReducer, useState } from "react";
// import { Routes, Route } from "react-router-dom";

//   const steps = 3;

//   const step = 100 / steps;

//   const handle = () => {
//     setProg((prev) => {
//       const next = prev + step;
//       return next >= 100 ? 100 : Number(next.toFixed(2));
//     });
//   };

//   return (
//     <>
//       <div className="w-150 h-2 bg-amber-300 rounded-full">
//         <div
//           style={{ width: `${prog}%` }}
//           className={` h-2 bg-red-500 rounded-full`}
//         ></div>
//       </div>
//       <button onClick={handle}>Click</button>
//     </>
//   );
// };

// export default App;

// const items = Array.from({ length: 50 }, (_, i) => `Item - ${i + 1}`);

// const itemperPage = 5;

// const App = () => {

//   const [currentPage, setCurrentPage] = useState(1);

//   const totalPges = Math.ceil(items.length / itemperPage);

//   const starIndex = (currentPage - 1) * itemperPage;

//   const currentItem = items.slice(starIndex, starIndex + itemperPage);

//   const handleClick = (page: number) => {
//     if (page >= 1 && page <= totalPges) {
//       setCurrentPage(page);
//     }
//   };

//   return (
//     <div>
//       {currentItem.map((item) => (
//         <li>{item}</li>
//       ))}
//       <button
//         disabled={currentPage === 1}
//         onClick={() => handleClick(currentPage - 1)}
//       >
//         Prev
//       </button>
//       <button
//         disabled={currentPage === totalPges}
//         onClick={() => handleClick(currentPage + 1)}
//       >
//         Next
//       </button>
//     </div>
//   );
// };

// export default App;

// import  useDebounce  from "./useDebounce";

// const data = ["hayu", "daksh", "dog", "pig", "girafee", "eagle", "rihno"]

// const DebounceList = () => {

//   const [input, setInput] = useState("");

//   const deb = useDebounce(input, 5000);

//   const filterData = data.filter((item) =>
//     item.toLowerCase().includes(deb.toLowerCase())
//   );

//   return (
//     <div>
//       <input
//         type="text"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//       />

//       {filterData.length > 0
//         ? filterData.map((item) => <li key={item}>{item}</li>)
//         : "No results"}
//     </div>
//   );
// };

// export default DebounceList;

// import { useRef } from "react";
// import Child from "./Child";
// import type { RefProp } from "./Child";

// const App = () => {
//   const ref = useRef<RefProp>(null)
//   return (
//     <div>
//        <h1>I am the Parent</h1>
//        <button onClick={()=> ref.current?.inc()}>Parent Button</button>
//       <Child name="hayu is king" ref={ref}/>
//     </div>
//   );
// };

// export default App;

// import Click from "./Click";
// import Hover from "./Hover";

// const App = () => {

//   return (
//     <div>
//      <Click name="hayu"/>
//      <Hover/>
//     </div>
//   );
// };

// export default App;

// import useFetch from "./useFetch";

// const App = () => {

//  const {users} =  useFetch('https://jsonplaceholder.typicode.com/users')

//   return (
//     <div>
//       {users.map(user => <li>{user.name}</li>)}
//     </div>
//   );
// };

// export default App;

// const App = () => {

//    const [first, bindFirst, reset] =  useForm('')

//    const handleSubmit = ()=>{
//      alert(`${first} - hello`)
//      reset()
//    }

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>

//       <label htmlFor="first">FirstName</label>
//       <input type="text" {...bindFirst} />
//       <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default App;

// import { useOptimistic, useState, startTransition } from "react";

// function App() {
//   const [comments, setComments] = useState<string[]>([]);

//   const [input, setInput] = useState("");

//   const [optimisticComments, setOptimisticComment] = useOptimistic<
//     string[],
//     string
//   >(comments, (comments, newComment) => [...comments, newComment]);

//   const handleSub = async (formData: FormData) => {

//     const comment = formData.get("comment") as string;

//     // 1️⃣ optimistic UI update ONLY
//     startTransition(() => {
//       setOptimisticComment(comment);
//     });
//      setInput("");

//     // 2️⃣ simulate server delay
//     await new Promise((resolve) => setTimeout(resolve, 2000));

//     // 3️⃣ commit real state
//     setComments((prev) => [...prev, comment]);
//   };

//   return (
//     <div>
//       <form action={handleSub}>
//         <label>AddComment</label>
//         <input
//           type="text"
//           name="comment"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//         />
//         <button type="submit">Submit</button>
//       </form>

//       <ul>
//         {optimisticComments.map((comment, index) => (
//           <li key={index}>{comment}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

// import  { useState, useOptimistic, startTransition } from "react";

// export default function Comments() {
//   const [comments, setComments] = useState<string[]>([]);

//   const [optimisticComments, addOptimisticComment] = useOptimistic(
//     comments,
//     (currentComments, newComment: string) => {
//       return [...currentComments, newComment];
//     }
//   );

//   const handleSubmit = async (formData:FormData) => {

//     const comment = (formData.get("comment") as string)?.trim();
//     if (!comment) return;

//     // ✅ instant optimistic update
//     startTransition(() => {
//       addOptimisticComment(comment);
//     });

//     // simulate server delay
//     await new Promise((resolve) => setTimeout(resolve, 1500));

//     // commit real state
//     setComments((prev) => [...prev, comment]);

//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Comments</h2>

//       <form action={handleSubmit}>
//         <input name="comment" placeholder="Write a comment" />
//         <button type="submit">Add</button>
//       </form>

//       <ul>
//         {optimisticComments.map((c, i) => (
//           <li key={i}>{c}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// const App = () => {
//   const Btn = () => {
//     const { pending } = useFormStatus();
//     return (
//       <button disabled={pending}>{pending ? "Submitting..." : "Submit"}</button>
//     );
//   };

//   const handleSub = async (formData: FormData) => {
//     await new Promise((resolve) => setTimeout(resolve, 2000));
//     const name = formData.get("fname") as string;
//     alert(`Hello ${name}`);
//   };

//   return (
//     <div>
//       <form action={handleSub}>
//         <label htmlFor="name">Name</label>
//         <input type="text" name="fname" />
//         <Btn />
//       </form>
//     </div>
//   );
// };

// export default App;

// import { useActionState } from 'react';

// const App = () => {

//   const handleSub = async (_:any,formData: FormData) => {
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     const fname = formData.get("fname") as string;
//     if(fname){
//       return {message : `Succees`, fname}
//     }else {
//       return {error : 'Please provide a name', fname}
//     }

//   }

//   const [state, action, pending] =  useActionState(handleSub,undefined)
//   return (
//     <div>
//       <form action={action}>
//         <label htmlFor="fname">Name</label>
//         <input defaultValue={state?.fname} type="text" name="fname" />
//         <button disabled={pending}>{pending ? "Submitting..." : "Submit"}</button>
//       </form>
//       {state?.message && <p style={{color : 'green'}}>{state.message}</p>}
//       {state?.error && <p style={{color : 'red'}}>{state.error}</p>}
//       <h1>Name : {state?.fname}</h1>
//     </div>
//   );
// };

// export default App;

// let colors = [
//   { color: "bg-red-600", dur: 2000 },
//   { color: "bg-green-900", dur: 2000 },
//   { color: "bg-orange-500", dur: 2000 },
// ];

// const App = () => {
//   const [active, setActive] = useState(0);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setActive((prev) => (prev + 1) % colors.length);
//     }, colors[active].dur);
//     return () => clearTimeout(timer);
//   }, [active]);

//   return (
//     <>
//       {colors.map((col, index) => {
//         return (
//           <div
//             className={`rounded-full w-48 h-48 ${
//               index === active ? col.color : "bg-gray-400"
//             }`}
//           ></div>
//         );
//       })}
//     </>
//   );
// };

// export default App;

// import Error from "./Error";

// const App = () => {
//   return (
//     <div>
//       <Error>
//         <Child hero="Hayu" />
//       </Error>
//       <Error>
//         <Child hero="Budda" />
//       </Error>
//       <Error>
//         <Child hero="joker" />
//       </Error>
//     </div>
//   );
// };

// export default App;

// const shoppingCart = [
//   { id: 1, name: "Wireless Mouse", price: 19.99, quantity: 1 },
//   { id: 2, name: "Bluetooth Headphones", price: 49.99, quantity: 2 },
//   { id: 3, name: "USB-C Charging Cable", price: 7.99, quantity: 3 },
//   { id: 4, name: "Laptop Stand", price: 29.99, quantity: 1 },
// ];

// const CartItem = ({
//   item,
// }: {
//   item: { id: number; name: string; price: number; quantity: number };
// }) => {
//   const total = (item.price * item.quantity).toFixed(2);

//   return (
//     <div className="flex justify-between items-center py-3 border-b">
//       <div>
//         <h3 className="font-semibold">{item.name}</h3>
//         <p className="text-sm text-gray-600">
//           ${item.price.toFixed(2)} × {item.quantity}
//         </p>
//       </div>

//       <div className="font-semibold">${total}</div>

//       <div>{item.quantity}</div>
//     </div>
//   );
// };

// const App = () => {
//   const totalPrice = shoppingCart.reduce((a, v) => a + v.price * v.quantity, 0);

//   const totalQuantity = shoppingCart.reduce((a, v) => a + v.quantity, 0);

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <header className="flex justify-between font-bold text-lg mb-4">
//         <span>Product Name</span>
//         <span>Price</span>
//         <span>Quantity</span>
//       </header>

//       {shoppingCart.map((item) => (
//         <CartItem key={item.id} item={item} />
//       ))}

//       <footer className="mt-6 text-right space-y-1">
//         <p>
//           <strong>Total Quantity:</strong> {totalQuantity}
//         </p>
//         <p>
//           <strong>Total Amount:</strong> ${totalPrice.toFixed(2)}
//         </p>
//       </footer>
//     </div>
//   );
// };

// export default App

// import reactLogo from './assets/react.svg';

// const App = () => {
//   return (
//     <div>
//       <img src={reactLogo} alt="React Logo" />
//       <img src="/vite.svg" alt="Vite Logo" />
//     </div>
//   );
// };

// export default App;

// import Count from './count/Count';

// const App = () => {
//   return (
//     <div>

//       <Count />
//     </div>
//   );
// };

// export default App;

// import Profile from "./Profile";

// import { AuthUser } from "./AuthUser";

// const App = () => {
//   return (
//     <div>
//       <AuthUser>
//         <Profile />
//       </AuthUser>
//     </div>
//   );
// };

// export default App;

// const App = () => {
//   type IniState = {
//     count: number;
//   };

//   const iniState: IniState = {
//     count: 0,
//   };

//   type ActionType = { type: "INC"; payload: number } | { type: "DEC", payload: number };

//   const reducer = (state: IniState, action: ActionType) => {
//     switch (action.type) {
//       case "INC":
//         return { ...state, count: state.count + action.payload};
//       case "DEC":
//         return { ...state, count: state.count - action.payload };
//       default:
//         return state;
//     }
//   };

//   const [count, dispatch] = useReducer(reducer, iniState);

//   return (
//     <div>
//       <h1>{count.count}</h1>
//       <button onClick={() => dispatch({ type: "INC", payload : 10})}>Inc</button>
//       <button onClick={() => dispatch({ type: "DEC", payload : 5})}>Dec</button>
//     </div>
//   );
// };

// export default App;

// const Btn = ({ handle }: { handle: () => void }) => {
//   console.log("btn");
//   return <button onClick={handle}>Click</button>;
// };

// const MemoBtn = React.memo(Btn);

// const App = () => {
//   const [count, setCount] = useState(0);

//   const handle = useCallback(() => {
//     setCount((prev) => prev + 1);
//   }, []);

//   console.log("main");

//   return (
//     <>
//       <h1>{count}</h1>
//       <MemoBtn handle={handle} />
//     </>
//   );
// };

// export default App;

// const App = () => {
//   const [one, setOne] = useState(0);
//   const [two, setTwo] = useState(0);

//   const handOne = () => {
//     setOne((prev) => prev + 1);
//   };

//   const isEven = useMemo(() => {
//     let i = 0;
//     while (i < 2000000000) i++;
//     return one % 2 === 0;
//   }, [one]);

//   const handTwo = () => {
//     setTwo((prev) => prev + 1);
//   };

//   return (
//     <div>
//       {isEven ? "Even" : "Odd"}
//       <button onClick={handOne}>One - {one}</button>
//       <button onClick={handTwo}>TWO - {two}</button>
//     </div>
//   );
// };

// export default App;

// import Post from "./routes/Post";
// import Profile from "./routes/Profile";
// import { AuthUser } from "./AuthUser";
// import PostDetails from "./routes/PostDetails";
// import { lazy, Suspense } from "react";

// const Home = lazy(() => import("./routes/Home"));

// const App = () => {
//   return (
//     <div>
//       <AuthUser>
//         <Routes>
//           <Route
//             path="/"
//             element={
//               <Suspense fallback='Loading'>
//                 <Home />
//               </Suspense>
//             }
//           />
//           <Route path="/post" element={<Post />} />
//           <Route path="/post/:id" element={<PostDetails />} />
//           <Route path="/profile" element={<Profile />} />
//         </Routes>
//       </AuthUser>
//     </div>
//   );
// };

// export default App;

// type Users = {
//   name: string;
//   address: {
//     hname: string;
//   };
// };

// const App = () => {
//   const [user, setUser] = useState<Users>({
//     name: "",
//     address: {
//       hname: "hari",
//     },
//   });

//   return (
//     <div>
//       <h1>{user?.address.hname}</h1>
//       <button
//         onClick={() =>
//           setUser({
//             name: "budda",
//             address: {
//               hname: "king",
//             },
//           })
//         }
//       >
//         Click
//       </button>
//     </div>
//   );
// };

// export default App;

// const App = () => {
//   const fetchUsers = async () => {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");
//     if(!res.ok){
//       throw new Error('')
//     }
//     const resp = await res.json();

//     return resp;
//   };

//   const { data, isLoading, isError, error } = useQuery({
//     queryKey: ["users"],
//     queryFn: fetchUsers,
//   });

//   if (isLoading) return <h1>Loading</h1>;
//   if (isError) return <h1>{(error as any)?.message || "An error occurred"}</h1>;

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Users</h2>

//       <ul>
//         {data!.map((user: any) => (
//           <li key={user.id}>
//             {user.name} — {user.email}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default App;

// import Child from "./Child";
// import { ErrorBoundary } from "react-error-boundary";

// function ErrorFallback({ error, resetErrorBoundary }: any) {
//   return (
//     <div>
//       <h2>Something went wrong</h2>
//       <p>{error.message}</p>
//       <button onClick={resetErrorBoundary}>Try again</button>
//     </div>
//   );
// }

// const App = () => {
//   return (
//     <ErrorBoundary
//       FallbackComponent={ErrorFallback}
//       onError={(error, info) => console.error(error, info)}
//     >
//       <Child />
//     </ErrorBoundary>
//   );
// };

// export default App;

// import { useState, useTransition } from "react";

// const App = () => {
//   const [input, setInput] = useState("");
//   const [list, setList] = useState<string[]>([]);

//   const [pending, startTransition] = useTransition();

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setInput(e.target.value);
//     startTransition(() => {
//       let l = [];
//       for (let i = 0; i < 20000; i++) {
//         l.push(e.target.value);
//       }
//       setList(l);
//     });
//   };

//   return (
//     <div>
//       <input type="text" value={input} onChange={handleChange} />
//       {pending ? "pending" : list.map((i) => <li>{i}</li>)}
//     </div>
//   );
// };

// export default App;

// import { useDeferredValue, useState } from 'react';

// function Results({input} : {input: string}) {
//   const items = Array.from({length: 20000}, (_, i)=> `Itmes - ${i + 1}`)
//   const filterd = items.filter(i => i.includes(input))
//   return (
//     <div>

//       {filterd.map(i => <li>{i}</li>)}
//     </div>
//   )
// }

// const App = () => {
//   const [input, setInput] = useState('')

//   const deferredInput = useDeferredValue(input);

//   return (
//     <div>
//        <input type='text' value={input} onChange={e => setInput(e.target.value)}/>
//        <Results input={deferredInput} />
//     </div>
//   );
// };

// export default App;

// import { useRef } from "react";
// import Child from "./Child";
// import type { RefProps } from "./Child";

// const App = () => {
//   const ref = useRef<RefProps>(null)
//   return (
//     <div>
//       <Child ref={ref} name="hayu"/>
//       <button onClick={() => ref.current?.handle()}>Click</button>
//     </div>
//   );
// };

// export default App;

// import React from 'react';
// import { useFormStatus } from 'react-dom';

// const Btn = ()=>{
//    const {pending} = useFormStatus()
//   return(
//     <button>{pending ? 'pending....' : 'submit'}</button>
//   )
// }

// const App = () => {

//   const handleSub = async (formdata:FormData)=>{
//       let fname = formdata.get('fname') as string
//       await new Promise(res => setTimeout(res, 2000))
//       alert(`Hello ${fname}`)
//   }

//   return (
//     <div>
//       <form action={handleSub}>
//         <input type='text' name="fname"/>
//         <Btn/>
//       </form>
//     </div>
//   );
// };

// export default App;

// import { useActionState } from 'react';

// const App = () => {

//   const handle = async (_,formdata:FormData)=>{
//       let fname = formdata.get('fname') as string
//       let email = formdata.get('email') as string
//        if(fname && email){
//         return {message : 'Login success', fname, email}
//        }else{
//         return {message : 'login failed', fname, email}
//        }
//   }

//   const [state,action] = useActionState(handle, null)
//   return (
//     <div>
//       <form action={action}>
//         <label htmlFor="fname">Name</label>
//         <input type="text" name="fname" defaultValue={state?.fname}/>
//          <label htmlFor="email">Email</label>
//         <input type="text" name="email" defaultValue={state?.email}/>
//         <button type='submit'>Submit</button>
//       </form>
//       {
//         state && <p>{state.message}</p>
//       }

//     </div>
//   );
// };

// export default App;

// const App = () => {
//   const [comments, setComments] = useState<string[]>([]);
//   const [input, setInput] = useState("");

//   const [optimisticComments, addOptimisticComment] = useOptimistic(
//     comments,
//     (current: string[], newComment: string) => [
//       ...current,
//       newComment,
//     ]
//   );

//   async function addComment(comment: string) {
//     await new Promise((res) => setTimeout(res, 2000));
//     return comment;
//   }

//   const handleSub = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!input.trim()) return;

//     const comment = input;
//     setInput("");

//     // ✅ REQUIRED for Vite
//     startTransition(() => {
//       addOptimisticComment(comment);
//     });

//     try {
//       const saved = await addComment(comment);
//       setComments((prev) => [...prev, saved]);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div>
//       <form onSubmit={handleSub}>
//         <input
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//         />
//         <button>Submit</button>
//       </form>

//       <ul>
//         {optimisticComments.map((c, i) => (
//           <li key={i}>{c}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default App;

// const App = () => {
//   const [count, setCount] = useState(0);

//   const [opt, setOpt] = useOptimistic(
//     count,
//     (currentCount: number, delta: number) => currentCount + delta
//   );

//   const handleClick = async () => {
//     // optimistic update
//     startTransition(() => {
//       setOpt(1);
//     });

//     // simulate async work
//     await new Promise((res) => setTimeout(res, 2000));

//     // commit actual update
//     setCount((prev) => prev + 1);
//   };

//   return (
//     <div>
//       <h1>{opt}</h1>
//       <button onClick={handleClick}>Click</button>
//     </div>
//   );
// };

// export default App;

// import AuthUser from "./AuthUser";

// const App = () => {
//   return (
//     <div>
//       <AuthUser>
//         <Profile />
//       </AuthUser>
//     </div>
//   );
// };

// export default App;

// import { useState } from "react";

// type Todo = {
//   id: number;
//   text: string;
// };

// const App = () => {
//   const [list, setList] = useState<Todo[]>([]);
//   const [input, setInput] = useState("");

//   const [editInput, setEditInput] = useState("");
//   const [editId, setEditId] = useState<number | null>(null);

//   const AddItem = () => {
//     setList([...list, { id: Date.now(), text: input }]);
//     setInput("");
//   };

//   const update = (id: number) => {
//     setList((prev) =>
//       prev.map((item)=>
//         item.id === id ? { ...item, text: editInput } : item,
//       ),
//     );
//     setEditId(null);
//     setEditInput("");
//   };

//   const del = (id: number) => {
//     setList((prev) => prev.filter((item) => item.id !== id));
//   };

//   return (
//     <div>
//       <input
//         type="text"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//       />
//       <button onClick={AddItem}>Add Item</button>
//       <div>
//         {list.map((item) => {
//           return (
//             <>
//               {item.id === editId ? (
//                 <>
//                   <input
//                     type="text"
//                     value={editInput}
//                     onChange={(e) => setEditInput(e.target.value)}
//                   />
//                   <button onClick={() => update(item.id)}>Update</button>
//                   <button onClick={() => setEditId(null)}>Cancel</button>
//                 </>
//               ) : (
//                 <>
//                   <span>{item.text}</span>
//                   <button
//                     onClick={() => {
//                       setEditId(item.id);
//                       setEditInput(item.text);
//                     }}
//                   >
//                     Edit
//                   </button>
//                   <button onClick={() => del(item.id)}>Delete</button>
//                 </>
//               )}
//             </>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default App;

// import {useRef } from "react";

// const App = () => {

//   const nameRef = useRef<HTMLInputElement | null>(null);

//   useEffect(() => {
//     if (nameRef.current) {
//       nameRef.current.value = "hayu";
//       console.log(nameRef.current.value, "initial");
//     }
//   }, []);

//   const handle = () => {
//     if (nameRef.current) {
//       nameRef.current.value = "hayu is king"; // directly update DOM
//       console.log(nameRef.current.value, "after click");
//     }
//   };

//   return (
//     <div>
//       <h1>{nameRef.current?.value}</h1>
//       <input type="text" ref={nameRef} />
//       <button onClick={handle}>Click</button>
//     </div>
//   );
// };

// export default App;

// const App = () => {
//   const [count, setCount] = useState<number>(0);

//   const countRef = useRef<ReturnType<typeof setInterval> | null>(null);

//   const start = () => {
//     if (!countRef.current) {
//       countRef.current = setInterval(() => {
//         setCount((prev) => prev + 1);
//       }, 1000);
//     }
//   };

//   const stop = () => {
//     if (countRef.current) {
//       clearInterval(countRef.current);
//       countRef.current = null
//     }
//   };

//   const resume = ()=>{
//     return start()
//   }

//   useEffect(()=>{
//     return ()=> stop()
//   },[])

//   return (
//     <>
//       <h1>{count}</h1>
//       <button onClick={start}>Start</button>
//       <button onClick={stop}>Pause</button>
//       <button onClick={resume}>Resume Again</button>
//     </>
//   );
// };

// export default App;

// const App = () => {
//   const [count, setCount] = useState(0);

//   const inc = () => {
//     setCount((prev) => {
//       if (prev < 10) {
//         return prev + 1;
//       }
//       return prev;
//     });
//   };

//   return (
//     <div>
//       {count}
//       <button onClick={inc}>Inc</button>
//     </div>
//   );
// };

// export default App;

// const App = () => {

//   const [count, setCount] = useState(0)

//   const countRef = useRef<ReturnType<typeof setInterval> | null>(null)

//   useEffect(()=>{
//     countRef.current = setInterval(()=>{
//       setCount((prev)=>{
//         if(prev >= 10){
//           if(countRef.current){
//             clearInterval(countRef.current)
//           }
//           return prev
//         }else {
//           return prev + 1
//         }
//       })
//     },1000)

//     return()=>{
//       if(countRef.current){
//         clearInterval(countRef.current)
//       }
//     }
//   },[])

//   return (
//     <div>
//         <h1>{count}</h1>
//     </div>
//   );
// };

// export default App;

// const App = () => {

//   const [count, setCount] = useState(0)

// const login = useEffectEvent(()=>{
//   console.log(count)
// })

// useEffect(()=>{
//  const id = setInterval(()=>{
//    login()
//   },1000)
//   return ()=> clearInterval(id)

// },[])

//   return (
//     <div>
//       {count}
//       <button onClick={()=> setCount(c => c + 1)}>Inc</button>
//     </div>
//   );
// };

// export default App;

// const App = () => {
//   const { data, loading, error } = useFetch(
//     "https://jsonplaceholder.typicode.com/users"
//   );

//   if(loading) return <h1>Loading....</h1>
//   if(error) return <h1>Error : {error}</h1>

//   return (
//     <div>
//       {data?.map((user:any) => <li>{user.name}</li>)}
//     </div>
//   )
// };

// export default App;

// import Profile from "./Profile";
// import { Route, Routes } from "react-router-dom";
// import Home from "./Home";
// import IsAuthenticated from "./IsAuthenticated";
// import Login from "./Login";

// const App = () => {
//   return (
//     <div>
//       <Routes>
//         <Route
//           path="/profile"
//           element={
//             <IsAuthenticated>
//               <Profile />
//             </IsAuthenticated>
//           }
//         />
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />

//       </Routes>
//     </div>
//   );
// };

// export default App;

// import { useState } from "react";

// type AccordionProps = {
//   title: string;
//   children: React.ReactNode;
//   isActive: boolean;
//   onToggle: () => void;
// };

// const Accordion = ({
//   title,
//   children,
//   isActive,
//   onToggle,
// }: AccordionProps) => {
//   return (
//     <section style={{ marginBottom: "15px" }}>
//       <h3 >
//         {title}
//       </h3>

//       {isActive ? <div>{children}</div> : <button onClick={onToggle}>show</button>}
//     </section>
//   );
// };

// export default function AccordionPanel() {
//   const [activePanel, setActivePanel] = useState<number | null>(null)

//   const toggle = (index: number) => {
//     setActivePanel(prev => (prev === index ? null : index));
//   };

//   const panels = [
//     {
//       title: "Hayu",
//       content:
//         "With a population of about 2 million, Almaty is Kazakhstan's largest city.",
//     },
//     {
//       title: "Budda",
//       content:
//         'The name comes from "alma", the Kazakh word for "apple". It means "full of apples".',
//     },
//     {
//       title: "Tyson",
//       content:
//         "The region surrounding Almaty is thought to be the ancestral home of the apple.",
//     },
//   ];

//   return (
//     <div>
//       {panels.map((panel, index) => (
//         <Accordion
//           key={panel.title}
//           title={panel.title}
//           isActive={activePanel === index}
//           onToggle={() => toggle(index)}
//         >
//           {panel.content}
//         </Accordion>
//       ))}
//     </div>
//   );
// }

// import { Virtuoso } from "react-virtuoso";

// const VirtualizedList = () => {
//   return (
//     <Virtuoso
//       style={{ width: 300, height: 400 }}
//       totalCount={10000}
//       itemContent={(index) => <div>Row - {index}</div>}
//     />
//   );
// };

// export default VirtualizedList;




const App = () => {
  return (
    <div className="bg-amber-600">
      <span className="text-white">Hayu is king</span>
    </div>
  );
};

export default App;