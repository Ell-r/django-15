from .models import CustomUser
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class UserSerializer(serializers.ModelSerializer): #Серіалізатор для користувача
    class Meta:
        model = CustomUser
        fields = [ #Поля, які необхідно серіалізувати
            'id', 
            'username', 
            'email', 
            'first_name', 
            'last_name', 
            'image_small', 
            'image_medium', 
            'image_large'
        ]

class CustomTokenObtainPairSerializer (TokenObtainPairSerializer): #Серіалізатор, який видає jwt-токени (access та refresh)
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        token['id'] = user.id
        token['username'] = user.username
        token['email'] = user.email
        # token['phone'] = user.phone if user.phone else None
        token['image'] = user.image_small.url if user.image_small else None
        token['date_joined'] = user.date_joined.strftime('%Y-%m-%d %H:%M:%S')

        return token