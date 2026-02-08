from rest_framework import serializers
from .models import ServiceRequest

class ServiceRequestSerializer(serializers.ModelSerializer):
    # --- THESE DEFINITIONS MUST EXIST ---
    vendor_name = serializers.CharField(source='vendor.name', read_only=True)
    created_by_name = serializers.CharField(source='created_by.email', read_only=True)
    # ------------------------------------

    class Meta:
        model = ServiceRequest
        fields = [
            'id', 
            'description', 
            'service_type', 
            'priority', 
            'status',
            'vendor', 
            'vendor_name',      # Defined above
            'created_by',       # From Model
            'created_by_name',  # Defined above
            'created_at'
        ]
        read_only_fields = ['created_by', 'status']