import { useState } from "react"
import { CirclePlus } from "lucide-react"
export default function AddVolunteerArea() {
  const [isHovered, setIsHovered] = useState(false)
  return (
    <div className="flex flex-col w-max mx-auto mb-6 text-center" onMouseEnter={() => setIsHovered(true)}>
      <CirclePlus
        size={50}
        strokeWidth={1}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-full mx-auto text-deep-yellow hover:text-hulen-yellow hover:cursor-pointer transition-transform duration-200 ease-in-out hover:rotate-90"
      />
      <a className={`my-2 text-hulen-yellow ${!isHovered && "invisible"}`}>Add volunteers</a>
    </div>
  )
}
