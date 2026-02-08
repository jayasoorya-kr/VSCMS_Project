from rest_framework import viewsets, permissions
from .models import ServiceRequest
from .serializers import ServiceRequestSerializer

class ServiceRequestViewSet(viewsets.ModelViewSet):
    serializer_class = ServiceRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        print(f"🔍 DEBUG: User Logged In: {user.email} | Role: {getattr(user, 'role', 'Unknown')}")

        # 1. ADMIN: Sees EVERYTHING
        if user.is_superuser or getattr(user, 'role', '') == 'ADMIN':
            return ServiceRequest.objects.all().order_by('-created_at')

        # 2. VENDOR: Sees ONLY tickets assigned to them
        if getattr(user, 'role', '') == 'VENDOR':
            # Logic: Match the User's Email to the Vendor's Contact Details (Case Insensitive)
            queryset = ServiceRequest.objects.filter(vendor__contact_details__iexact=user.email).order_by('-created_at')
            print(f"🔍 DEBUG: Vendor Filter found {queryset.count()} tickets for {user.email}")
            return queryset

        # 3. STAFF: Sees ONLY tickets they created
        return ServiceRequest.objects.filter(created_by=user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)