import { CURRENT_SEMESTER, type MemberRow } from "../../types/types"
import { formatSemester } from "../../ultils/formatSemester"
import { Check, FileText, Skull } from "lucide-react"

type TableProps = {
  rows: MemberRow[]
}

export default function Table({ rows }: TableProps) {
  if (rows.length === 0)
    return (
      <div className="">
        <hr className="border-t-3 border-deep-yellow/30"></hr>
        <Skull size={80} strokeWidth={1} className="text-deep-yellow mx-auto mt-14 md:mt-36" />
        <p className="text-deep-yellow mt-6 text-center font-bold text-xl">Nothing here!</p>
      </div>
    )

  const sortedRows = [...rows].sort(
    (a, b) =>
      b.role.semester.localeCompare(a.role.semester) ||
      a.role.roleName.localeCompare(b.role.roleName, "nb") ||
      a.member.name.localeCompare(b.member.name, "nb")
  )

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-300 text-left">
        <thead>
          <tr className="text-left border-t-3 border-deep-yellow/30">
            <th className="pl-3 pr-5 pt-3 pb-3 whitespace-nowrap">Role</th>
            <th className="pl-3 pr-5 pt-3 pb-3 whitespace-nowrap">Semester</th>
            <th className="pl-3 pr-5 pt-3 pb-3 whitespace-nowrap">Name</th>
            <th className="pl-3 pr-5 pt-3 pb-3 whitespace-nowrap">Email</th>
            <th className="pl-3 pr-5 pt-3 pb-3 whitespace-nowrap">Phone</th>
            <th className="pl-3 pr-5 pt-3 pb-3 whitespace-nowrap">Team leader</th>
            <th className="pl-3 pr-5 pt-3 pb-3 whitespace-nowrap">Status</th>
            <th className="pl-3 pr-5 pt-3 pb-3 whitespace-nowrap">Contract</th>
            <th className="pl-3 pr-5 pt-3 pb-3 whitespace-nowrap">Points</th>
            <th className="pl-3 pr-5 pt-3 pb-3 whitespace-nowrap">Dugnad</th>
          </tr>
        </thead>
        <tbody>
          {sortedRows.map(({ member: m, role: r }) => (
            <tr key={`${m.id}-${r.semester}-${r.roleName}`} className="border-b border-white/5 hover:bg-white/5">
              <td className="py-4 md:py-2 pl-3 pr-5 whitespace-nowrap">{r.roleName}</td>
              <td className="pl-3 pr-5 whitespace-nowrap">{formatSemester(r.semester)}</td>
              <td
                className={`pl-3 pr-5 whitespace-nowrap transition-transform duration-200 hover:underline underline-offset-3 cursor-pointer ${r.isTeamLeader ? "text-deep-yellow font-medium" : ""}`}
              >
                {m.name}
              </td>
              <td className="pl-3 pr-5 whitespace-nowrap">{m.email}</td>
              <td className="pl-3 pr-5 whitespace-nowrap">{m.phone}</td>
              <td className="pl-3 pr-5 whitespace-nowrap text-deep-yellow">
                {r.isTeamLeader && <Check size={20} className="text-deep-yellow" strokeWidth={1} />}
              </td>
              <td className="pl-3 pr-5 whitespace-nowrap">
                {r.semester === CURRENT_SEMESTER && r.endedOn === null ? "Active" : "Inactive"}
              </td>
              <td className="pl-3 pr-5 whitespace-nowrap">
                <a href="/sample-contract-models/contract-sample.pdf" target="_blank">
                  <FileText
                    size={18}
                    strokeWidth={1}
                    className={`${r.semester === CURRENT_SEMESTER && r.endedOn === null ? "text-white hover:text-deep-yellow" : "text-white/50 hover:text-deep-yellow"}`}
                  />
                </a>
              </td>
              <td className="pl-3 pr-5 whitespace-nowrap">{m.points}</td>
              <td className="pl-3 pr-5 whitespace-nowrap">{m.dugnads.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
