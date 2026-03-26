from flask import Blueprint, request

from app.extensions import db
from app.models import User, Vehicle
from app.utils.decorators import admin_required
from app.utils.responses import error_response, success_response

admin_bp = Blueprint("admin", __name__)


@admin_bp.get("/users")
@admin_required
def list_users():
    users = User.query.order_by(User.created_at.desc()).all()
    return success_response("Users loaded.", [user.to_dict() for user in users])


@admin_bp.put("/users/<int:user_id>")
@admin_required
def update_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return error_response("User not found.", 404)

    data = request.get_json() or {}
    for field in ["first_name", "last_name", "phone", "city", "country", "bio", "role"]:
        if field in data:
            setattr(user, field, data[field])
    db.session.commit()
    return success_response("User updated.", user.to_dict())


@admin_bp.get("/vehicles")
@admin_required
def admin_vehicles():
    vehicles = Vehicle.query.order_by(Vehicle.created_at.desc()).all()
    return success_response("Vehicles loaded.", [vehicle.to_dict() for vehicle in vehicles])


@admin_bp.post("/vehicles")
@admin_required
def create_vehicle():
    data = request.get_json() or {}
    required = [
        "title",
        "slug",
        "brand",
        "model",
        "year",
        "price",
        "mileage",
        "transmission",
        "fuel_type",
        "condition",
        "body_type",
        "drivetrain",
        "engine",
        "horsepower",
        "color",
        "stock_number",
        "hero_image",
        "description",
    ]
    missing = [field for field in required if data.get(field) in [None, ""]]
    if missing:
        return error_response("Missing required fields.", 422, missing)

    vehicle = Vehicle(
        title=data["title"],
        slug=data["slug"],
        brand=data["brand"],
        model=data["model"],
        year=int(data["year"]),
        price=float(data["price"]),
        mileage=int(data["mileage"]),
        transmission=data["transmission"],
        fuel_type=data["fuel_type"],
        condition=data["condition"],
        body_type=data["body_type"],
        drivetrain=data["drivetrain"],
        engine=data["engine"],
        horsepower=int(data["horsepower"]),
        color=data["color"],
        interior=data.get("interior"),
        stock_number=data["stock_number"],
        featured=bool(data.get("featured", False)),
        available=bool(data.get("available", True)),
        hero_image=data["hero_image"],
        images=data.get("images", []),
        features=data.get("features", []),
        description=data["description"],
        specs=data.get("specs", {}),
    )
    db.session.add(vehicle)
    db.session.commit()
    return success_response("Vehicle created.", vehicle.to_dict(), 201)


@admin_bp.put("/vehicles/<int:vehicle_id>")
@admin_required
def update_vehicle(vehicle_id):
    vehicle = Vehicle.query.get(vehicle_id)
    if not vehicle:
        return error_response("Vehicle not found.", 404)

    data = request.get_json() or {}
    for field in [
        "title",
        "slug",
        "brand",
        "model",
        "year",
        "price",
        "mileage",
        "transmission",
        "fuel_type",
        "condition",
        "body_type",
        "drivetrain",
        "engine",
        "horsepower",
        "color",
        "interior",
        "stock_number",
        "featured",
        "available",
        "hero_image",
        "images",
        "features",
        "description",
        "specs",
    ]:
        if field in data:
            setattr(vehicle, field, data[field])
    db.session.commit()
    return success_response("Vehicle updated.", vehicle.to_dict())


@admin_bp.delete("/vehicles/<int:vehicle_id>")
@admin_required
def delete_vehicle(vehicle_id):
    vehicle = Vehicle.query.get(vehicle_id)
    if not vehicle:
        return error_response("Vehicle not found.", 404)
    db.session.delete(vehicle)
    db.session.commit()
    return success_response("Vehicle deleted.")
