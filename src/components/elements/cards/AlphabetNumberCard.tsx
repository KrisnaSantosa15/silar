import Image from "next/image";

type AlphabetCardRule = {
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
        | "Z";
};

const AlphabetCard = ({ letter }: AlphabetCardRule) => {
    return (
        <div>
            <input
                id={`${letter}-input`}
                type="checkbox"
                className="hidden peer"
                name={letter}
            />
            <label
                htmlFor={`${letter}-input`}
                className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
            >
                <Image
                    src={`/static/images/bisindo/${letter}.png`}
                    alt={"Huruf " + letter}
                    width={100}
                    height={100}
                    className="!h-fit !w-full block object-cover bg-center"
                />
                {/* <p className="text-center">{letter}</p> */}
            </label>
        </div>
    );
};

export default AlphabetCard;
