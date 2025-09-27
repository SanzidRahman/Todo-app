import ConnectionDB from "@/lib/dbConfig";
import { NextResponse } from "next/server";
import Todo from "@/models/todoSchema";

export const PUT = async (req, { params }) => {
  try {
    await ConnectionDB();
    const payload = await req.json();
    const { id } = params;
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      {
        $set: {
          title: payload.title,
          description: payload.description,
        },
      },
      { new: true }
    );
    if (!updatedTodo) {
      return NextResponse.json({
        message: "Todo not found",
        status: 404,
      });
    }
    return NextResponse.json({
      message: "Todo has been edited",
      status: 200,
      todo: updatedTodo,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Todo has not been edited",
      status: 400,
      error: error.message,
    });
  }
};

export const GET = async (req, { params }) => {
  try {
    await ConnectionDB();
    const { id } = await params;
    console.log(id);
    const todo = await Todo.findById(id);

    return NextResponse.json({
      message: "GET method is allowed",
      status: 200,
      todo,
    });
  } catch (error) {
    return NextResponse.json({
      message: "GET method is not allowed",
      status: 405,
    });
  }
};
