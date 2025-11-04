export interface DashboardMetrics {
  totalRevenue: number
  activeUsers: number
  totalOrders: number
  ticketsSold: number
}

export interface Order {
  id: string
  userId: string
  userName: string
  amount: number
  status: 'PAID' | 'PENDING' | 'CANCELLED' | 'EXPIRED'
  date: string
}

export interface User {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive'
  phone?: string
  facebook?: string
  avatar?: string
}

// API functions for real data
const API_BASE_URL = 'https://api.otcayxe.com'
const EVENT_ID = "cme2nmcv600a4o50wuhs1d9x2"

// Get access token from localStorage
const getAccessToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('dashboard_access_token')
  }
  return null
}

// Handle API errors and logout if unauthorized
const handleApiError = (error: unknown, response?: Response) => {
  console.error('API Error:', error)
  
  // Check if it's an authorization error (401, 403)
  if (response && (response.status === 401 || response.status === 403)) {
    console.log('Authorization error detected, logging out user')
    dashboardApi.logout()
    
    // Redirect to login page
    if (typeof window !== 'undefined') {
      window.location.href = '/dashboard/login'
    }
    
    throw new Error('Unauthorized access. Please login again.')
  }
  
  throw error
}

export const dashboardApi = {
  // Login to get access token
  async login(email: string, password: string): Promise<{ access_token: string; user: unknown }> {
    try {
      console.log('Logging in with:', email)
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        throw new Error('Login failed')
      }

      const data = await response.json()
      
      // Store token in localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('dashboard_access_token', data.access_token)
      }
      
      return data
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!getAccessToken()
  },

  // Logout
  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('dashboard_access_token')
    }
  },
  // Get event metrics
  async getEventMetrics(): Promise<DashboardMetrics> {
    try {
      const token = getAccessToken()
      if (!token) {
        throw new Error('No access token available')
      }

      // Get orders for the event to calculate metrics
      const orders = await this.getEventOrders()
      
      // Calculate metrics from orders
      const totalRevenue = orders.reduce((sum, order) => {
        // Only count PAID orders for revenue
        return order.status === 'PAID' ? sum + order.amount : sum
      }, 0)
      
      const totalOrders = orders.length
      
      // Get tickets to calculate tickets sold
      const tickets = await this.getEventTickets()
      const ticketsSold = tickets.reduce((sum, ticket) => sum + ticket.sold_qty, 0)
      
      // Use total orders as active users proxy (or calculate from unique users)
      const uniqueUsers = [...new Set(orders.map(order => order.userId))]
      const activeUsers = uniqueUsers.length

      console.log('Calculated metrics from orders:', {
        totalRevenue,
        totalOrders,
        ticketsSold,
        activeUsers
      })

      return {
        totalRevenue,
        activeUsers,
        totalOrders,
        ticketsSold
      }
    } catch (error) {
      console.error('Error fetching event metrics:', error)
      throw error // Re-throw error instead of returning demo data
    }
  },

  // Get tickets for the event
  async getEventTickets(): Promise<{
    id: string
    name: string
    total_qty: number
    sold_qty: number
    price: string | number
    status: string
  }[]> {
    try {
      const token = getAccessToken()
      if (!token) {
        throw new Error('No access token available')
      }

      console.log('Fetching tickets from:', `${API_BASE_URL}/tickets/event/${EVENT_ID}`)
      const response = await fetch(`${API_BASE_URL}/tickets/event/${EVENT_ID}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        handleApiError(new Error('Failed to fetch tickets'), response)
      }

      const tickets = await response.json() as {
        id: string
        name: string
        total_qty: number
        sold_qty: number
        price: string | number
        status: string
      }[]
      return tickets
    } catch (error) {
      console.error('Error fetching tickets:', error)
      throw error // Re-throw error instead of returning empty array
    }
  },

  // Get orders for the event
  async getEventOrders(): Promise<Order[]> {
    try {
      const token = getAccessToken()
      if (!token) {
        throw new Error('No access token available')
      }

      console.log('Fetching orders from:', `${API_BASE_URL}/orders`)
      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        handleApiError(new Error('Failed to fetch orders'), response)
      }

      const orders = await response.json()
      
      // Filter orders for the specific event and transform data
      const eventOrders = orders
        .filter((order: { event_id: string }) => order.event_id === EVENT_ID)
        .map((order: { 
          id: string; 
          user_id: string; 
          user?: { email: string }; 
          total_amount: string; 
          status: string; 
          created_at: string 
        }) => ({
          id: order.id,
          userId: order.user_id,
          userName: order.user?.email || 'Unknown User',
          amount: parseInt(order.total_amount) || 0,
          status: order.status?.toUpperCase() || 'PENDING',
          date: order.created_at
        }))

      return eventOrders
    } catch (error) {
      console.error('Error fetching orders:', error)
      throw error // Re-throw error instead of returning demo data
    }
  },

  // Get user details by user ID
  async getUser(userId: string): Promise<User> {
    try {
      const token = getAccessToken()
      if (!token) {
        throw new Error('No access token available')
      }

      console.log('Fetching user from:', `${API_BASE_URL}/users/${userId}`)
      const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        handleApiError(new Error('Failed to fetch user'), response)
      }

      const user = await response.json()
      return {
        id: user.id,
        name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.email,
        email: user.email,
        role: user.role || 'customer',
        status: 'active', // Assuming all users are active
        phone: user.phone || undefined,
        facebook: user.fb || undefined, // Changed from facebook to fb
        avatar: user.avatar_url && user.avatar_url.trim() !== '' ? user.avatar_url : undefined
      }
    } catch (error) {
      console.error('Error fetching user:', error)
      throw error // Re-throw error instead of returning default user
    }
  },

  // Get unique users from orders
  async getEventUsers(): Promise<User[]> {
    try {
      const orders = await this.getEventOrders()
      const uniqueUserIds = [...new Set(orders.map(order => order.userId))]
      
      // Get all users at once instead of multiple API calls
      const allUsers = await this.getAllUsers()
      
      // Filter users based on uniqueUserIds from orders
      const eventUsers = allUsers.filter(user => uniqueUserIds.includes(user.id))
      
      return eventUsers
    } catch (error) {
      console.error('Error fetching event users:', error)
      throw error // Re-throw error instead of returning demo data
    }
  },

  // Get all users at once
  async getAllUsers(): Promise<User[]> {
    try {
      const token = getAccessToken()
      if (!token) {
        throw new Error('No access token available')
      }

      console.log('Fetching all users from:', `${API_BASE_URL}/users`)
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        handleApiError(new Error('Failed to fetch users'), response)
      }

      const users = await response.json()
      
      // Transform API response to match User interface
      return users.map((user: { 
        id: string; 
        first_name?: string; 
        last_name?: string; 
        email: string; 
        role?: string; 
        phone?: string; 
        fb?: string; 
        avatar_url?: string 
      }) => ({
        id: user.id,
        name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.email,
        email: user.email,
        role: user.role || 'customer',
        status: 'active', // Assuming all users are active
        phone: user.phone || undefined,
        facebook: user.fb || undefined,
        avatar: user.avatar_url && user.avatar_url.trim() !== '' ? user.avatar_url : undefined
      }))
    } catch (error) {
      console.error('Error fetching all users:', error)
      throw error // Re-throw error instead of returning demo data
    }
  }
}

// Fallback mock data
export const mockMetrics: DashboardMetrics = {
  totalRevenue: 57700000, // 57.7M VNĐ
  activeUsers: 342,
  totalOrders: 156,
  ticketsSold: 289
}

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    userId: 'USR-001',
    userName: 'Nguyễn Văn A',
    amount: 650000,
    status: 'PAID',
    date: '2024-01-15'
  },
  {
    id: 'ORD-002',
    userId: 'USR-002',
    userName: 'Trần Thị B',
    amount: 1300000,
    status: 'PENDING',
    date: '2024-01-16'
  },
  {
    id: 'ORD-003',
    userId: 'USR-003',
    userName: 'Lê Văn C',
    amount: 450000,
    status: 'PAID',
    date: '2024-01-17'
  },
  {
    id: 'ORD-004',
    userId: 'USR-004',
    userName: 'Phạm Thị D',
    amount: 900000,
    status: 'CANCELLED',
    date: '2024-01-18'
  },
  {
    id: 'ORD-005',
    userId: 'USR-005',
    userName: 'Hoàng Văn E',
    amount: 750000,
    status: 'EXPIRED',
    date: '2024-01-19'
  }
]

export const mockUsers: User[] = [
  {
    id: 'cmd6f655r0000jks4336pctij',
    name: 'Triet Nguyen Pham',
    email: 'triet.pnc@gmail.com',
    role: 'OWNER_ORGANIZER',
    status: 'active',
    phone: '0786978536',
    facebook: 'https://www.facebook.com/quyech.official',
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocJNmo-k0965nPD4Hd-nJKaOe1nOADdlQB6nRSJjf9jqN7_rELQ=s96-c'
  },
  {
    id: 'USR-002',
    name: 'Trần Thị B',
    email: 'tranthib@gmail.com',
    role: 'customer',
    status: 'active',
    phone: '0912345678',
    facebook: 'https://www.facebook.com/tranthib',
    avatar: 'https://ui-avatars.com/api/?name=Trần+Thị+B&background=random'
  },
  {
    id: 'USR-003',
    name: 'Lê Văn C',
    email: 'levanc@gmail.com',
    role: 'customer',
    status: 'inactive',
    phone: '0923456789',
    facebook: 'https://www.facebook.com/levanc',
    avatar: 'https://ui-avatars.com/api/?name=Lê+Văn+C&background=random'
  },
  {
    id: 'USR-004',
    name: 'Phạm Thị D',
    email: 'phamthid@gmail.com',
    role: 'admin',
    status: 'active',
    phone: '0934567890',
    facebook: 'https://www.facebook.com/phamthid',
    avatar: 'https://ui-avatars.com/api/?name=Phạm+Thị+D&background=random'
  },
  {
    id: 'USR-005',
    name: 'Hoàng Văn E',
    email: 'hoangvane@gmail.com',
    role: 'customer',
    status: 'active',
    phone: '0945678901',
    facebook: 'https://www.facebook.com/hoangvane',
    avatar: 'https://ui-avatars.com/api/?name=Hoàng+Văn+E&background=random'
  }
]
