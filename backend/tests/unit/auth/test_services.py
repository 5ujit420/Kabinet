from datetime import UTC, datetime, timedelta
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

import jwt
import pytest
from sqlalchemy.exc import SQLAlchemyError

from app.auth import services
from app.auth.services import (
    ACCESS_TOKEN_EXPIRE_MINUTES,
    ALGORITHM,
    SECRET_KEY,
    authenticate_and_create_token,
    authenticate_user,
    create_access_token,
)
from app.core.utils import DUMMY_HASH, get_hashed_password


def test_create_access_token_success():
    data = {"sub": "123", "role": "user"}
    token = create_access_token(data)
    assert isinstance(token, str)
    assert token
    payload = jwt.decode(
        token,
        SECRET_KEY,
        algorithms=[ALGORITHM],
    )
    assert payload["sub"] == "123"
    assert payload["role"] == "user"
    assert "exp" in payload
    assert payload["exp"] > datetime.now(UTC).timestamp()


def test_create_access_token_custom_expiration():
    data = {"sub": "123"}
    expires_delta = timedelta(minutes=30)
    before = datetime.now(UTC)
    token = create_access_token(data, expires_delta)
    after = datetime.now(UTC)
    payload = jwt.decode(
        token,
        SECRET_KEY,
        algorithms=[ALGORITHM],
    )
    expected_min = (before + expires_delta).timestamp()
    expected_max = (after + expires_delta).timestamp()
    assert expected_min - 1 <= payload["exp"] <= expected_max


def test_create_access_token_default_expiration():
    data = {"sub": "123"}
    before = datetime.now(UTC)
    token = create_access_token(data)
    after = datetime.now(UTC)
    payload = jwt.decode(
        token,
        SECRET_KEY,
        algorithms=[ALGORITHM],
    )
    expected_min = (before + timedelta(minutes=15)).timestamp()
    expected_max = (after + timedelta(minutes=15)).timestamp()
    assert expected_min - 1 <= payload["exp"] <= expected_max


@pytest.fixture
def mock_db():
    return AsyncMock()


@pytest.mark.asyncio
async def test_authenticate_user_wrong_password(mock_db):
    username = "bob"
    password = "wrong_password"
    hashed_password = get_hashed_password("password")
    user = SimpleNamespace(
        username=username,
        hashed_password=hashed_password,
    )
    mock_db.scalar.return_value = user
    with patch(
        "app.auth.services.verify_password",
        return_value=False,
    ) as mock_verify:
        result = await authenticate_user(mock_db, "bob", password)
    assert result is False
    mock_verify.assert_called_once_with(
        password,
        hashed_password,
    )


@pytest.mark.asyncio
async def test_authenticate_user_success(mock_db):
    username = "bob"
    password = "password"
    hashed_password = get_hashed_password(password)
    user = SimpleNamespace(
        username=username,
        hashed_password=hashed_password,
    )
    mock_db.scalar.return_value = user
    with patch(
        "app.auth.services.verify_password",
        return_value=True,
    ) as mock_verify:
        result = await authenticate_user(mock_db, "bob", password)
    assert result == user
    mock_verify.assert_called_once_with(
        password,
        hashed_password,
    )


@pytest.mark.asyncio
async def test_authenticate_user_not_found(mock_db):
    username = "alice"
    password = "password"
    mock_db.scalar.return_value = None
    with patch(
        "app.auth.services.verify_password",
        return_value=False,
    ) as mock_verify:
        result = await authenticate_user(mock_db, username, password)
    assert result is False
    mock_verify.assert_called_once_with(
        password,
        DUMMY_HASH,
    )


@pytest.mark.asyncio
async def test_authenticate_user_db_failure(mock_db):
    username = "alice"
    password = "password"
    mock_db.scalar.side_effect = SQLAlchemyError("Database query failed")
    with patch("app.auth.services.verify_password") as mock_verify:
        with pytest.raises(SQLAlchemyError, match="Database query failed"):
            await authenticate_user(mock_db, username, password)
        mock_verify.assert_not_called()


@pytest.mark.asyncio
async def test_authenticate_and_create_token_success(mock_db):
    username = "bob"
    password = "password"
    hashed_password = get_hashed_password(password)
    expected_token = "fake-access-token"
    user = SimpleNamespace(
        username=username,
        hashed_password=hashed_password,
    )
    with (
        patch.object(
            services, "authenticate_user", new_callable=AsyncMock
        ) as mock_authenticate,
        patch.object(services, "create_access_token") as mock_create_token,
    ):
        mock_authenticate.return_value = user
        mock_create_token.return_value = expected_token
        result = await authenticate_and_create_token(mock_db, username, password)
        assert result == expected_token
        mock_authenticate.assert_awaited_once_with(mock_db, username, password)
        mock_create_token.assert_called_once_with(
            data={"sub": username},
            expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
        )


@pytest.mark.asyncio
async def test_authenticate_and_create_token_wrong_password(mock_db):
    username = "bob"
    password = "worng_password"
    with (
        patch.object(
            services, "authenticate_user", new_callable=AsyncMock
        ) as mock_authenticate,
        patch.object(services, "create_access_token") as mock_create_token,
    ):
        mock_authenticate.return_value = None
        with pytest.raises(services.WrongCredentialsException):
            await authenticate_and_create_token(mock_db, username, password)
        mock_authenticate.assert_awaited_once_with(mock_db, username, password)
        mock_create_token.assert_not_called()
