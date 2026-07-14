import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Stub response for contact submissions
    return NextResponse.json(
      {
        success: true,
        message: "Inquiry received successfully (stub)",
        data: body,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Invalid request payload" },
      { status: 400 }
    );
  }
}
export async function GET() {
  return NextResponse.json({ status: "inquiry endpoint online" });
}
