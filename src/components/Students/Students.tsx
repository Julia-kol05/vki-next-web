"use client";

import styles from "./Students.module.scss";
import StudentInterface from "@/types/StudentInterface";
import useStudents from "@/hooks/useStudents";
import StudentItem from "./StudentItem/StudentItem";
import { AddStudentForm } from "./AddStudentForm/AddStudentForm";
import { v4 as uuidv4 } from "uuid";
import useGroups from "@/hooks/useGroups";

const Students = (): React.ReactElement => {
  const { students, deleteStudentMutate, createStudentMutate } = useStudents();

  const { groups } = useGroups();

  /**
   * Удаление студента - обработчик события нажатия "удалить"
   * @param studentId Ид студента
   */
  const onDeleteHandler = (studentId: number): void => {
    if (confirm("Удалить студента?")) {
      console.log("onDeleteHandler", studentId);
      debugger;

      deleteStudentMutate(studentId);
    }
  };

  /**
   * Добавления студента - обработчик события нажатия "добавить"
   * @param studentFormField Форма студента
   */
  // const onAddHandler = (studentFormField: FormFields): void => {
  //   console.log("Добавление студента", studentFormField);
  //   debugger;

  //   createStudentMutate({
  //     id: -1,
  //     ...studentFormField,
  //     uuid: uuidv4(),
  //   });
  // };

  return (
    <div className={styles.Students}>
      <AddStudentForm createStudentMutate={createStudentMutate} />

      {students.map((student: StudentInterface) => (
        <StudentItem
          key={student.id || student.uuid}
          student={student}
          onDelete={onDeleteHandler}
        />
      ))}
    </div>
  );
};

export default Students;
