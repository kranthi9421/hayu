// // import { useState } from "react";

// import { useImperativeHandle, useState } from "react";

// // const Child = () => {
// //  const [errorValue] = useState(() => Math.floor(Math.random() * 3));

// //   if (errorValue === 1) {
// //     throw new Error('Error from Child Component');
// //   }
// //   return <div>Home - Hayu</div>;
// // };

// // export default Child;

// type ChildProps = {
//   name: string;
//   ref: React.Ref<RefProps>;
// };

// export type RefProps = {
//   handle: () => void;
// };

// const Child = ({ name, ref }: ChildProps) => {
//   const [count, setCount] = useState(0);

//   const handle = () => {
//     setCount((prev) => prev + 1);
//   };

//   useImperativeHandle(ref, () => {
//     return {
//       handle,
//     };
//   });

//   return (
//     <div>
//       Child - {count} - {name}
//       <button onClick={handle}>Child Button</button>
//     </div>
//   );
// };

// export default Child;
