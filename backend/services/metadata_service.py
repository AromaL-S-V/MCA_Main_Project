from PIL import Image
from PIL.ExifTags import TAGS, GPSTAGS
import requests


# --------------------------------------------------
# Convert coordinates to place name
# --------------------------------------------------
def get_place_name(lat, lon):
    try:
        url = f"https://nominatim.openstreetmap.org/reverse?lat={lat}&lon={lon}&format=json"

        headers = {
            "User-Agent": "AI-Anti-Ragging-System"
        }

        response = requests.get(url, headers=headers, timeout=5)

        if response.status_code != 200:
            return None

        data = response.json()

        if "display_name" in data:
            return data["display_name"]

    except Exception as e:
        print("Reverse geocoding error:", e)

    return None


# --------------------------------------------------
# Extract metadata from image
# --------------------------------------------------
def extract_metadata(image_path):

    timestamp = None
    location = None

    try:
        image = Image.open(image_path)
        exif_data = image._getexif()

        if exif_data is None:
            return None, None

        gps_data = {}

        for tag, value in exif_data.items():

            tag_name = TAGS.get(tag)

            # ------------------------------
            # Timestamp extraction
            # ------------------------------
            if tag_name == "DateTimeOriginal":
                timestamp = value

            # ------------------------------
            # GPS extraction
            # ------------------------------
            if tag_name == "GPSInfo":
                for key in value:
                    name = GPSTAGS.get(key)
                    gps_data[name] = value[key]

        # ------------------------------
        # Convert GPS coordinates
        # ------------------------------
        if "GPSLatitude" in gps_data and "GPSLongitude" in gps_data:

            lat = gps_data["GPSLatitude"]
            lon = gps_data["GPSLongitude"]

            lat = lat[0] + lat[1] / 60 + lat[2] / 3600
            lon = lon[0] + lon[1] / 60 + lon[2] / 3600

            coordinates = f"{lat:.5f}, {lon:.5f}"

            # Try to convert to place name
            place = get_place_name(lat, lon)

            if place:
                location = f"{place} ({coordinates})"
            else:
                location = coordinates

    except Exception as e:
        print("Metadata extraction error:", e)

    return timestamp, location