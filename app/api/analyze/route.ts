import { NextRequest, NextResponse } from "next/server";
import { analyzeDocument, analyzeDemoBill, extractTextFromImage, extractTextFromPdf } from "@/lib/analyze";
import { saveAnalysis } from "@/lib/analysis-store";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const demo = formData.get("demo");
    const textInput = formData.get("text")?.toString();
    const file = formData.get("file");

    const runAnalysis = async (text: string) => {
      const analysis = await analyzeDocument(text);
      if (!analysis.lineItems.length) {
        throw new Error("No line items detected.");
      }
      return analysis;
    };

    let analysis;

    if (demo === "true") {
      analysis = await analyzeDemoBill();
      if (!analysis.lineItems.length) {
        return NextResponse.json(
          {
            error: "Demo analysis could not be generated.",
            fallback: "Try again or upload a file to analyze."
          },
          { status: 500 }
        );
      }
    } else if (textInput) {
      analysis = await runAnalysis(textInput);
    } else if (file instanceof File) {
      const type = file.type;
      let text = "";
      if (type.includes("pdf")) {
        text = await extractTextFromPdf(file);
      } else {
        text = await extractTextFromImage(file);
      }
      if (!text || text.trim().length < 20) {
        return NextResponse.json(
          {
            error: "We couldn't extract enough text from that file.",
            fallback: "Try pasting the itemized text directly or use the demo bill."
          },
          { status: 422 }
        );
      }
      analysis = await runAnalysis(text);
    } else {
      return NextResponse.json({ error: "No input provided." }, { status: 400 });
    }

    saveAnalysis(analysis);
    return NextResponse.json({ analysis });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to analyze the bill.";
    return NextResponse.json(
      {
        error: message,
        fallback: "Try pasting itemized text or use the demo bill to see a full report."
      },
      { status: 500 }
    );
  }
}
