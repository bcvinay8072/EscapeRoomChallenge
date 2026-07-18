from flask import Blueprint, jsonify
from services.leaderboard_service import LeaderboardService

leaderboard_bp = Blueprint('leaderboard_routes', __name__)

@leaderboard_bp.route('', methods=['GET'])
def get_leaderboard():
    leaderboard = LeaderboardService.get_team_leaderboard()
    return jsonify(leaderboard), 200

@leaderboard_bp.route('/top-rooms', methods=['GET'])
def get_top_rooms():
    top_rooms = LeaderboardService.get_top_rooms()
    return jsonify(top_rooms), 200
