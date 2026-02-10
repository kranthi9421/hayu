// import { useState } from "react";


// type InjectedProps = {
//   count: number;
//   inc: () => void;
// };

// const MainCom = (Original: React.ComponentType<InjectedProps>, val:number) => {
//   const MainCom = (props:any) => {
//     const [count, setCount] = useState(0);
//     const inc = () => {
//       setCount((prev) => prev + val);
//     };
//     return <Original {...props} count={count} inc={inc} />;
//   };
//   return MainCom;
// };

// export default MainCom;
