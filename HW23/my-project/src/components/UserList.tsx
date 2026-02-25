import { useUsers } from "../hooks/useUsers";

const UserList = () => {
  const { data, isLoading, isError, refetch } = useUsers();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-10">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500">Loading users...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-center space-y-3">
        <p className="font-semibold">Something went wrong 🚨</p>
        <p className="text-sm text-red-500">
          We couldn’t fetch the users. Please try again.
        </p>
        <button
          onClick={() => refetch()}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {data?.map((user) => (
        <li
          key={user.id}
          className="flex justify-between items-center bg-gray-50 px-4 py-3 rounded-lg shadow-sm hover:shadow-md transition"
        >
          <div>
            <p className="font-medium text-gray-800">{user.name}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default UserList;
