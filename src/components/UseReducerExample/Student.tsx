import type { Student, StudentCreate } from "@/types/student";
import type { Department } from "@/types/department";
import { useEffect, useReducer, useRef, useState } from "react";
import StudentReducer from "./studentReducer";
import "./Student.css";
import apiURL from "@/config/api";

const initialState: Student[] = [];

export default function Student() {
  const [studentState, dispatch] = useReducer(StudentReducer, initialState);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [saveMessage, setSaveMessage] = useState<string>("");
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [isUpdating, setIsUpdating] = useState<Student | undefined>(undefined);

  const studentNameRef = useRef<HTMLInputElement>(null);
  const studentEmailRef = useRef<HTMLInputElement>(null);
  const studentAddressRef = useRef<HTMLInputElement>(null);
  const departmentRef = useRef<HTMLSelectElement>(null);

  function handleCreate() {
    setIsCreating(true);
    setSaveMessage("");
  }

  function handleCancel() {
    clearInputs();
    setIsCreating(false);
    setSaveMessage("");
    setIsUpdating(undefined);
  }

  async function handleSave() {
    try {
      const studentName = studentNameRef.current?.value.trim() ?? "";
      const studentEmail = studentEmailRef.current?.value.trim() ?? "";
      const studentAddress = studentAddressRef.current?.value.trim() ?? "";
      const departmentId = Number(departmentRef.current?.value.trim());

      if (isUpdating) {
        console.log(isUpdating);
        console.log("studentName", isUpdating?.studentName == studentName);
        console.log("studentEmail", isUpdating?.studentEmail == studentEmail);
        console.log("studentAddress", isUpdating?.studentAddress == studentAddress);
        console.log("departmentId", isUpdating?.departmentId == departmentId);

        if (
          isUpdating?.studentName === studentName &&
          isUpdating?.studentEmail === studentEmail &&
          isUpdating?.studentAddress === studentAddress &&
          isUpdating?.departmentId === departmentId
        ) {
          setSaveMessage(`No Change Made on Student Record`);
          return;
        }

        const updatedStudent: Student = {
          studentId: isUpdating.studentId,
          studentName,
          studentEmail,
          studentAddress,
          departmentId,
        };

        const response = await fetch(`${apiURL}/student/update`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedStudent),
        });

        const result = await response.json();
        if (!response.ok) {
          console.log("handleSave Status Code:", result.statusCode);
          console.log("handleSave Error Message:", result.errorMessage);
          return;
        }

        setSaveMessage(`Student Updated Successfully. Data: ${JSON.stringify(result.data)}`);

        dispatch({
          type: "UPDATE_STUDENT",
          payload: updatedStudent,
        });

        setIsUpdating(undefined);
      } else {
        const newStudent: StudentCreate = {
          studentName,
          studentEmail,
          studentAddress,
          departmentId,
        };

        const response = await fetch(`${apiURL}/student/create`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newStudent),
        });

        const result = await response.json();
        if (!response.ok) {
          console.log("handleSave Status Code:", result.statusCode);
          console.log("handleSave Error Message:", result.errorMessage);
          return;
        }

        setSaveMessage(`Data Added Successfully. Data: ${JSON.stringify(result.data)}`);

        dispatch({
          type: "ADD_STUDENT",
          payload: result.data,
        });
      }

      clearInputs();
      setIsCreating(false);
    } catch (error) {
      console.log("handleSave catch, Error occurred", error);
      return;
    }
  }

  async function handleUpdate(student: Student) {
    setIsCreating(true);
    if (studentNameRef.current) studentNameRef.current.value = student.studentName;
    if (studentEmailRef.current) studentEmailRef.current.value = student.studentEmail;
    if (studentAddressRef.current) studentAddressRef.current.value = student.studentAddress;
    if (departmentRef.current) departmentRef.current.value = String(student.departmentId);
    setIsUpdating(student);
  }

  async function handleDelete(student: Student) {
    try {
      const confirmed = window.confirm("Are you sure you want to delete this student?");

      if (!confirmed) {
        return;
      }

      const response = await fetch(`${apiURL}/student/delete/${student.studentId}`, {
        method: "DELETE",
      });

      const result = await response.json();
      if (!response.ok) {
        console.log("handleDelete Status Code:", result.statusCode);
        console.log("handleDelete Error Message:", result.errorMessage);
        return;
      }

      setSaveMessage(`Student [${student.studentId} - ${student.studentName}] successfully deleted.`);

      dispatch({
        type: "DELETE_STUDENT",
        payload: student.studentId,
      });
    } catch (error) {
      console.log("handleSave catch, Error occurred", error);
      return;
    }
  }

  function clearInputs() {
    if (studentNameRef.current) studentNameRef.current.value = "";
    if (studentEmailRef.current) studentEmailRef.current.value = "";
    if (studentAddressRef.current) studentAddressRef.current.value = "";
    if (departmentRef.current) departmentRef.current.value = "";
  }

  useEffect(() => {
    async function fetchAllStudents() {
      try {
        const response = await fetch(`${apiURL}/student/all`);

        if (!response.ok) {
          console.log("fetchAllStudents, Error occurred");
          return;
        }

        const result: { data: Student[] } = await response.json();

        dispatch({
          type: "LOAD_STUDENTS",
          payload: result.data,
        });
      } catch (error) {
        console.log("fetchAllStudents", error);
      }
    }

    async function fetchAllDepartments() {
      try {
        const response = await fetch(`${apiURL}/department/all`);

        if (!response.ok) {
          console.log("fetchAllDepartments, Error occurred");
          return;
        }

        const result: { data: Department[] } = await response.json();

        setDepartments(result.data);
      } catch (error) {
        console.log("fetchAllDepartments", error);
      }
    }

    fetchAllStudents();
    fetchAllDepartments();
  }, []);

  return (
    <div className="student-page">
      <h1 className="page-heading">Student Management</h1>

      {/* Student Form */}
      <section className="student-form-container">
        <h2>Student Details</h2>

        <form
          className="student-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }}
        >
          <div className="form-group">
            <label htmlFor="studentName">Name</label>
            <input
              type="text"
              ref={studentNameRef}
              name="studentName"
              placeholder="Enter student name"
              disabled={!isCreating}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="studentEmail">Email</label>
            <input
              type="email"
              ref={studentEmailRef}
              name="studentEmail"
              placeholder="Enter student email"
              disabled={!isCreating}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="studentAddress">Address</label>
            <input
              type="text"
              ref={studentAddressRef}
              name="studentAddress"
              placeholder="Enter student address"
              disabled={!isCreating}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="departmentId">Department</label>
            <select ref={departmentRef} name="departmentId" defaultValue="" disabled={!isCreating}>
              <option value="" disabled>
                Select Department
              </option>

              {departments.map((department) => (
                <option key={department.departmentId} value={department.departmentId}>
                  {department.departmentName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <span id="lblOutput">{saveMessage}</span>

            <button type="button" className="btn-edit-student" onClick={handleCreate} disabled={isCreating}>
              Create
            </button>

            <button type="submit" className="btn-save" disabled={!isCreating}>
              Save
            </button>

            <button type="button" className="btn-cancel" onClick={handleCancel} disabled={!isCreating}>
              Cancel
            </button>
          </div>
        </form>
      </section>

      {/* Student List */}
      <section className="student-list-container">
        <h2>Student List ({studentState.length})</h2>

        <div className="student-grid-wrapper">
          <div className="student-grid">
            {/* Grid Header */}
            <div className="student-grid-header">
              <div>ID</div>
              <div>Name</div>
              <div>Email</div>
              <div>Address</div>
              <div>Dept</div>
              <div>Actions</div>
            </div>

            {/* Grid Data */}
            {studentState.map((student) => (
              <div className="student-grid-row" key={student.studentId}>
                <div className="student-id">{student.studentId}</div>
                <div>{student.studentName}</div>
                <div className="student-email">{student.studentEmail}</div>
                <div className="student-address">{student.studentAddress}</div>
                <div>{student.departmentId}</div>

                <div className="grid-actions">
                  <button type="button" className="btn-edit-student" onClick={() => handleUpdate(student)}>
                    Edit
                  </button>

                  <button type="button" className="btn-delete-student" onClick={() => handleDelete(student)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {studentState.length === 0 && <div className="student-grid-empty">No students available</div>}
          </div>
        </div>
      </section>
    </div>
  );
}
