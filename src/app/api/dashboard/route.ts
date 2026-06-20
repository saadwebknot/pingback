import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const businessId = session.user.id;

    // Get total missed calls
    const totalCalls = await prisma.callLog.count({
      where: { businessId },
    });

    // Get messages sent count
    const messagesSent = await prisma.callLog.count({
      where: {
        businessId,
        messageSent: true,
      },
    });

    // Get this week's count
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const thisWeek = await prisma.callLog.count({
      where: {
        businessId,
        callTime: {
          gte: oneWeekAgo,
        },
      },
    });

    // Get recent calls (last 20)
    const recentCalls = await prisma.callLog.findMany({
      where: { businessId },
      orderBy: { callTime: "desc" },
      take: 20,
      select: {
        id: true,
        callerNumber: true,
        callTime: true,
        callStatus: true,
        messageSent: true,
        messageStatus: true,
      },
    });

    return NextResponse.json({
      stats: {
        totalCalls,
        messagesSent,
        thisWeek,
      },
      recentCalls,
    });
  } catch (error) {
    console.error("Dashboard API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
