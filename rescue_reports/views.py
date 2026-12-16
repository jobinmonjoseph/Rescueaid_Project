
# Create your views here.
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser

from .models import HumanRescueReport, AnimalRescueReport
from rest_framework.exceptions import PermissionDenied

from .serializers import (
    HumanRescueReportSerializer,
    AnimalRescueReportSerializer
)


class HumanRescueReportCreateView(generics.CreateAPIView):

    queryset = HumanRescueReport.objects.all()

    serializer_class = HumanRescueReportSerializer

    permission_classes = [IsAuthenticated]

    parser_classes = [MultiPartParser, FormParser]

    def perform_create(self, serializer):

        if self.request.user.role != 'PUBLIC':
            raise PermissionDenied(
            "Only public users can submit rescue reports."
        )

        serializer.save(reporter=self.request.user)


class AnimalRescueReportCreateView(generics.CreateAPIView):

    queryset = AnimalRescueReport.objects.all()

    serializer_class = AnimalRescueReportSerializer

    permission_classes = [IsAuthenticated]

    parser_classes = [MultiPartParser, FormParser]

    def perform_create(self, serializer):

        if self.request.user.role != 'PUBLIC':
            raise PermissionDenied(
            "Only public users can submit rescue reports."
        )

        serializer.save(reporter=self.request.user)

class HumanRescueReportListView(generics.ListAPIView):

    serializer_class = HumanRescueReportSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != 'PUBLIC':
            raise PermissionDenied(
                "Only public users can view their rescue reports."
            )

        return HumanRescueReport.objects.filter(
            reporter=self.request.user
        ).order_by('-created_at')


class AnimalRescueReportListView(generics.ListAPIView):

    serializer_class = AnimalRescueReportSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != 'PUBLIC':
            raise PermissionDenied(
                "Only public users can view their rescue reports."
            )

        return AnimalRescueReport.objects.filter(
            reporter=self.request.user
        ).order_by('-created_at')

class HumanRescueReportDetailView(generics.RetrieveAPIView):

    serializer_class = HumanRescueReportSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != 'PUBLIC':
            raise PermissionDenied(
                "Only public users can view their rescue reports."
            )

        return HumanRescueReport.objects.filter(
            reporter=self.request.user
        )


class AnimalRescueReportDetailView(generics.RetrieveAPIView):

    serializer_class = AnimalRescueReportSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != 'PUBLIC':
            raise PermissionDenied(
                "Only public users can view their rescue reports."
            )

        return AnimalRescueReport.objects.filter(
            reporter=self.request.user
        )

