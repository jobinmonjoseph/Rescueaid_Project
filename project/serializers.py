from rest_framework import serializers
from .models import PublicProfile, VolunteerProfile, AdminProfile


class PublicProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = PublicProfile
        fields = '__all__'
        read_only_fields = ['user', 'created_at']


class VolunteerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = VolunteerProfile
        fields = '__all__'
        read_only_fields = ['user', 'created_at', 'is_approved']


class AdminProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdminProfile
        fields = '__all__'
        read_only_fields = ['user', 'created_at']