"use client";
import { useState } from "react";
import ForumPost from "@/components/forumpost";
import ForumForm from "@/components/forumform";

interface Post {
  title: string;
  content: string;
  author: string;
  date: string;
}

export default function ForumPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  const addPost = (title: string, content: string) => {
    const newPost: Post = {
      title,
      content,
      author: "Usuário", // futuramente usar login
      date: new Date().toLocaleDateString(),
    };
    setPosts([newPost, ...posts]);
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

        {posts.length === 0 && (
          <p className="text-white/80 text-center">Nenhuma postagem ainda.</p>
        )}

        {posts.map((post, idx) => (
          <ForumPost
            key={idx}
            title={post.title}
            content={post.content}
            author={post.author}
            date={post.date}
          />
        ))}
      </div>
    </div>
  );
}
