import { useContext } from "react";
import { useRef } from "react";
import { PostList } from "../store/post-list-store";


const CreatePost = () => {
  const { addPost } = useContext(PostList);

  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();


  const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(" ");

    userIdElement.current.value = "";
    postTitleElement.current.value = "";
    postBodyElement.current.value = "";
    reactionsElement.current.value = "";
    tagsElement.current.value = "";


    addPost(userId, postTitle, postBody, reactions, tags);
  }





  return <form className="create-post" onSubmit={handleSubmit}>
    <div className="mb-3">
      <label htmlFor="userId" className="form-label">
        Enter your User Id here
      </label>
      <textarea
        type="text"
        ref={userIdElement}
        rows={1}
        className="form-control"
        id="userId"
        placeholder="Your user Id" />
    </div>

    <div className="mb-3">
      <label htmlFor="title" className="form-label">
        Post Title
      </label>
      <input
        type="text"
        ref={postTitleElement}
        className="form-control"
        id="title"
        placeholder="How are you feel today" />
    </div>

    <div className="mb-3">
      <label htmlFor="body" className="form-label">
        Post Content
      </label>
      <textarea
        type="text"
        ref={postBodyElement}
        rows={6}
        className="form-control"
        id="body"
        placeholder="Tell us more about it" />
    </div>

    <div className="mb-3">
      <label htmlFor="reactions" className="form-label">
        Number of reactions
      </label>
      <textarea
        type="text"
        ref={reactionsElement}
        rows={2}
        className="form-control"
        id="reactions"
        placeholder="How many people reacted to this Post" />
    </div>

    <div className="mb-3">
      <label htmlFor="tags" className="form-label">
        Enter your hashtags here
      </label>
      <textarea
        type="text"
        ref={tagsElement}
        rows={1}
        className="form-control"
        id="tags"
        placeholder="Please enter your tags using space" />
    </div>

    <button
      type="submit"
      className="btn btn-primary">
      Post
    </button>
  </form>

};

export default CreatePost;