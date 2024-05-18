import { Adventure } from "./adventure.types";
import { Alphabet } from "./alphabet.types";
import { Assesment } from "./asesmen.types";
import { SilarClass } from "./class.tyoes";
import { Number } from "./number.types";

export type Student = {
    id: number;
    name: string;
    classCode: string;
    assesments: Assesment[];
    adventures: Adventure[];
    alphabets: Alphabet[];
    numbers: Number[];
    silarClass: SilarClass;
    _count?: {
        assesment: number;
        adventures: number;
        alphabets: number;
        numbers: number;
    };
};
