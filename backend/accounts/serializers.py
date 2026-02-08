from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.tokens import RefreshToken

User = get_user_model()

# --- 1. Basic User Serializer ---
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

# --- 2. Registration Serializer (Sign Up) ---
class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    role = serializers.ChoiceField(choices=['STAFF', 'VENDOR'], write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role']

    def create(self, validated_data):
        role_name = validated_data.pop('role')
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            is_active=False  # Must be approved by Admin
        )
        group, _ = Group.objects.get_or_create(name=role_name)
        user.groups.add(group)
        return user

# --- 3. Email Login Serializer (STRICT EMAIL ONLY) ---
class EmailTokenObtainPairSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        email = attrs.get('email')
        password = attrs.get('password')

        # 1. Find User by Email
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            raise serializers.ValidationError({"detail": "No account found with this email."})

        # 2. Check Password
        if not user.check_password(password):
            raise serializers.ValidationError({"detail": "Incorrect password."})

        # 3. Check Active Status
        if not user.is_active:
            raise serializers.ValidationError({"detail": "Account is inactive. Please wait for Admin approval."})

        # 4. Generate Tokens
        refresh = RefreshToken.for_user(user)

        # 5. Get Role
        role = 'ADMIN'
        if user.groups.exists():
            role = user.groups.first().name.upper()

        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'role': role,
            'email': user.email,
            'user_id': user.id
        }

# --- 4. Pending User Serializer (For Admin Dashboard) ---
class PendingUserSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()
    date_joined = serializers.DateTimeField(format="%Y-%m-%d %H:%M")

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'date_joined']

    def get_role(self, obj):
        if obj.groups.exists():
            return obj.groups.first().name
        return "No Role"