import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/sync-user";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
    const { userId } = await auth();

    if (!userId) {
      return new Response("Unauthorized", { status: 401 });
    }
  
    const user = await prisma.user.findUnique({
      where: { clerkUserId: userId }, // make sure this field exists in your schema
    });
  
    if (!user) {
      return new Response("User not found", { status: 404 });
    }
  
    return NextResponse.json({ role : user.role});  

//   try {
//     const dbUser = await syncCurrentUser();

//     const role = dbUser?.role;

//     return NextResponse.json({role : role});
//   } catch (error) {
//     console.error("Error fetching posts: ", error);
//     return NextResponse.json(
//       {
//         error: "Internal server error",
//       },
//       { status: 500 }
//     );
//   }
}
