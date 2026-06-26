from django.contrib import admin
from .models import Project

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'is_featured', 'github_url', 'live_url', 'order')
    list_filter = ('is_featured',)
    list_editable = ('is_featured', 'order')
