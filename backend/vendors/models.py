from django.db import models

class Vendor(models.Model):
    name = models.CharField(max_length=200)
    service_type = models.CharField(max_length=100) # e.g. "AC", "IT"
    
    # FIX: Ensure this is CharField or TextField, NOT ForeignKey
    contact_details = models.CharField(max_length=255, help_text="Vendor Email Address") 
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.service_type})"