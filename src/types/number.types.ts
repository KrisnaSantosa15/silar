import { Student } from "./student.types";

export type Number = {
    id: number;
    number: number;
    duration: number;
    studentId: number;
    createdAt: string;
    student?: Student;
};
