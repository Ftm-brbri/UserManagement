import { useState } from "react";
import { useCreateUser } from "../hooks/useCreateUser";

const AddUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { mutate, isPending } = useCreateUser();

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    mutate({ name, email });
    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={submitHandler} className="space-y-4 mb-8">
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400"
      >
        {isPending ? "Adding..." : "Add User"}
      </button>
    </form>
  );
};

export default AddUser;
