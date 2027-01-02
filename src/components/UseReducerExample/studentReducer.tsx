import type { Student } from "@/types/student";

type StudentAction =
  | { type: "LOAD_STUDENTS"; payload: Student[] }
  | { type: "ADD_STUDENT"; payload: Student }
  | { type: "UPDATE_STUDENT"; payload: Student }
  | { type: "DELETE_STUDENT"; payload: number };

export default function StudentReducer(studentState: Student[], action: StudentAction): Student[] {
  switch (action.type) {
    case "LOAD_STUDENTS":
      return action.payload;

    case "ADD_STUDENT":
      return [action.payload, ...studentState];

    case "DELETE_STUDENT":
      return studentState.filter((student) => student.studentId !== action.payload);

    case "UPDATE_STUDENT":
      return studentState.map((student) => (student.studentId === action.payload.studentId ? action.payload : student));

    default:
      return studentState;
  }
}
