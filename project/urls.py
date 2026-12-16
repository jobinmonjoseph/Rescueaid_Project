from django.urls import path
from . import views

urlpatterns = [

    # Public Profile
    path(
        'public/',
        views.PublicProfileListView.as_view(),
        name='public-profile-list'
    ),

    path(
        'public/<int:pk>/',
        views.PublicProfileDetailView.as_view(),
        name='public-profile-detail'
    ),

    # Volunteer Profile
    path(
        'volunteer/',
        views.VolunteerProfileListView.as_view(),
        name='volunteer-profile-list'
    ),

    path(
        'volunteer/<int:pk>/',
        views.VolunteerProfileDetailView.as_view(),
        name='volunteer-profile-detail'
    ),

    # Admin Profile
    path(
        'admin-profile/',
        views.AdminProfileListCreateView.as_view(),
        name='admin-profile-list'
    ),

    path(
        'admin-profile/<int:pk>/',
        views.AdminProfileDetailView.as_view(),
        name='admin-profile-detail'
    ),
]