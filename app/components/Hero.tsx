import React from 'react'
import Link from 'next/link'
const LandingPage = () => {
  return (
    <div className="bg-gray-50 text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-5xl font-bold mb-4">Welcome to Your Finance Buddy</h1>
        <p className="text-lg text-gray-600 mb-6 max-w-xl">
          Track your transactions, manage customers, and stay on top of your finances — all in one place.
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
        <Link href={'/login'}>get started</Link>
        </button>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold mb-2">📒 Ledger Management</h3>
            <p className="text-gray-600">Add customers, record credits/debits, and view balances instantly.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">📊 Reports & Analytics</h3>
            <p className="text-gray-600">Get insights into your financial health with smart summaries.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">📨 Notifications</h3>
            <p className="text-gray-600">Send reminders via WhatsApp or email to your customers.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to simplify your finances?</h2>
        <p className="mb-6">Sign up today and take control of your business transactions.</p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
          Create Account
        </button>
      </section>


    </div>
  )
}

export default LandingPage
