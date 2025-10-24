"use client";
import { useState, useEffect } from "react";
import ForumPost from "@/components/forumpost";
import ForumForm from "@/components/forumform";

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export default function ForumPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch("/api/forum");
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const addPost = async (title: string, content: string) => {
    try {
      const response = await fetch("/api/forum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      if (response.ok) {
        fetchPosts(); // Refresh posts
      }
    } catch (error) {
      console.error("Failed to add post:", error);
    }
  };

  const updatePost = async (id: number, title: string, content: string) => {
    try {
      const response = await fetch(`/api/forum/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      if (response.ok) {
        fetchPosts(); // Refresh posts
      }
    } catch (error) {
      console.error("Failed to update post:", error);
    }
  };

  const deletePost = async (id: number) => {
    try {
      const response = await fetch(`/api/forum/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        fetchPosts(); // Refresh posts
      }
    } catch (error) {
      console.error("Failed to delete post:", error);
    }
  };

  return (
    <div className="relative min-h-screen p-6">
      {/* Fundo do oceano */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/imagens/lixo.jpg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-black/30"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-6 drop-shadow-lg text-center">
          Fórum EcoMarine
        </h1>

        <ForumForm onSubmit={addPost} />

        {loading ? (
          <p className="text-white/80 text-center">Carregando posts...</p>
        ) : posts.length === 0 ? (
          <p className="text-white/80 text-center">Nenhuma postagem ainda.</p>
        ) : (
          posts.map((post) => (
            <ForumPost
              key={post.id}
              id={post.id}
              title={post.title}
              content={post.content}
              author={post.author}
              date={new Date(post.createdAt).toLocaleDateString()}
              onUpdate={updatePost}
              onDelete={deletePost}
            />
          ))
        )}
      </div>
    </div>
  );
}
