from database import db
from sqlalchemy import func
from models.team import Team
from models.challenge import Challenge
from models.booking import Booking
from models.room import Room

class LeaderboardService:
    @staticmethod
    def get_team_leaderboard():
        # Rank teams by successful completions (descending), then fastest completion time (ascending)
        
        # Subquery to get fastest completion time for each team
        fastest_time_subq = db.session.query(
            Booking.team_id,
            func.min(Challenge.completion_time).label('fastest_time')
        ).join(Challenge, Challenge.booking_id == Booking.id)\
         .filter(Challenge.status == 'SUCCESS')\
         .group_by(Booking.team_id).subquery()

        # Query to count successes
        stats = db.session.query(
            Team.id,
            Team.name,
            func.count(Challenge.id).label('success_count'),
            fastest_time_subq.c.fastest_time
        ).outerjoin(Booking, Booking.team_id == Team.id)\
         .outerjoin(Challenge, (Challenge.booking_id == Booking.id) & (Challenge.status == 'SUCCESS'))\
         .outerjoin(fastest_time_subq, fastest_time_subq.c.team_id == Team.id)\
         .group_by(Team.id, Team.name, fastest_time_subq.c.fastest_time)\
         .order_by(db.desc('success_count'), db.asc(fastest_time_subq.c.fastest_time))\
         .all()

        result = []
        for rank, stat in enumerate(stats, 1):
            result.append({
                'rank': rank,
                'team_id': stat.id,
                'team_name': stat.name,
                'successful_completions': stat.success_count,
                'fastest_completion_time': stat.fastest_time
            })
        return result

    @staticmethod
    def get_top_rooms():
        # SQL requirement implementation:
        # SELECT r.room_id, r.name, COUNT(*) AS successful_completions
        # FROM Rooms r JOIN Challenges c ON r.id = c.room_id
        # WHERE c.status = 'SUCCESS' GROUP BY r.id, r.name
        # ORDER BY successful_completions DESC LIMIT 5;
        
        query = db.session.query(
            Room.id,
            Room.name,
            func.count(Challenge.id).label('successful_completions')
        ).join(Challenge, Room.id == Challenge.room_id)\
         .filter(Challenge.status == 'SUCCESS')\
         .group_by(Room.id, Room.name)\
         .order_by(db.desc('successful_completions'))\
         .limit(5).all()

        result = []
        for row in query:
            result.append({
                'room_id': row.id,
                'name': row.name,
                'successful_completions': row.successful_completions
            })
        return result
