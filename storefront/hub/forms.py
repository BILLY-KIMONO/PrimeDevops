from django import forms
from .models import Developer, ClientRequest


class DeveloperForm(forms.ModelForm):
    class Meta:
        model = Developer
        fields = ['name', 'skills', 'email', 'availability']


class ClientRequestForm(forms.ModelForm):
    class Meta:
        model = ClientRequest
        fields = ['client_name', 'project_description', 'budget', 'developer']
