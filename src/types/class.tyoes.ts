import { Student } from "./student.types";
import { Teacher } from "./teacher.types";

export type SilarClass = {
    classCode: string;
    name: string;
    teacherId: number;
    bgColor?: string;
    createdAt: string;
    updatedAt?: string;
    student: Student[];
    teacher: Teacher;
};
