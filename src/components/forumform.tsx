"use client";
import { useState } from "react";

interface ForumFormProps {
  onSubmit: (title: string, content: string) => void;
}

export default function ForumForm({ onSubmit }: ForumFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    setLoading(true);
    try {
      await onSubmit(title, content);
      setTitle("");
      setContent("");
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2000); // mensagem de sucesso
    } catch (error) {
      console.error("Failed to submit post:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg max-w-3xl mx-auto mb-8"
    >
      <h2 className="text-2xl font-bold text-blue-800 mb-4 text-center">
        Participe do Fórum
      </h2>

      <input
        type="text"
        placeholder="Título da postagem"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-black placeholder-grey bg-white/90"
        disabled={loading}
      />

      <textarea
        placeholder="Escreva seu comentário..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-black placeholder-grey bg-white/90"
        rows={5}
        disabled={loading}
      />

      <button
        type="submit"
        disabled={loading || !title || !content}
        className="w-full bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Postando..." : "Postar"}
      </button>

      {submitted && (
        <p className="text-green-600 font-semibold mt-2 text-center">
          Postagem enviada com sucesso!
        </p>
      )}
    </form>
  );
}
