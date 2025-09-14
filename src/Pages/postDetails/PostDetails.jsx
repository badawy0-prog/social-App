import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import axios from "axios";
import PostCard from "../../components/postcard/PostCard";
import Loader from "../../components/loader/Loader";
import { div } from "framer-motion/client";

export default function PostDetails() {
  const { userToken } = useContext(AuthContext);
  const [postDetails, setPostDetails] = useState(null);

  const { id } = useParams();
  // console.log(id);

  function getPostDetails() {
    axios
      .get("https://linked-posts.routemisr.com/posts/" + id, {
        headers: {
          token: userToken,
        },
      })
      .then((response) => {
        if (response.data.message === "success") {
          setPostDetails(response.data.post);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }
  console.log(postDetails);
  

  useEffect(() => {
    getPostDetails();
  }, []);

  return (<>
  <title>details</title>
    <div>{postDetails ? <PostCard post={postDetails} from='details' /> : <Loader />}</div>

  </>
  );
}
