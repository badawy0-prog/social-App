import React, { useEffect, useState, useContext } from "react";
import PostCard from "../../components/postcard/PostCard";
import img from "../../assets/images/Profile_avatar_placeholder_large.png";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import Loader from "../../components/loader/Loader";
import AddEditPost from "../../components/addEditPost/AddEditPost";
import toast from "react-hot-toast";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Input,
} from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z as zod } from "zod";

export default function Profile() {
  const { userToken, userData } = useContext(AuthContext) || {};
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userImage, setUserImage] = useState(null);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const schema = zod.object({
    password: zod
      .string("Password is required")
      .min(6, "Password must be at least 6 characters")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
      ),
    newPassword: zod
      .string("New Password is required")
      .min(6, "New Password must be at least 6 characters")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "New Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
      ),
  });

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      password: "Abdo2005?",
      newPassword: "",
    },
  });

  function handleUserPassword(values) {
    setPasswordLoading(true);
    axios
      .patch(
        "https://linked-posts.routemisr.com/users/change-password",
        values,
        {
          headers: {
            token: userToken,
          },
        }
      )
      .then((res) => {
        toast.success("Password changed successfully");
        onOpenChange(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Error changing password");
      })
      .finally(() => {
        setPasswordLoading(false);
      });
  }

  function updateUserImg(file) {
    const formData = new FormData();
    formData.append("photo", file);
    axios
      .put("https://linked-posts.routemisr.com/users/upload-photo", formData, {
        headers: {
          token: userToken,
        },
      })
      .then((res) => {
        toast.success("Profile picture updated successfully");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Error updating profile picture");
      });
  }

  function handleUserImage(e) {
    const file = e.target.files[0];
    setUserImage(file);
    if (file) updateUserImg(file);
  }

  function getUserPosts() {
    setLoading(true);
    axios
      .get(
        `https://linked-posts.routemisr.com/users/${userData?._id}/posts?limit=50`,
        {
          headers: {
            token: userToken,
          },
        }
      )
      .then((res) => {
        setPosts(res.data.posts);
        setLoading(false);
      })
      .catch(() => {
        setPosts([]);
        setLoading(false);
      });
  }

  useEffect(() => {
    if (userData) {
      getUserPosts();
    }
  }, [userData]);

  if (!userData) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-700 to-blue-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 transition-colors duration-300">
      <title>profile</title>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        {/* Profile Info */}
        <div className="md:w-1/3 w-full bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-xl p-8 flex flex-col items-center border border-gray-200 dark:border-gray-700 backdrop-blur-lg transition-colors duration-300">
          <div className="flex flex-col items-center gap-4 mb-8 w-full">
            <img
              src={userData?.photo || img}
              alt={userData?.name}
              className="w-24 h-24 rounded-full border-4 border-blue-200 shadow-lg object-cover"
            />
            <label
              htmlFor="profile-pic-upload"
              className="mt-2 bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-full px-4 py-2 shadow-lg cursor-pointer font-bold hover:scale-105 transition-transform"
            >
              Change Photo
              <input
                id="profile-pic-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleUserImage}
              />
            </label>
            <div className="flex flex-col items-center w-full">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 text-center">
                {userData?.name}
              </h2>
              <p className="text-lg text-gray-700 dark:text-gray-200 text-center">
                {userData?.email}
              </p>
            </div>
          </div>
          <Button
            onPress={onOpen}
            className="bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold px-6 py-2 rounded-full shadow-lg hover:scale-105 transition-transform mt-2"
          >
            Edit Profile
          </Button>
        </div>
        {/* Posts Section */}
        <div className="w-full md:w-2/3 flex flex-col gap-6">
          <AddEditPost getAllPosts={getUserPosts} />
          <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-2 text-center">
            My Posts
          </h3>
          {loading ? (
            <div className="flex justify-center items-center h-40">
              <span className="text-gray-400 dark:text-gray-300">Loading...</span>
            </div>
          ) : posts.length > 0 ? (
            posts.map((post) => (
              <PostCard key={post._id} post={{...post, image: post.image}} from="profile" getAllPosts={getUserPosts} />
            ))
          ) : (
            <div className="flex justify-center items-center h-40">
              <span className="text-gray-400 dark:text-gray-300">No posts yet.</span>
            </div>
          )}
        </div>
      </div>
      {/* Modal for editing profile */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400">
                Change Password
              </ModalHeader>
              <form onSubmit={handleSubmit(handleUserPassword)}>
                <ModalBody>
                  <Input
                    className="my-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    label="Current Password"
                    name="password"
                    type="password"
                    errorMessage={errors.password?.message}
                    isInvalid={Boolean(errors.password)}
                    variant="bordered"
                    {...register("password")}
                  />
                  <Input
                    className="my-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    label="New Password"
                    name="newPassword"
                    type="password"
                    errorMessage={errors.newPassword?.message}
                    isInvalid={Boolean(errors.newPassword)}
                    variant="bordered"
                    {...register("newPassword")}
                  />
                </ModalBody>
                <ModalFooter>
                  <Button
                    color="danger"
                    variant="light"
                    onPress={onClose}
                    className="font-bold"
                  >
                    Close
                  </Button>
                  <Button
                    color="primary"
                    type="submit"
                    variant="bordered"
                    isDisabled={passwordLoading}
                    isLoading={passwordLoading}
                    className="bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold shadow-lg hover:scale-105 transition-transform"
                  >
                    {passwordLoading ? "Loading..." : "Change"}
                  </Button>
                </ModalFooter>
              </form>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
