from django.shortcuts import render, redirect
from .models import Developer, ClientRequest
from .forms import DeveloperForm, ClientRequestForm


def home(request):
    developer_count = Developer.objects.count()
    request_count = ClientRequest.objects.count()
    return render(request, 'hub/home.html', {
        'developer_count': developer_count,
        'request_count': request_count,
    })


def developer_list(request):
    developers = Developer.objects.all().order_by('name')
    return render(request, 'hub/developer_list.html', {'developers': developers})


def clientrequest_list(request):
    requests = ClientRequest.objects.select_related('developer').all().order_by('-created_at')
    return render(request, 'hub/clientrequest_list.html', {'requests': requests})


def developer_create(request):
    if request.method == 'POST':
        form = DeveloperForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('hub:developer_list')
    else:
        form = DeveloperForm()
    return render(request, 'hub/developer_form.html', {'form': form})


def clientrequest_create(request):
    if request.method == 'POST':
        form = ClientRequestForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('hub:clientrequest_list')
    else:
        form = ClientRequestForm()
    return render(request, 'hub/clientrequest_form.html', {'form': form})
