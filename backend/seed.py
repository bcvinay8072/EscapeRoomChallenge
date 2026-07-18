from database import db
from models.player import Player
from models.team import Team
from models.room import Room
from models.booking import Booking
from models.challenge import Challenge
from datetime import datetime, timedelta

def seed_database(app):
    with app.app_context():
        db.create_all()
        
        # Check if already seeded
        if Room.query.first():
            print("Database already seeded.")
            return

        print("Seeding database...")
        
        # Rooms
        rooms = [
            Room(name="The Matrix", capacity=4, difficulty="Hard", duration=60),
            Room(name="Haunted Mansion", capacity=6, difficulty="Medium", duration=45),
            Room(name="Apollo 13", capacity=5, difficulty="Hard", duration=75),
            Room(name="Pirate's Cove", capacity=8, difficulty="Easy", duration=60),
            Room(name="Tomb of Anubis", capacity=4, difficulty="Medium", duration=60),
            Room(name="Cyberpunk City", capacity=6, difficulty="Hard", duration=90)
        ]
        db.session.add_all(rooms)
        
        # Players
        players = [
            Player(name="Alice"), Player(name="Bob"), Player(name="Charlie"),
            Player(name="David"), Player(name="Eve"), Player(name="Frank")
        ]
        db.session.add_all(players)
        db.session.commit()

        # Teams
        team1 = Team(name="The Escapists")
        team1.add_player(players[0])
        team1.add_player(players[1])

        team2 = Team(name="Puzzle Solvers")
        team2.add_player(players[2])
        team2.add_player(players[3])
        team2.add_player(players[4])

        db.session.add(team1)
        db.session.add(team2)
        db.session.commit()

        # Bookings & Challenges for Leaderboard Demo
        now = datetime.now()
        
        b1 = Booking(room_id=1, team_id=1, start_time=now - timedelta(days=2), end_time=now - timedelta(days=2) + timedelta(minutes=60), status='COMPLETED')
        b2 = Booking(room_id=2, team_id=2, start_time=now - timedelta(days=1), end_time=now - timedelta(days=1) + timedelta(minutes=45), status='COMPLETED')
        b3 = Booking(room_id=1, team_id=2, start_time=now - timedelta(hours=5), end_time=now - timedelta(hours=4), status='COMPLETED')

        db.session.add_all([b1, b2, b3])
        db.session.commit()

        c1 = Challenge(booking_id=b1.id, room_id=b1.room_id, completion_time=50, status='SUCCESS')
        c2 = Challenge(booking_id=b2.id, room_id=b2.room_id, completion_time=40, status='SUCCESS')
        c3 = Challenge(booking_id=b3.id, room_id=b3.room_id, completion_time=60, status='FAILURE')

        db.session.add_all([c1, c2, c3])
        db.session.commit()

        print("Database seeded successfully.")

if __name__ == '__main__':
    from app import create_app
    app = create_app()
    seed_database(app)
