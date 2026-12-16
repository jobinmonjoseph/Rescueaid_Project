from django.db import models

# Create your models here.
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):

    ROLE_CHOICES = [
        ('PUBLIC', 'Public User'),
        ('VOLUNTEER', 'Volunteer'),
        ('ADMIN', 'Administrator'),
    ]

    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15, blank=True)
    role = models.CharField(
        max_length=15,
        choices=ROLE_CHOICES,
        default='PUBLIC'
    )

    def __str__(self):
        return f"{self.username} - {self.role}"
