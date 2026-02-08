from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    # Define Roles
    class Role(models.TextChoices):
        ADMIN = "ADMIN", "Admin"
        STAFF = "STAFF", "Staff"
        VENDOR = "VENDOR", "Vendor"

    role = models.CharField(max_length=50, choices=Role.choices, default=Role.STAFF)
    email = models.EmailField(unique=True)  # We will use email to login, not username

    # Set email as the unique identifier for login
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username'] # 'username' is still required by Django internals

    def __str__(self):
        return f"{self.username} ({self.role})"