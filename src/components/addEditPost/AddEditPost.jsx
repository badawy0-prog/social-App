import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaLinkSlash } from "react-icons/fa6";

export default function AddEditPost({ getAllPosts }) {
  const [showForm, setShowForm] = useState(false);
  const [postText, setPostText] = useState("");
  const [img, setImg] = useState("");

  function createPost() {

    const formData = new FormData();

    {postText && formData.append('body', postText);}
    {img && formData.append('image', img);}

    axios.post("https://linked-posts.routemisr.com/posts",formData ,  {

        headers: {
            token: localStorage.getItem("token")
        }
    }).then((response)=>{
        toast.success("Post created successfully");
        setShowForm(false);
        setPostText("");
        setImg("");
        getAllPosts();

    }).catch((error)=>{
        toast.error("Error creating post");
        

    })
  }

  function handleImage(e) {
    setImg(e.target.files[0]);
  }

  return (
    <div className="mb-6 mt-6">
      {!showForm ? (
        <div
          className="bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-xl p-6 cursor-pointer hover:bg-gradient-to-r hover:from-blue-100 hover:to-blue-300 hover:text-black transition-all border border-gray-200 dark:border-gray-700 backdrop-blur-lg"
          onClick={() => setShowForm(true)}
        >
          <span className="text-gray-700 dark:text-gray-200 text-lg font-semibold">What's on your mind?</span>
        </div>
      ) : (
        <div className="bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 backdrop-blur-lg">
          <textarea
            className="w-full border rounded-lg p-3 mb-3 resize-none focus:outline-none focus:ring focus:border-blue-400 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-blue-400 dark:placeholder:text-blue-300"
            rows={3}
            placeholder="Write your post..."
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
          />
          {img && (
            <img
              src={URL.createObjectURL(img)}
              className="w-full h-100 my-5 shadow-xl rounded-xl border border-blue-200"
              alt="Post preview"
            />
          )}
          <div className="flex justify-between items-center mt-4">
            <div className="flex items-center">
              <label className="w-10 ms-5 flex flex-col items-center bg-white dark:bg-gray-900 text-blue-600 rounded-lg shadow-lg tracking-wide uppercase border border-blue-400 cursor-pointer hover:bg-blue-600 hover:text-white transition-colors">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <path d="M16.88 9.1A4 4 0 0 1 16 17H5a5 5 0 0 1-1-9.9V7a3 3 0 0 1 4.52-2.59A4.98 4.98 0 0 1 17 8c0 .38-.04.74-.12 1.1zM11 11h3l-4-4-4 4h3v3h2v-3z" />
                </svg>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImage}
                />
              </label>
            </div>
            <div className="flex gap-2">
              <button
                className="bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:scale-105 transition-transform hover:text-blue-900"
                onClick={createPost}
              >
                Post
              </button>
              <button
                className="bg-blue-100 text-blue-700 px-6 py-2 rounded-full font-bold hover:bg-blue-200 hover:text-blue-900 transition-colors"
                onClick={() => {
                  setShowForm(false);
                  setImg("");
                  setPostText("");
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
