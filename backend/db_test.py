import mysql.connector

# CONNECT TO DATABASE
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root",   
    database="hospital_db"
)

cursor = db.cursor()

print("Connected ")


user_query = """
INSERT INTO users (full_name, email, password, role, phone)
VALUES (%s, %s, %s, %s, %s)
"""

user_values = (
    "Sameeksha",
    "sameeksha@gmail.com",
    "1234",
    "patient",
    "9876543210"
)

cursor.execute(user_query, user_values)
db.commit()

user_id = cursor.lastrowid  

print("User inserted with ID:", user_id)


patient_query = """
INSERT INTO patients (user_id, age, gender, blood_group, address, emergency_contact, medical_history)
VALUES (%s, %s, %s, %s, %s, %s, %s)
"""

patient_values = (
    user_id,
    21,
    "Female",
    "O+",
    "Bangalore",
    "9999999999",
    "None"
)

cursor.execute(patient_query, patient_values)
db.commit()

print("Patient inserted ")

