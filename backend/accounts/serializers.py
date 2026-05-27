from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model

User = get_user_model()


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = 'username'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['username'] = serializers.CharField()
        self.fields.pop('email', None)

    def validate(self, attrs):
        from django.contrib.auth import authenticate
        from django.utils import timezone

        username = attrs.get('username')
        password = attrs.get('password')

        user = authenticate(request=self.context.get('request'), username=username, password=password)
        if not user:
            raise serializers.ValidationError('Invalid credentials. Check your email/ID and password.')
        if not user.is_active:
            raise serializers.ValidationError('This account has been deactivated.')

        self.user = user
        refresh = self.get_token(user)

        # Update last login timestamp
        user.last_login = timezone.now()
        user.save(update_fields=['last_login'])

        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': UserProfileSerializer(user).data,
        }

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['role'] = user.role
        token['full_name'] = user.full_name
        return token


class UserProfileSerializer(serializers.ModelSerializer):
    full_name = serializers.ReadOnlyField()

    class Meta:
        model = User
        fields = ['id', 'email', 'student_staff_id', 'first_name', 'last_name',
                  'full_name', 'role', 'must_change_password', 'date_joined']
        read_only_fields = ['id', 'role', 'date_joined']


class ChangePasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True, min_length=8)
    confirm_password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        if attrs['new_password'] != attrs['confirm_password']:
            raise serializers.ValidationError({'confirm_password': 'Passwords do not match.'})
        return attrs

    def validate_current_password(self, value):
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError('Current password is incorrect.')
        return value


class PasswordResetRequestSerializer(serializers.Serializer):
    username = serializers.CharField()

    def validate_username(self, value):
        try:
            if '@' in value:
                User.objects.get(email__iexact=value)
            else:
                User.objects.get(student_staff_id__iexact=value)
        except User.DoesNotExist:
            raise serializers.ValidationError('No account found with that email or ID.')
        return value
