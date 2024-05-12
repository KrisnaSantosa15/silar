export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    const users = [
        {
            id: "1",
            name: "Nama User 1",
            age: 18,
        },
        {
            id: "2",
            name: "Nama User 2",
            age: 21,
        },
        {
            id: "3",
            name: "Nama User 3",
            age: 13,
        },
    ];

    const user = users.find((user) => user.id === params.id);
    if (!user) {
        return Response.json({
            error: "User not found",
        });
    }

    return Response.json({ user });
}
