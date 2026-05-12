import hashlib
import hmac
import base64
import secrets
from typing import Optional


def get_password_hash(password: str) -> str:
    salt = secrets.token_hex(16)
    pwd_hash = hashlib.pbkdf2_hmac('sha256', password.encode(), salt.encode(), 100000)
    return f"{salt}${base64.b64encode(pwd_hash).decode()}"


def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        salt, pwd_hash_b64 = hashed_password.split('$')
        expected_hash = base64.b64decode(pwd_hash_b64)
        actual_hash = hashlib.pbkdf2_hmac('sha256', plain_password.encode(), salt.encode(), 100000)
        return hmac.compare_digest(expected_hash, actual_hash)
    except Exception:
        return False


def create_access_token(username: str, secret_key: str) -> str:
    import time
    payload = f"{username}.{int(time.time())}"
    signature = hmac.new(secret_key.encode(), payload.encode(), hashlib.sha256).hexdigest()
    return f"{base64.b64encode(payload.encode()).decode()}.{signature}"


def verify_access_token(token: str, secret_key: str) -> Optional[str]:
    try:
        parts = token.split('.')
        if len(parts) != 2:
            return None
        payload_b64, signature = parts
        payload = base64.b64decode(payload_b64).decode()
        expected_signature = hmac.new(secret_key.encode(), payload.encode(), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(signature, expected_signature):
            return None
        username = payload.split('.')[0]
        return username
    except Exception:
        return None