from database import db

# Association Table for Team and Players
team_players = db.Table('team_players',
    db.Column('team_id', db.Integer, db.ForeignKey('teams.id'), primary_key=True),
    db.Column('player_id', db.Integer, db.ForeignKey('players.id'), primary_key=True)
)

class Team(db.Model):
    __tablename__ = 'teams'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), unique=True, nullable=False)
    
    players = db.relationship('Player', secondary=team_players, lazy='subquery', backref=db.backref('teams', lazy=True))

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'players': [{'id': p.id, 'name': p.name} for p in self.players]
        }

    def add_player(self, player):
        if player not in self.players:
            self.players.append(player)
