import random
from rest_framework import viewsets, parsers, status
from rest_framework.decorators import action
from django.shortcuts import render
from .serializers import CustomTokenObtainPairSerializer, UserSerializer
from .models import CustomUser
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView


# Create your views here.
FIRST_NAMES = ["Alice", "Bob", "Charlie", "Diana", "Eve", "Frank"]
LAST_NAMES = ["Smith", "Johnson", "Brown", "Taylor", "Anderson", "Lee"]
DOMAINS = ["example.com", "test.com", "mail.com"]


def generate_random_users(n=5): #Функція для генерації рандомних користувачів
    created_users = [] #Створення пустого списку користувачів

    for _ in range(n):
        while True:
            username = f"user{random.randint(1000, 9999)}"
            if not CustomUser.objects.filter(username=username).exists():
                break

        first_name = random.choice(FIRST_NAMES) #Змінна з рандомним ім'ям
        last_name = random.choice(LAST_NAMES)
        #Змінна з рандомним прізвишщем
        email = f"{first_name.lower()}.{last_name.lower()}@{random.choice(DOMAINS)}" #Створення пошти

        user = CustomUser.objects.create(
            username=username,
            first_name=first_name,
            last_name=last_name,
            email=email
        ) #Створення нового користувача з рандомними даними
        created_users.append(user) #Збереження в бд цього користувача

    return created_users #Повернення списка користувачів

class UserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = CustomUser.objects.all() #Отримання всіх користувачів
    serializer_class = UserSerializer #Збереження серіалізотора
    parser_classes = [parsers.MultiPartParser, parsers.FormParser] #Збереження форматів, які можна використовувати

    @action(detail=False, methods=["post"])
    def generate(self, request):
        users = generate_random_users(5) #Змінна зі згенерованими користувачами
        serializer = self.get_serializer(users, many=True) #Серіалізація цих коистувачів
        return Response(serializer.data) #Повернення списку цих користувачів
    
class LoginView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer #Змінна з серіалізтором

    def post(self, request, *args, **kwargs):
        # print('-------working login--------')
        serializer = self.get_serializer(data=request.data) #Передача данних з request.data у серіалізатор
        # print("-----data server------", serializer)
        try:
            serializer.is_valid(raise_exception=True)  #Перевірка данних на валідність
        except Exception as e:
            return Response({"detail": "Invalid credentials"}, status=401) #У випадку помилки - повернення Invalid credentials

        return Response(serializer.validated_data, status=status.HTTP_200_OK) #Якщо помилки не виникло - повернення данні серіалізатора