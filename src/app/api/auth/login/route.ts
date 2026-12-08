import { register } from "module";
import { cookies } from "next/headers";
import {NextRequest, NextResponse} from "next/server";

export async function POST(req: NextRequest) {
    try{
        const LoginFormData = await req.json();
        console.log(`=========> LoginFormData :`, LoginFormData);
        //logic login to server 
        const res = await fetch(`${process.env.ISHOP_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(LoginFormData)
    });
        const data = await res.json();
        //add refresh token to cookie
         const cookieData =cookies()
        const cookieName = "refresh_ishop_token";
        const cookieValue = data?.refreshToken;
        (await cookieData).set(cookieName, cookieValue);
        if (cookieValue) {
        cookieStore.set(cookieName, cookieValue);
        }
    
        return NextResponse.json(data);
    }catch(error){
        console.log(`=========> Error :`, error);
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}