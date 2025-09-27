import ConnectionDB from "@/lib/dbConfig";
import Todo from "@/models/todoSchema";
import { NextResponse } from "next/server";

export const POST = async (req) => {
  try {
    await ConnectionDB();
    const payload = await req.json();
    const { title, description } = payload;
    const todo = new Todo({
      title,
      description,
    });
    await todo.save();
    return NextResponse.json({
      message: "Todo Add Successfull",
      status: 200,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Todo Adding failed",
      status: 400,
    });
  }
};

export const GET = async () => {
  try {
    await ConnectionDB();
    const allTodo = await Todo.find();
    return NextResponse.json({
      message: "Getting todo successfull",
      status: 200,
      allTodo,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Getting todo failed",
      status: 400,
    });
  }
};

export const DELETE = async (req) => {
  try {
    await ConnectionDB();
    const payload = await req.json();
    const { _id } = payload;
    const deletedTodo = await Todo.findByIdAndDelete(_id);
    return NextResponse.json({
      message: "Todo Deleted Successfully",
      status: 200,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Todo Delete Failed",
      status: 400,
    });
  }
};
