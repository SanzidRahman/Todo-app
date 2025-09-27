"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zSchema } from "@/lib/zSchema";
import { useRouter } from "next/navigation";

const UpdateTodo = (todo) => {
  const route = useRouter();
  const { _id, title, description } = todo.todo;
  const formSchema = zSchema.pick({
    title: true,
    description: true,
  });

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: title,
      description: description,
    },
  });

  const handleTodo = async (values) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/edit-todo/${_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        }
      );
      if (!response.ok) {
        throw new Error("Edit todo fetching problem");
      }
      const data = await response.json();
      form.reset({ title: "", description: "" });
      if (response.ok) {
        route.push("/");
      }
    } catch (error) {
      console.error(error.message);
    }
  };
  return (
    <div className="h-60 w-full">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleTodo)}
          className="flex flex-col gap-y-2 pt-6"
        >
          <div>
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input type="text" placeholder="Title" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          <div>
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input type="text" placeholder="Description" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          <Button type="submit">Submit</Button>
        </form>
      </Form>
    </div>
  );
};

export default UpdateTodo;
