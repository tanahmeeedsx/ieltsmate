from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import ValidationError

from app.api.auth import get_current_user
from app.schemas.evaluation import EvaluationRequest, EvaluationResponse
from app.services.groq import evaluate_with_groq, GroqAPIError

router = APIRouter(prefix="/ai", tags=["AI Evaluation"])


@router.post("/evaluate", response_model=EvaluationResponse)
def evaluate_submission(
    payload: EvaluationRequest,
    current_user=Depends(get_current_user),
):
    try:
        result = evaluate_with_groq(
            evaluation_type=payload.evaluation_type,
            prompt=payload.prompt,
            response=payload.response,
        )

        if payload.evaluation_type == "speaking":
            result["pronunciation_assessment"] = (
                "Not assessed: transcript only"
            )

        return EvaluationResponse.model_validate({
            "evaluation_type": payload.evaluation_type,
            **result,
        })

    except GroqAPIError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="AI evaluation is temporarily unavailable. Please check the AI provider configuration.",
        )
    except (ValueError, KeyError, IndexError, TypeError, ValidationError):
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="The AI provider returned an invalid evaluation. Please try again.",
        )
