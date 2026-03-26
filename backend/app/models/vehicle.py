from datetime import datetime

from app.extensions import db


class Vehicle(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(160), nullable=False)
    slug = db.Column(db.String(180), unique=True, nullable=False, index=True)
    brand = db.Column(db.String(80), nullable=False, index=True)
    model = db.Column(db.String(80), nullable=False, index=True)
    year = db.Column(db.Integer, nullable=False, index=True)
    price = db.Column(db.Float, nullable=False, index=True)
    mileage = db.Column(db.Integer, nullable=False)
    transmission = db.Column(db.String(40), nullable=False)
    fuel_type = db.Column(db.String(40), nullable=False)
    condition = db.Column(db.String(40), nullable=False)
    body_type = db.Column(db.String(40), nullable=False)
    drivetrain = db.Column(db.String(40), nullable=False)
    engine = db.Column(db.String(120), nullable=False)
    horsepower = db.Column(db.Integer, nullable=False)
    color = db.Column(db.String(80), nullable=False)
    interior = db.Column(db.String(80))
    stock_number = db.Column(db.String(40), nullable=False, unique=True)
    featured = db.Column(db.Boolean, default=False, nullable=False)
    available = db.Column(db.Boolean, default=True, nullable=False)
    hero_image = db.Column(db.String(500), nullable=False)
    images = db.Column(db.JSON, default=list, nullable=False)
    features = db.Column(db.JSON, default=list, nullable=False)
    description = db.Column(db.Text, nullable=False)
    specs = db.Column(db.JSON, default=dict, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    reservations = db.relationship("Reservation", backref="vehicle", lazy=True, cascade="all, delete-orphan")
    favorites = db.relationship("Favorite", backref="vehicle", lazy=True, cascade="all, delete-orphan")
    reviews = db.relationship("Review", backref="vehicle", lazy=True, cascade="all, delete-orphan")

    def to_dict(self, include_relations=False):
        payload = {
            "id": self.id,
            "title": self.title,
            "slug": self.slug,
            "brand": self.brand,
            "model": self.model,
            "year": self.year,
            "price": self.price,
            "mileage": self.mileage,
            "transmission": self.transmission,
            "fuel_type": self.fuel_type,
            "condition": self.condition,
            "body_type": self.body_type,
            "drivetrain": self.drivetrain,
            "engine": self.engine,
            "horsepower": self.horsepower,
            "color": self.color,
            "interior": self.interior,
            "stock_number": self.stock_number,
            "featured": self.featured,
            "available": self.available,
            "hero_image": self.hero_image,
            "images": self.images or [],
            "features": self.features or [],
            "description": self.description,
            "specs": self.specs or {},
            "created_at": self.created_at.isoformat(),
        }
        if include_relations:
            payload["reviews"] = [review.to_dict() for review in self.reviews]
        return payload
