'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DollarSign, Users, ShoppingCart, Ticket, ChevronDown, Calendar, BarChart3 } from 'lucide-react'
import { dashboardApi, Order } from '@/lib/mock/dashboard'

const EVENT_ID = "cmf4q7a8e00m9l912qdo8u7gt"

// Helper: convert a Date to Viet Nam local date string (UTC+7) in YYYY-MM-DD
const toVNDateString = (date: Date): string => {
  const shifted = new Date(date.getTime() + 7 * 60 * 60 * 1000)
  const y = shifted.getUTCFullYear()
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0')
  const d = String(shifted.getUTCDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// Helper: parse an ISO UTC datetime string to VN date string
const utcStringToVNDateString = (iso: string): string => {
  return toVNDateString(new Date(iso))
}

interface MetricCardProps {
  title: string
  value: string | number
  icon: React.ComponentType<{ className?: string }>
  color: string
  delay: number
  subtitle?: string
  trend?: {
    value: number
    percentage: number
    direction: 'up' | 'down' | 'stable'
    todayRevenue?: number
  }
}

interface TicketData {
  id: string
  name: string
  total_qty: number
  sold_qty: number
  price: string | number
  status: string
}

interface PieChartProps {
  data: { label: string; value: number; color: string }[]
  title: string
  size?: 'sm' | 'md' | 'lg'
}

interface RevenueData {
  date: string
  revenue: number
  orders: number
}

function PieChart({ data, title, size = 'md' }: PieChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-64 h-64'
  }

  if (total === 0) {
    return (
      <div className={`${sizeClasses[size]} flex items-center justify-center bg-gray-800 rounded-full border-2 border-gray-700`}>
        <div className="text-center">
          <div className="text-gray-400 text-sm">No data</div>
        </div>
      </div>
    )
  }

  let currentAngle = 0
  const radius = size === 'sm' ? 60 : size === 'md' ? 90 : 120

  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      <div className="relative">
        <svg className={`${sizeClasses[size]}`} viewBox="0 0 200 200">
          {data.map((item, index) => {
            const percentage = (item.value / total) * 100
            const angle = (percentage / 100) * 360
            const startAngle = currentAngle
            currentAngle += angle

            // Calculate SVG arc coordinates
            const startRadians = (startAngle - 90) * Math.PI / 180
            const endRadians = (startAngle + angle - 90) * Math.PI / 180
            
            const x1 = 100 + radius * Math.cos(startRadians)
            const y1 = 100 + radius * Math.sin(startRadians)
            const x2 = 100 + radius * Math.cos(endRadians)
            const y2 = 100 + radius * Math.sin(endRadians)

            const largeArcFlag = angle > 180 ? 1 : 0

            return (
              <path
                key={index}
                d={`M 100 100 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                fill={item.color}
                className="transition-all duration-300 hover:opacity-80"
              />
            )
          })}
          <circle cx="100" cy="100" r="30" fill="#1f2937" />
          <text x="100" y="95" textAnchor="middle" className="text-xs font-bold fill-white">
            {total}
          </text>
          <text x="100" y="110" textAnchor="middle" className="text-xs fill-gray-400">
            Total
          </text>
        </svg>
      </div>
      <div className="mt-4 space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-gray-300">{item.label}</span>
            <span className="text-sm font-medium text-white">
              {item.value} ({(item.value / total * 100).toFixed(1)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function MetricCard({ title, value, icon: Icon, color, delay, subtitle, trend }: MetricCardProps) {
  const getTrendColor = (direction: 'up' | 'down' | 'stable') => {
    switch (direction) {
      case 'up':
        return 'text-green-400'
      case 'down':
        return 'text-red-400'
      case 'stable':
        return 'text-yellow-400'
      default:
        return 'text-gray-400'
    }
  }

  const getTrendIcon = (direction: 'up' | 'down' | 'stable') => {
    switch (direction) {
      case 'up':
        return '↗'
      case 'down':
        return '↘'
      case 'stable':
        return '→'
      default:
        return '→'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-gray-800 rounded-lg p-6 border border-gray-700"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">
            {typeof value === 'number' && title.includes('Revenue') 
              ? `${value.toLocaleString('vi-VN')} VNĐ`
              : typeof value === 'number' 
                ? value.toLocaleString('vi-VN')
                : String(value)
            }
          </p>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className="space-y-1 mt-2">
                             {/* Today's Revenue */}
               <div className="flex items-center space-x-1">
                 <span className="text-xs font-medium text-green-400">
                   {trend.todayRevenue ? `${trend.todayRevenue.toLocaleString('vi-VN')}đ` : '0đ'}
                 </span>
               </div>
              {/* Trend Change */}
              <div className="flex items-center space-x-1">
                <span className={`text-xs font-medium ${getTrendColor(trend.direction)}`}>
                  {getTrendIcon(trend.direction)}
                </span>
                <span className={`text-xs font-medium ${getTrendColor(trend.direction)}`}>
                  {trend.direction === 'up' ? '+' : trend.direction === 'down' ? '-' : ''}{trend.value.toLocaleString('vi-VN')} đ
                </span>
                <span className={`text-xs font-medium ${getTrendColor(trend.direction)}`}>
                  ({trend.direction === 'up' ? '+' : trend.direction === 'down' ? '-' : ''}{trend.percentage.toFixed(1)}%)
                </span>
              </div>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </motion.div>
  )
}

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({
    totalRevenue: 0,
    activeUsers: 0,
    totalOrders: 0,
    ticketsSold: 0
  })
  const [ordersByStatus, setOrdersByStatus] = useState({
    PAID: 0,
    PENDING: 0,
    CANCELLED: 0,
    EXPIRED: 0
  })
  const [tickets, setTickets] = useState<TicketData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showOrderDetails, setShowOrderDetails] = useState(false)
  const [showRevenueChart, setShowRevenueChart] = useState(true)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [revenueData, setRevenueData] = useState<RevenueData[]>([])
  const [revenueTrend, setRevenueTrend] = useState<{
    value: number
    percentage: number
    direction: 'up' | 'down' | 'stable'
    todayRevenue?: number
  } | undefined>(undefined)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Check if user is authenticated
        if (!dashboardApi.isAuthenticated()) {
          // console.log('User not authenticated, redirecting to login')
          window.location.href = '/dashboard/login'
          return
        }
        
        // Fetch metrics
        const metricsData = await dashboardApi.getEventMetrics()
        setMetrics(metricsData)
        
        // Fetch orders to get status breakdown
        const orders = await dashboardApi.getEventOrders()
        const statusCount = {
          PAID: 0,
          PENDING: 0,
          CANCELLED: 0,
          EXPIRED: 0
        }
        orders.forEach(order => {
          if (statusCount.hasOwnProperty(order.status)) {
            statusCount[order.status as keyof typeof statusCount]++
          }
        })
        setOrdersByStatus(statusCount)

        // Fetch tickets for pie charts
        const ticketsData = await dashboardApi.getEventTickets()
        setTickets(ticketsData)

        // Generate revenue data for the last 7 days
        generateRevenueData(orders)
        
        // Calculate revenue trend (today vs yesterday)
        calculateRevenueTrend(orders)
        
        // console.log('Successfully fetched real API data')
      } catch (err: unknown) {
        // console.error('Failed to fetch data:', err)
        
        // Check if it's an authorization error
        if (err instanceof Error && err.message.includes('Unauthorized')) {
          setError('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.')
        } else {
          setError('Không thể kết nối API. Vui lòng kiểm tra lại thông tin đăng nhập.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Prepare data for pie charts
  const totalTicketsData = tickets.length > 0 ? [
    {
      label: 'Sold',
      value: tickets.reduce((sum, ticket) => sum + ticket.sold_qty, 0),
      color: '#10B981'
    },
    {
      label: 'Available',
      value: tickets.reduce((sum, ticket) => sum + (ticket.total_qty - ticket.sold_qty), 0),
      color: '#6B7280'
    }
  ] : []

  // Helper function to get color based on percentage
  const getColorByPercentage = (percentage: number) => {
    if (percentage <= 50) return '#10B981' // Green
    if (percentage <= 80) return '#F59E0B' // Yellow
    return '#EF4444' // Red
  }

  const ticketTypeData = tickets.map((ticket) => {
    const soldPercentage = ticket.total_qty > 0 ? (ticket.sold_qty / ticket.total_qty) * 100 : 0
    return {
      label: ticket.name,
      value: ticket.sold_qty,
      total: ticket.total_qty,
      percentage: soldPercentage,
      color: getColorByPercentage(soldPercentage)
    }
  }).sort((a, b) => b.percentage - a.percentage) // Sắp xếp theo tỉ lệ bán cao từ trên xuống

  // Generate revenue data from 15/08 to today (7 days if within range)
  const generateRevenueData = (orders: Order[]) => {
    const today = new Date()
    const startDate = new Date('2024-08-15') // 15/08/2024 là ngày bắt đầu
    
    // Nếu ngày hiện tại trước 15/08, không hiển thị gì
    if (today < startDate) {
      setRevenueData([])
      return
    }
    
    // Tính 7 ngày gần nhất từ ngày hiện tại, nhưng không được trước 15/08
    const endDate = new Date(today)
    const calculatedStartDate = new Date(today)
    calculatedStartDate.setDate(today.getDate() - 6) // 7 ngày gần nhất
    
    // Sử dụng ngày nào lớn hơn: 15/08 hoặc 7 ngày trước
    const actualStartDate = calculatedStartDate > startDate ? calculatedStartDate : startDate
    
    const revenueDays: RevenueData[] = []
    const currentDate = new Date(actualStartDate)
    
    while (currentDate <= endDate) {
      const dateStr = toVNDateString(currentDate)
      
      const dayOrders = orders.filter(order => {
        const orderDateVN = utcStringToVNDateString(order.date)
        return orderDateVN === dateStr && order.status === 'PAID'
      })
      
      const dayRevenue = dayOrders.reduce((sum, order) => sum + order.amount, 0)
      
      revenueDays.push({
        date: dateStr,
        revenue: dayRevenue,
        orders: dayOrders.length
      })
      
      currentDate.setDate(currentDate.getDate() + 1)
    }
    
    setRevenueData(revenueDays)
  }

  const filterRevenueByDate = () => {
    if (!startDate || !endDate) return
    // revenueData.date is already a VN date string (YYYY-MM-DD)
    const filtered = revenueData.filter(item => item.date >= startDate && item.date <= endDate)
    setRevenueData(filtered)
  }

  const calculateRevenueTrend = (orders: Order[]) => {
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(today.getDate() - 1)
    
    const todayStr = toVNDateString(today)
    const yesterdayStr = toVNDateString(yesterday)
    
    const todayRevenue = orders
      .filter(order => {
        const orderDateVN = utcStringToVNDateString(order.date)
        return orderDateVN === todayStr && order.status === 'PAID'
      })
      .reduce((sum, order) => sum + order.amount, 0)
    
    const yesterdayRevenue = orders
      .filter(order => {
        const orderDateVN = utcStringToVNDateString(order.date)
        return orderDateVN === yesterdayStr && order.status === 'PAID'
      })
      .reduce((sum, order) => sum + order.amount, 0)
    
    const difference = todayRevenue - yesterdayRevenue
    const percentage = yesterdayRevenue > 0 ? (difference / yesterdayRevenue) * 100 : 0
    
    let direction: 'up' | 'down' | 'stable' = 'stable'
    if (Math.abs(percentage) > 1) { // Threshold of 1% to consider as change
      direction = percentage > 0 ? 'up' : 'down'
    }
    
    // Always set trend if there's any data
    setRevenueTrend({
      value: Math.abs(difference),
      percentage: Math.abs(percentage),
      direction,
      todayRevenue
    })
  }

  const resetRevenueData = async () => {
    try {
      const orders = await dashboardApi.getEventOrders()
      generateRevenueData(orders)
      calculateRevenueTrend(orders)
      setStartDate('')
      setEndDate('')
    } catch {
      // console.error('Failed to reset revenue data:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <button 
            onClick={() => window.location.href = '/dashboard/login'}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 mr-2"
          >
            Đăng nhập API
          </button>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
          >
            Thử lại
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
        <p className="text-gray-400 mt-1">Monitor your event performance and metrics</p>
        <div className="mt-2 p-3 bg-green-900/20 border border-green-700/30 rounded-lg">
          <p className="text-green-400 text-sm">
            ✅ Connected to live data from HowlsTicket
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Revenue"
          value={metrics.totalRevenue}
          icon={DollarSign}
          color="bg-green-600"
          delay={0.1}
          subtitle="Revenue hôm nay"
          trend={revenueTrend}
        />
        <MetricCard
          title="Active Users"
          value={metrics.activeUsers}
          icon={Users}
          color="bg-blue-600"
          delay={0.2}
        />
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-400">Total Orders</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {metrics.totalOrders.toLocaleString('vi-VN')}
                </p>
              </div>
              <div className="p-3 rounded-full bg-purple-600">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
            </div>
            
            <button
              onClick={() => setShowOrderDetails(!showOrderDetails)}
              className="flex items-center text-sm text-gray-400 hover:text-white transition-colors"
            >
              <span>Xem chi tiết theo trạng thái</span>
              <ChevronDown className={`h-4 w-4 ml-1 transition-transform ${showOrderDetails ? 'rotate-180' : ''}`} />
            </button>
            
            {showOrderDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 space-y-2"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">PAID</span>
                  <span className="text-green-400 font-medium">{ordersByStatus.PAID}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">PENDING</span>
                  <span className="text-yellow-400 font-medium">{ordersByStatus.PENDING}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">CANCELLED</span>
                  <span className="text-red-400 font-medium">{ordersByStatus.CANCELLED}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">EXPIRED</span>
                  <span className="text-gray-400 font-medium">{ordersByStatus.EXPIRED}</span>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
        <MetricCard
          title="Tickets Sold"
          value={metrics.ticketsSold}
          icon={Ticket}
          color="bg-orange-600"
          delay={0.4}
        />
      </div>

      {/* Pie Charts Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* Main Total Tickets Pie Chart */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <PieChart 
            data={totalTicketsData} 
            title="Tổng vé đã bán" 
            size="lg" 
          />
        </div>

        {/* Ticket Types Distribution */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-6">Phân bố theo loại vé</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ticketTypeData.map((ticket, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                <div 
                  className="w-4 h-4 rounded-full" 
                  style={{ backgroundColor: ticket.color }}
                />
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{ticket.label}</div>
                  <div className="text-xs text-gray-400">
                    {ticket.value}/{ticket.total} vé đã bán
                  </div>
                </div>
                <div className="text-sm font-bold text-white">
                  {ticket.percentage.toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
          
          {/* Legend */}
          <div className="mt-6 pt-4 border-t border-gray-600">
            <h4 className="text-sm font-medium text-gray-300 mb-3">Chú thích màu sắc:</h4>
            <div className="grid grid-cols-3 gap-4 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-gray-400">0-50%</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-gray-400">51-80%</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-gray-400">81-100%</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Revenue Analytics Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="bg-gray-800 rounded-lg p-6 border border-gray-700"
      >
                 <div className="flex items-center justify-between mb-4">
           <h2 className="text-lg font-semibold text-white flex items-center">
             <BarChart3 className="h-5 w-5 mr-2" /> Revenue Analytics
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
             <div className="flex flex-col sm:flex-row gap-4">
               <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                 <label className="text-sm text-gray-400">From:</label>
                 <input
                   type="date"
                   value={startDate}
                   onChange={(e) => setStartDate(e.target.value)}
                   min="2024-08-15"
                   className="px-3 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm"
                 />
               </div>
               <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                 <label className="text-sm text-gray-400">To:</label>
                 <input
                   type="date"
                   value={endDate}
                   onChange={(e) => setEndDate(e.target.value)}
                   min="2024-08-15"
                   className="px-3 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm"
                 />
               </div>
               <div className="flex gap-2">
                 <button
                   onClick={filterRevenueByDate}
                   className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
                 >
                   Filter
                 </button>
                 <button
                   onClick={resetRevenueData}
                   className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700 transition-colors"
                 >
                   Reset
                 </button>
               </div>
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
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="bg-gray-800 rounded-lg p-6 border border-gray-700"
      >
        <h2 className="text-lg font-semibold text-white mb-4">Event Information</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Event ID</span>
            <span className="text-white font-mono text-xs">{EVENT_ID}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">API Endpoint</span>
            <span className="text-white font-mono text-xs">HowlsTicket</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Last Updated</span>
            <span className="text-white font-medium">{new Date().toLocaleString()}</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
