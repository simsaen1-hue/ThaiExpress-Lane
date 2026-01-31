"use client";

import { useState } from "react";
import { dashboardOrders, type DashboardOrder, type OrderStatus } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const statusOptions: OrderStatus[] = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Canceled'];

const getStatusBadgeClass = (status: OrderStatus) => {
    switch (status) {
        case 'Delivered': return 'bg-green-500 hover:bg-green-500/90 text-primary-foreground';
        case 'Out for Delivery': return 'bg-indigo-500 hover:bg-indigo-500/90 text-primary-foreground';
        case 'Preparing': return 'bg-blue-500 hover:bg-blue-500/90 text-primary-foreground';
        case 'Pending': return 'bg-yellow-500 hover:bg-yellow-500/90 text-primary-foreground';
        case 'Canceled': return 'bg-red-500 hover:bg-red-500/90 text-primary-foreground';
        default: return 'bg-secondary hover:bg-secondary/80 text-secondary-foreground';
    }
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<DashboardOrder[]>(dashboardOrders);
  const [searchTerm, setSearchTerm] = useState("");

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Order Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
          <CardDescription>View and manage all customer orders.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mb-4 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                    placeholder="Search by Order ID, customer, or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                />
            </div>
          <div className="rounded-md border">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="text-center">Items</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>
                        <div className="font-medium">{order.customer}</div>
                        <div className="text-sm text-muted-foreground">{order.email}</div>
                        </TableCell>
                        <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                        <TableCell className="text-right">฿{order.total.toLocaleString()}</TableCell>
                        <TableCell className="text-center">{order.items}</TableCell>
                        <TableCell className="text-center">
                            <Select
                                value={order.status}
                                onValueChange={(value: OrderStatus) => handleStatusChange(order.id, value)}
                            >
                                <SelectTrigger className={cn("w-40 mx-auto border-0 focus:ring-0 focus:ring-offset-0 capitalize text-xs rounded-full h-auto px-2.5 py-0.5 font-semibold", getStatusBadgeClass(order.status))}>
                                <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                {statusOptions.map((status) => (
                                    <SelectItem key={status} value={status}>
                                        <div className="flex items-center gap-2">
                                            <div className={cn("h-2 w-2 rounded-full", getStatusBadgeClass(status))}/>
                                            {status}
                                        </div>
                                    </SelectItem>
                                ))}
                                </SelectContent>
                            </Select>
                        </TableCell>
                    </TableRow>
                    ))
                ) : (
                    <TableRow>
                        <TableCell colSpan={6} className="h-24 text-center">
                            No orders found.
                        </TableCell>
                    </TableRow>
                )}
                </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
