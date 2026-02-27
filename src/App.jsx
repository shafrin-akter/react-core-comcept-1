import { Suspense } from "react";
import "./App.css";
import Batsman from "./Batsman";
import Counter from "./Counter";
import Incrementdecrement from "./Incremendecrement";
import Posts from "./Posts";
import Users from "./Users";

const fetchUsers = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
};

const postsData = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
};

function App() {
  const posts = postsData();
  const userPromise = fetchUsers();
  return (
    <>
      <Suspense fallback={<p>waiting for Loading</p>}>
        <Users userPromise={userPromise}></Users>
      </Suspense>
      <Counter></Counter>
      <Batsman></Batsman>
      {/* Post Data */}
      <Suspense fallback="Post is comming...">
        <Posts posts={posts}></Posts>
      </Suspense>
      <Incrementdecrement></Incrementdecrement>
    </>
  );
}

export default App;
