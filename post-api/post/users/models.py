from django.db import models
from django.contrib.auth.models import AbstractUser

class CustomUser(AbstractUser): #Створення кастомного користувача з батьківським класом CustomUser
    image_small = models.ImageField(upload_to='images/', blank=True, null=True) #Створення додаткового поля для малого зображення
    image_medium = models.ImageField(upload_to='images/', blank=True, null=True) #Створення додаткового поля для середнього зображення
    image_large = models.ImageField(upload_to='images/', blank=True, null=True) #Створення додаткового поля для великого зображення

    def __str__(self):
        return self.email 