import { use } from "react";
import Post from "./Post";
export default function Posts({ posts }) {
  const postsData = use(posts);
  // console.log(postsData);
  return (
    <div>
      <h2>All Posts Are Heare: {postsData.length}</h2>
      {postsData.map((postData) => (
        <Post postData={postData}></Post>
      ))}
    </div>
  );
}
