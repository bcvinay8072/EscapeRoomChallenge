from flask import Blueprint, request, jsonify
from database import db
from models.challenge import Challenge
from models.booking import Booking

challenge_bp = Blueprint('challenge_routes', __name__)

@challenge_bp.route('/complete', methods=['POST'])
def complete_challenge():
    data = request.json
    try:
        booking_id = data['booking_id']
        completion_time = data['completion_time']
        status = data['status']

        if status not in ['SUCCESS', 'FAILURE']:
            return jsonify({'error': 'Status must be SUCCESS or FAILURE'}), 400

        booking = Booking.query.get(booking_id)
        if not booking:
            return jsonify({'error': 'Booking not found'}), 404

        if booking.status != 'BOOKED':
            return jsonify({'error': 'Can only complete active bookings'}), 400

        challenge = Challenge(
            booking_id=booking_id,
            room_id=booking.room_id,
            completion_time=completion_time,
            status=status
        )

        booking.status = 'COMPLETED'
        
        db.session.add(challenge)
        db.session.commit()

        return jsonify(challenge.to_dict()), 201
    except KeyError as e:
        return jsonify({'error': f'Missing field: {str(e)}'}), 400
