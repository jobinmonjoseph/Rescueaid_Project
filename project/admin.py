from django.contrib import admin

# Register your models here.

from django.contrib import admin
from .models import PublicProfile, VolunteerProfile, AdminProfile


@admin.register(PublicProfile)
class PublicProfileAdmin(admin.ModelAdmin):

    list_display = ('user', 'address', 'date_of_birth', 'created_at')
    search_fields = ('user__username', 'user__email')


@admin.register(VolunteerProfile)
class VolunteerProfileAdmin(admin.ModelAdmin):

    list_display = ('user', 'experience', 'availability', 'created_at')
    list_filter = ('availability',)
    search_fields = ('user__username', 'user__email')


@admin.register(AdminProfile)
class AdminProfileAdmin(admin.ModelAdmin):

    list_display = ('user', 'department', 'designation', 'created_at')
    search_fields = ('user__username', 'user__email')
