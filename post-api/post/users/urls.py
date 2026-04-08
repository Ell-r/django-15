from rest_framework.routers import DefaultRouter
from .views import LoginView, UserViewSet
from django.urls import path, include

router = DefaultRouter()
router.register(r'users', UserViewSet)

urlpatterns = [
    path('users/', include(router.urls)),
    path('users/login/', LoginView.as_view(), name='login'),
]