import { Form, redirect } from "react-router-dom";

const CreatePost = () => {
  // const { addPost } = useContext(PostList);

  return (
    <>
      <Form method="POST" className="create-post">
        <div className="mb-3">
          <label htmlFor="userId" className="form-label">
            Enter your userID
          </label>
          <input
            type="text"
            name="userId"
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
            name="title"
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
            name="body"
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
            name="likes"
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
            name="dislikes"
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
            name="tags"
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
            name="image"
            className="form-control"
            id="imageUrl"
            placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Post
        </button>
      </Form>
    </>
  );
};

export async function craetePostAction(data) {
  const formData = await data.request.formData();
  const postData = Object.fromEntries(formData);
  postData.tags = postData.tags.split(" ");
  postData.reactions = {
    likes: parseInt(postData.likes || 0),
    dislikes: parseInt(postData.dislikes || 0),
  };

  const res = await fetch("https://dummyjson.com/posts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(postData),
  });
  const newPost = await res.json();
  return redirect("/", {
    state: { newPost },
  });
}

export default CreatePost;
