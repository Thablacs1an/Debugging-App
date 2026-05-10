import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from "./component/Navbar.jsx";
import Counter from "./component/Counter.jsx";
import UserCard from "./component/UserCard.jsx";

function App() {
  const[count,setCount] = useState(0);

  const user = {
    name: 'Emmanuel',
  age: 22,
};

return (
  <div className="container mt-4">
    <Navbar/>
    <Counter count={count} setCount={setCount}/>

    <UserCard user={user}/>
  </div>
);
}
export default App;


