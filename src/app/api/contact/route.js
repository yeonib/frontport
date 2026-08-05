import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";


const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);


// 환경변수 확인용
console.log(
  "SUPABASE URL:",
  process.env.NEXT_PUBLIC_SUPABASE_URL
);

console.log(
  "SUPABASE KEY:",
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.slice(0, 15)
);



export async function POST(request) {
  try {

    const body = await request.json();


    const {
      name,
      email,
      message,
    } = body;



    // 필수값 체크
    if (!name || !message) {

      return NextResponse.json(
        {
          error: "필수 항목을 입력해주세요.",
        },
        {
          status: 400,
        }
      );

    }



    // Supabase 저장
    const { data, error } = await supabase
      .from("questions")
      .insert({
        name,
        email,
        message,
      });



    console.log("INSERT RESULT:", {
      data,
      error,
    });



    if (error) {

      console.error(
        "SUPABASE ERROR:",
        error
      );


      return NextResponse.json(
        {
          error: error.message,
          details: error,
        },
        {
          status: 500,
        }
      );

    }



    return NextResponse.json(
      {
        success: true,
        data,
      },
      {
        status: 200,
      }
    );



  } catch (error) {


    console.error(
      "SERVER ERROR:",
      error
    );


    return NextResponse.json(
      {
        error: "서버 오류",
        details: error.message,
      },
      {
        status: 500,
      }
    );


  }
}