
import json
import os
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


MODEL_ID = os.getenv("GROQ_MODEL_ID", "openai/gpt-oss-120b")
API_URL = "https://api.groq.com/openai/v1/chat/completions"


class GroqAPIError(Exception):
    pass


def evaluate_with_groq(
    evaluation_type: str,
    prompt: str,
    response: str,
):
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise GroqAPIError("GROQ_API_KEY is not configured.")

    criteria = (
        "Task Achievement, Coherence and Cohesion, Lexical Resource, "
        "Grammatical Range and Accuracy"
        if evaluation_type.startswith("writing")
        else "Fluency and Coherence, Lexical Resource, "
        "Grammatical Range and Accuracy"
    )

    instructions = f"""
You are an expert IELTS Academic practice evaluator.

Evaluate this {evaluation_type} submission using IELTS assessment standards.

Assess these criteria:
{criteria}

Return ONLY valid JSON with this structure:
{{
  "estimated_overall_band": 6.5,
  "criteria": [
    {{
      "name": "criterion",
      "estimated_band": 6.5,
      "feedback": "specific feedback"
    }}
  ],
  "strengths": ["strength"],
  "improvements": ["specific improvement"],
  "grammar_feedback": ["correction and explanation"],
  "vocabulary_feedback": ["suggestion"],
  "improved_example": "a short improved version or excerpt",
  "pronunciation_assessment": null
}}

Rules:
- Use IELTS band scores from 0 to 9 in 0.5 increments.
- Be constructive, specific and evidence-based.
- Do not invent errors.
- Evaluate the actual student response.
- For speaking transcripts, pronunciation cannot be assessed.
- Set pronunciation_assessment to:
  "Not assessed: transcript only"
- These are practice estimates, never official IELTS scores.

Task:
{prompt}

Student response:
{response}
"""

    body = json.dumps({
        "model": MODEL_ID,
        "messages": [
            {
                "role": "user",
                "content": instructions,
            }
        ],
        "temperature": 0.2,
        "max_completion_tokens": 1800,
        "response_format": {
            "type": "json_object",
        },
    }).encode("utf-8")

    request = Request(
        API_URL,
        data=body,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "IELTSMate/1.0 (API client)",
        },
        method="POST",
    )

    try:
        with urlopen(request, timeout=60) as result:
            payload = json.loads(result.read())

        content = payload["choices"][0]["message"]["content"]

        if not content:
            raise ValueError("Empty AI response")

        start = content.find("{")
        end = content.rfind("}") + 1

        if start < 0 or end <= start:
            raise ValueError("Invalid AI response format")

        evaluation = json.loads(content[start:end])

        if not isinstance(evaluation, dict):
            raise ValueError("AI response must be a JSON object")

        return evaluation

    except HTTPError as exc:
        raise GroqAPIError(
            f"Groq API returned HTTP {exc.code}."
        ) from exc

    except (URLError, TimeoutError) as exc:
        raise GroqAPIError(
            "Unable to connect to Groq API."
        ) from exc

    except (json.JSONDecodeError, KeyError, IndexError, TypeError, ValueError) as exc:
        raise GroqAPIError(
            "Groq returned an invalid evaluation response."
        ) from exc

