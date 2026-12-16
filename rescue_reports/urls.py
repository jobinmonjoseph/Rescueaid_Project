from django.urls import path

from .views import (
    HumanRescueReportCreateView,
    AnimalRescueReportCreateView,
    HumanRescueReportListView,
    AnimalRescueReportListView,
    HumanRescueReportDetailView,
    AnimalRescueReportDetailView
)


urlpatterns = [

    path(
        'human/',
        HumanRescueReportCreateView.as_view(),
        name='human-rescue-create'
    ),

    path(
        'animal/',
        AnimalRescueReportCreateView.as_view(),
        name='animal-rescue-create'
    ),

    path('human/my-reports/', HumanRescueReportListView.as_view(), name='human-report-history'),

    path('animal/my-reports/', AnimalRescueReportListView.as_view(), name='animal-report-history'),

    path(
    'human/<int:pk>/',
    HumanRescueReportDetailView.as_view(),
    name='human-report-detail'
    ),

    path(
        'animal/<int:pk>/',
        AnimalRescueReportDetailView.as_view(),
        name='animal-report-detail'
    ),

    

    

]