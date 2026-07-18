from database import db
from models.booking import Booking
from models.room import Room
from models.team import Team
from datetime import datetime

class BookingService:
    @staticmethod
    def create_booking(team_id, room_id, start_time_str, end_time_str):
        start_time = datetime.fromisoformat(start_time_str)
        end_time = datetime.fromisoformat(end_time_str)

        team = Team.query.get(team_id)
        room = Room.query.get(room_id)

        if not team or not room:
            raise ValueError("Team or Room not found")

        # Validate room capacity
        if len(team.players) > room.capacity:
            raise ValueError(f"Team size ({len(team.players)}) exceeds room capacity ({room.capacity})")

        # Check overlapping bookings for the room
        overlapping_booking = Booking.query.filter(
            Booking.room_id == room_id,
            Booking.status != 'CANCELLED',
            Booking.start_time < end_time,
            Booking.end_time > start_time
        ).first()

        if overlapping_booking:
            raise ValueError("Slot overlaps with an existing booking for this room")

        # Create booking
        booking = Booking(
            room_id=room_id,
            team_id=team_id,
            start_time=start_time,
            end_time=end_time,
            status='BOOKED'
        )
        db.session.add(booking)
        db.session.commit()
        return booking

    @staticmethod
    def cancel_booking(booking_id):
        booking = Booking.query.get(booking_id)
        if not booking:
            raise ValueError("Booking not found")

        if booking.status == 'COMPLETED':
            raise ValueError("Cannot cancel a completed booking")

        booking.status = 'CANCELLED'
        db.session.commit()
        return booking
