from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Vendor
from .serializers import VendorSerializer

class VendorViewSet(viewsets.ModelViewSet):
    # Only logged-in users can see/edit vendors
    permission_classes = [IsAuthenticated]
    
    queryset = Vendor.objects.all()
    serializer_class = VendorSerializer