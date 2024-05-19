import { Student } from "./student.types";

export type Number = {
    id: number;
    number: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
    duration: number;
    studentId: number;
    createdAt: string;
    student?: Student;
};
