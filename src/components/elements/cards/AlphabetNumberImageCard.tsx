import Image from "next/image";

type AlphabetNumberImageCardRule = {
    letter:
        | "A"
        | "B"
        | "C"
        | "D"
        | "E"
        | "F"
        | "G"
        | "H"
        | "I"
        | "J"
        | "K"
        | "L"
        | "M"
        | "N"
        | "O"
        | "P"
        | "Q"
        | "R"
        | "S"
        | "T"
        | "U"
        | "V"
        | "W"
        | "X"
        | "Y"
        | "Z"
        | "1"
        | "2"
        | "3"
        | "4"
        | "5"
        | "6"
        | "7"
        | "8"
        | "9"
        | "10";
};

const AlphabetNumberImageCard = ({ letter }: AlphabetNumberImageCardRule) => {
    return (
        <div className="rounded-lg border border-gray-300 overflow-hidden">
            <Image
                src={`/static/images/bisindo/${letter}.png`}
                alt={"Huruf " + letter}
                width={100}
                height={100}
                className="!h-fit !w-full block object-cover bg-center"
            />
        </div>
    );
};

export default AlphabetNumberImageCard;
