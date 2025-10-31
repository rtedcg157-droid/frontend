import React, { useContext, useEffect } from "react";
import Post from "./Post";
import WelcomeMess from "./WelcomeMess";
import { useLoaderData, useLocation } from "react-router-dom";
import { PostList } from "../store/post-list-strore";

function PostListComponent() {
  const loadedPosts = useLoaderData();
  const location = useLocation();
  const { postList, addPost, addInitialPosts } = useContext(PostList);

  useEffect(() => {
    if (postList.length === 0 && loadedPosts.length > 0) {
      addInitialPosts(loadedPosts);
    }
  }, [loadedPosts, addInitialPosts, postList.length]);

  useEffect(() => {
    if (location.state?.newPost) {
      addPost(location.state.newPost);
    }
  }, [location.state, addPost]);

  if (postList.length === 0) {
    return <WelcomeMess />;
  }

  return (
    <>
      {postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
}

export const postLodder = async () => {
  const res = await fetch("https://dummyjson.com/posts");
  const data = await res.json();
  return data.posts;
};

export default PostListComponent;
