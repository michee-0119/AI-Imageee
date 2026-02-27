// import { NextResponse } from "next/server";
// import OpenAI from "openai";

// export const POST = async (req: Request) => {

//   try {
//     const { prompt } = await req.json();

//     if(!prompt) {
//       return NextResponse.json(
//         {error: "Prompt is required"},
//         {status: 400},
//       );
//     }
//      const response = await fetch("https://api.openai.com/v1/chat/completions", {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
//       "Content-Type": "application/json",
//     },

//     body: JSON.stringify({
//       model: "gpt-4o-mini",
//       messages:[
//         {
//           role: "user",
//           content: `Extract the dish name and ingredients from: "${prompt}"`,
//         }
//       ]
//     }),
//   });
//    if (!response.ok) {
//     const errorText = await response.json();
//     console.error("OpenAI API error:",  errorText);
//     return NextResponse.json({ error: errorText.error?.message || "API Error" }, { status: response.status });
//   }
//     const data = await response.json();
//   const text = data.choices[0].message.content;

//   return NextResponse.json( {result: text});

//   } catch (err) {
//     console.error("Server Error:", err);
//     return NextResponse.json(
//       {error: "Internal Server Error"},
//       {status: 500},
//     );
//   }
// };
 
// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY!,
// });
 
// export async function POST(req: Request) {
//   try {
//     const { messages } = await req.json();
 
//     if (!messages || !Array.isArray(messages)) {
//       return NextResponse.json(
//         { error: "messages is required" },
//         { status: 400 },
//       );
//     }
 
//     const completion = await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages,
//     });
 
//     return NextResponse.json({
//       reply: completion.choices[0].message.content,
//     });
//   } catch (error: any) {
//     console.error("API error:", error);
//     return NextResponse.json(
//       { error: "Something went wrong" },
//       { status: 500 },
//     );
//   }
// }

import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { prompt, messages } = await req.json();

    
    if (prompt) {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: `Extract the dish name and ingredients from: "${prompt}"`,
          },
        ],
      });

      return NextResponse.json({
        result: completion.choices[0].message.content,
      });
    }

    if (messages && Array.isArray(messages)) {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages,
      });

      return NextResponse.json({
        reply: completion.choices[0].message.content,
      });
    }

    return NextResponse.json(
      { error: "prompt or messages is required" },
      { status: 400 }
    );
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}