import { useState } from "react";

function FriendList({ initialFriends }) {
  return (
    <section>
      <h2>My Friends</h2>
      <p>Total Friends: {initialFriends.length}</p>
      <ul>
        {initialFriends.map((friend) => (
          <li key={friend.id}>
            {friend.name} {friend.age} {friend.address}
          </li>
        ))}
      </ul>
    </section>
  );
}
export default FriendList;
