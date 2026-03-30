from django.urls import path
from . import views

app_name = 'hub'

urlpatterns = [
    path('', views.home, name='home'),
    path('developers/', views.developer_list, name='developer_list'),
    path('requests/', views.clientrequest_list, name='clientrequest_list'),
    path('developers/add/', views.developer_create, name='developer_create'),
    path('requests/add/', views.clientrequest_create, name='clientrequest_create'),
]