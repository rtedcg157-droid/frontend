import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./routes/App.jsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import CreatePost, { craetePostAction } from "./components/CreatePost.jsx";
import PostListComponent, { postLodder } from "./components/PostList.jsx";
import PostListProvider from "./store/post-list-strore.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <PostListComponent />,
        loader: postLodder,
      },
      {
        path: "/create-post",
        element: <CreatePost />,
        action: craetePostAction,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <PostListProvider>
    <RouterProvider router={router} />
  </PostListProvider>
);
