import { Link } from 'react-router-dom'
import { ArrowRight, Target, BookOpen, TrendingUp } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-dark-800 to-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-dark-50 mb-6">
              AI-Powered Learning
              <span className="text-primary-400"> Roadmaps</span>
            </h1>
            <p className="text-xl text-dark-300 mb-8 max-w-3xl mx-auto">
              Transform any learning goal into a structured, personalized roadmap. 
              Track your progress and stay motivated on your journey to mastery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/auth"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg text-lg font-medium flex items-center justify-center transition-colors shadow-lg"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="#features"
                className="border-2 border-dark-600 hover:border-primary-500 text-dark-200 hover:text-primary-400 px-8 py-3 rounded-lg text-lg font-medium transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-dark-50 mb-4">
              Everything you need to learn effectively
            </h2>
            <p className="text-lg text-dark-300">
              Powered by AI, designed for learners
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-dark-700 rounded-xl border border-dark-600 hover:border-primary-500 transition-colors">
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-dark-50 mb-2">
                Goal-Driven Paths
              </h3>
              <p className="text-dark-300">
                Enter any learning goal and get a structured roadmap tailored to your objectives.
              </p>
            </div>

            <div className="text-center p-6 bg-dark-700 rounded-xl border border-dark-600 hover:border-primary-500 transition-colors">
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-dark-50 mb-2">
                Curated Resources
              </h3>
              <p className="text-dark-300">
                Each step includes carefully selected free resources to guide your learning.
              </p>
            </div>

            <div className="text-center p-6 bg-dark-700 rounded-xl border border-dark-600 hover:border-primary-500 transition-colors">
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-dark-50 mb-2">
                Progress Tracking
              </h3>
              <p className="text-dark-300">
                Mark completed steps and visualize your progress with intuitive tracking.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to start your learning journey?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of learners who are achieving their goals with PathWise.
          </p>
          <Link
            to="/auth"
            className="bg-white hover:bg-dark-100 text-primary-700 px-8 py-3 rounded-lg text-lg font-medium inline-flex items-center transition-colors shadow-lg"
          >
            Create Your First Path
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}