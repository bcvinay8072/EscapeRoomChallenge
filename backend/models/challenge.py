from database import db

class Challenge(db.Model):
    __tablename__ = 'challenges'
    id = db.Column(db.Integer, primary_key=True)
    booking_id = db.Column(db.Integer, db.ForeignKey('bookings.id'), nullable=False)
    room_id = db.Column(db.Integer, db.ForeignKey('rooms.id'), nullable=False)
    completion_time = db.Column(db.Integer, nullable=False) # stored in seconds or minutes
    status = db.Column(db.String(20), nullable=False) # SUCCESS or FAILURE

    booking = db.relationship('Booking', backref=db.backref('challenge', uselist=False))
    room = db.relationship('Room', backref=db.backref('challenges', lazy=True))

    def to_dict(self):
        return {
            'id': self.id,
            'booking_id': self.booking_id,
            'room_id': self.room_id,
            'completion_time': self.completion_time,
            'status': self.status,
            'room_name': self.room.name if self.room else None,
            'team_name': self.booking.team.name if self.booking and self.booking.team else None
        }
