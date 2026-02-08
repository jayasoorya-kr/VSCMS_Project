from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from datetime import timedelta
from vendors.models import Vendor
from contracts.models import Contract
from service_requests.models import ServiceRequest

class DashboardMetricsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        today = timezone.now().date()
        
        # --- 1. CONTRACT METRICS ---
        total_contracts = Contract.objects.count()
        active_contracts = 0
        expiring_soon = 0
        expired = 0

        # We have to check status logic manually since it's a property, 
        # or use DB filtering for speed. Let's use DB filtering here:
        expired = Contract.objects.filter(end_date__lt=today).count()
        expiring_soon = Contract.objects.filter(
            end_date__gte=today, 
            end_date__lte=today + timedelta(days=30)
        ).count()
        active_contracts = total_contracts - (expired + expiring_soon)

        # --- 2. SERVICE REQUEST METRICS ---
        total_requests = ServiceRequest.objects.count()
        open_requests = ServiceRequest.objects.filter(status='OPEN').count()
        pending_requests = ServiceRequest.objects.filter(status__in=['ASSIGNED', 'IN_PROGRESS']).count()
        completed_requests = ServiceRequest.objects.filter(status='COMPLETED').count()

        # --- 3. VENDOR METRICS ---
        total_vendors = Vendor.objects.count()

        data = {
            "total_vendors": total_vendors,
            "contracts": {
                "total": total_contracts,
                "active": active_contracts,
                "expiring": expiring_soon,
                "expired": expired
            },
            "requests": {
                "total": total_requests,
                "open": open_requests,
                "pending": pending_requests,
                "completed": completed_requests
            }
        }
        return Response(data)