import secrets

from flask import Blueprint, request
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required

from app.extensions import bcrypt, db
from app.models import User
from app.utils.responses import error_response, success_response

auth_bp = Blueprint("auth", __name__)


@auth_bp.post("/register")
def register():
    data = request.get_json() or {}
    required_fields = ["first_name", "last_name", "email", "password"]
    missing = [field for field in required_fields if not data.get(field)]
    if missing:
        return error_response("Missing required fields.", 422, missing)

    existing_user = User.query.filter_by(email=data["email"].lower()).first()
    if existing_user:
        return error_response("Email already registered.", 409)

    user = User(
        first_name=data["first_name"].strip(),
        last_name=data["last_name"].strip(),
        email=data["email"].lower().strip(),
        password_hash=bcrypt.generate_password_hash(data["password"]).decode("utf-8"),
        role="admin" if data.get("role") == "admin" else "user",
        phone=data.get("phone"),
        city=data.get("city"),
        country=data.get("country"),
    )
    db.session.add(user)
    db.session.commit()

    token = create_access_token(identity=str(user.id))
    return success_response(
        "Registration successful.",
        {"token": token, "user": user.to_dict()},
        201,
    )


@auth_bp.post("/login")
def login():
    data = request.get_json() or {}
    email = (data.get("email") or "").lower().strip()
    password = data.get("password") or ""

    user = User.query.filter_by(email=email).first()
    if not user or not bcrypt.check_password_hash(user.password_hash, password):
        return error_response("Invalid email or password.", 401)

    token = create_access_token(identity=str(user.id))
    return success_response("Login successful.", {"token": token, "user": user.to_dict()})


@auth_bp.get("/me")
@jwt_required()
def me():
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return error_response("User not found.", 404)
    return success_response("Profile loaded.", user.to_dict())


@auth_bp.put("/me")
@jwt_required()
def update_profile():
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return error_response("User not found.", 404)

    data = request.get_json() or {}
    for field in ["first_name", "last_name", "phone", "city", "country", "bio", "avatar"]:
        if field in data:
            setattr(user, field, data[field])
    db.session.commit()
    return success_response("Profile updated.", user.to_dict())


@auth_bp.post("/forgot-password")
def forgot_password():
    data = request.get_json() or {}
    email = (data.get("email") or "").lower().strip()
    user = User.query.filter_by(email=email).first()
    if user:
        user.reset_token = secrets.token_urlsafe(24)
        db.session.commit()
        return success_response(
            "Password reset token generated for demo use.",
            {"reset_token": user.reset_token},
        )
    return success_response("If that account exists, a reset token has been generated.")


@auth_bp.post("/reset-password")
def reset_password():
    data = request.get_json() or {}
    token = data.get("token")
    password = data.get("password")
    if not token or not password:
        return error_response("Token and password are required.", 422)

    user = User.query.filter_by(reset_token=token).first()
    if not user:
        return error_response("Invalid reset token.", 404)

    user.password_hash = bcrypt.generate_password_hash(password).decode("utf-8")
    user.reset_token = None
    db.session.commit()
    return success_response("Password reset successful.")
