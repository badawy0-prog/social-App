import React, { useContext, useState } from "react";
import { FaShare } from "react-icons/fa";
import { FaComment } from "react-icons/fa";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";

import img from "./../../assets/images/Profile_avatar_placeholder_large.png";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import toast from "react-hot-toast";
import { header } from "framer-motion/client";

export default function PostCard({ post, from, getAllPosts }) {
  const [noComments, setNoComments] = useState(2);
  const { userToken, userData } = useContext(AuthContext);
  const [commentText, setCommentText] = useState("");
  const [postcomments, setPostComments] = useState(
    Array.isArray(post.comments) ? post.comments : []
  );
  const [newComment, setNewComment] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  console.log(post);
  

  function deleteComment(id) {
    axios
      .delete(`https://linked-posts.routemisr.com/comments/${id}`, {
        headers: {
          token: userToken,
        },
      })
      .then((res) => {
        // console.log(res);
        toast.success("deleted correctly");
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
        setPostComments(post.comments);
      });
  }

  function editComment(commentId) {
    if (!newComment.trim()) return;
    axios
      .put(
        `https://linked-posts.routemisr.com/comments/${commentId}`,
        { content: newComment },
        { headers: { token: userToken } }
      )
      .then((res) => {
        toast.success("Comment updated successfully");
        setEditingCommentId(null);
        setNewComment("");
        setPostComments(res.data.comments);
        window.location.reload();

        getAllPosts && getAllPosts();
      })
      .catch((err) => {
        toast.error("Error updating comment");
      });
  }

  function addComment() {
    const respose = axios
      .post(
        "https://linked-posts.routemisr.com/comments",
        {
          post: post._id,
          content: commentText,
        },
        {
          headers: { token: userToken },
        }
      )
      .then((res) => {
        toast.success("Comment added successfully");
        setCommentText("");
        setPostComments(res.data.comments);
        // console.log(res);

        getAllPosts();
      })
      .catch((err) => {
        // console.log(err);
      });
  }

  function deletePost(id) {
    axios
      .delete(`https://linked-posts.routemisr.com/posts/${id}`, {
        headers: {
          token: userToken,
        },
      })
      .then((res) => {
        toast .success("Post deleted successfully");
        getAllPosts && getAllPosts();
        window.location.reload();
      })
      .catch((err) => {
        // console.log(err);
        toast.error("Error deleting post");
      });
  }

  // console.log(from);

  const navigate = useNavigate();
  return (
    <div className="max-w-xl mx-auto bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-xl p-6 mb-6 border border-gray-200 dark:border-gray-700 backdrop-blur-lg transition-all">
      {/* Header */}
      <div className="flex items-center mb-4">
        <img
          src={post.user?.photo}
          alt={post.user?.name}
          className="w-12 h-12 rounded-full mr-3 border-4 border-indigo-200 shadow"
        />
        <div>
          <h2 className="font-semibold text-gray-900 dark:text-gray-100 text-lg">
            {post.user?.name}
          </h2>
          <p className="font-bold text-xs text-indigo-500 dark:text-indigo-300">
            {post.createdAt.split("T")[0]}{" "}
          </p>
        </div>
        <div className="ms-auto">
          <Dropdown>
            <DropdownTrigger>
              <Button variant="light" className="p-1 rounded-full bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg hover:scale-105 transition-transform">
                <svg
                  width="20"
                  height="20"
                  fill="currentColor"
                  className="inline-block"
                >
                  <circle cx="10" cy="4" r="2" />
                  <circle cx="10" cy="10" r="2" />
                  <circle cx="10" cy="16" r="2" />
                </svg>
              </Button>
            </DropdownTrigger>
            {from === "profile" ? (
              <DropdownMenu aria-label="Example with disabled actions">
                <DropdownItem
                  key="edit"
                  onClick={() => {
                    navigate("/updatePost/" + post._id);
                  }}
                >
                  Edit post
                </DropdownItem>
                <DropdownItem
                  key="delete"
                  className="text-danger"
                  color="danger"
                  onClick={() => {
                    deletePost(post._id);
                  }}
                >
                  Delete post
                </DropdownItem>
              </DropdownMenu>
            ) : (
              <DropdownMenu
                aria-label="Example with disabled actions"
                disabledKeys={["edit", "delete"]}
              >
                <DropdownItem key="edit">Edit post</DropdownItem>
                <DropdownItem
                  key="delete"
                  className="text-danger"
                  color="danger"
                >
                  Delete file
                </DropdownItem>
              </DropdownMenu>
            )}
          </Dropdown>
        </div>
      </div>
      {/* Content */}
      <div className="mb-4">
        <p className="text-gray-800 dark:text-gray-200 text-base font-medium">
          {post.body}
        </p>
        {post.image && (
          <img
            src={post.image}
            alt={post.body}
            className="mt-3 rounded-lg w-full object-cover border-2  shadow-lg"
            onError={(e) => { e.target.src = img; }}
          />
        )}
      </div>

      {/* Likes and Comments */}
      <div className="post_details">
        <div className="flex justify-between">
          <div className="flex items-center">
            <FaComment className="text-indigo-500 dark:text-indigo-300 me-3" />
            <span className="font-bold text-indigo-600 dark:text-indigo-300">
              {postcomments?.length}
            </span>
          </div>
          <div className="flex items-center">
            <FaShare className="from-blue-700 to-blue-500 dark:text-blue-300 me-3" />{" "}
            <span className="font-bold from-blue-700 to-blue-500 dark:text-blue-300">
              share
            </span>
          </div>
        </div>
      </div>

      <div className="comments mt-4 space-y-3">
        {/* Add Comment UI */}
        <div className="flex items-center gap-2 mb-4">
          <img
            src={userData?.photo || img}
            alt="Your avatar"
            className="w-10 h-10 rounded-full object-cover border-4 border-indigo-200 shadow"
          />
          <input
            type="text"
            placeholder="Write a comment..."
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:border-indigo-400 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button
            className="bg-gradient-to-r from-blue-700 to-blue-500 text-white px-4 py-2 rounded-lg font-bold shadow-lg hover:scale-105 transition-transform"
            onClick={addComment}
          >
            Add
          </button>
        </div>
        {/* Existing comments */}
        {postcomments?.length ? (
          [...postcomments].slice(0, noComments).map((comment) => (
            <div
              key={comment._id}
              className="flex items-start gap-4 bg-white/90 dark:bg-gray-900/90 rounded-xl p-4 shadow border border-gray-200 dark:border-gray-700 hover:shadow-lg transition duration-200"
            >
              <img
                onError={(e) => {
                  e.target.src = img;
                }}
                src={comment.commentCreator.photo}
                alt={comment.commentCreator.name}
                className="w-12 h-12 rounded-full object-cover border-4 border-indigo-200 shadow"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-gray-900 dark:text-gray-100 text-base">
                      {comment.commentCreator.name}
                    </span>
                  </div>
                  <Dropdown>
                    <DropdownTrigger>
                      <Button variant="light" className="p-1 rounded-full bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg hover:scale-105 transition-transform">
                        <svg
                          width="20"
                          height="20"
                          fill="currentColor"
                          className="inline-block"
                        >
                          <circle cx="10" cy="4" r="2" />
                          <circle cx="10" cy="10" r="2" />
                          <circle cx="10" cy="16" r="2" />
                        </svg>
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu aria-label="Comment actions">
                      <DropdownItem
                        key="edit"
                        onClick={() => {
                          setEditingCommentId(comment._id);
                          setNewComment(comment.content);
                        }}
                      >
                        Edit comment
                      </DropdownItem>
                      <DropdownItem
                        key="delete"
                        className="text-danger"
                        color="danger"
                        onClick={() => {
                          deleteComment(comment._id);
                        }}
                      >
                        Delete comment
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
                {editingCommentId === comment._id ? (
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="text"
                      className="flex-1 border rounded-lg px-2 py-1 focus:outline-none focus:ring focus:border-indigo-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Edit your comment..."
                    />
                    <button
                      className="bg-emerald-600 text-white px-3 py-1 rounded-lg font-bold shadow-lg hover:bg-emerald-700 transition"
                      onClick={() => editComment(comment._id)}
                    >
                      Save
                    </button>
                    <button
                      className="bg-gray-400 text-white px-3 py-1 rounded-lg font-bold shadow-lg hover:bg-gray-500 transition"
                      onClick={() => { setEditingCommentId(null); setNewComment(""); }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <p className="text-gray-700 dark:text-gray-200 text-sm mt-2 px-2 py-1 bg-white dark:bg-gray-800 rounded-md border border-gray-100 dark:border-gray-700">
                    {comment.content}
                  </p>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-gray-400 dark:text-gray-300 text-sm">No comments</div>
        )}

        {from !== "details" ? (
          <div className="flex justify-center mt-2">
            <small
              onClick={() => {
                navigate("/details/" + post._id);
              }}
              className="text-gray-600 cursor-pointer "
            >
              {" "}
              see details....{" "}
            </small>
          </div>
        ) : (
          <div className="flex justify-center mt-2">
            <small
              onClick={() => {
                setNoComments(noComments + 4);
              }}
              className="text-gray-600 cursor-pointer "
            >
              {" "}
              see more comments{" "}
            </small>
          </div>
        )}
      </div>
    </div>
  );
}

//    <div className="post_header flex items-center gap-3">
//                   <img
//                     src={post.user?.photo}
//                     alt={post.user?.name}
//                     className="size-10 rounded-full"
//                   />
//                   <p>{post.user?.name}</p>
//                 </div>

//                 <div className="post_content ">
//                   <p>{post.body}</p>
//                   <img
//                     src={post.image}
//                     className="w-full h-80 object-cover"
//                     alt={post.body}
//                   />
//                 </div>

//                 <div className="post_details">
//                   <div className="flex justify-between">
//                     <div className="flex items-center">
//                       <FaComment className="text-gray-600" />{" "}
//                       <span>{post.comments?.length}</span>
//                     </div>
//                     <div className="flex items-center">
//                       <FaShare className="text-gray-600" /> <span>share</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="comments">
//                   {post.comments.length? post.comments.slice(0,2).map((comment)=>(
//                     <div key={comment._id}  className="flex ">
//                       <div>
//                         <img onError={(e)=>{e.target.src = img}} src={comment.commentCreator.photo} alt="" className="size-10 rounded-2xl me-2 mb-3" />
//                       </div>
//                       <div>
//                         <h6>{comment.commentCreator.name}</h6>

//                       <p>{comment.content}</p>
//                       </div>

//                     </div>

//                   )):"no comments"}
//                 </div>

//                 <div className="comments mt-4 space-y-3">
//                   {post.comments.length ? (
//                     post.comments.slice(0, 2).map((comment) => (
//                       <div
//                         key={comment._id}
//                         className="flex items-start bg-gray-100 rounded-xl p-3"
//                       >
//                         <img
//                           onError={(e) => {
//                             e.target.src = img;
//                           }}
//                           src={comment.commentCreator.photo}
//                           alt={comment.commentCreator.name}
//                           className="w-10 h-10 rounded-full mr-3 object-cover"
//                         />
//                         <div>
//                           <div className="flex items-center gap-2">
//                             <span className="font-semibold text-gray-800 text-sm">
//                               {comment.commentCreator.name}
//                             </span>
//                             {/* Optionally, add a timestamp here */}
//                           </div>
//                           <p className="text-gray-700 text-sm mt-1">
//                             {comment.content}
//                           </p>
//                         </div>
//                       </div>
//                     ))
//                   ) : (
//                     <div className="text-gray-400 text-sm">No comments</div>
//                   )}

//                   <div className="flex justify-center mt-2">
// <small className="text-gray-600"> see more comments </small>
//                   </div>
//              </div>
