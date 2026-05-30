from cryptography.fernet import Fernet

# 🔐 Generate this once and keep it constant
SECRET_KEY = b'Yjq920cnh2QIqXarbOaZWHSCsF79gI6pxtVAHgHHHZ0='

cipher = Fernet(SECRET_KEY)

def encrypt_data(data):
    return cipher.encrypt(data.encode()).decode()

def decrypt_data(data):
    return cipher.decrypt(data.encode()).decode()
