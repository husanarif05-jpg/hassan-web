from rest_framework import generics
from .models import Education
from .serializers import EducationSerializer

class EducationListView(generics.ListAPIView):
    queryset = Education.objects.all()
    serializer_class = EducationSerializer
