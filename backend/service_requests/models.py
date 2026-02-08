from django.db import models
from django.contrib.auth import get_user_model
from vendors.models import Vendor

User = get_user_model()

class ServiceRequest(models.Model):
    SERVICE_TYPES = [
        ('AC', 'Air Conditioning'),
        ('IT', 'IT Support'),
        ('PLUMBING', 'Plumbing'),
        ('CCTV', 'CCTV & Security'),
        ('CLEANING', 'Cleaning'),
    ]
    
    PRIORITY_LEVELS = [
        ('LOW', 'Low'),
        ('MEDIUM', 'Medium'),
        ('HIGH', 'High'),
        ('CRITICAL', 'Critical'),
    ]

    STATUS_CHOICES = [
        ('OPEN', 'Open'),
        ('ASSIGNED', 'Assigned'),
        ('IN_PROGRESS', 'In Progress'),
        ('COMPLETED', 'Completed'),
    ]

    description = models.TextField()
    service_type = models.CharField(max_length=50, choices=SERVICE_TYPES)
    priority = models.CharField(max_length=20, choices=PRIORITY_LEVELS, default='MEDIUM')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='OPEN')
    
    # Relationships
    vendor = models.ForeignKey(Vendor, on_delete=models.SET_NULL, null=True, blank=True, related_name='requests')
    
    # THIS FIELD IS CRITICAL - IF MISSING, THE SERIALIZER WILL CRASH
    created_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name='raised_requests')
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.service_type} - {self.status}"