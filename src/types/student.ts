export interface Student {
  studentId: number;
  studentName: string;
  studentEmail: string;
  studentAddress: string;
  departmentId: number;
}

export interface StudentCreate {
  studentName: string;
  studentEmail: string;
  studentAddress: string;
  departmentId: number;
}
