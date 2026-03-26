from flask import Blueprint, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from app.extensions import db
from app.models import Reservation, User, Vehicle
from app.utils.decorators import admin_required
from app.utils.responses import error_response, success_response

reservations_bp = Blueprint("reservations", __name__)


@reservations_bp.post("")
@jwt_required()
def create_reservation():
    data = request.get_json() or {}
    required = [
        "vehicle_id",
        "full_name",
        "email",
        "phone",
        "preferred_date",
        "preferred_time",
        "reservation_type",
    ]
    missing = [field for field in required if not data.get(field)]
    if missing:
        return error_response("Missing required fields.", 422, missing)

    user = User.query.get(int(get_jwt_identity()))
    vehicle = Vehicle.query.get(data["vehicle_id"])
    if not user or not vehicle:
        return error_response("User or vehicle not found.", 404)

    reservation = Reservation(
        user_id=user.id,
        vehicle_id=vehicle.id,
        full_name=data["full_name"],
        email=data["email"],
        phone=data["phone"],
        preferred_date=data["preferred_date"],
        preferred_time=data["preferred_time"],
        reservation_type=data["reservation_type"],
        notes=data.get("notes"),
        status="pending",
    )
    db.session.add(reservation)
    db.session.commit()
    return success_response("Reservation created.", reservation.to_dict(), 201)


@reservations_bp.get("/mine")
@jwt_required()
def my_reservations():
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return error_response("User not found.", 404)

    reservations = Reservation.query.filter_by(user_id=user.id).order_by(Reservation.created_at.desc()).all()
    return success_response("Reservation history loaded.", [reservation.to_dict() for reservation in reservations])


@reservations_bp.get("")
@admin_required
def all_reservations():
    reservations = Reservation.query.order_by(Reservation.created_at.desc()).all()
    return success_response("Reservations loaded.", [reservation.to_dict() for reservation in reservations])


@reservations_bp.put("/<int:reservation_id>")
@admin_required
def update_reservation(reservation_id):
    reservation = Reservation.query.get(reservation_id)
    if not reservation:
        return error_response("Reservation not found.", 404)

    data = request.get_json() or {}
    for field in ["status", "preferred_date", "preferred_time", "notes"]:
        if field in data:
            setattr(reservation, field, data[field])

    db.session.commit()
    return success_response("Reservation updated.", reservation.to_dict())
