import React, { useContext } from "react";
import Image1 from "../assets/kedarnath.jpeg";
import { MdDelete } from "react-icons/md";
import { PostList } from "../store/post-list-strore";

const Post = ({ post }) => {
  const { deletePost } = useContext(PostList);

  return (
    <>
      <div className="card post-card" style={{ width: "30rem" }}>
        <img src={post.image || Image1} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">
            {post.title}
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              onClick={() => deletePost(post.id)}
            >
              <MdDelete />
            </span>
          </h5>
          <p className="card-text">{post.body}</p>
          {post.tags.map((tag) => (
            <span key={tag} className="badge text-bg-primary hashtag">
              {tag}
            </span>
          ))}
          <div className="alert alert-success reactions" role="alert">
            This post got {post.reactions.likes} likes and{" "}
            {post.reactions.dislikes} dislikes!
          </div>
        </div>
      </div>
    </>
  );
};

export default Post;
