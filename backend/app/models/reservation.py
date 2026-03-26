from datetime import datetime

from app.extensions import db


class Reservation(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    vehicle_id = db.Column(db.Integer, db.ForeignKey("vehicle.id"), nullable=False)
    full_name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    phone = db.Column(db.String(40), nullable=False)
    preferred_date = db.Column(db.String(20), nullable=False)
    preferred_time = db.Column(db.String(20), nullable=False)
    reservation_type = db.Column(db.String(40), nullable=False, default="test_drive")
    notes = db.Column(db.Text)
    status = db.Column(db.String(40), nullable=False, default="pending")
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "vehicle_id": self.vehicle_id,
            "full_name": self.full_name,
            "email": self.email,
            "phone": self.phone,
            "preferred_date": self.preferred_date,
            "preferred_time": self.preferred_time,
            "reservation_type": self.reservation_type,
            "notes": self.notes,
            "status": self.status,
            "created_at": self.created_at.isoformat(),
            "vehicle": self.vehicle.to_dict() if self.vehicle else None,
        }
