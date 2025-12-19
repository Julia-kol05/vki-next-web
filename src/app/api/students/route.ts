import { studentService } from "@/services/StudentService";
import CreateStudentDto from "@/dto/CreateStudentDto";
import { type NextRequest } from 'next/server';

export async function GET(): Promise<Response> {
  const students = await studentService.getStudents();

  return new Response(JSON.stringify(students), {
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export async function POST(request: NextRequest): Promise<Response> {
  const dto: CreateStudentDto = await request.json();
  const student = await request.json();
  delete student["id"];
  const newStudent = await studentService.addStudent(student);

  console.log(newStudent);

  return new Response(JSON.stringify(student), {
    headers: {
      "Content-Type": "application/json",
    },
  });
}
