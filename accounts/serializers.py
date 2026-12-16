from rest_framework import serializers
from .models import User

from project.models import PublicProfile, VolunteerProfile


class UserManagementSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'phone',
            'role',
            'is_active',
            'date_joined',
        ]

        read_only_fields = [
            'id',
            'username',
            'date_joined',
        ]





class RegisterSerializer(serializers.ModelSerializer):

    confirm_password = serializers.CharField(write_only=True)

    address = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True
    )

    skills = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True
    )

    experience = serializers.IntegerField(
        write_only=True,
        required=False,
        min_value=0
    )

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    role = serializers.ChoiceField(
    choices=["PUBLIC", "VOLUNTEER"],
    required=True
    )

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'email',
            'password',
            'confirm_password',
            'first_name',
            'last_name',
            'phone',
            'role',
            'address',
            'skills',
            'experience',
        ]

        read_only_fields = ['id']

    def validate_role(self, value):
        if value not in ['PUBLIC', 'VOLUNTEER']:
            raise serializers.ValidationError(
                "Only public users and volunteers can register."
            )
        return value

    def validate(self, data):

        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError({
                'confirm_password': 'Passwords do not match.'
            })

        if data.get('role') == 'VOLUNTEER':
            if not data.get('skills'):
                raise serializers.ValidationError({
                    'skills': 'Skills are required for volunteers.'
                })

        return data

    def create(self, validated_data):

        validated_data.pop('confirm_password')
        password = validated_data.pop('password')

        address = validated_data.pop('address', '')
        skills = validated_data.pop('skills', '')
        experience = validated_data.pop('experience', 0)

        user = User.objects.create_user(
            password=password,
            **validated_data
        )

        if user.role == 'PUBLIC':

            PublicProfile.objects.create(
                user=user,
                address=address
            )

        elif user.role == 'VOLUNTEER':

            VolunteerProfile.objects.create(
                user=user,
                address=address,
                skills=skills,
                experience=experience,
                is_approved=False
            )

        return user


class MyProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'first_name',
            'last_name',
            'email',
            'phone',
            'role',
        ]

        read_only_fields = [
            'id',
            'username',
            'role',
        ]