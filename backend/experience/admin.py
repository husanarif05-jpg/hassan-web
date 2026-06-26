from django.contrib import admin
from .models import Experience

@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ('title', 'company_or_institution', 'type', 'start_date', 'end_date', 'is_current')
    list_filter = ('type', 'is_current')
