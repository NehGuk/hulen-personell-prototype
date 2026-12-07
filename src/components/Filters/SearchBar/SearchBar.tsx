import { useState } from "react"
type SearchBarProps = {
  search: string
  setSearch: (search: string) => void
}

export default function SearchBar({ search, setSearch }: SearchBarProps) {
  const [isInFocus, setIsInFocus] = useState(false)

  return (
    <>
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onFocus={() => setIsInFocus(true)}
        onBlur={() => setIsInFocus(false)}
        placeholder="Search by name, role, year, status..."
        className="text-base md:text-lg col-span-2 w-full min-w-0 border-2 border-white/50 bg-dark px-3 py-3 text-white focus:border-hulen-yellow focus:outline-none md:col-span-1"
      ></input>

      <div id="search-hint" className={`${!isInFocus && "invisible"} col-span-2 md:col-span-1 md:col-start-3 text-white/50 text-md`}>
        Type <span className="text-hulen-yellow/70 bg-white/5 px-2 rounded">!tl</span> for current team leaders,{" "}
        <span className="text-hulen-yellow/70 bg-white/5 px-2 rounded">!sa</span> for status active or{" "}
        <span className="text-hulen-yellow/70 bg-white/5 px-2 rounded">!si</span> for status inactive.
      </div>
    </>
  )
}
