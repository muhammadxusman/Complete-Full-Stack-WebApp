from flask import Blueprint, request
from flask_jwt_extended import get_jwt_identity, jwt_required
from sqlalchemy import and_

from app.extensions import db
from app.models import Favorite, Review, User, Vehicle
from app.utils.responses import error_response, success_response

vehicles_bp = Blueprint("vehicles", __name__)


@vehicles_bp.get("")
def list_vehicles():
    query = Vehicle.query

    filters = []
    brand = request.args.get("brand")
    model = request.args.get("model")
    year = request.args.get("year", type=int)
    transmission = request.args.get("transmission")
    fuel_type = request.args.get("fuel_type")
    condition = request.args.get("condition")
    body_type = request.args.get("body_type")
    availability = request.args.get("available")
    search = request.args.get("search")
    min_price = request.args.get("min_price", type=float)
    max_price = request.args.get("max_price", type=float)
    sort = request.args.get("sort", "featured")
    page = request.args.get("page", 1, type=int)
    per_page = request.args.get("per_page", 9, type=int)

    if brand:
        filters.append(Vehicle.brand == brand)
    if model:
        filters.append(Vehicle.model == model)
    if year:
        filters.append(Vehicle.year == year)
    if transmission:
        filters.append(Vehicle.transmission == transmission)
    if fuel_type:
        filters.append(Vehicle.fuel_type == fuel_type)
    if condition:
        filters.append(Vehicle.condition == condition)
    if body_type:
        filters.append(Vehicle.body_type == body_type)
    if availability is not None:
        filters.append(Vehicle.available == (availability.lower() == "true"))
    if min_price is not None:
        filters.append(Vehicle.price >= min_price)
    if max_price is not None:
        filters.append(Vehicle.price <= max_price)
    if search:
        search_like = f"%{search}%"
        filters.append(
            (Vehicle.title.ilike(search_like))
            | (Vehicle.brand.ilike(search_like))
            | (Vehicle.model.ilike(search_like))
        )

    if filters:
        query = query.filter(and_(*filters))

    if sort == "price_asc":
        query = query.order_by(Vehicle.price.asc())
    elif sort == "price_desc":
        query = query.order_by(Vehicle.price.desc())
    elif sort == "year_desc":
        query = query.order_by(Vehicle.year.desc())
    else:
        query = query.order_by(Vehicle.featured.desc(), Vehicle.created_at.desc())

    pagination = query.paginate(page=page, per_page=per_page, error_out=False)

    return success_response(
        "Vehicles loaded.",
        {
            "items": [vehicle.to_dict() for vehicle in pagination.items],
            "pagination": {
                "page": pagination.page,
                "pages": pagination.pages,
                "total": pagination.total,
                "per_page": pagination.per_page,
            },
            "filters": {
                "brands": sorted({vehicle.brand for vehicle in Vehicle.query.all()}),
                "body_types": sorted({vehicle.body_type for vehicle in Vehicle.query.all()}),
                "fuel_types": sorted({vehicle.fuel_type for vehicle in Vehicle.query.all()}),
                "transmissions": sorted({vehicle.transmission for vehicle in Vehicle.query.all()}),
            },
        },
    )


@vehicles_bp.get("/featured")
def featured_vehicles():
    vehicles = Vehicle.query.filter_by(featured=True).order_by(Vehicle.created_at.desc()).limit(4).all()
    return success_response("Featured vehicles loaded.", [vehicle.to_dict() for vehicle in vehicles])


@vehicles_bp.get("/compare")
def compare_vehicles():
    ids = request.args.get("ids", "")
    parsed_ids = [int(item) for item in ids.split(",") if item.isdigit()]
    vehicles = Vehicle.query.filter(Vehicle.id.in_(parsed_ids)).all() if parsed_ids else []
    return success_response("Compare vehicles loaded.", [vehicle.to_dict() for vehicle in vehicles])


@vehicles_bp.get("/<slug>")
def vehicle_detail(slug):
    vehicle = Vehicle.query.filter_by(slug=slug).first()
    if not vehicle:
        return error_response("Vehicle not found.", 404)

    related = (
        Vehicle.query.filter(Vehicle.brand == vehicle.brand, Vehicle.id != vehicle.id)
        .limit(3)
        .all()
    )
    return success_response(
        "Vehicle loaded.",
        {
            "vehicle": vehicle.to_dict(include_relations=True),
            "related": [item.to_dict() for item in related],
        },
    )


@vehicles_bp.get("/favorites")
@jwt_required()
def list_favorites():
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return error_response("User not found.", 404)
    return success_response("Favorites loaded.", [favorite.to_dict() for favorite in user.favorites])


@vehicles_bp.post("/<int:vehicle_id>/favorite")
@jwt_required()
def toggle_favorite(vehicle_id):
    user = User.query.get(int(get_jwt_identity()))
    vehicle = Vehicle.query.get(vehicle_id)
    if not user or not vehicle:
        return error_response("User or vehicle not found.", 404)

    favorite = Favorite.query.filter_by(user_id=user.id, vehicle_id=vehicle_id).first()
    if favorite:
        db.session.delete(favorite)
        db.session.commit()
        return success_response("Vehicle removed from favorites.")

    favorite = Favorite(user_id=user.id, vehicle_id=vehicle_id)
    db.session.add(favorite)
    db.session.commit()
    return success_response("Vehicle added to favorites.")


@vehicles_bp.post("/<int:vehicle_id>/reviews")
@jwt_required()
def add_review(vehicle_id):
    user = User.query.get(int(get_jwt_identity()))
    vehicle = Vehicle.query.get(vehicle_id)
    data = request.get_json() or {}

    if not user or not vehicle:
        return error_response("User or vehicle not found.", 404)
    if not data.get("title") or not data.get("comment") or not data.get("rating"):
        return error_response("Title, comment, and rating are required.", 422)

    review = Review(
        user_id=user.id,
        vehicle_id=vehicle.id,
        title=data["title"],
        comment=data["comment"],
        rating=int(data["rating"]),
    )
    db.session.add(review)
    db.session.commit()
    return success_response("Review submitted.", review.to_dict(), 201)
