import { createContext, useCallback, useReducer } from "react";

const DEFAULT_CONTEXT = {
  postList: [],
  addpost: () => {},
  deletePost: () => {},
};

export const PostList = createContext(DEFAULT_CONTEXT);

const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;

  switch (action.type) {
    case "DELETE_POST":
      newPostList = currPostList.filter(
        (post) => post.id !== action.payload.postId
      );
      break;

    case "ADD_INITIAL_POSTS":
      const ids = new Set(currPostList.map((p) => p.id));
      newPostList = [
        ...currPostList,
        ...action.payload.posts.filter((p) => !ids.has(p.id)),
      ];
      break;

    case "ADD_POST":
      if (!currPostList.some((p) => p.id === action.payload.id)) {
        newPostList = [action.payload, ...currPostList];
      }
      break;

    default:
      break;
  }

  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);

  const addPost = (post) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: post,
    });
  };

  const addInitialPosts = (posts) => {
    dispatchPostList({
      type: "ADD_INITIAL_POSTS",
      payload: {
        posts,
      },
    });
  };

  const deletePost = useCallback(
    (postId) => {
      dispatchPostList({
        type: "DELETE_POST",
        payload: {
          postId,
        },
      });
    },
    [dispatchPostList]
  );

  return (
    <PostList.Provider
      value={{
        postList,
        addPost,
        deletePost,
        addInitialPosts,
      }}
    >
      {children}
    </PostList.Provider>
  );
};

export default PostListProvider;
