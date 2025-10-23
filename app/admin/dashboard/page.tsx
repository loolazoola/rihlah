'use client';

import { useEffect, useState } from 'react';
import { ProtectedRoute } from '@/components/protected-route';
import { AdminHeader } from '@/components/admin/admin-header';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Users, DollarSign, CheckCircle, Clock } from 'lucide-react';

interface DashboardStats {
  totalRegistrations: number;
  confirmedRegistrations: number;
  pendingRegistrations: number;
  totalRevenue: number;
}

interface Registration {
  id: string;
  user_id: string;
  package_id: string;
  status: string;
  total_amount: number;
  created_at: string;
  user_email?: string;
  package_name?: string;
}

function DashboardContent() {
  const [stats, setStats] = useState<DashboardStats>({
    totalRegistrations: 0,
    confirmedRegistrations: 0,
    pendingRegistrations: 0,
    totalRevenue: 0,
  });
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch registrations with related data
        const { data: regsData, error: regsError } = await supabase
          .from('registrations')
          .select(
            `
            id,
            user_id,
            package_id,
            status,
            total_amount,
            created_at,
            profiles:user_id(id),
            packages:package_id(id, name)
          `
          )
          .order('created_at', { ascending: false })
          .limit(10);

        if (regsError) throw regsError;

        // Fetch all registrations for stats
        const { data: allRegs, error: statsError } = await supabase
          .from('registrations')
          .select('status, total_amount');

        if (statsError) throw statsError;

        // Calculate stats
        const totalRegistrations = allRegs?.length || 0;
        const confirmedRegistrations =
          allRegs?.filter((r) => r.status === 'CONFIRMED').length || 0;
        const pendingRegistrations =
          allRegs?.filter((r) => r.status === 'AWAITING_PAYMENT').length || 0;
        const totalRevenue =
          allRegs?.reduce((sum, r) => sum + (r.total_amount || 0), 0) || 0;

        setStats({
          totalRegistrations,
          confirmedRegistrations,
          pendingRegistrations,
          totalRevenue,
        });

        // Format registrations data
        const formattedRegs = regsData?.map((reg: any) => ({
          ...reg,
          user_email: reg.profiles?.id || 'N/A',
          package_name: reg.packages?.name || 'N/A',
        })) || [];

        setRegistrations(formattedRegs);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; variant: any }> = {
      DRAFT: { label: 'Draft', variant: 'secondary' },
      AWAITING_PAYMENT: { label: 'Awaiting Payment', variant: 'outline' },
      AWAITING_CONFIRMATION: { label: 'Awaiting Confirmation', variant: 'outline' },
      CONFIRMED: { label: 'Confirmed', variant: 'default' },
      PENDING: { label: 'Pending', variant: 'destructive' },
      REJECTED: { label: 'Rejected', variant: 'destructive' },
    };

    const config = statusConfig[status] || { label: status, variant: 'secondary' };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600 mt-2">Welcome to the RKS #3 Event Admin Panel</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Registrations */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Registrations</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalRegistrations}</div>
              <p className="text-xs text-gray-500 mt-1">All registrations</p>
            </CardContent>
          </Card>

          {/* Confirmed Registrations */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.confirmedRegistrations}</div>
              <p className="text-xs text-gray-500 mt-1">
                {stats.totalRegistrations > 0
                  ? `${Math.round((stats.confirmedRegistrations / stats.totalRegistrations) * 100)}%`
                  : '0%'}{' '}
                of total
              </p>
            </CardContent>
          </Card>

          {/* Pending Payments */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingRegistrations}</div>
              <p className="text-xs text-gray-500 mt-1">Awaiting payment</p>
            </CardContent>
          </Card>

          {/* Total Revenue */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₱{stats.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-gray-500 mt-1">Confirmed payments</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Registrations Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Registrations</CardTitle>
            <CardDescription>Latest 10 registrations from the system</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                  <p className="text-gray-600">Loading registrations...</p>
                </div>
              </div>
            ) : registrations.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Package</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registrations.map((reg) => (
                      <TableRow key={reg.id}>
                        <TableCell className="font-medium text-sm">{reg.user_email}</TableCell>
                        <TableCell className="text-sm">{reg.package_name}</TableCell>
                        <TableCell className="text-sm">₱{reg.total_amount.toLocaleString()}</TableCell>
                        <TableCell>{getStatusBadge(reg.status)}</TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {new Date(reg.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No registrations yet</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Package Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">Manage event packages and add-ons</p>
              <Button className="w-full" variant="outline">
                Manage Packages
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">FAQ Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">Edit frequently asked questions</p>
              <Button className="w-full" variant="outline">
                Manage FAQs
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Email Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">Configure email notifications</p>
              <Button className="w-full" variant="outline" disabled>
                Manage Templates
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <DashboardContent />
    </ProtectedRoute>
  );
}

