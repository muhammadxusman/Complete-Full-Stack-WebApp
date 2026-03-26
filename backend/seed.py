from app import create_app
from app.extensions import bcrypt, db
from app.models import Favorite, Inquiry, Reservation, Review, User, Vehicle
from app.services.seed_data import VEHICLES, build_demo_reviews


def run():
    app = create_app()
    with app.app_context():
        db.drop_all()
        db.create_all()

        admin = User(
            first_name="Admin",
            last_name="Concierge",
            email="admin@time2drive.com",
            password_hash=bcrypt.generate_password_hash("Admin123!").decode("utf-8"),
            role="admin",
            phone="+1 305 555 1001",
            city="Miami",
            country="USA",
            bio="Platform administrator for Time 2 Drive.",
        )
        user = User(
            first_name="Ariana",
            last_name="West",
            email="ariana@example.com",
            password_hash=bcrypt.generate_password_hash("User123!").decode("utf-8"),
            role="user",
            phone="+1 305 555 2033",
            city="New York",
            country="USA",
            bio="Collector of high-performance grand tourers.",
        )
        db.session.add_all([admin, user])
        db.session.flush()

        vehicles = [Vehicle(**vehicle) for vehicle in VEHICLES]
        db.session.add_all(vehicles)
        db.session.flush()

        reservations = [
            Reservation(
                user_id=user.id,
                vehicle_id=vehicles[0].id,
                full_name="Ariana West",
                email="ariana@example.com",
                phone="+1 305 555 2033",
                preferred_date="2026-04-08",
                preferred_time="11:00",
                reservation_type="test_drive",
                notes="Interested in bespoke interior options.",
                status="confirmed",
            ),
            Reservation(
                user_id=user.id,
                vehicle_id=vehicles[3].id,
                full_name="Ariana West",
                email="ariana@example.com",
                phone="+1 305 555 2033",
                preferred_date="2026-04-15",
                preferred_time="15:30",
                reservation_type="reservation",
                notes="Need financing illustration before deposit.",
                status="pending",
            ),
        ]
        db.session.add_all(reservations)

        favorite = Favorite(user_id=user.id, vehicle_id=vehicles[2].id)
        db.session.add(favorite)

        inquiry = Inquiry(
            full_name="Nathan Cole",
            email="nathan@example.com",
            phone="+1 212 555 0900",
            subject="financing",
            inquiry_type="financing",
            message="Please share finance options for the Ferrari Roma.",
            status="new",
        )
        db.session.add(inquiry)

        reviews = build_demo_reviews(user.id, vehicles)
        db.session.add_all(reviews)

        db.session.commit()
        print("Seeded database with demo users, vehicles, reservations, favorites, inquiries, and reviews.")


if __name__ == "__main__":
    run()
