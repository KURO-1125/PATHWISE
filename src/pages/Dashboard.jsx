import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Plus, BookOpen, Clock, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const { user } = useAuth()
  const [roadmaps, setRoadmaps] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    // Load roadmaps from localStorage for development
    const loadRoadmaps = () => {
      try {
        const savedRoadmaps = JSON.parse(localStorage.getItem('pathwise_roadmaps') || '[]')
        const userRoadmaps = savedRoadmaps
          .filter(r => r.userId === user.id)
          .map(r => {
            // Load actual progress for this roadmap
            const savedProgress = JSON.parse(localStorage.getItem(`pathwise_progress_${r.id}`) || '{}')
            const totalSteps = r.roadmap.steps?.length || 5
            const completedSteps = Object.values(savedProgress).filter(Boolean).length
            const progressPercentage = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0
            
            return {
              id: r.id,
              goal: r.goal,
              title: r.roadmap.title,
              created_at: r.created_at,
              progress: progressPercentage,
              steps_completed: completedSteps,
              total_steps: totalSteps,
            }
          })
        
        setRoadmaps(userRoadmaps)
      } catch (error) {
        console.error('Error loading roadmaps:', error)
        setRoadmaps([])
      } finally {
        setLoading(false)
      }
    }

    setTimeout(loadRoadmaps, 500)
  }, [user])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-50 mb-2">
            Welcome back, {user?.email?.split('@')[0]}!
          </h1>
          <p className="text-dark-300">
            Track your learning progress and continue your journey.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-dark-800 rounded-lg shadow-xl border border-dark-700 p-6">
            <div className="flex items-center">
              <div className="bg-primary-600 p-3 rounded-full">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-300">Active Paths</p>
                <p className="text-2xl font-bold text-dark-50">{roadmaps.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-dark-800 rounded-lg shadow-xl border border-dark-700 p-6">
            <div className="flex items-center">
              <div className="bg-green-600 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-300">Avg. Progress</p>
                <p className="text-2xl font-bold text-dark-50">
                  {roadmaps.length > 0 
                    ? Math.round(roadmaps.reduce((acc, r) => acc + r.progress, 0) / roadmaps.length)
                    : 0}%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-dark-800 rounded-lg shadow-xl border border-dark-700 p-6">
            <div className="flex items-center">
              <div className="bg-blue-600 p-3 rounded-full">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-300">Steps Completed</p>
                <p className="text-2xl font-bold text-dark-50">
                  {roadmaps.reduce((acc, r) => acc + r.steps_completed, 0)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Create New Path Button */}
        <div className="mb-8">
          <Link
            to="/create"
            className="inline-flex items-center bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create New Learning Path
          </Link>
        </div>

        {/* Roadmaps List */}
        <div className="bg-dark-800 rounded-lg shadow-xl border border-dark-700">
          <div className="px-6 py-4 border-b border-dark-700">
            <h2 className="text-lg font-semibold text-dark-50">Your Learning Paths</h2>
          </div>

          {roadmaps.length === 0 ? (
            <div className="p-12 text-center">
              <BookOpen className="h-12 w-12 text-dark-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-dark-50 mb-2">
                No learning paths yet
              </h3>
              <p className="text-dark-300 mb-6">
                Create your first learning path to get started on your journey.
              </p>
              <Link
                to="/create"
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-md transition-colors"
              >
                Create Your First Path
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-dark-700">
              {roadmaps.map((roadmap) => (
                <div key={roadmap.id} className="p-6 hover:bg-dark-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-lg font-medium text-dark-50">
                          {roadmap.title}
                        </h3>
                        {roadmap.progress === 100 && (
                          <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
                            COMPLETED
                          </span>
                        )}
                      </div>
                      <p className="text-dark-300 mb-3">{roadmap.goal}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-dark-400 mb-3">
                        <span>Created {new Date(roadmap.created_at).toLocaleDateString()}</span>
                        <span>{roadmap.steps_completed}/{roadmap.total_steps} steps completed</span>
                      </div>

                      <div className="flex items-center space-x-3">
                        <div className="flex-1 bg-dark-600 rounded-full h-2 max-w-xs">
                          <div
                            className={`h-2 rounded-full ${
                              roadmap.progress === 100 
                                ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' 
                                : 'bg-primary-500'
                            }`}
                            style={{ width: `${roadmap.progress}%` }}
                          ></div>
                        </div>
                        <span className={`text-sm font-medium ${
                          roadmap.progress === 100 ? 'text-yellow-400' : 'text-dark-200'
                        }`}>
                          {roadmap.progress}%
                          {roadmap.progress === 100 && ' 🏆'}
                        </span>
                      </div>
                    </div>

                    <div className="ml-6">
                      <Link
                        to={`/roadmap/${roadmap.id}`}
                        className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                      >
                        Continue
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}