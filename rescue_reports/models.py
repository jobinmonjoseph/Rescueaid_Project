from django.db import models

# Create your models here.
from django.db import models
from django.conf import settings
from django.core.validators import FileExtensionValidator
from django.core.exceptions import ValidationError


def validate_image_size(image):
    max_size = 5 * 1024 * 1024  # 5 MB

    if image.size > max_size:
        raise ValidationError(
    "Image size cannot exceed 5 MB."
)



class BaseRescueReport(models.Model):

    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('UNDER_REVIEW', 'Under Review'),
        ('ASSIGNED', 'Assigned'),
        ('IN_PROGRESS', 'In Progress'),
        ('RESOLVED', 'Resolved'),
        ('REJECTED', 'Rejected'),
    ]

    reporter = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='%(class)s_reports'
    )

    description = models.TextField()

    address = models.TextField()

    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True
    )

    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='PENDING'
    )

    assigned_volunteer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='%(class)s_assignments'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class HumanRescueReport(BaseRescueReport):

    INCIDENT_CHOICES = [
        ('HOMELESS', 'Homeless Person'),
        ('INJURED', 'Injured Person'),
        ('MISSING', 'Missing Person'),
        ('ABANDONED', 'Abandoned Person'),
        ('OTHER', 'Other'),
    ]

    incident_type = models.CharField(
        max_length=20,
        choices=INCIDENT_CHOICES
    )

    def __str__(self):
        return f"Human Rescue - {self.incident_type}"


class AnimalRescueReport(BaseRescueReport):

    ANIMAL_CHOICES = [
        ('DOG', 'Dog'),
        ('CAT', 'Cat'),
        ('OTHER', 'Other'),
    ]

    animal_type = models.CharField(
        max_length=10,
        choices=ANIMAL_CHOICES
    )

    def __str__(self):
        return f"Animal Rescue - {self.animal_type}"


class BaseRescueReportImage(models.Model):

    image = models.ImageField(
        upload_to='rescue_reports/',
        validators=[
            FileExtensionValidator(
                allowed_extensions=['jpg', 'jpeg', 'png', 'webp']
            ),
            validate_image_size
        ]
    )

    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        abstract = True


class HumanRescueReportImage(BaseRescueReportImage):

    report = models.ForeignKey(
        HumanRescueReport,
        on_delete=models.CASCADE,
        related_name='images'
    )

    def __str__(self):
        return f"Image for Human Report #{self.report.id}"


class AnimalRescueReportImage(BaseRescueReportImage):

    report = models.ForeignKey(
        AnimalRescueReport,
        on_delete=models.CASCADE,
        related_name='images'
    )

    def __str__(self):
        return f"Image for Animal Report #{self.report.id}"
