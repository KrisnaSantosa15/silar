import { Student } from "./student.types";
import { SilarClass } from "./class.tyoes";

export type Assesment = {
    id: number;
    type: GAME_TYPE;
    clarity: number;
    fluency: number;
    comprehension: number;
    studentId: number;
    classCode: string;
    createdAt: string;
    learned?: string;
    student: Student;
    silar_class: SilarClass;
};

export enum GAME_TYPE {
    ADVENTURE = "ADVENTURE",
    ALPHABET = "ALPHABET",
    NUMBER = "NUMBER",
}
