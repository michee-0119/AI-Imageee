// import { NextResponse } from "next/server";
// import OpenAI from "openai";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });


// export const POST = async (req: Request) => {
//   try {

//     const {image} = await req.json ();

//     const response = await openai.chat.completions.create({
//       model: "gpt-4.1-mini",
//       messages: [
//         {
//           role: "user",
//           content: [
//             {type: "text", text: "Describe this image in a detail."},
//             {
//               type: "image_url",
//               image_url: {
//                 url: `data:image/jpeg;base64,${image}`,
//               },
//             },
//           ],
//         },
//       ],
//     });

//     const caption = response.choices[0].message.content;
//     return NextResponse.json({ caption });
//   } catch (error) {
//     const errorMessage = error instanceof Error ? error.message: "Unknown error occured";
//     return NextResponse.json({ error: errorMessage }, { status: 500 });
//   }
// };


import { NextResponse } from "next/server";
import OpenAI from "openai";
 
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });
 
export async function POST(req: Request)  {
  try {
    const { image_url, prompt } = await req.json();
    console.log({image_url});
 
    const response = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: prompt || "Монгол хэлээр тайлбарлаж бичнэ үү."
            },
            {
              type: "image_url",
              image_url: {
                url:image_url
              },
            },
          ],
        },
      ],
      max_tokens: 500,
    });
 
    const caption = response.choices[0]?.message?.content;
 
    return NextResponse.json({ output: caption });
  } catch (err: any) {
    console.error("Caption API error:", err);
    return NextResponse.json(
      { error: err.message || "Caption generation failed" },
      { status: 500 },
    );
  }
}