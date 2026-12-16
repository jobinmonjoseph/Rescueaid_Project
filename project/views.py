from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import PublicProfile, VolunteerProfile, AdminProfile
from .serializers import (
    PublicProfileSerializer,
    VolunteerProfileSerializer,
    AdminProfileSerializer,
)


# PUBLIC PROFILE

class PublicProfileListView(generics.ListAPIView):
    serializer_class = PublicProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return PublicProfile.objects.filter(user=self.request.user)


class PublicProfileDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = PublicProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return PublicProfile.objects.filter(user=self.request.user)


# VOLUNTEER PROFILE

class VolunteerProfileListView(generics.ListAPIView):
    serializer_class = VolunteerProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return VolunteerProfile.objects.filter(user=self.request.user)


class VolunteerProfileDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = VolunteerProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return VolunteerProfile.objects.filter(user=self.request.user)


# ADMIN PROFILE

class AdminProfileListCreateView(generics.ListCreateAPIView):
    serializer_class = AdminProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return AdminProfile.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        if not self.request.user.is_staff:
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied(
                "Only staff administrators can create this profile."
            )

        serializer.save(user=self.request.user)


class AdminProfileDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AdminProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return AdminProfile.objects.filter(user=self.request.user)
