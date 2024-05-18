import { Student } from "./student.types";

export type Alphabet = {
    id: number;
    alphabet: string;
    duration: number;
    studentId: number;
    createdAt: string;
    student?: Student;
};
