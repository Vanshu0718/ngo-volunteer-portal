import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Users, HeartHandshake, Globe } from 'lucide-react'

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
          About Our NGO
        </h1>
        <p className="text-lg text-neutral-700 max-w-2xl mx-auto">
          Creating sustainable change through education, healthcare, and community empowerment since 2010.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 mb-20">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="card text-center p-6"
        >
          <Users className="w-10 h-10 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Our Team</h3>
          <p className="text-sm text-neutral-700">
            Passionate volunteers and interns drive our vision with heart and skill.
          </p>
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card text-center p-6"
        >
          <HeartHandshake className="w-10 h-10 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Our Values</h3>
          <p className="text-sm text-neutral-700">
            Compassion, collaboration, and integrity are at the core of all we do.
          </p>
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card text-center p-6"
        >
          <Globe className="w-10 h-10 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Our Reach</h3>
          <p className="text-sm text-neutral-700">
            Impacting lives across regions through sustainable, grassroots programs.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="card p-6 mb-12"
      >
        <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
          Our Story
        </h2>
        <p className="text-neutral-800 mb-3 leading-relaxed">
          Founded in 2010, our NGO is devoted to creating positive change in underserved communities. Through educational initiatives, accessible healthcare, and environmental advocacy, we empower individuals to build a better future.
        </p>
        <p className="text-neutral-800 leading-relaxed">
          We believe in working collaboratively with local leaders and partners to ensure long-lasting, meaningful impact. Join us in our mission to uplift and inspire change.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="card p-6"
      >
        <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
          Contact Us
        </h2>
        <div className="space-y-4">
          <div className="flex items-center">
            <Mail className="w-6 h-6 text-primary mr-3" />
            <p className="text-neutral-800">info@ngoportal.org</p>
          </div>
          <div className="flex items-center">
            <Phone className="w-6 h-6 text-primary mr-3" />
            <p className="text-neutral-800">+1 (123) 456-7890</p>
          </div>
          <div className="flex items-center">
            <MapPin className="w-6 h-6 text-primary mr-3" />
            <p className="text-neutral-800">123 Charity Lane, Hope City, USA</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default About
