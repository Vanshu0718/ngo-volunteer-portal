import React from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'
import { motion } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Send } from 'lucide-react'

type FormData = {
  name: string
  email: string
  phone: string
  role: 'Volunteer' | 'Intern'
  message: string
}

const Register: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>()

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/register`, data)
      toast.success('Registration submitted successfully!')
      reset()
    } catch (error) {
      toast.error('Failed to submit registration. Please try again.')
    }
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-purple-100 to-yellow-50 py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8 md:p-12"
      >
        <h1 className="text-4xl font-bold text-center text-purple-800 mb-8">
          Register as a Volunteer or Intern
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="name" className="block font-medium text-neutral-800 mb-1">
              Full Name
            </label>
            <input
              id="name"
              className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="email" className="block font-medium text-neutral-800 mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Invalid email address',
                },
              })}
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="block font-medium text-neutral-800 mb-1">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              {...register('phone', {
                required: 'Phone number is required',
                pattern: {
                  value: /^\d{10}$/,
                  message: 'Enter 10-digit phone number',
                },
              })}
            />
            {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
          </div>
          <div>
            <label htmlFor="role" className="block font-medium text-neutral-800 mb-1">
              Role
            </label>
            <select
              id="role"
              className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              {...register('role', { required: 'Role is required' })}
            >
              <option value="">Select a role</option>
              <option value="Volunteer">Volunteer</option>
              <option value="Intern">Intern</option>
            </select>
            {errors.role && <p className="text-red-600 text-sm mt-1">{errors.role.message}</p>}
          </div>
          <div>
            <label htmlFor="message" className="block font-medium text-neutral-800 mb-1">
              Message
            </label>
            <textarea
              id="message"
              className="w-full min-h-[100px] rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              {...register('message', { required: 'Message is required' })}
            ></textarea>
            {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  viewBox="0 0 24 24"
                >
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
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  ></path>
                </svg>
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Submit Registration
              </>
            )}
          </button>
        </form>
      </motion.div>
    </section>
  )
}

export default Register
