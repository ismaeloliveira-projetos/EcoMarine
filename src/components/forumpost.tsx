"use client";
import { useState } from "react";

interface ForumPostProps {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  onUpdate: (id: number, title: string, content: string) => void;
  onDelete: (id: number) => void;
}

export default function ForumPost({
  id,
  title,
  content,
  author,
  date,
  onUpdate,
  onDelete,
}: ForumPostProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editContent, setEditContent] = useState(content);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await onUpdate(id, editTitle, editContent);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update post:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (confirm("Tem certeza que deseja deletar esta postagem?")) {
      setLoading(true);
      try {
        await onDelete(id);
      } catch (error) {
        console.error("Failed to delete post:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg mb-6">
      {isEditing ? (
        <div>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-black bg-white/90"
            disabled={loading}
          />
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-black bg-white/90"
            rows={5}
            disabled={loading}
          />
          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300 disabled:opacity-50"
            >
              {loading ? "Salvando..." : "Salvar"}
            </button>
            <button
              onClick={() => setIsEditing(false)}
              disabled={loading}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition duration-300 disabled:opacity-50"
            >
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <div>
          <h3 className="text-xl font-bold text-blue-800 mb-2">{title}</h3>
          <p className="text-gray-700 mb-4">{content}</p>
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>Por: {author}</span>
            <span>{date}</span>
          </div>
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Editar
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300 disabled:opacity-50"
            >
              {loading ? "Deletando..." : "Deletar"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
