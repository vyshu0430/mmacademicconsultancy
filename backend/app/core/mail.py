import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import logging
from app.core.config import settings

logger = logging.getLogger("mail_service")
logging.basicConfig(level=logging.INFO)

def send_smtp_email(to_email: str, subject: str, body: str):
    # Skip sending if SMTP credentials are not configured (prevents crashes in mock environment)
    if not settings.SMTP_USER or not settings.SMTP_PASSWORD:
        logger.warning(f"SMTP not configured. Skipped sending email to {to_email}. Subject: {subject}")
        return False

    try:
        msg = MIMEMultipart()
        msg["From"] = settings.SMTP_FROM
        msg["To"] = to_email
        msg["Subject"] = subject

        msg.attach(MIMEText(body, "html"))

        # Connect to SMTP server
        server = smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT)
        server.starttls()
        server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        
        server.send_message(msg)
        server.quit()
        logger.info(f"Email successfully sent to {to_email}")
        return True
    except Exception as e:
        logger.error(f"Failed to send email to {to_email} due to: {str(e)}")
        return False

def send_inquiry_emails(scholar_name: str, scholar_email: str, course: str, message: str):
    # 1. Scholar Confirmation Email
    scholar_subject = "Inquiry Received - MM Academic Consultancy"
    scholar_body = f"""
    <html>
        <body style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
            <div style="background-color: #031B4E; padding: 20px; text-align: center;">
                <h1 style="color: #D4AF37; margin: 0;">MM Academic Consultancy</h1>
            </div>
            <div style="padding: 20px; border: 1px solid #ddd; border-top: none;">
                <p>Dear {scholar_name},</p>
                <p>Thank you for reaching out to MM Academic Consultancy. We have successfully received your inquiry regarding <strong>{course}</strong>.</p>
                <p>Our academic specialist panel will review your description and contact you via email or phone within the next 24 hours to schedule a consultation session.</p>
                <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
                <p style="font-size: 12px; color: #777;">This is an automated notification. Please do not reply directly to this email.</p>
            </div>
        </body>
    </html>
    """
    send_smtp_email(scholar_email, scholar_subject, scholar_body)

    # 2. Admin Alert Email
    admin_subject = f"NEW LEAD: {scholar_name} - {course}"
    admin_body = f"""
    <html>
        <body style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
            <h2>New Inquiry Submitted</h2>
            <p><strong>Name:</strong> {scholar_name}</p>
            <p><strong>Email:</strong> {scholar_email}</p>
            <p><strong>Course/Topic:</strong> {course}</p>
            <p><strong>Message:</strong></p>
            <blockquote style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #D4AF37; margin: 10px 0;">
                {message}
            </blockquote>
        </body>
    </html>
    """
    send_smtp_email(settings.SMTP_TO, admin_subject, admin_body)
