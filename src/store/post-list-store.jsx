import { createContext, useReducer } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const PostList = createContext(
  {
    postList: [],
    addPost: () => { },
    addInitialPost: () => {},
    deletePost: () => { },
  });

const PostListReducer = (currPostList, action) => {
  let newPostList = currPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter((post) => post.id !== action.payload.postId);
  } else if (action.type === "ADD_INITIAL_POSTS"){
    newPostList = action.payload.posts;
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currPostList]
  }
  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(PostListReducer,
    []
  );

  const addPost = (userId, postTitle, postBody, reactions, tags) => {
    dispatchPostList({
      type: 'ADD_POST',
      payload: {
        id: Date.now(),
        userId: userId,
        title: postTitle,
        body: postBody,
        reactions: reactions,
        tags: tags,
      }
    })
  };

  const addInitialPosts = (posts) => {
    dispatchPostList({
      type: 'ADD_INITIAL_POSTS',
      payload: {
        posts
      },
    })
  };

  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: {
        postId,
      },
    });
  };
  return (<PostList.Provider value={
    {
      postList,
      addPost,
      addInitialPosts,
      deletePost,
    }}>
    {children}</PostList.Provider>);
};

// const DEFAULT_POST_LIST = [
//   {
//     id: '1',
//     title: "Going to Mumbai",
//     body: 'Hi Friends, I am going to Mumbai for vacation. Hope to enjoy a lot, Peace out!!!',
//     reactions: 8,
//     userId: 'user-9',
//     tags: ['vacation', "mumbai", "enjoying"],
//   },
//   {
//     id: '2',
//     title: "My first day at work",
//     body: 'Hi Friends, Today is my first day at work. I am excited and nervous at the same time. Hope to have a great experience.',
//     reactions: 3,
//     userId: 'user-2',
//     tags: ['work', "first day", "excited"],
//   },
//   {
//     id: '3',
//     title: "My first blog",
//     body: 'Hi Friends, This is my first blog. Hope you all like it. Peace out!!!',
//     reactions: 9,
//     userId: 'user-5',
//     tags: ['blog', "first", "excited"],
//   },
//   {
//     id: '4',
//     title: "My first trip to Goa",
//     body: 'Hi Friends, I am going to Goa for vacation. Hope to enjoy a lot, Peace out!!!',
//     reactions: 5,
//     userId: 'user-7',
//     tags: ['vacation', "goa", "enjoying"],
//   },
//   {
//     id: '5',
//     title: "My first day at college",
//     body: 'Hi Friends, Today is my first day at college. I am excited and nervous at the same time. Hope to have a great experience.',
//     reactions: 6,
//     userId: 'user-3',
//     tags: ['college', "first day", "excited"],
//   },
// ];

// let postListReducer = PostListProvider;

export default PostListProvider;
