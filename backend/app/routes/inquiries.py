from flask import Blueprint, request

from app.extensions import db
from app.models import Inquiry, NewsletterSubscriber
from app.utils.decorators import admin_required
from app.utils.responses import error_response, success_response

inquiries_bp = Blueprint("inquiries", __name__)


@inquiries_bp.post("")
def create_inquiry():
    data = request.get_json() or {}
    required = ["full_name", "email", "subject", "message"]
    missing = [field for field in required if not data.get(field)]
    if missing:
        return error_response("Missing required fields.", 422, missing)

    inquiry = Inquiry(
        full_name=data["full_name"],
        email=data["email"],
        phone=data.get("phone"),
        subject=data["subject"],
        inquiry_type=data.get("inquiry_type", "contact"),
        message=data["message"],
    )
    db.session.add(inquiry)
    db.session.commit()
    return success_response("Inquiry received.", inquiry.to_dict(), 201)


@inquiries_bp.post("/newsletter")
def newsletter():
    data = request.get_json() or {}
    email = data.get("email")
    if not email:
        return error_response("Email is required.", 422)

    subscriber = NewsletterSubscriber.query.filter_by(email=email).first()
    if subscriber:
        return success_response("Email already subscribed.", subscriber.to_dict())

    subscriber = NewsletterSubscriber(email=email)
    db.session.add(subscriber)
    db.session.commit()
    return success_response("Newsletter subscription successful.", subscriber.to_dict(), 201)


@inquiries_bp.get("")
@admin_required
def list_inquiries():
    inquiries = Inquiry.query.order_by(Inquiry.created_at.desc()).all()
    return success_response("Inquiries loaded.", [inquiry.to_dict() for inquiry in inquiries])


@inquiries_bp.put("/<int:inquiry_id>")
@admin_required
def update_inquiry(inquiry_id):
    inquiry = Inquiry.query.get(inquiry_id)
    if not inquiry:
        return error_response("Inquiry not found.", 404)
    data = request.get_json() or {}
    inquiry.status = data.get("status", inquiry.status)
    db.session.commit()
    return success_response("Inquiry updated.", inquiry.to_dict())
