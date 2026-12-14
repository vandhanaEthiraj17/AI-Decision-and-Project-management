import os
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
from dotenv import load_dotenv

load_dotenv()

conf = ConnectionConfig(
    MAIL_USERNAME=os.getenv('MAIL_USERNAME', 'your_email@gmail.com'),
    MAIL_PASSWORD=os.getenv('MAIL_PASSWORD', 'your_app_password'),
    MAIL_FROM=os.getenv('MAIL_FROM', 'your_email@gmail.com'),
    MAIL_PORT=int(os.getenv('MAIL_PORT', 587)),
    MAIL_SERVER=os.getenv('MAIL_SERVER', 'smtp.gmail.com'),
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True
)

async def send_otp_email(email: str, otp: str):
    message = MessageSchema(
        subject="Your NexaAI OTP Code",
        recipients=[email],
        body=f"Welcome to NexaAI!\n\nYour Verification Code is: {otp}\n\nPlease enter this code in the app to verify your account.\nThis code will expire shortly.",
        subtype=MessageType.plain
    )
    
    fm = FastMail(conf)
    try:
        await fm.send_message(message)
        print(f"OTP email sent to {email}")
    except Exception as e:
        print(f"Error sending email to {email}: {e}")
