from flask import Blueprint
from flask_jwt_extended import get_jwt_identity, jwt_required

from app.models import Favorite, Inquiry, Reservation, User, Vehicle
from app.utils.decorators import admin_required
from app.utils.responses import error_response, success_response

dashboard_bp = Blueprint("dashboard", __name__)


@dashboard_bp.get("/user")
@jwt_required()
def user_dashboard():
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return error_response("User not found.", 404)

    data = {
        "profile": user.to_dict(),
        "reservation_count": Reservation.query.filter_by(user_id=user.id).count(),
        "favorite_count": Favorite.query.filter_by(user_id=user.id).count(),
        "recent_reservations": [reservation.to_dict() for reservation in Reservation.query.filter_by(user_id=user.id).order_by(Reservation.created_at.desc()).limit(3).all()],
        "favorites": [favorite.to_dict() for favorite in Favorite.query.filter_by(user_id=user.id).all()],
    }
    return success_response("User dashboard loaded.", data)


@dashboard_bp.get("/admin")
@admin_required
def admin_dashboard():
    data = {
        "stats": {
            "users": User.query.count(),
            "vehicles": Vehicle.query.count(),
            "reservations": Reservation.query.count(),
            "inquiries": Inquiry.query.count(),
            "favorites": Favorite.query.count(),
        },
        "latest_reservations": [reservation.to_dict() for reservation in Reservation.query.order_by(Reservation.created_at.desc()).limit(5).all()],
        "latest_inquiries": [inquiry.to_dict() for inquiry in Inquiry.query.order_by(Inquiry.created_at.desc()).limit(5).all()],
        "latest_users": [user.to_dict() for user in User.query.order_by(User.created_at.desc()).limit(5).all()],
    }
    return success_response("Admin dashboard loaded.", data)
