from rest_framework.viewsets import ModelViewSet
from rest_framework import status
from .models import Department
from .serializers import DepartmentSerializer
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema

# Create your views here.
@extend_schema(tags=['Departments'])
class DepartmentViewSet(ModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer
    parser_classes = [MultiPartParser, FormParser]
 
    def get_queryset(self):
        city_id = self.request.query_params.get("city_id")
        queryset = super().get_queryset()

        if city_id:
            queryset = queryset.filter(city_id = city_id)
        
        
        return queryset