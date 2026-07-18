from flask import Blueprint, request, jsonify
from database import db
from models.team import Team
from models.player import Player

team_bp = Blueprint('team_routes', __name__)

@team_bp.route('', methods=['POST'])
def create_team():
    data = request.json
    if not data or not data.get('name'):
        return jsonify({'error': 'Name is required'}), 400
    
    # Check if team name already exists
    existing_team = Team.query.filter_by(name=data['name']).first()
    if existing_team:
        return jsonify({'error': 'Team name must be unique'}), 400

    team = Team(name=data['name'])
    db.session.add(team)
    db.session.commit()
    return jsonify(team.to_dict()), 201

@team_bp.route('', methods=['GET'])
def get_teams():
    teams = Team.query.all()
    return jsonify([team.to_dict() for team in teams]), 200

@team_bp.route('/<int:team_id>/players/<int:player_id>', methods=['POST'])
def add_player_to_team(team_id, player_id):
    team = Team.query.get(team_id)
    player = Player.query.get(player_id)

    if not team or not player:
        return jsonify({'error': 'Team or Player not found'}), 404

    # Check if player is already in a team (business rule: a player can belong to only one team)
    if player.teams:
        return jsonify({'error': 'Player already belongs to a team'}), 400

    team.add_player(player)
    db.session.commit()
    return jsonify(team.to_dict()), 200
