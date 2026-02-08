from rest_framework import generics, status, views
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from .serializers import UserRegistrationSerializer, EmailTokenObtainPairSerializer, PendingUserSerializer
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.permissions import AllowAny, IsAdminUser

User = get_user_model()

# --- Registration ---
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserRegistrationSerializer
    permission_classes = [AllowAny]

# --- Custom Login (EMAIL ONLY) ---
class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = EmailTokenObtainPairSerializer

# --- Admin: List Pending Users ---
class PendingUsersListView(generics.ListAPIView):
    serializer_class = PendingUserSerializer
    permission_classes = [IsAdminUser] 

    def get_queryset(self):
        return User.objects.filter(is_active=False)

# --- Admin: Approve User ---
class ApproveUserView(views.APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, pk):
        try:
            user = User.objects.get(pk=pk)
            user.is_active = True
            user.save()
            return Response({"message": f"User approved!"}, status=status.HTTP_200_OK)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

# --- Admin: Reject User ---
class RejectUserView(views.APIView):
    permission_classes = [IsAdminUser]

    def delete(self, request, pk):
        try:
            user = User.objects.get(pk=pk)
            user.delete() 
            return Response({"message": "User removed."}, status=status.HTTP_200_OK)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)