from django.db import models
from vendors.models import Vendor
from datetime import date

class Contract(models.Model):
    # Foreign Key linking this contract to a specific Vendor
    vendor = models.ForeignKey(Vendor, on_delete=models.CASCADE, related_name='contracts')
    
    # Contract details
    start_date = models.DateField()
    end_date = models.DateField()
    
    # PDF Upload for the actual contract document
    document = models.FileField(upload_to='contract_documents/', null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    # Core Differentiator: Dynamic Expiry Logic
    @property
    def status(self):
        today = date.today()
        
        # If today is past the end date
        if today > self.end_date:
            return "Expired"
            
        # If the end date is within the next 30 days
        elif (self.end_date - today).days <= 30:
            return "Expiring Soon"
            
        # Otherwise, it's good to go
        else:
            return "Active"

    def __str__(self):
        return f"Contract: {self.vendor.name} | Status: {self.status}"