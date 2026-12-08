import { register } from "module";
import {NextRequest, NextResponse} from "next/server";

export async function POST(req: NextRequest) {
    try{
        const RegisterFormData = await req.json();
        console.log(`=========> RegisterFormData :`, RegisterFormData);
        //logic register to server 
        const res = await fetch(`${process.env.ISHOP_BASE_URL}/users/user-signup?emailVerified=true`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(RegisterFormData)
    });
        const data = await res.json();
    
        return NextResponse.json(data);
    }catch(error){
        console.log(`=========> Error :`, error);
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}