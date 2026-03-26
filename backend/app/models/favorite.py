from datetime import datetime

from app.extensions import db


class Favorite(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    vehicle_id = db.Column(db.Integer, db.ForeignKey("vehicle.id"), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    __table_args__ = (db.UniqueConstraint("user_id", "vehicle_id", name="uq_user_vehicle_favorite"),)

    def to_dict(self):
        return {
            "id": self.id,
            "vehicle": self.vehicle.to_dict() if self.vehicle else None,
            "created_at": self.created_at.isoformat(),
        }
