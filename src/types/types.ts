/* All types live here, except the Props types, which stay next to their component */

export const ROLES = [
  "Artistvert",
  "Bartender",
  "Booking",
  "Catering",
  "Design",
  "DJ",
  "Foto",
  "IT-utvikler",
  "Materialforvalter",
  "Plakat",
  "Redaksjon",
  "SoMe",
  "Stagecrew",
  "Vert",
  "Styret",
] as const

export const SEMESTERS = ["2026-2", "2026-1", "2025-2", "2025-1", "2024-2", "2024-1", "2023-2", "2023-1"] as const

export const CURRENT_SEMESTER = "2026-2"

export type RoleName = (typeof ROLES)[number]

export type Semester = (typeof SEMESTERS)[number]

export type Team = 1 | 2 | 3

export type RoleFilter = RoleName | "All roles"

export type SemesterFilter = Semester | "All semesters"

export type Role = {
  semester: Semester
  roleId: number
  roleName: RoleName
  isCallAttendant: boolean
  team: Team | null // only Bartender and DJ have teams
  isTeamLeader: boolean
  contractLink: string
  endedOn: string | null // ISO date (YYYY-MM-DD) if the person left mid-semester, otherwise null
}

export type NextOfKin = {
  name: string
  phone: string
}

export type ExtendedInfo = {
  dateOfBirth: string // ISO date, YYYY-MM-DD
  addressLine1: string
  addressLine2: string | null
  postalCode: string // string, not number: Norwegian codes can start with 0
  city: string
}

export type Member = {
  id: string // uuid
  name: string
  email: string
  phone: string
  nextOfKin: NextOfKin
  points: number
  extended: ExtendedInfo
  roles: Role[] // newest first
  dugnads: Semester[] // newest first
}

export type MemberRow = {
  member: Member
  role: Role
}
