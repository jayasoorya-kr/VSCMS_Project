from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from datetime import date, timedelta
from .models import Contract
from .serializers import ContractSerializer

class ContractViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    queryset = Contract.objects.all()
    serializer_class = ContractSerializer

    # --- Custom Action: The "Expiring Soon" Logic ---
    # endpoint: GET /api/contracts/expiring/
    @action(detail=False, methods=['get'])
    def expiring(self, request):
        today = date.today()
        thirty_days_later = today + timedelta(days=30)
        
        # Logic: Find contracts ending between TODAY and 30 DAYS from now
        expiring_contracts = Contract.objects.filter(
            end_date__range=[today, thirty_days_later]
        )
        
        serializer = self.get_serializer(expiring_contracts, many=True)
        return Response(serializer.data)