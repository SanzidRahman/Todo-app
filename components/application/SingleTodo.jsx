"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const SingleTodo = ({ todo }) => {
  const route = useRouter();

  const handleDelete = async (values) => {
    try {
      const response = await fetch("http://localhost:3000/api/add-todo", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        throw new Error("Add todo fetching problem");
      }
      const data = await response.json();
      if (response.ok) {
        route.refresh();
      }
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="  ">
      <div className="border p-4 mb-2">
        <div className="flex justify-between items-center ">
          <div>
            <h3 className="font-bold">{todo.title}</h3>
            <p>{todo.description}</p>
          </div>
          <div>
            <Link
              href={`/edit-todo/${todo._id}`}
              className="text-blue-500 mt-2 cursor-pointer"
            >
              Edit
            </Link>
            <button
              className="cursor-pointer p-4 text-red-700"
              onClick={() => handleDelete(todo)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleTodo;
