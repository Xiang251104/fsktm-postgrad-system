from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser


@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    list_display = ['email', 'student_staff_id', 'full_name', 'role', 'must_change_password', 'is_active']
    list_filter = ['role', 'is_active', 'must_change_password']
    search_fields = ['email', 'student_staff_id', 'first_name', 'last_name']
    ordering = ['email']

    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Personal Info', {'fields': ('first_name', 'last_name', 'student_staff_id')}),
        ('Role & Access', {'fields': ('role', 'must_change_password', 'is_active', 'is_staff', 'is_superuser')}),
        ('Permissions', {'fields': ('groups', 'user_permissions')}),
    )

    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'first_name', 'last_name', 'student_staff_id', 'role', 'password1', 'password2'),
        }),
    )
