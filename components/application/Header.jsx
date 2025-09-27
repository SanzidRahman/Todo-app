import Link from "next/link";

const Header = () => {
  return (
    <div className=" h-12 max-w-[780px] mx-auto  bg-teal-500 flex justify-between items-center px-4">
      <div>
        <Link href={"/"}>
          Mustafizur <span className="text-red-600">Rahman</span>
        </Link>
      </div>
      <div className="h-6 w-25 flex justify-center items-center py-4 bg-white/50">
        <Link href={"/add-todo"}>Add todo</Link>
      </div>
    </div>
  );
};

export default Header;
