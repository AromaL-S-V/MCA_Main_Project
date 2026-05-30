from backend.extensions import db

class Complaint(db.Model):
    __tablename__ = "complaints"

    id = db.Column(db.Integer, primary_key=True)

    description = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(50), default="pending")

    # Encrypted student details
    encrypted_name = db.Column(db.Text, nullable=False)
    encrypted_email = db.Column(db.Text, nullable=False)

    text_ai_score = db.Column(db.Float, default=0.0)
    image_ai_score = db.Column(db.Float, default=0.0)
    emotion_ai_score = db.Column(db.Float, default=0.0)
    credibility_score = db.Column(db.Float, default=0.0)

    # New image-related fields
    image_path = db.Column(db.Text)
    image_timestamp = db.Column(db.String(100))
    image_location = db.Column(db.String(200))

    video_ai_score = db.Column(db.Float, default=0.0)
    video_path = db.Column(db.Text)
