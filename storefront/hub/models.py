from django.db import models


class Developer(models.Model):
    name = models.CharField(max_length=150)
    skills = models.TextField(help_text='Comma-separated skills list')
    email = models.EmailField(unique=True)
    availability = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class ClientRequest(models.Model):
    client_name = models.CharField(max_length=150)
    project_description = models.TextField()
    budget = models.DecimalField(max_digits=12, decimal_places=2)
    developer = models.ForeignKey(Developer, null=True, blank=True, on_delete=models.SET_NULL)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.client_name} - {self.project_description[:40]}"
