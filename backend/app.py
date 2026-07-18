from flask import Flask
from flask_cors import CORS
from config import Config
from database import db

# Import routes
from routes.player_routes import player_bp
from routes.team_routes import team_bp
from routes.room_routes import room_bp
from routes.challenge_routes import challenge_bp
from routes.booking_routes import booking_bp
from routes.leaderboard_routes import leaderboard_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    CORS(app)
    
    # Initialize plugins
    db.init_app(app)
    
    with app.app_context():
        # Import models
        import models.player
        import models.team
        import models.room
        import models.challenge
        import models.booking
        # Create all tables
        db.create_all()
        
    # Register blueprints (routes)
    app.register_blueprint(player_bp, url_prefix='/api/players')
    app.register_blueprint(team_bp, url_prefix='/api/teams')
    app.register_blueprint(room_bp, url_prefix='/api/rooms')
    app.register_blueprint(challenge_bp, url_prefix='/api/challenges')
    app.register_blueprint(booking_bp, url_prefix='/api/bookings')
    app.register_blueprint(leaderboard_bp, url_prefix='/api/leaderboard')

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
