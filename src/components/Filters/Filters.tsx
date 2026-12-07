import { ROLES, SEMESTERS } from "../../types/types"
import type { RoleFilter, SemesterFilter } from "../../types/types"
import { formatSemester } from "../../ultils/formatSemester"
import SearchBar from "./SearchBar/SearchBar"

type FiltersProps = {
  role: RoleFilter
  onRoleChange: (role: RoleFilter) => void
  semester: SemesterFilter
  onSemesterChange: (semester: SemesterFilter) => void
  search: string
  onSearchChange: (search: string) => void
}

export default function Filters({ role, onRoleChange, semester, onSemesterChange, search, onSearchChange }: FiltersProps) {
  return (
    <section className="py-6">
      <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-2 gap-3 mb-6 md:grid-cols-3">
        <label htmlFor="role" className="sr-only">
          Role
        </label>
        <select
          disabled={search !== ""}
          id="role"
          value={search !== "" ? "All roles" : role}
          onChange={(e) => onRoleChange(e.target.value as RoleFilter)}
          className={`text-base md:text-lg w-full min-w-0 border-2 rounded-none appearance-none bg-dark px-3 py-3 focus:border-hulen-yellow focus:outline-none ${search === "" ? "border-white/50 text-white" : "border-white/10 text-white/30"}`}
        >
          <option value="All roles">{search !== "" ? "..." : "All roles"}</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <label htmlFor="semester" className="sr-only">
          Semester
        </label>
        <select
          disabled={search !== ""}
          id="semester"
          value={search !== "" ? "All semesters" : semester}
          onChange={(e) => onSemesterChange(e.target.value as SemesterFilter)}
          className={`text-base md:text-lg w-full min-w-0 border-2 rounded-none appearance-none bg-dark px-3 py-3 focus:border-hulen-yellow focus:outline-none ${search === "" ? "border-white/50 text-white" : "border-white/10 text-white/30"}`}
        >
          <option value="All semesters">{search !== "" ? "..." : "All semesters"}</option>
          {SEMESTERS.map((s) => (
            <option key={s} value={s}>
              {formatSemester(s)}
            </option>
          ))}
        </select>
        <SearchBar search={search} setSearch={onSearchChange} />
      </form>
    </section>
  )
}
