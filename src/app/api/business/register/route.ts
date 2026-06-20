import { NextRequest, NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/db";
import { Carrier } from "@prisma/client";

interface RegisterPayload {
  name: string;
  ownerName: string;
  email: string;
  password: string;
  phone: string;
  whatsappNumber: string;
  carrier: Carrier;
}

export async function POST(request: NextRequest) {
  try {
    const body: RegisterPayload = await request.json();

    const { name, ownerName, email, password, phone, whatsappNumber, carrier } =
      body;

    // Validate required fields
    if (
      !name ||
      !ownerName ||
      !email ||
      !password ||
      !phone ||
      !whatsappNumber ||
      !carrier
    ) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingBusiness = await prisma.business.findUnique({
      where: { email },
    });

    if (existingBusiness) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hash(password, 12);

    // Create business
    const business = await prisma.business.create({
      data: {
        name,
        ownerName,
        email,
        password: hashedPassword,
        phone,
        whatsappNumber,
        carrier,
        // forwardingNumber will be assigned later during setup
      },
      select: {
        id: true,
        name: true,
        email: true,
        carrier: true,
      },
    });

    return NextResponse.json({
      success: true,
      business,
      message: "Account created successfully. Please complete the setup.",
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Failed to create account" },
      { status: 500 }
    );
  }
}
