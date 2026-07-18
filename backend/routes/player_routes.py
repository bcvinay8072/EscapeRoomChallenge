from flask import Blueprint, request, jsonify
from database import db
from models.player import Player

player_bp = Blueprint('player_routes', __name__)

@player_bp.route('', methods=['POST'])
def create_player():
    data = request.json
    if not data or not data.get('name'):
        return jsonify({'error': 'Name is required'}), 400
    
    player = Player(name=data['name'])
    db.session.add(player)
    db.session.commit()
    return jsonify(player.to_dict()), 201

@player_bp.route('', methods=['GET'])
def get_players():
    players = Player.query.all()
    return jsonify([player.to_dict() for player in players]), 200

@player_bp.route('/<int:player_id>', methods=['GET'])
def get_player(player_id):
    player = Player.query.get(player_id)
    if not player:
        return jsonify({'error': 'Player not found'}), 404
    return jsonify(player.to_dict()), 200
