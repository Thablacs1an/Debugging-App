import React from "react";

function UserCard({user}) {
    return (
    <div className= "card p-3 mt-3">
        <h3>Name: {user.name}</h3>
        <h4>Age: {user.age}</h4>
        </div>
    );
}

export default UserCard;

    