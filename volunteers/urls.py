from django.urls import path
from .views import AssignVolunteerView
from .views import MyAssignedHumanReportsView, MyAssignedAnimalReportsView,UpdateRescueReportStatusView,VolunteerApprovalView, VolunteerListView
from .views import PendingHumanReportsView,PendingAnimalReportsView,ReviewRescueReportView
urlpatterns = [
    path("assign_volunteer/", AssignVolunteerView.as_view(), name="assign-volunteer"),
    path("my-assigned/human/", MyAssignedHumanReportsView.as_view(), name="my-assigned-human-reports"),
    path("my-assigned/animal/", MyAssignedAnimalReportsView.as_view(), name="my-assigned-animal-reports"),
    path("update-status/<str:report_type>/<int:report_id>/", UpdateRescueReportStatusView.as_view(),name="update-rescue-report-status"),
    path("approve/<int:volunteer_id>/",VolunteerApprovalView.as_view(),name="approve-volunteer"),
    path("list/", VolunteerListView.as_view(), name="volunteer-list"),
    path("pending-reports/human/",PendingHumanReportsView.as_view(),name="pending-human-reports",),
    path("pending-reports/animal/",PendingAnimalReportsView.as_view(),name="pending-animal-reports",),
    path("review/<str:report_type>/<int:report_id>/",ReviewRescueReportView.as_view(),name="review-rescue-report",),


]