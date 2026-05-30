import os
from flask import Blueprint, request, jsonify
from backend.extensions import db
from backend.models.complaint import Complaint
from backend.models.user import User
from backend.services.encryption_service import encrypt_data, decrypt_data
from backend.services.metadata_service import extract_metadata
from backend.services.ai_service import (
    analyze_text,
    analyze_image,
    analyze_emotion,
    analyze_video,
    calculate_credibility
)
from backend.services.metadata_service import extract_metadata

complaint_bp = Blueprint("complaint", __name__)

UPLOAD_FOLDER = "backend/uploads"


# --------------------------------------------------
# SUBMIT COMPLAINT (TEXT + IMAGE + VIDEO)
# --------------------------------------------------
@complaint_bp.route("/submit", methods=["POST"])
def submit_complaint():

    description = request.form.get("description")
    email = request.form.get("email")
    image_file = request.files.get("image")
    video_file = request.files.get("video")

    if not description or not email:
        return jsonify({"error": "Description and email required"}), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "User not found"}), 404

    # -----------------------------
    # TEXT AI
    # -----------------------------
    text_score = analyze_text(description)

    # -----------------------------
    # IMAGE + EMOTION AI
    # -----------------------------
    image_score = None
    emotion_score = None
    image_path = None
    timestamp = None
    location = None

    if image_file:
        filename = image_file.filename
        image_path = os.path.join(UPLOAD_FOLDER, filename)
        image_file.save(image_path)

        image_score = analyze_image(image_path)
        emotion_score = analyze_emotion(image_path)

        timestamp, location = extract_metadata(image_path)

    # -----------------------------
    # VIDEO AI
    # -----------------------------
    video_score = None
    video_path = None

    if video_file:
        video_filename = video_file.filename
        video_path = os.path.join(UPLOAD_FOLDER, video_filename)
        video_file.save(video_path)

        video_score = analyze_video(video_path)

    # -----------------------------
    # FINAL CREDIBILITY
    # -----------------------------
    credibility = calculate_credibility(
        text_score,
        image_score,
        emotion_score,
        video_score
    )

    # -----------------------------
    # ENCRYPT STUDENT DETAILS
    # -----------------------------
    encrypted_name = encrypt_data(user.name)
    encrypted_email = encrypt_data(user.email)

    # -----------------------------
    # SAVE TO DATABASE
    # -----------------------------
    complaint = Complaint(
        description=description,
        encrypted_name=encrypted_name,
        encrypted_email=encrypted_email,
        text_ai_score=text_score,
        image_ai_score=image_score,
        emotion_ai_score=emotion_score,
        video_ai_score=video_score,
        credibility_score=credibility,
        image_path=image_path,
        video_path=video_path,
        image_timestamp=timestamp,
        image_location=location
    )

    db.session.add(complaint)
    db.session.commit()

    return jsonify({
        "message": "Complaint submitted successfully",
        "text_ai_score": text_score,
        "image_ai_score": image_score,
        "emotion_ai_score": emotion_score,
        "video_ai_score": video_score,
        "credibility_score": credibility,
        "timestamp": timestamp,
        "location": location
    }), 201


# --------------------------------------------------
# ADMIN VIEW
# --------------------------------------------------
@complaint_bp.route("/all", methods=["GET"])
def get_all_complaints():

    complaints = Complaint.query.all()
    data = []

    for c in complaints:

        if c.status == "approved":
            student_name = decrypt_data(c.encrypted_name)
            student_email = decrypt_data(c.encrypted_email)
        else:
            student_name = "Hidden"
            student_email = "Hidden"

        data.append({
            "id": c.id,
            "description": c.description,
            "status": c.status,
            "text_ai_score": c.text_ai_score,
            "image_ai_score": c.image_ai_score,
            "emotion_ai_score": c.emotion_ai_score,
            "video_ai_score": c.video_ai_score,
            "credibility_score": c.credibility_score,
            "image_timestamp": c.image_timestamp,
            "image_location": c.image_location,
            "student_name": student_name,
            "student_email": student_email
        })

    return jsonify(data), 200


# --------------------------------------------------
# UPDATE STATUS
# --------------------------------------------------
@complaint_bp.route("/update-status", methods=["POST"])
def update_status():

    data = request.get_json()
    complaint_id = data.get("complaint_id")
    status = data.get("status")

    complaint = Complaint.query.get(complaint_id)
    if not complaint:
        return jsonify({"error": "Complaint not found"}), 404

    complaint.status = status
    db.session.commit()

    return jsonify({"message": "Status updated successfully"}), 200


# --------------------------------------------------
# STUDENT VIEW OWN
# --------------------------------------------------
@complaint_bp.route("/my", methods=["POST"])
def my_complaints():

    data = request.get_json()
    email = data.get("email")

    complaints = Complaint.query.all()

    result = []

    for c in complaints:

        stored_email = decrypt_data(c.encrypted_email)

        if stored_email == email:

            result.append({
                "id": c.id,
                "description": c.description,
                "status": c.status,
                "text_ai_score": c.text_ai_score,
                "image_ai_score": c.image_ai_score,
                "emotion_ai_score": c.emotion_ai_score,
                "video_ai_score": c.video_ai_score,
                "credibility_score": c.credibility_score,
                "image_timestamp": c.image_timestamp,
                "image_location": c.image_location
            })

    return jsonify(result), 200