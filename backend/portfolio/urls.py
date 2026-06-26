from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/bio/', include('bio.urls')),
    path('api/education/', include('education.urls')),
    path('api/skills/', include('skills.urls')),
    path('api/experience/', include('experience.urls')),
    path('api/projects/', include('projects.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
