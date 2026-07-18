from flask import Blueprint, request, jsonify
from database import db
from models.room import Room

room_bp = Blueprint('room_routes', __name__)

@room_bp.route('', methods=['POST'])
def create_room():
    data = request.json
    required_fields = ['name', 'capacity', 'difficulty', 'duration']
    for field in required_fields:
        if field not in data:
            return jsonify({'error': f'{field} is required'}), 400

    room = Room(
        name=data['name'],
        capacity=data['capacity'],
        difficulty=data['difficulty'],
        duration=data['duration']
    )
    db.session.add(room)
    db.session.commit()
    return jsonify(room.to_dict()), 201

@room_bp.route('', methods=['GET'])
def get_rooms():
    rooms = Room.query.all()
    return jsonify([room.to_dict() for room in rooms]), 200
