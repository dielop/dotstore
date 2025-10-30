from django.urls import path, include
from django.conf import settings

urlpatterns = [
    path(f"{settings.API_PATH}users/", include("users.urls")),
    path(f"{settings.API_PATH}products/", include("products.urls")),
]
