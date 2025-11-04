'use client'

import { useState, useEffect } from 'react'
import { Search, ChevronLeft, ChevronRight, Calendar, BarChart3 } from 'lucide-react'
import { dashboardApi, Order } from '@/lib/mock/dashboard'

const ITEMS_PER_PAGE = 10

interface RevenueData {
  date: string
  revenue: number
  orders: number
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [showRevenueChart, setShowRevenueChart] = useState(false)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [revenueData, setRevenueData] = useState<RevenueData[]>([])

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true)
        
        // Check if user is authenticated
        if (!dashboardApi.isAuthenticated()) {
          console.log('User not authenticated, redirecting to login')
          window.location.href = '/dashboard/login'
          return
        }
        
        const data = await dashboardApi.getEventOrders()
        setOrders(data)
        setFilteredOrders(data)
        
        // Generate revenue data for the last 30 days
        generateRevenueData(data)
      } catch (error: unknown) {
        console.error('Failed to fetch orders:', error)
        
        // Check if it's an authorization error
        if (error instanceof Error && error.message.includes('Unauthorized')) {
          // The handleApiError function will handle logout and redirect
          return
        }
        
        // For other errors, redirect to login
        window.location.href = '/dashboard/login'
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  useEffect(() => {
    const filtered = orders.filter(order =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.status.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredOrders(filtered)
    setCurrentPage(1)
  }, [searchTerm, orders])

  const generateRevenueData = (ordersData: Order[]) => {
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - i)
      return date.toISOString().split('T')[0]
    }).reverse()

    const revenueByDate = last30Days.map(date => {
      const dayOrders = ordersData.filter(order => 
        order.date.startsWith(date) && order.status === 'PAID'
      )
      return {
        date,
        revenue: dayOrders.reduce((sum, order) => sum + order.amount, 0),
        orders: dayOrders.length
      }
    })

    setRevenueData(revenueByDate)
  }

  const filterRevenueByDate = () => {
    if (!startDate || !endDate) return

    const filteredOrders = orders.filter(order => {
      const orderDate = order.date.split('T')[0]
      return orderDate >= startDate && orderDate <= endDate && order.status === 'PAID'
    })

    const dateRange = []
    const start = new Date(startDate)
    const end = new Date(endDate)
    
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      dateRange.push(d.toISOString().split('T')[0])
    }

    const revenueByDate = dateRange.map(date => {
      const dayOrders = filteredOrders.filter(order => 
        order.date.startsWith(date)
      )
      return {
        date,
        revenue: dayOrders.reduce((sum, order) => sum + order.amount, 0),
        orders: dayOrders.length
      }
    })

    setRevenueData(revenueByDate)
  }

  const totalPages = Math.ceil(filteredOrders.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const currentOrders = filteredOrders.slice(startIndex, endIndex)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PAID':
        return 'bg-green-500 text-white'
      case 'PENDING':
        return 'bg-yellow-500 text-white'
      case 'CANCELLED':
        return 'bg-red-500 text-white'
      case 'EXPIRED':
        return 'bg-gray-500 text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Orders</h1>
        <p className="text-gray-400 mt-1">Manage and track all orders</p>
      </div>

      {/* Revenue Chart Section */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white flex items-center">
            <BarChart3 className="h-5 w-5 mr-2" />
            Revenue Analytics
          </h2>
          <button
            onClick={() => setShowRevenueChart(!showRevenueChart)}
            className="flex items-center text-sm text-gray-400 hover:text-white transition-colors"
          >
            <Calendar className="h-4 w-4 mr-1" />
            {showRevenueChart ? 'Hide Chart' : 'Show Chart'}
          </button>
        </div>

        {showRevenueChart && (
          <div className="space-y-4">
            {/* Date Range Selector */}
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm"
                />
              </div>
              <button
                onClick={filterRevenueByDate}
                disabled={!startDate || !endDate}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                Filter
              </button>
              <button
                onClick={() => {
                  setStartDate('')
                  setEndDate('')
                  generateRevenueData(orders)
                }}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 text-sm"
              >
                Reset
              </button>
            </div>

            {/* Revenue Chart */}
            <div className="bg-gray-900 rounded-lg p-4">
              <h3 className="text-md font-medium text-white mb-4">Revenue by Date</h3>
              <div className="space-y-3">
                {revenueData.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-24 text-sm text-gray-400">
                      {new Date(item.date).toLocaleDateString('vi-VN')}
                    </div>
                    <div className="flex-1 bg-gray-700 rounded-full h-6 relative">
                      <div
                        className="bg-blue-500 h-6 rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.min((item.revenue / Math.max(...revenueData.map(d => d.revenue))) * 100, 100)}%`
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-medium text-white">
                          {item.revenue.toLocaleString('vi-VN')} VNĐ ({item.orders} orders)
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <input
          type="text"
          placeholder="Search orders by ID, user name, or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Table */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Date & Time
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {currentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                    {order.userName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                    {order.amount.toLocaleString('vi-VN')} VNĐ
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {formatDateTime(order.date)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-3 bg-gray-900 border-t border-gray-700">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-400">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredOrders.length)} of {filteredOrders.length} results
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm bg-gray-700 text-white rounded-md hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-sm text-white">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 text-sm bg-gray-700 text-white rounded-md hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
