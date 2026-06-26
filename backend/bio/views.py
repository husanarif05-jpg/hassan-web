from rest_framework import generics
from .models import Bio
from .serializers import BioSerializer

class BioListView(generics.ListAPIView):
    queryset = Bio.objects.all()
    serializer_class = BioSerializer
