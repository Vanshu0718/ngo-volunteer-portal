import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { motion } from 'framer-motion'
import { Search, Trash2, LogOut } from 'lucide-react'
import toast from 'react-hot-toast'
import { PieChart, Pie, Cell, Legend, ResponsiveContainer, Tooltip } from 'recharts'

type Registration = {
  _id: string
  name: string
  email: string
  phone: string
  role: string
  message: string
  createdAt: string
}[]

const AdminDashboard: React.FC = () => {
  const [registrations, setRegistrations] = useState<Registration>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) {
      navigate('/admin')
      return
    }

    const fetchRegistrations = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/registrations`)
        setRegistrations(response.data)
      } catch (error) {
        toast.error('Failed to fetch registrations')
      } finally {
        setLoading(false)
      }
    }

    fetchRegistrations()
  }, [navigate])

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/registrations/${id}`)
      setRegistrations(registrations.filter((reg) => reg._id !== id))
      toast.success('Registration deleted successfully')
    } catch (error) {
      toast.error('Failed to delete registration')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    navigate('/admin')
  }

  const filteredRegistrations = registrations.filter(
    (reg) =>
      reg.name.toLowerCase().includes(search.toLowerCase()) ||
      reg.email.toLowerCase().includes(search.toLowerCase())
  )

  const total = registrations.length
  const volunteers = registrations.filter((r) => r.role === 'Volunteer').length
  const interns = registrations.filter((r) => r.role === 'Intern').length

  const chartData = [
    { name: 'Volunteers', value: volunteers },
    { name: 'Interns', value: interns },
  ]

  const COLORS = ['#10b981', '#3b82f6']

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900">
            Admin Dashboard
          </h1>
          <button onClick={handleLogout} className="btn btn-error flex items-center">
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            className="card bg-white border border-neutral-200 shadow p-6 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-lg font-semibold text-neutral-700">Total Registrations</p>
            <p className="text-3xl font-bold text-primary mt-2">{total}</p>
          </motion.div>
          <motion.div
            className="card bg-white border border-neutral-200 shadow p-6 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-lg font-semibold text-neutral-700">Volunteers</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{volunteers}</p>
          </motion.div>
          <motion.div
            className="card bg-white border border-neutral-200 shadow p-6 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-lg font-semibold text-neutral-700">Interns</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{interns}</p>
          </motion.div>
        </div>

        {/* Pie Chart Section */}
        <div className="card bg-white border border-neutral-200 shadow mb-10 p-6">
          <h2 className="text-xl font-semibold text-neutral-800 mb-4 text-center">
            Volunteer vs Intern Distribution
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Search & Table */}
        <div className="card shadow-lg border border-neutral-200 rounded-lg p-6 bg-white">
          <div className="flex items-center mb-6">
            <Search className="w-5 h-5 text-primary mr-2" />
            <input
              type="text"
              placeholder="Search by name or email"
              className="input flex-1"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="flex justify-center py-10">
              <svg className="animate-spin h-8 w-8 text-primary" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-neutral-100">
                  <tr className="text-neutral-900">
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Message</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRegistrations.map((reg, index) => (
                    <motion.tr
                      key={reg._id}
                      className="border-t border-neutral-200 hover:bg-neutral-50"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <td className="p-4">{reg.name}</td>
                      <td className="p-4">{reg.email}</td>
                      <td className="p-4">{reg.phone}</td>
                      <td className="p-4">{reg.role}</td>
                      <td className="p-4">{reg.message}</td>
                      <td className="p-4">
                        {new Date(reg.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => handleDelete(reg._id)}
                          className="text-error hover:text-red-700"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>

              {filteredRegistrations.length === 0 && (
                <p className="text-center text-neutral-900 py-4">
                  No registrations found
                </p>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default AdminDashboard
