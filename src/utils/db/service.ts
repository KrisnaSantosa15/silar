import { PrismaClient } from "@prisma/client";

//! PRISMANYA BELUM DIGENERATE MAKANYA BELUM BISA DIPAKE
// const prisma = new PrismaClient();
//! PRISMANYA BELUM DIGENERATE MAKANYA BELUM BISA DIPAKE

//? AUTH HERE
// export async function signIn(userData: { email: string }) {
//     const user = await prisma.user.findFirst({
//         where: {
//             email: userData.email,
//         },
//     });

//     return user || null;
// }

/**
 * Asynchronously signs in the user with Google authentication.
 *
 * @param {any} userData - user data for signing in
 * @param {any} callback - callback function to handle the result
 */
// export async function signInWithGoogle(userData: any, callback: any) {
//     const existingUser = await prisma.user.findFirst({
//         where: {
//             email: userData.email,
//         },
//     });

//     if (existingUser) {
//         userData.role = existingUser.role;

//         try {
//             await prisma.user.update({
//                 where: {
//                     id: existingUser.id,
//                 },
//                 data: {
//                     email: userData.email,
//                     name: userData.name,
//                     role: userData.role,
//                     photo: userData.image,
//                 },
//             });

//             callback({
//                 status: true,
//                 message: "Sign In with Google Success!",
//                 data: userData,
//             });
//         } catch (err) {
//             callback({ status: false, message: "Sign In with Google failed!" });
//         }
//     } else {
//         userData.role = "VOTER";

//         try {
//             await prisma.user.create({
//                 data: {
//                     email: userData.email,
//                     name: userData.name,
//                     role: userData.role,
//                     photo: userData.image,
//                 },
//             });

//             callback({
//                 status: true,
//                 message: "Sign In with Google Success!",
//                 data: userData,
//             });
//         } catch (err) {
//             callback({ status: false, message: "Sign In with Google failed!" });
//         }
//     }
// }

//? CAMPAIGNS HERE
export async function getUsers() {
    const users = [
        {
            id: "1",
            name: "Akwan Cakra Tajimalela",
        },
        {
            id: "2",
            name: "Jorgan Endrome",
        },
        {
            id: "3",
            name: "John Doe",
        },
        {
            id: "4",
            name: "Jane Doe",
        },
    ];

    return { users };
}
