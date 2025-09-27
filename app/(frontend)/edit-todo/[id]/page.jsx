import CommonLayout from "@/components/application/CommonLayout";
import UpdateTodo from "@/components/application/UpdateTodo";
import React, { use } from "react";

const getTodoById = async (id) => {
  const res = await fetch(`http://localhost:3000/api/edit-todo/${id}`, {
    cache: "no-store",
  });
  return res.json();
};

const EditTodoPage = async ({ params }) => {
  const { id } = await params;
  const todoData = await getTodoById(id);
  const todo = todoData.todo;

  return (
    <CommonLayout>
      <UpdateTodo todo={todo} />
    </CommonLayout>
  );
};

export default EditTodoPage;
