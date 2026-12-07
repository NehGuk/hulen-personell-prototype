import { useState, useEffect } from "react"
import Filters from "../Filters/Filters"
import Table from "../Table/Table"
import { getMembers } from "../../api/getMembers"
import { type Member, type MemberRow, type RoleFilter, type SemesterFilter, CURRENT_SEMESTER } from "../../types/types"
import AddVolunteerArea from "../AddVolunteerArea/AddVolunteerArea"

export default function DataArea() {
  const [members, setMembers] = useState<Member[]>([])
  const [role, setRole] = useState<RoleFilter>("All roles")
  const [semester, setSemester] = useState<SemesterFilter>(CURRENT_SEMESTER)
  const [search, setSearch] = useState("")

  useEffect(() => {
    getMembers().then(setMembers)
  }, [])

  const query = search.trim().toLowerCase()
  const isSearching = query !== ""

  const allRows: MemberRow[] = members.flatMap((member) => member.roles.map((r) => ({ member, role: r })))

  const rows = isSearching
    ? allRows.filter(
        ({ member, role: entry }) =>
          member.name.toLowerCase().includes(query) ||
          member.phone.toLowerCase().includes(query) ||
          member.email.toLowerCase().includes(query) ||
          entry.roleName.toLowerCase().includes(query) ||
          entry.semester.toLowerCase().includes(query) ||
          ((query === "!tl" || query === "team leader") &&
            entry.isTeamLeader &&
            entry.semester === CURRENT_SEMESTER &&
            entry.endedOn === null) ||
          ((query === "!sa" || query === "active") && entry.endedOn === null && entry.semester === CURRENT_SEMESTER) ||
          ((query === "!si" || query === "inactive") &&
            ((entry.endedOn !== null && entry.semester === CURRENT_SEMESTER) || entry.semester !== CURRENT_SEMESTER))
      )
    : allRows.filter(
        ({ role: entry }) =>
          (role === "All roles" || entry.roleName === role) && (semester === "All semesters" || entry.semester === semester)
      )

  return (
    <section className="p-3 md:p-6">
      <Filters
        role={role}
        onRoleChange={setRole}
        semester={semester}
        onSemesterChange={setSemester}
        search={search}
        onSearchChange={(value) => setSearch(value.trimStart())}
      />
      <AddVolunteerArea />

      <Table rows={rows} />
    </section>
  )
}
