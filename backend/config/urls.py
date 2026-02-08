from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from django.urls import path, include

# Import Views
from dashboard.views import DashboardMetricsView
from accounts.views import (
    RegisterView, 
    CustomTokenObtainPairView, 
    PendingUsersListView, 
    ApproveUserView, 
    RejectUserView
)
from vendors.views import VendorViewSet
from contracts.views import ContractViewSet
from service_requests.views import ServiceRequestViewSet

router = DefaultRouter()
router.register(r'vendors', VendorViewSet, basename='vendor')
router.register(r'contracts', ContractViewSet, basename='contract')
router.register(r'service-requests', ServiceRequestViewSet, basename='service-request')

urlpatterns = [
    path('admin/', admin.site.urls),

    # --- Auth & User Management ---
    path('api/auth/register/', RegisterView.as_view(), name='register'),
    path('api/auth/login/', CustomTokenObtainPairView.as_view(), name='login'),
    path('api/auth/refresh/', TokenRefreshView.as_view(), name='refresh'),
    path('api/dashboard/', include('dashboard.urls')), 
    
    # NEW: Admin Approval Endpoints
    path('api/admin/pending-users/', PendingUsersListView.as_view(), name='pending_users'),
    path('api/admin/approve-user/<int:pk>/', ApproveUserView.as_view(), name='approve_user'),
    path('api/admin/reject-user/<int:pk>/', RejectUserView.as_view(), name='reject_user'),

    # --- Main App ---
    path('api/', include(router.urls)),
    path('api/dashboard/metrics/', DashboardMetricsView.as_view(), name='dashboard_metrics'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)



    
    path('api/dashboard/', include('dashboard.urls')), 
