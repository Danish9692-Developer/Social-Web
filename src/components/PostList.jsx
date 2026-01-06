import { useContext, useEffect, useState } from "react";
import Post from "./Post";
import { PostList as PostListData } from "../store/post-list-store";
import WelcomeMassage from "./WelcomeMassage";

const PostList = () => {
  const { postList, addInitialPosts } = useContext(PostListData);
  const [dataFetched, setDataFetched] = useState(false);

  // if (!dataFetched) {
  // fetch("https://dummyjson.com/posts")
  //   .then(res => res.json())
  //   .then((data) => {
  //     addInitialPosts(data.posts);
  //   });
  //   setDataFetched(true);
  // };

  useEffect(() => {
    if (!dataFetched) {
      fetch("https://dummyjson.com/posts")
        .then(res => res.json())
        .then((data) => {
          addInitialPosts(data.posts);
          setDataFetched(true);
        })
        .catch(err => console.error("Error fetching posts:", err));
    }
  }, [dataFetched, addInitialPosts]); 



  return (
    <>
      {postList.length === 0 && (
        <WelcomeMassage />)}
      {postList.map((post) => (<Post key={post.id} post={post} />))}

    </>
  );
};

export default PostList;