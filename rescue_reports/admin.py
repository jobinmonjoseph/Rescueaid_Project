from django.contrib import admin
from django.utils.html import format_html

from .models import (
    HumanRescueReport,
    AnimalRescueReport,
    HumanRescueReportImage,
    AnimalRescueReportImage,
)


class HumanRescueReportImageInline(admin.TabularInline):
    model = HumanRescueReportImage
    extra = 0


class AnimalRescueReportImageInline(admin.TabularInline):
    model = AnimalRescueReportImage
    extra = 0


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

    def save_model(self, request, obj, form, change):
        if obj.assigned_volunteer and obj.status == "PENDING":
            obj.status = "ASSIGNED"

        super().save_model(request, obj, form, change)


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

    list_display_links = ("id", "report_name")
    readonly_fields = ("location_directions",)
    inlines = [HumanRescueReportImageInline]

    def has_add_permission(self, request):
        return False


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

    list_display_links = ("id", "report_name")
    readonly_fields = ("location_directions",)
    inlines = [AnimalRescueReportImageInline]

    def has_add_permission(self, request):
        return False