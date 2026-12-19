import json
import os
import boto3
from botocore.exceptions import ClientError, BotoCoreError



AWS_REGION = os.getenv("AWS_REGION", "ap-south-1")
MODEL_ID = os.getenv(
    "BEDROCK_MODEL_ID",
    "anthropic.claude-haiku-4-5-20251001-v1:0",
)


def evaluate_with_bedrock(evaluation_type: str, prompt: str, response: str):
    client = boto3.client(
        "bedrock-runtime",
        region_name=AWS_REGION,
    )

    criteria = (
        "Task Achievement, Coherence and Cohesion, Lexical Resource, "
        "Grammatical Range and Accuracy"
        if evaluation_type.startswith("writing")
        else "Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy"
    )

    instructions = f"""
You are an expert IELTS Academic practice evaluator.

Evaluate this {evaluation_type} submission using IELTS assessment standards.
Assess: {criteria}.

Return ONLY valid JSON with this structure:
{{
  "estimated_overall_band": 6.5,
  "criteria": [
    {{"name": "criterion", "estimated_band": 6.5, "feedback": "specific feedback"}}
  ],
  "strengths": ["strength"],
  "improvements": ["specific improvement"],
  "grammar_feedback": ["correction and explanation"],
  "vocabulary_feedback": ["suggestion"],
  "improved_example": "a short improved version or excerpt",
  "pronunciation_assessment": null
}}

Use IELTS band scores from 0 to 9 in 0.5 increments.
Be constructive, specific and evidence-based.
Do not invent errors. For speaking transcripts, pronunciation cannot be assessed;
set pronunciation_assessment to "Not assessed: transcript only".
These are practice estimates, never official IELTS scores.

Task:
{prompt}

Student response:
{response}
"""

    try:
        result = client.invoke_model(
            modelId=MODEL_ID,
            contentType="application/json",
            accept="application/json",
            body=json.dumps({
                "anthropic_version": "bedrock-2023-05-31",
                "max_tokens": 1800,
                "temperature": 0.2,
                "messages": [
                    {"role": "user", "content": instructions}
                ],
            }),
        )

        payload = json.loads(result["body"].read())
        content = payload["content"][0]["text"]
        start = content.find("{")
        end = content.rfind("}") + 1

        if start < 0 or end <= start:
            raise ValueError("Invalid AI response format")

        return json.loads(content[start:end])

    except (ClientError, BotoCoreError):
        raise
