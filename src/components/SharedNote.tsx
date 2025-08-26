import { useEffect, useState } from "react";
import { useParams } from "react-router";
import * as noteApi from "../api/notes";

const SharedNote = () => {
  const { token } = useParams();
  const [note, setNote] = useState<{
    title: string;
    content: string;
    editAccess: boolean;
  } | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    noteApi
      .fetchSharedNote(token)
      .then(setNote)
      .catch((err) => setError(err.message));
  }, [token]);

  const handleChange = (field: "title" | "content", value: string) => {
    if (!note) return;
    setNote({ ...note, [field]: value });
  };

  const handleSave = async () => {
    if (!note || !token) return;
    setLoading(true);
    setError("");
    try {
      await noteApi.updateNote(token, note.title, note.content);
      alert("Note updated successfully!");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message || "Failed to save note");
    } finally {
      setLoading(false);
    }
  };

  if (error) return <p className="text-red-500">{error}</p>;
  if (!note) return <p>Loading...</p>;

  return (
    <div className="w-full max-w-lg mx-auto p-4 border rounded space-y-4">
      {note.editAccess ? (
        <>
          <input
            type="text"
            value={note.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="w-full p-2 border rounded"
          />
          <textarea
            value={note.content}
            onChange={(e) => handleChange("content", e.target.value)}
            className="w-full p-2 border rounded h-40"
          />
          <button
            onClick={handleSave}
            disabled={loading}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Note"}
          </button>
        </>
      ) : (
        <>
          <h2 className="text-xl font-bold">{note.title}</h2>
          <p>{note.content}</p>
          <p className="text-gray-500 mt-2">Read-only note</p>
        </>
      )}
    </div>
  );
};

export default SharedNote;
