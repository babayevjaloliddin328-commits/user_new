import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser, postUser } from "./features/user/UserSlice";

const App = () => {
  const { data, isLoading, isError } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");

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

  //handlAdd

  const handleAdd = () => {
    if (!title.trim()) {
      return;
    }

    const newUser = {
      title: title,
      userId: 1,
      completed: false,
    };

    dispatch(postUser(newUser));
    setTitle("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="mb-5 text-center text-3xl font-bold text-gray-800">
        Todos List
      </h1>

      <div>
        <input
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          value={title}
          type="text"
          placeholder="Write todo "
        />
        <button onClick={handleAdd}>+ Add post</button>
      </div>

      {data?.map((todo) => (
        <div
          key={todo.id}
          className="mb-4 rounded border-2 border-gray-400 bg-white p-4 shadow"
        >
          <h2 className="text-xl font-bold text-blue-700">{todo.title}</h2>
          <p className="mt-2 text-gray-700">
            Status: {todo.completed ? "Completed" : "Not completed"}
          </p>
        </div>
      ))}
    </div>
  );
};

export default App;
