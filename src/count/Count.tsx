import { useState } from "react";


const Count = () => {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h6>{count}</h6>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
        </div>
    );
};

export default Count;