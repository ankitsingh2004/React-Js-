import React, { useState, useEffect } from 'react';
import appwriteService from "../appwrite/config";
import { Container, PostCard } from '../components';
import { Query } from 'appwrite';

function AllPost() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    appwriteService.getPosts([Query.equal("status", "active")])
      .then((response) => {
        if (response && response.documents) {
          setPosts(response.documents);
        }
      })
      .catch(error => console.error("Error fetching posts:", error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="w-full py-8 text-center">
        <Container>Loading posts...</Container>
      </div>
    );
  }

  if (!posts.length) {
    return (
      <div className="w-full py-8 text-center">
        <Container>No posts found</Container>
      </div>
    );
  }

  return (
    <div className='w-full py-8'>
      <Container>
        <div className="flex flex-wrap -mx-2">
          {posts.map((post) => (
            <div key={post.$id} className="p-2 w-full sm:w-1/2 lg:w-1/4">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default AllPost;