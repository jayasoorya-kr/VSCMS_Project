from django.contrib.auth.backends import ModelBackend
from django.contrib.auth import get_user_model

User = get_user_model()

class EmailBackend(ModelBackend):
    """
    Custom Authentication Backend to allow login with Email.
    """
    def authenticate(self, request, username=None, password=None, **kwargs):
        # 1. Accept either 'username' or 'email' as the identifier
        email = kwargs.get('email', username)

        try:
            # 2. Try to find the user by their email address
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return None

        # 3. Check the password and if the user is active
        if user.check_password(password) and self.user_can_authenticate(user):
            return user
        return None