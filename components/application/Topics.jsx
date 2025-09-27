import SingleTodo from "./SingleTodo";

const getData = async () => {
  const data = await fetch("http://localhost:3000/api/add-todo");
  const results = await data.json();
  return results;
};

const Topics = async () => {
  const data = await getData();
  const { allTodo } = data;
  return (
    <div className="flex gap-y-4 flex-col py-4">
      {allTodo.map((singleTodo, index) => {
        return (
          <div key={index} className="border-b-2">
            <SingleTodo todo={singleTodo} />
          </div>
        );
      })}
    </div>
  );
};

export default Topics;
