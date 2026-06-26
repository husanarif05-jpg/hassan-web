from django.urls import path
from .views import BioListView

urlpatterns = [
    path('', BioListView.as_view(), name='bio-list'),
]
