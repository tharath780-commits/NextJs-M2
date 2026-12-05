import { NextRequest, NextResponse } from "next/server";

export function GET(req: NextRequest) {
  const cookies = req.cookies.get("tharath-secert");

  const person = {
    name: "tharath",
    age: 16,
    dob: "05/11/2009",
  };

  return NextResponse.json(person);
}
