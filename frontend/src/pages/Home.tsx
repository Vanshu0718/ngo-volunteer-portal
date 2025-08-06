import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Users, ArrowRight } from 'lucide-react'

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-white px-6 py-20 flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-purple-800 mb-6 leading-tight">
          Empower Change. <br />
          Be the Light in Someone’s Life.
        </h1>
        <p className="text-lg text-gray-700 mb-8">
          We’re on a mission to uplift communities and change lives. Join us as a volunteer or intern and help build a better tomorrow.
        </p>
        <Link
          to="/register"
          className="inline-flex items-center justify-center px-6 py-3 text-white bg-purple-600 hover:bg-purple-700 rounded-lg shadow-lg transition"
        >
          <Users className="w-5 h-5 mr-2" />
          Join Now
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl w-full"
      >
        <div className="card bg-white p-6 rounded-xl shadow-md text-center">
          <Heart className="w-10 h-10 text-purple-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Our Mission</h2>
          <p className="text-gray-700">
            Empower underprivileged communities through education, healthcare,
            and social welfare programs designed to create lasting impact.
          </p>
        </div>

        <div className="card bg-white p-6 rounded-xl shadow-md text-center">
          <Users className="w-10 h-10 text-purple-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Get Involved</h2>
          <p className="text-gray-700">
            Whether you're a student, a working professional, or someone with free time —
            you can make a real difference. Sign up and let’s build a better world.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="mt-12"
      >
        <Link
          to="/about"
          className="inline-flex items-center text-purple-700 hover:underline"
        >
          Learn more about us <ArrowRight className="ml-1 w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  )
}

export default Home
