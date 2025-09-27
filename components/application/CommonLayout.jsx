import { twMerge } from "tailwind-merge"

const CommonLayout = ({className , children }) => {
  return (
   <div className={twMerge("max-w-[780px] mx-auto px-4 bg-gray-100", className)}>
      {children}
    </div>

  )
}

export default CommonLayout