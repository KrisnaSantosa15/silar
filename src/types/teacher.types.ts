import { Assesment } from "./asesmen.types";
import { SilarClass } from "./class.tyoes";
import { User } from "./user.types";

export type Teacher = {
    id: number;
    name: string;
    userId: number;
    createdAt: string;
    updatedAt?: string;
    user: User;
    assesments: Assesment[];
    silarClasses: SilarClass[];
};
