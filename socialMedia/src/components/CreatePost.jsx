import React, { useContext, useRef } from "react";
import { PostList } from "../store/post-list-strore";
import { useNavigate } from "react-router-dom";
const CreatePost = () => {
  const { addPost } = useContext(PostList);
  const navigate = useNavigate();

  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const likesElement = useRef();
  const dislikesElement = useRef();
  const tagsElement = useRef();
  const imageUrlElement = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const likes = Number(likesElement.current.value);
    const dislikes = Number(dislikesElement.current.value);
    const reactions = { likes, dislikes };

    const tags = tagsElement.current.value.split(" ");
    const imageUrl = imageUrlElement.current.value;

    userIdElement.current.value = "";
    postTitleElement.current.value = "";
    postBodyElement.current.value = "";
    likesElement.current.value = "";
    dislikesElement.current.value = "";
    tagsElement.current.value = "";
    imageUrlElement.current.value = "";

    fetch("https://dummyjson.com/posts/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: postTitle,
        body: postBody,
        reactions,
        userId,
        tags,
        image: imageUrl,
      }),
    })
      .then((res) => res.json())
      .then((post) => {
        addPost(post);
        navigate("/");
      });
  };

  return (
    <>
      <form className="create-post" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="userId" className="form-label">
            Enter your userID
          </label>
          <input
            type="text"
            ref={userIdElement}
            className="form-control"
            id="userId"
            placeholder="Enter your userId"
          />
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
            placeholder="How are you feeling today!"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="body" className="form-label">
            Post Content
          </label>
          <textarea
            type="text"
            ref={postBodyElement}
            rows="4"
            className="form-control"
            id="body"
            placeholder="Tell us more about it!"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="likes" className="form-label">
            Likes
          </label>
          <input
            type="number"
            ref={likesElement}
            className="form-control"
            id="likes"
            placeholder="Enter number of likes"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="dislikes" className="form-label">
            Dislikes
          </label>
          <input
            type="number"
            ref={dislikesElement}
            className="form-control"
            id="dislikes"
            placeholder="Enter number of dislikes"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="tags" className="form-label">
            Enter your hashtags here
          </label>
          <input
            type="text"
            ref={tagsElement}
            className="form-control"
            id="tags"
            placeholder="Please Enter your hashtags using space!"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="imageUrl" className="form-label">
            Post Image URL
          </label>
          <input
            type="text"
            ref={imageUrlElement}
            className="form-control"
            id="imageUrl"
            placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Post
        </button>
      </form>
    </>
  );
};

export default CreatePost;
