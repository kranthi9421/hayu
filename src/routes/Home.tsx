// import { Link } from "react-router-dom";

// const Home = () => {
//     return (
//         <div>
//             Home
//             <Link to="/post" state={{name: 'Route state name hayu'}}>Post</Link>
//         </div>
//     );
// };

// export default Home;

import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [searchparams, setSearchParams] = useSearchParams();

  const active = searchparams.get("filter") === "active";

  return (
    <div>
      <h1>{active ? "Active users" : "All users"}</h1>
      <button onClick={() => setSearchParams({ filter: "active" })}>
        Active
      </button>
      <button onClick={() => setSearchParams({})}>All users</button>
    </div>
  );
};

export default Home;
