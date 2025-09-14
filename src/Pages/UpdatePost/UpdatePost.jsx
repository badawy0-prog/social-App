import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import axios from "axios";

import toast from "react-hot-toast";

export default function UpdatePost() {
  const { userToken } = useContext(AuthContext);
  const { id } = useParams();
  const [userPost, setUserPost] = useState(null);
  const [img, setImg] = useState(null);
  const [text, setText] = useState("");

  const navigate = useNavigate();
  function getPostDetails() {
    axios
      .get("https://linked-posts.routemisr.com/posts/" + id, {
        headers: {
          token: userToken,
        },
      })
      .then((response) => {
        if (response.data.message === "success") {
          setUserPost(response.data.post);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }
  console.log(userPost);

  useEffect(() => {
    getPostDetails();
  }, []);

  useEffect(() => {
    if (userPost) {
      setImg(userPost.image || null);
      setText(userPost.body || "");
    }
  }, [userPost]);

  function handleImage(e) {
    setImg(e.target.files[0]);
  }

  function updatePost() {
    const formData = new FormData();
    if (text) formData.append("body", text);
    if (img && typeof img !== "string") formData.append("image", img);
    axios
      .put(`https://linked-posts.routemisr.com/posts/${id}`, formData, {
        headers: {
          token: userToken,
        },
      })
      .then((response) => {
        if (response.data.message === "success") {
          navigate(-1);
          toast.success("Post updated successfully");
        } else {
          toast.error("Failed to update post");
        }
      })
      .catch((error) => {
        toast.error("Error updating post");
      });
  }

  return (
    <div className="container mx-auto p-4 w-full md:w-2/3 mt-8">
      <div className="bg-white/80 dark:bg-gray-900/90 rounded-3xl shadow-xl p-8 border border-gray-200 dark:border-gray-700 backdrop-blur-lg">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-lime-600 to-violet-500 mb-6 text-center dark:bg-gradient-to-r dark:from-sky-400 dark:via-lime-400 dark:to-violet-300">
          Edit Your Post
        </h2>
        <textarea
          className="w-full border rounded-lg p-3 mb-3 resize-none focus:outline-none focus:ring focus:border-sky-400 dark:focus:border-violet-400 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          rows={3}
          placeholder={text ? text : "Write your post..."}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {img && (
          <img
            src={typeof img === "string" ? img : URL.createObjectURL(img)}
            className="w-full h-100 my-5 shadow-xl rounded-xl border border-lime-200 dark:border-violet-400"
            alt="Post preview"
          />
        )}
        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center">
            <label className="w-10 ms-5 flex flex-col items-center bg-white dark:bg-gray-900 text-sky-600 dark:text-violet-400 rounded-lg shadow-lg tracking-wide uppercase border border-sky-400 dark:border-violet-400 cursor-pointer hover:bg-sky-600 hover:text-white dark:hover:bg-violet-700 dark:hover:text-white transition-colors">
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
              className="bg-gradient-to-r from-sky-600 to-violet-500 dark:from-violet-700 dark:to-sky-400 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:scale-105 transition-transform"
              onClick={updatePost}
            >
              Update
            </button>
            <button
              className="bg-lime-300 dark:bg-gray-700 text-lime-700 dark:text-lime-300 px-6 py-2 rounded-full font-bold hover:bg-lime-400 dark:hover:bg-lime-800 transition-colors"
              onClick={() => {
                navigate(-1);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
