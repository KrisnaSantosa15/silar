import Image from "next/image";

type AlphabetNumberCardRule = {
    letter?:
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
        | "Z";
    number?: "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10";
    type: "alphabet" | "number";
    onClick?: (newLetter: string) => void;
};

const AlphabetNumberCard = ({
    letter,
    number,
    type = "alphabet",
    onClick,
}: AlphabetNumberCardRule) => {
    const letterString = letter || "";
    const numberString = number || "";

    return (
        <div>
            <input
                id={`${
                    type === "alphabet" ? letterString : numberString
                }-input`}
                type="checkbox"
                className="hidden peer"
                name={type === "alphabet" ? letterString : numberString}
                onClick={() =>
                    onClick &&
                    onClick(type === "alphabet" ? letterString : numberString)
                }
            />
            <label
                htmlFor={`${
                    type === "alphabet" ? letterString : numberString
                }-input`}
                className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
            >
                <Image
                    src={`/static/images/bisindo/${
                        type === "alphabet" ? letterString : numberString
                    }.png`}
                    alt={
                        "Character " +
                        (type === "alphabet" ? letterString : numberString)
                    }
                    width={100}
                    height={100}
                    className="!h-fit !w-full block object-cover bg-center"
                />
            </label>
        </div>
    );
};

export default AlphabetNumberCard;
