import { NextResponse } from "next/server";
import {
  taskBuilderRequestSchema,
  type AITaskBuilderResponse,
} from "@/lib/shared";
import { handleApiError, parseJsonBody } from "@/server/api-utils";
import { callAIService } from "@/lib/ai-client";

export const POST = async (request: Request) => {
  try {
    const body = await parseJsonBody<unknown>(request);
    const input = taskBuilderRequestSchema.parse(body);

    const result = await callAIService<AITaskBuilderResponse>(
      "/generate-task",
      {
        rough_idea: input.rough_idea,
        category_hint: input.category_hint,
        budget_hint: input.budget_hint,
      },
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error("error", error);
    return handleApiError(error);
  }
};
