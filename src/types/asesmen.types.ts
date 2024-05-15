import { Student } from "./student.types";
import { Teacher } from "./teacher.types";

export type Assesment = {
    id: number;
    question: string;
    studentId: number;
    teacherId: number;
    createdAt: string;
    student: Student;
    teacher: Teacher;
};
