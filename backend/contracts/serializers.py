from rest_framework import serializers
from .models import Contract

class ContractSerializer(serializers.ModelSerializer):
    # 1. Fetch the actual Vendor Name instead of just the ID
    vendor_name = serializers.CharField(source='vendor.name', read_only=True)
    
    # 2. Fetch the calculated Status from the Model
    status = serializers.ReadOnlyField()

    class Meta:
        model = Contract
        # 3. Ensure 'vendor_name' and 'name' are included in the fields list
        fields = [
            'id', 
            'vendor',         # The ID (for logic)
            'vendor_name',    # The Name (for display)
            'name',           # Contract Name
            'start_date', 
            'end_date', 
            'cost', 
            'status', 
            'document'
        ]