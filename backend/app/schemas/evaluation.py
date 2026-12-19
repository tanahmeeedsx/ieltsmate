from typing import Literal

from pydantic import BaseModel, Field, model_validator


EvaluationType = Literal["writing_task1", "writing_task2", "speaking"]


class EvaluationRequest(BaseModel):
    evaluation_type: EvaluationType
    prompt: str = Field(min_length=10, max_length=3000)
    response: str = Field(min_length=20, max_length=12000)

    @model_validator(mode="after")
    def validate_response_length(self):
        word_count = len(self.response.split())

        if self.evaluation_type == "writing_task1" and word_count < 50:
            raise ValueError("Writing Task 1 response must contain at least 50 words.")

        if self.evaluation_type == "writing_task2" and word_count < 100:
            raise ValueError("Writing Task 2 response must contain at least 100 words.")

        if self.evaluation_type == "speaking" and word_count < 20:
            raise ValueError("Speaking transcript must contain at least 20 words.")

        return self


class CriterionScore(BaseModel):
    name: str
    estimated_band: float | None = None
    feedback: str


class EvaluationResponse(BaseModel):
    evaluation_type: EvaluationType
    estimated_overall_band: float
    criteria: list[CriterionScore]
    strengths: list[str]
    improvements: list[str]
    grammar_feedback: list[str]
    vocabulary_feedback: list[str]
    improved_example: str
    pronunciation_assessment: str | None = None
    disclaimer: str = (
        "This is AI-generated practice feedback, not an official IELTS score."
    )
