from unittest.mock import MagicMock, patch


def test_database_health_connected(client):
    connection = MagicMock()

    with patch("app.main.engine.connect") as mock_connect:
        mock_connect.return_value.__enter__.return_value = connection

        response = client.get("/health/database")

    assert response.status_code == 200
    assert response.json() == {"database": "connected"}
    connection.execute.assert_called_once()


def test_database_health_disconnected(client):
    with patch(
        "app.main.engine.connect",
        side_effect=Exception("Database connection failed"),
    ):
        response = client.get("/health/database")

    assert response.status_code == 503
    assert response.json() == {"detail": "Database unavailable"}
