from datetime import datetime

from app.extensions import db


class Inquiry(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), nullable=False, index=True)
    phone = db.Column(db.String(40))
    subject = db.Column(db.String(120), nullable=False)
    inquiry_type = db.Column(db.String(40), nullable=False, default="contact")
    message = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(40), nullable=False, default="new")
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "full_name": self.full_name,
            "email": self.email,
            "phone": self.phone,
            "subject": self.subject,
            "inquiry_type": self.inquiry_type,
            "message": self.message,
            "status": self.status,
            "created_at": self.created_at.isoformat(),
        }
