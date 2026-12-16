from django.contrib import admin
from django.utils.html import format_html

from .models import (
    HumanRescueReport,
    AnimalRescueReport,
    HumanRescueReportImage,
    AnimalRescueReportImage,
)


# Display human report images inside the human report
class HumanRescueReportImageInline(admin.TabularInline):
    model = HumanRescueReportImage
    extra = 0


# Display animal report images inside the animal report
class AnimalRescueReportImageInline(admin.TabularInline):
    model = AnimalRescueReportImage
    extra = 0


# Common functionality for rescue reports
class RescueLocationAdminMixin:

    @admin.display(description="Report Name")
    def report_name(self, obj):
        return str(obj)

    @admin.display(description="Rescue Location")
    def location_directions(self, obj):

        if obj.latitude is None or obj.longitude is None:
            return "Location not available"

        maps_url = (
            f"https://www.google.com/maps/dir/?api=1"
            f"&destination={obj.latitude},{obj.longitude}"
        )

        return format_html(
            '<a href="{}" target="_blank">📍 Get Directions</a>',
            maps_url
        )


# Human Rescue Report Admin
@admin.register(HumanRescueReport)
class HumanRescueReportAdmin(
    RescueLocationAdminMixin,
    admin.ModelAdmin
):

    list_display = (
        "id",
        "report_name",
        "reporter",
        "incident_type",
        "status",
        "location_directions",
        "created_at",
    )

    # Both ID and report name are clickable
    list_display_links = ("id", "report_name")

    readonly_fields = ("location_directions",)

    # Display images inside the report
    inlines = [HumanRescueReportImageInline]

    # Prevent manual report creation
    def has_add_permission(self, request):
        return False


# Animal Rescue Report Admin
@admin.register(AnimalRescueReport)
class AnimalRescueReportAdmin(
    RescueLocationAdminMixin,
    admin.ModelAdmin
):

    list_display = (
        "id",
        "report_name",
        "reporter",
        "animal_type",
        "status",
        "location_directions",
        "created_at",
    )

    # Both ID and report name are clickable
    list_display_links = ("id", "report_name")

    readonly_fields = ("location_directions",)

    # Display images inside the report
    inlines = [AnimalRescueReportImageInline]

    # Prevent manual report creation
    def has_add_permission(self, request):
        return False