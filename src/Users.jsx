import { use } from "react";
import User from "./User";

export default function Users({ userPromise }) {
  const users = use(userPromise);
  // console.log(users);
  return (
    <div>
      <h1>Users: {users.length}</h1>
      {users.map((person) => (
        <User person={person}></User>
      ))}
    </div>
  );
}
