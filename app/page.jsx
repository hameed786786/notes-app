import NotesClient from "@/components/NotesClient";
import connectDB from "@/lib/db";
import note from "@/models/note";
import Note from "@/models/note";

export async function getNotes() {
  await connectDB();
  const notes = await Note.find({}).sort({ createdAt: -1 });
  return notes.map((note) => ({
    ...note._doc,
    _id: note._id.toString()
  }));
}

export default async function Home() {
  const notes = await getNotes();
  return (
    <div className="container  p-4 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-white">Notes App</h1>
      <NotesClient initialNotes={notes} />
    </div>
  );
}