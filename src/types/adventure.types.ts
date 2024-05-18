import { Student } from "./student.types";

export type Adventure = {
    id: number;
    duration: number;
    studentId: number;
    createdAt: string;
    student?: Student;
};
