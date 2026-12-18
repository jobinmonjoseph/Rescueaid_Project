from django.shortcuts import get_object_or_404

from rest_framework.views import APIView
from rest_framework.permissions import IsAdminUser, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status, generics
from rest_framework.exceptions import PermissionDenied

from project.models import VolunteerProfile

from rescue_reports.models import (
    HumanRescueReport,
    AnimalRescueReport,
)

from rescue_reports.serializers import (
    HumanRescueReportSerializer,
    AnimalRescueReportSerializer,
)


class AssignVolunteerView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request):
        report_type = request.data.get("report_type")
        report_id = request.data.get("report_id")
        volunteer_id = request.data.get("volunteer_id")

        if report_type not in ["human", "animal"]:
            return Response(
                {"error": "report_type must be 'human' or 'animal'."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not report_id or not volunteer_id:
            return Response(
                {"error": "report_id and volunteer_id are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        volunteer_profile = get_object_or_404(
            VolunteerProfile,
            user_id=volunteer_id,
            is_approved=True,
            user__is_active=True,
            user__role="VOLUNTEER"
        )

        if report_type == "human":
            report = get_object_or_404(HumanRescueReport, id=report_id)
        else:
            report = get_object_or_404(AnimalRescueReport, id=report_id)

        if report.status != "PENDING":
            return Response(
                {"error": "Only pending reports can be assigned."},
                status=status.HTTP_400_BAD_REQUEST
            )

        report.assigned_volunteer = volunteer_profile.user
        report.status = "ASSIGNED"
        report.save()

        return Response(
            {
                "message": "Volunteer assigned successfully.",
                "report_id": report.id,
                "volunteer": volunteer_profile.user.username,
                "status": report.status
            },
            status=status.HTTP_200_OK
        )


class MyAssignedHumanReportsView(generics.ListAPIView):
    serializer_class = HumanRescueReportSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.role != "VOLUNTEER":
            raise PermissionDenied(
                "Only volunteers can view assigned reports."
            )

        profile = VolunteerProfile.objects.filter(
            user=user,
            is_approved=True
        ).first()

        if profile is None:
            raise PermissionDenied(
                "Your volunteer account is not approved."
            )

        return HumanRescueReport.objects.filter(
            assigned_volunteer=user
        ).order_by("-created_at")


class MyAssignedAnimalReportsView(generics.ListAPIView):
    serializer_class = AnimalRescueReportSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.role != "VOLUNTEER":
            raise PermissionDenied(
                "Only volunteers can view assigned reports."
            )

        profile = VolunteerProfile.objects.filter(
            user=user,
            is_approved=True
        ).first()

        if profile is None:
            raise PermissionDenied(
                "Your volunteer account is not approved."
            )

        return AnimalRescueReport.objects.filter(
            assigned_volunteer=user
        ).order_by("-created_at")


class UpdateRescueReportStatusView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, report_type, report_id):
        user = request.user

        if user.role != "VOLUNTEER":
            raise PermissionDenied(
                "Only volunteers can update rescue report status."
            )

        profile = VolunteerProfile.objects.filter(
            user=user,
            is_approved=True
        ).first()

        if profile is None:
            raise PermissionDenied(
                "Your volunteer account is not approved."
            )

        if report_type == "human":
            report = get_object_or_404(
                HumanRescueReport,
                id=report_id,
                assigned_volunteer=user
            )

        elif report_type == "animal":
            report = get_object_or_404(
                AnimalRescueReport,
                id=report_id,
                assigned_volunteer=user
            )

        else:
            return Response(
                {"error": "Invalid report type."},
                status=status.HTTP_400_BAD_REQUEST
            )

        new_status = request.data.get("status")

        allowed_transitions = {
            "ASSIGNED": ["UNDER_REVIEW"],
            "UNDER_REVIEW": ["IN_PROGRESS"],
            "IN_PROGRESS": ["RESOLVED"],
        }

        if new_status not in allowed_transitions.get(report.status, []):
            return Response(
                {
                    "error": (
                        f"Cannot change status from {report.status} "
                        f"to {new_status}."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        report.status = new_status
        report.save()

        return Response(
            {
                "message": "Report status updated successfully.",
                "report_id": report.id,
                "status": report.status
            },
            status=status.HTTP_200_OK
        )


class VolunteerApprovalView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, volunteer_id):
        profile = get_object_or_404(
            VolunteerProfile,
            user_id=volunteer_id,
            user__role="VOLUNTEER"
        )

        is_approved = request.data.get("is_approved")

        if not isinstance(is_approved, bool):
            return Response(
                {"error": "is_approved must be true or false."},
                status=status.HTTP_400_BAD_REQUEST
            )

        profile.is_approved = is_approved
        profile.save()

        return Response(
            {
                "message": "Volunteer approval updated.",
                "volunteer_id": volunteer_id,
                "is_approved": profile.is_approved
            },
            status=status.HTTP_200_OK
        )


class VolunteerListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        volunteers = VolunteerProfile.objects.select_related("user").all()

        data = [
            {
                "user_id": volunteer.user.id,
                "username": volunteer.user.username,
                "email": volunteer.user.email,
                "phone": volunteer.user.phone,
                "skills": volunteer.skills,
                "experience": volunteer.experience,
                "availability": volunteer.availability,
                "address": volunteer.address,
                "is_approved": volunteer.is_approved,
            }
            for volunteer in volunteers
        ]

        return Response(data)


class PendingHumanReportsView(generics.ListAPIView):
    serializer_class = HumanRescueReportSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        return HumanRescueReport.objects.filter(
            status="PENDING"
        ).order_by("-created_at")


class PendingAnimalReportsView(generics.ListAPIView):
    serializer_class = AnimalRescueReportSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        return AnimalRescueReport.objects.filter(
            status="PENDING"
        ).order_by("-created_at")


class ReviewRescueReportView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, report_type, report_id):
        if report_type == "human":
            report = get_object_or_404(
                HumanRescueReport,
                id=report_id
            )

        elif report_type == "animal":
            report = get_object_or_404(
                AnimalRescueReport,
                id=report_id
            )

        else:
            return Response(
                {"error": "Invalid report type."},
                status=status.HTTP_400_BAD_REQUEST
            )

        new_status = request.data.get("status")

        allowed_transitions = {
            "PENDING": ["REJECTED"],
        }

        if new_status not in allowed_transitions.get(report.status, []):
            return Response(
                {
                    "error": (
                        f"Cannot change status from {report.status} "
                        f"to {new_status}."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        report.status = new_status
        report.save()

        return Response(
            {
                "message": "Report rejected successfully.",
                "report_id": report.id,
                "status": report.status
            },
            status=status.HTTP_200_OK
        )