from unittest.mock import patch


VALID_RESULT = {
    "estimated_overall_band": 6.5,
    "criteria": [
        {"name": "Task Achievement", "estimated_band": 7.0, "feedback": "Clear response."},
        {"name": "Coherence and Cohesion", "estimated_band": 6.5, "feedback": "Logical structure."},
        {"name": "Lexical Resource", "estimated_band": 6.0, "feedback": "Good vocabulary."},
        {"name": "Grammatical Range and Accuracy", "estimated_band": 6.5, "feedback": "Mostly accurate."},
    ],
    "strengths": ["Clear ideas"],
    "improvements": ["Use more varied vocabulary"],
    "grammar_feedback": ["Check article usage"],
    "vocabulary_feedback": ["Use more precise words"],
    "improved_example": "An improved sample response.",
}


def get_token(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "AI Test User",
            "email": "ai-test@example.com",
            "password": "TestPassword123",
        },
    )
    response = client.post(
        "/auth/login",
        json={
            "email": "ai-test@example.com",
            "password": "TestPassword123",
        },
    )
    return response.json()["access_token"]


def test_evaluation_requires_authentication(client):
    response = client.post(
        "/ai/evaluate",
        json={
            "evaluation_type": "speaking",
            "prompt": "Describe a useful skill you learned.",
            "response": "I learned programming when I was a university student. It helped me solve problems, build useful applications, work with others, and become more confident in my technical abilities.",
        },
    )
    assert response.status_code == 401


def test_speaking_evaluation_success(client):
    token = get_token(client)

    with patch(
        "app.api.evaluation.evaluate_with_bedrock",
        return_value=VALID_RESULT.copy(),
    ) as mock_bedrock:
        response = client.post(
            "/ai/evaluate",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "evaluation_type": "speaking",
                "prompt": "Describe a useful skill you learned.",
                "response": "I learned programming when I was a university student. It helped me solve problems, build useful applications, work with others, and become more confident in my technical abilities.",
            },
        )

    assert response.status_code == 200
    assert response.json()["estimated_overall_band"] == 6.5
    assert response.json()["pronunciation_assessment"] == "Not assessed: transcript only"
    mock_bedrock.assert_called_once()


def test_writing_evaluation_success(client):
    token = get_token(client)

    with patch(
        "app.api.evaluation.evaluate_with_bedrock",
        return_value=VALID_RESULT.copy(),
    ):
        response = client.post(
            "/ai/evaluate",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "evaluation_type": "writing_task2",
                "prompt": "Should university education be free for everyone?",
                "response": " ".join(["University education can create opportunities for people from different backgrounds."] * 15),
            },
        )

    assert response.status_code == 200
    assert response.json()["evaluation_type"] == "writing_task2"
    assert response.json()["estimated_overall_band"] == 6.5
