from rest_framework import viewsets
from .serializers import CitySerializer
from .models import City
from drf_spectacular.utils import extend_schema
from rest_framework.parsers import MultiPartParser, FormParser

@extend_schema(tags=['Cities'])
class CityViewSet(viewsets.ModelViewSet):
    queryset = City.objects.all()
    serializer_class = CitySerializer
    parser_classes = [MultiPartParser, FormParser]