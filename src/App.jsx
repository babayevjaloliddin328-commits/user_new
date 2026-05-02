import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "./features/user/UserSlice";

const App = () => {
  const { data, isLoading, isError } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUser());
  }, [dispatch]);

  if (isLoading) {
    return (
      <h1 className="m-5 rounded bg-blue-200 p-4 text-2xl font-bold text-blue-900">
        Loading...
      </h1>
    );
  }

  if (isError) {
    return (
      <h1 className="m-5 rounded bg-red-200 p-4 text-2xl font-bold text-red-900">
        {isError}
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="mb-5 text-center text-3xl font-bold text-gray-800">
        Users List
      </h1>

      {data?.map((user) => (
        <div
          key={user.id}
          className="mb-4 rounded border-2 border-gray-400 bg-white p-4 shadow"
        >
          <h2 className="text-xl font-bold text-blue-700">{user.name}</h2>
          <p className="mt-2 text-gray-700">Email: {user.email}</p>
          <p className="text-gray-700"  >Phone: {user.phone}</p>
        </div>
      ))}
    </div>
  );
};

export default App;
