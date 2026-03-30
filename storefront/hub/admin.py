from django.contrib import admin
from .models import Developer, ClientRequest


@admin.register(Developer)
class DeveloperAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'availability', 'created_at')
    search_fields = ('name', 'email', 'skills')
    list_filter = ('availability',)


@admin.register(ClientRequest)
class ClientRequestAdmin(admin.ModelAdmin):
    list_display = ('client_name', 'budget', 'developer', 'created_at')
    search_fields = ('client_name', 'project_description')
    list_filter = ('developer',)
