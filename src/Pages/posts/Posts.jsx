import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import axios from "axios";

import PostCard from "../../components/postcard/PostCard";

import Loader from "../../components/loader/Loader";
import AddEditPost from "../../components/addEditPost/AddEditPost";

import toast from "react-hot-toast";

export default function Posts() {
  const { userToken } = useContext(AuthContext);
  const [allPosts, setAllPosts] = useState([]);

  function getAllPosts() {
    axios
      .get("https://linked-posts.routemisr.com/posts?limit=50", {
        headers: {
          token: userToken,
        },
      })
      .then((response) => {
        if (response.data.message === "success") {
          setAllPosts(response.data.posts);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getAllPosts();
  }, []);

  if (!allPosts.length) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-700 to-blue-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 transition-colors duration-300">
      <div className="container mx-auto py-10">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 mb-8 text-center">
          All Posts
        </h1>
        <div className="flex flex-col gap-8">
          {allPosts.length ? (
            allPosts.map((post) => <PostCard key={post._id} post={{...post, image: post.image}} />)
          ) : (
            <div className="text-center text-gray-400 dark:text-gray-300 text-lg">
              No posts found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
