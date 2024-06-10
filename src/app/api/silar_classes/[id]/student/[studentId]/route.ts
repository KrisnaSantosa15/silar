import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
    try {
        // Extract classCode and studentId from params
        const [id] = params.id.split("/student/");
        const studentId = params.studentId;
        // Convert studentId to integer
        const studentIdInt = parseInt(studentId);

        // Calculate average scores using Prisma ORM
        const scores = await prisma.assesment.aggregate({
            _avg: {
                fluency: true,
                clarity: true,
                comprehension: true,
            },
            where: {
                studentId: studentIdInt,
            },
        });

        // Calculate the overall average score
        const avgFluency = scores._avg.fluency;
        const avgClarity = scores._avg.clarity;
        const avgComprehension = scores._avg.comprehension;
        const avgScore = (avgFluency + avgClarity + avgComprehension) / 3;

        // Find student by id and studentId
        const student = await prisma.student.findFirst({
            where: {
                id: studentIdInt,
                silar_class: {
                    classCode: id,
                },
            },
            include: {
                silar_class: true,
                alphabets: {
                    orderBy: {
                        alphabet: "asc",
                    },
                },
                numbers: {
                    orderBy: {
                        number: "asc",
                    },
                },
                adventures: true,
                assesment: true,
            },
        });

        if (!student) {
            return NextResponse.json(
                {
                    status: "error",
                    message:
                        "Student not found for the provided classCode and studentId",
                },
                { status: 200 }
            );
        }

        return NextResponse.json(
            {
                status: "success",
                scores: { avgFluency, avgClarity, avgComprehension, avgScore },
                student,
            },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            {
                status: "error",
                message: error.message || "Internal Server Error",
            },
            { status: 500 }
        );
    }
}

// import { NextResponse } from "next/server";
// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// export async function GET(req: any, { params }: any) {
//     try {
//         // Extract classCode and studentId from params
//         const [id] = params.id.split("/student/");
//         const studentId = params.studentId;
//         // Convert studentId to integer
//         const studentIdInt = parseInt(studentId);
//         // get avgScore by studentId in all assessments
//         const studentScore: any = await prisma.$queryRaw`
//             SELECT
//                 asm.classCode,
//                 AVG(asm.fluency) AS avgFluency,
//                 AVG(asm.clarity) AS avgClarity,
//                 AVG(asm.comprehension) AS avgComprehension,
//                 (AVG(asm.fluency) + AVG(asm.clarity) + AVG(asm.comprehension)) / 3 AS avgScore
//             FROM
//                 assesment asm
//             WHERE
//                 studentId = ${studentIdInt}
//         `;

//         const scores = studentScore[0];

//         // Find student by id and studentId
//         const student = await prisma.student.findFirst({
//             where: {
//                 id: studentIdInt,
//                 silar_class: {
//                     classCode: id,
//                 },
//             },
//             include: {
//                 silar_class: true,
//                 alphabets: {
//                     orderBy: {
//                         alphabet: "asc",
//                     },
//                 },
//                 numbers: {
//                     orderBy: {
//                         number: "asc",
//                     },
//                 },
//                 adventures: true,
//                 assesment: true,
//             },
//         });

//         // if (!student) {
//         //     return NextResponse.json(
//         //         {
//         //             status: "error",
//         //             message:
//         //                 "Student not found for the provided classCode and studentId",
//         //         },
//         //         { status: 200 }
//         //     );
//         // }

//         return NextResponse.json(
//             { status: "success", scores, student },
//             { status: 200 }
//         );
//     } catch (error: any) {
//         return NextResponse.json(
//             {
//                 status: "error",
//                 message: error.message || "Internal Server Error",
//             },
//             { status: 500 }
//         );
//     }
// }
