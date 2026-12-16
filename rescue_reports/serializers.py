from django.db import transaction
from rest_framework import serializers

from .models import (
    HumanRescueReport,
    AnimalRescueReport,
    HumanRescueReportImage,
    AnimalRescueReportImage,
)


class BaseRescueReportSerializer(serializers.ModelSerializer):

    images = serializers.ListField(
        child=serializers.ImageField(),
        write_only=True,
        min_length=1,
        max_length=5,
    )

    uploaded_images = serializers.SerializerMethodField()

    def validate_images(self, images):
        allowed_extensions = ['jpg', 'jpeg', 'png', 'webp']
        max_size = 5 * 1024 * 1024

        for image in images:
            extension = image.name.rsplit('.', 1)[-1].lower()

            if extension not in allowed_extensions:
                raise serializers.ValidationError(
                    "Only JPG, JPEG, PNG and WEBP images are allowed."
                )

            if image.size > max_size:
                raise serializers.ValidationError(
                    f"{image.name} exceeds the maximum size of 5 MB."
                )

        return images

    def get_uploaded_images(self, obj):
        request = self.context.get('request')
        image_list = []

        for report_image in obj.images.all():
            image_url = report_image.image.url

            if request:
                image_url = request.build_absolute_uri(image_url)

            image_list.append(image_url)

        return image_list

    @transaction.atomic
    def create(self, validated_data):
        images = validated_data.pop('images')

        report = super().create(validated_data)

        for image in images:
            self.image_model.objects.create(
                report=report,
                image=image,
            )

        return report


class HumanRescueReportSerializer(BaseRescueReportSerializer):

    class Meta:
        model = HumanRescueReport
        fields = [
            'id',
            'reporter',
            'incident_type',
            'description',
            'address',
            'latitude',
            'longitude',
            'status',
            'assigned_volunteer',
            'images',
            'uploaded_images',
            'created_at',
            'updated_at',
        ]
        read_only_fields = [
            'id',
            'reporter',
            'status',
            'assigned_volunteer',
            'created_at',
            'updated_at',
        ]

    image_model = HumanRescueReportImage


class AnimalRescueReportSerializer(BaseRescueReportSerializer):

    class Meta:
        model = AnimalRescueReport
        fields = [
            'id',
            'reporter',
            'animal_type',
            'description',
            'address',
            'latitude',
            'longitude',
            'status',
            'assigned_volunteer',
            'images',
            'uploaded_images',
            'created_at',
            'updated_at',
        ]
        read_only_fields = [
            'id',
            'reporter',
            'status',
            'assigned_volunteer',
            'created_at',
            'updated_at',
        ]

    image_model = AnimalRescueReportImage