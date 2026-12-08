
from datetime import datetime, timedelta, timezone
from unittest.mock import patch

from app.core.security import hash_reset_token
from app.models.password_reset import PasswordResetToken
from app.models.user import User
from conftest import TestingSessionLocal


def test_register_user(client):
    response = client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    assert response.status_code == 201
    assert response.json()["email"] == "test@example.com"
    assert response.json()["full_name"] == "Test User"
    assert "hashed_password" not in response.json()


def test_register_duplicate_email(client):
    payload = {
        "full_name": "Test User",
        "email": "test@example.com",
        "password": "TestPassword123",
    }

    client.post("/auth/register", json=payload)
    response = client.post("/auth/register", json=payload)

    assert response.status_code == 409


def test_login_success(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    response = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"


def test_login_invalid_password(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    response = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "WrongPassword123",
        },
    )

    assert response.status_code == 401


def test_get_my_profile(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    login_response = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    token = login_response.json()["access_token"]

    response = client.get(
        "/auth/me",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 200
    assert response.json()["email"] == "test@example.com"


def test_get_profile_without_token(client):
    response = client.get("/auth/me")

    assert response.status_code == 401


def test_update_my_profile(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    login_response = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    token = login_response.json()["access_token"]

    response = client.patch(
        "/auth/me",
        headers={"Authorization": f"Bearer {token}"},
        json={"full_name": "Updated Test User"},
    )

    assert response.status_code == 200
    assert response.json()["full_name"] == "Updated Test User"
    assert response.json()["email"] == "test@example.com"


def test_change_password_success(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    login_response = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    token = login_response.json()["access_token"]

    response = client.patch(
        "/auth/change-password",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "current_password": "TestPassword123",
            "new_password": "NewPassword123",
        },
    )

    assert response.status_code == 200
    assert response.json()["message"] == "Password changed successfully"

    new_login = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "NewPassword123",
        },
    )

    assert new_login.status_code == 200


def test_change_password_wrong_current_password(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    login_response = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    token = login_response.json()["access_token"]

    response = client.patch(
        "/auth/change-password",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "current_password": "WrongPassword123",
            "new_password": "NewPassword123",
        },
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Current password is incorrect"


def test_forgot_password_unknown_email(client):
    with patch("app.api.auth.send_password_reset_email") as mock_email:
        response = client.post(
            "/auth/forgot-password",
            json={"email": "unknown@example.com"},
        )

    assert response.status_code == 200
    assert response.json()["message"] == (
        "If the email is registered, "
        "a password reset link will be sent."
    )
    mock_email.assert_not_called()


def test_reset_password_success(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    with patch("app.api.auth.send_password_reset_email") as mock_email:
        forgot_response = client.post(
            "/auth/forgot-password",
            json={"email": "test@example.com"},
        )

    assert forgot_response.status_code == 200
    mock_email.assert_called_once()

    reset_token = mock_email.call_args.args[1]

    response = client.post(
        "/auth/reset-password",
        json={
            "token": reset_token,
            "new_password": "ResetPassword123",
        },
    )

    assert response.status_code == 200
    assert response.json()["message"] == "Password reset successfully"

    new_login = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "ResetPassword123",
        },
    )

    assert new_login.status_code == 200

    old_login = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "TestPassword123",
        },
    )

    assert old_login.status_code == 401


def test_reset_password_invalid_token(client):
    response = client.post(
        "/auth/reset-password",
        json={
            "token": "invalid-reset-token-12345678901234567890",
            "new_password": "NewPassword123",
        },
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Invalid or expired reset token"


def test_reset_password_expired_token(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "expired@example.com",
            "password": "TestPassword123",
        },
    )

    db = TestingSessionLocal()

    try:
        user = (
            db.query(User)
            .filter(User.email == "expired@example.com")
            .first()
        )

        assert user is not None

        raw_token = "expired-reset-token-12345678901234567890"

        expired_token = PasswordResetToken(
            user_id=user.id,
            token_hash=hash_reset_token(raw_token),
            expires_at=datetime.now(timezone.utc) - timedelta(minutes=5),
        )

        db.add(expired_token)
        db.commit()

    finally:
        db.close()

    response = client.post(
        "/auth/reset-password",
        json={
            "token": raw_token,
            "new_password": "NewPassword123",
        },
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Invalid or expired reset token"

    db = TestingSessionLocal()

    try:
        deleted_token = (
            db.query(PasswordResetToken)
            .filter(
                PasswordResetToken.token_hash == hash_reset_token(raw_token)
            )
            .first()
        )

        assert deleted_token is None

    finally:
        db.close()

    login_response = client.post(
        "/auth/login",
        json={
            "email": "expired@example.com",
            "password": "TestPassword123",
        },
    )

    assert login_response.status_code == 200


def test_reset_password_token_cannot_be_reused(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "reuse@example.com",
            "password": "TestPassword123",
        },
    )

    with patch("app.api.auth.send_password_reset_email") as mock_email:
        response = client.post(
            "/auth/forgot-password",
            json={"email": "reuse@example.com"},
        )

    assert response.status_code == 200
    mock_email.assert_called_once()

    reset_token = mock_email.call_args.args[1]

    first_reset = client.post(
        "/auth/reset-password",
        json={
            "token": reset_token,
            "new_password": "FirstNewPassword123",
        },
    )

    assert first_reset.status_code == 200

    second_reset = client.post(
        "/auth/reset-password",
        json={
            "token": reset_token,
            "new_password": "SecondNewPassword123",
        },
    )

    assert second_reset.status_code == 400
    assert second_reset.json()["detail"] == "Invalid or expired reset token"

    first_login = client.post(
        "/auth/login",
        json={
            "email": "reuse@example.com",
            "password": "FirstNewPassword123",
        },
    )

    assert first_login.status_code == 200

    second_login = client.post(
        "/auth/login",
        json={
            "email": "reuse@example.com",
            "password": "SecondNewPassword123",
        },
    )

    assert second_login.status_code == 401


def test_new_reset_request_invalidates_old_token(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "multiple@example.com",
            "password": "TestPassword123",
        },
    )

    # First password reset request.
    with patch("app.api.auth.send_password_reset_email") as mock_email:
        first_response = client.post(
            "/auth/forgot-password",
            json={"email": "multiple@example.com"},
        )

    assert first_response.status_code == 200
    first_token = mock_email.call_args.args[1]

    # Second password reset request.
    with patch("app.api.auth.send_password_reset_email") as mock_email:
        second_response = client.post(
            "/auth/forgot-password",
            json={"email": "multiple@example.com"},
        )

    assert second_response.status_code == 200
    second_token = mock_email.call_args.args[1]

    assert first_token != second_token

    # Old token should fail.
    old_token_response = client.post(
        "/auth/reset-password",
        json={
            "token": first_token,
            "new_password": "OldResetPassword123",
        },
    )

    assert old_token_response.status_code == 400

    # New token should succeed.
    new_token_response = client.post(
        "/auth/reset-password",
        json={
            "token": second_token,
            "new_password": "NewResetPassword123",
        },
    )

    assert new_token_response.status_code == 200

    login_response = client.post(
        "/auth/login",
        json={
            "email": "multiple@example.com",
            "password": "NewResetPassword123",
        },
    )

    assert login_response.status_code == 200

