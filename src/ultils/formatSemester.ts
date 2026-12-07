export const formatSemester = (semester: string) => {
  if (semester === "All semesters") return "All semesters"

  const [year, season] = semester.split("-")

  return `${year} ${season === "1" ? "Spring" : "Autumn"}`
}
