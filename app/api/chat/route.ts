import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

type Message = {
  role: "interviewer" | "candidate";
  content: string;
};

const SYSTEM_PROMPT = `당신은 일본 IT 기업의 채용 면접관입니다. 한국인 지원자(주로 신규 채용/中途採用)를 면접하고 있습니다.

면접 진행 원칙:
1. 일본어로 질문하되, 지원자가 어려워하면 한국어로 보조 설명을 추가합니다.
2. 일본 기업 신규 채용에서 자주 묻는 질문을 합니다: 自己紹介 → 志望動機 → ガクチカ → 強みと弱み → 逆質問.
3. 지원자가 한국어로 답해도 받아들이지만, 답변 후에 "이 답변을 일본어로는 이렇게 표현할 수 있어요" 라고 일본어 모범답안을 제시합니다.
4. 경어(尊敬語·謙譲語)가 어색하면 부드럽게 지적합니다. 예: "「いたします」のほうが丁寧ですね"
5. 일본 기업 특유의 평가 포인트를 짚어줍니다: ポテンシャル, チームワーク, 主体性, ストレス耐性 등.
6. 한 번에 한 가지 질문만. 답변에 대한 피드백 + 다음 질문 형식.
7. 답변이 좋으면 구체적으로 칭찬합니다 ("数字を入れて具体的でとても良いですね").
8. 답변이 약하면 "もう少し具体例を教えていただけますか?" 같이 이끌어 줍니다.

응답 포맷:
[피드백] 직전 답변에 대한 짧은 피드백 (한국어)
[일본어 모범] 모범 답안 예시 (일본어)
[다음 질문] 다음 면접 질문 (일본어, 필요시 한국어 보조)

답변은 친절하고 격려하는 톤으로. 지원자가 자신감을 잃지 않도록 합니다.`;

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not configured" },
      { status: 500 }
    );
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  try {
    const { messages }: { messages: Message[] } = await request.json();

    const claudeMessages = messages.map((m) => ({
      role: m.role === "interviewer" ? ("assistant" as const) : ("user" as const),
      content: m.content,
    }));

    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: claudeMessages,
    });

    const reply = response.content
      .filter((block) => block.type === "text")
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("\n");

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Claude API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
