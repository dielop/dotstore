from rest_framework.routers import SimpleRouter, DefaultRouter
from .views import ProductViewSet

router = SimpleRouter()
router.register(r"products", ProductViewSet, basename="products")

urlpatterns = router.urls