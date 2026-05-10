import React from "react";

function Counter ({count,setCount}) {
  return (
    <div>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase

        </button>
</div>
  );
}

export default Counter;

        