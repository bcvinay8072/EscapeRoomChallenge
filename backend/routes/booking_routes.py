from flask import Blueprint, request, jsonify
from database import db
from models.booking import Booking
from services.booking_service import BookingService

booking_bp = Blueprint('booking_routes', __name__)

@booking_bp.route('', methods=['POST'])
def create_booking():
    data = request.json
    try:
        booking = BookingService.create_booking(
            team_id=data['team_id'],
            room_id=data['room_id'],
            start_time_str=data['start_time'],
            end_time_str=data['end_time']
        )
        return jsonify(booking.to_dict()), 201
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except KeyError as e:
        return jsonify({'error': f'Missing field: {str(e)}'}), 400

@booking_bp.route('', methods=['GET'])
def get_bookings():
    bookings = Booking.query.all()
    return jsonify([booking.to_dict() for booking in bookings]), 200

@booking_bp.route('/<int:booking_id>', methods=['DELETE'])
def cancel_booking(booking_id):
    try:
        booking = BookingService.cancel_booking(booking_id)
        return jsonify({'message': 'Booking cancelled', 'booking': booking.to_dict()}), 200
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
