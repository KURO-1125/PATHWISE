import { useState, useEffect } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { CheckCircle, Circle, Clock, ExternalLink, Save, Trophy } from 'lucide-react'
import confetti from 'canvas-confetti'

export default function RoadmapDisplay() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  
  const [roadmap, setRoadmap] = useState(null)
  const [goal, setGoal] = useState('')
  const [progress, setProgress] = useState({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)

  useEffect(() => {
    if (location.state?.roadmap) {
      // Coming from goal input with new roadmap
      setRoadmap(location.state.roadmap)
      setGoal(location.state.goal)
    } else if (id && id !== 'new') {
      // Loading existing roadmap from localStorage
      try {
        const savedRoadmaps = JSON.parse(localStorage.getItem('pathwise_roadmaps') || '[]')
        const foundRoadmap = savedRoadmaps.find(r => r.id.toString() === id)
        
        if (foundRoadmap) {
          setRoadmap(foundRoadmap.roadmap)
          setGoal(foundRoadmap.goal)
          setSaved(true) // Already saved
          
          // Load progress for this roadmap
          const savedProgress = JSON.parse(localStorage.getItem(`pathwise_progress_${id}`) || '{}')
          setProgress(savedProgress)
        } else {
          // Roadmap not found, redirect to dashboard
          navigate('/dashboard')
        }
      } catch (error) {
        console.error('Error loading roadmap:', error)
        navigate('/dashboard')
      }
    }
  }, [location.state, id, navigate])

  const handleSaveRoadmap = async () => {
    if (!roadmap || !user) return

    setSaving(true)
    try {
      // For development, simulate saving to localStorage
      const savedRoadmaps = JSON.parse(localStorage.getItem('pathwise_roadmaps') || '[]')
      const newRoadmapId = Date.now()
      const newRoadmap = {
        id: newRoadmapId,
        goal,
        roadmap,
        userId: user.id,
        created_at: new Date().toISOString()
      }
      savedRoadmaps.push(newRoadmap)
      localStorage.setItem('pathwise_roadmaps', JSON.stringify(savedRoadmaps))
      
      // Save current progress with the new roadmap ID
      if (Object.keys(progress).length > 0) {
        localStorage.setItem(`pathwise_progress_${newRoadmapId}`, JSON.stringify(progress))
      }

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setSaved(true)
      setTimeout(() => navigate('/dashboard'), 2000)
    } catch (error) {
      console.error('Error saving roadmap:', error)
      alert('Failed to save roadmap. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const toggleStepCompletion = async (stepId) => {
    const isCompleted = progress[stepId] || false
    const newProgress = { ...progress, [stepId]: !isCompleted }
    setProgress(newProgress)

    // Save progress to localStorage
    try {
      const roadmapId = id === 'new' ? 'temp' : id
      localStorage.setItem(`pathwise_progress_${roadmapId}`, JSON.stringify(newProgress))
    } catch (error) {
      console.error('Error saving progress:', error)
    }

    // Check if this completion makes it 100%
    if (!isCompleted && roadmap?.steps) {
      const completedSteps = Object.values(newProgress).filter(Boolean).length
      const totalSteps = roadmap.steps.length
      
      if (completedSteps === totalSteps) {
        // 100% completion achieved!
        setShowCelebration(true)
        triggerConfetti()
        
        // Hide celebration message after 5 seconds
        setTimeout(() => {
          setShowCelebration(false)
        }, 5000)
      }
    }
  }

  const calculateProgress = () => {
    if (!roadmap?.steps) return 0
    const completedSteps = Object.values(progress).filter(Boolean).length
    return Math.round((completedSteps / roadmap.steps.length) * 100)
  }

  const triggerConfetti = () => {
    console.log('Triggering confetti!') // Debug log
    
    // Multiple confetti bursts for celebration
    const duration = 3000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 }

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min
    }

    // Big burst in the center first
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      zIndex: 1000
    })

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)

      // Left side
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      })
      
      // Right side
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      })
    }, 250)
  }

  const markAllComplete = () => {
    if (!roadmap?.steps) return
    
    const allCompleteProgress = {}
    roadmap.steps.forEach(step => {
      allCompleteProgress[step.id] = true
    })
    
    setProgress(allCompleteProgress)
    
    // Save to localStorage
    try {
      const roadmapId = id === 'new' ? 'temp' : id
      localStorage.setItem(`pathwise_progress_${roadmapId}`, JSON.stringify(allCompleteProgress))
    } catch (error) {
      console.error('Error saving progress:', error)
    }
    
    // Trigger celebration
    setShowCelebration(true)
    triggerConfetti()
    
    // Hide celebration message after 5 seconds
    setTimeout(() => {
      setShowCelebration(false)
    }, 5000)
  }

  if (!roadmap) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No roadmap found</h2>
          <button
            onClick={() => navigate('/create')}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-md"
          >
            Create New Roadmap
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Celebration Modal */}
        {showCelebration && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-dark-800 rounded-lg shadow-2xl border border-primary-500 p-8 text-center max-w-md mx-4 relative z-50">
              <div className="mb-4">
                <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-dark-50 mb-2">
                  🎉 Congratulations! 🎉
                </h2>
                <p className="text-dark-300 mb-4">
                  You've completed your entire learning path!
                </p>
                <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white px-6 py-2 rounded-full inline-block font-semibold">
                  100% Complete!
                </div>
              </div>
              <p className="text-dark-400 text-sm">
                Amazing work! You're ready to take on new challenges.
              </p>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="bg-dark-800 rounded-lg shadow-xl border border-dark-700 p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-dark-50 mb-2">
                {roadmap.title}
              </h1>
              <p className="text-dark-300 mb-4">{roadmap.description}</p>
              <div className="flex items-center space-x-4 text-sm text-dark-400">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {roadmap.estimatedDuration}
                </div>
                <div>
                  {roadmap.steps.length} steps
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {calculateProgress() < 100 && (
                <button
                  onClick={markAllComplete}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-md flex items-center space-x-2 transition-colors text-sm"
                >
                  <Trophy className="h-4 w-4" />
                  <span>Complete All</span>
                </button>
              )}
              {!saved && (
                <button
                  onClick={handleSaveRoadmap}
                  disabled={saving}
                  className="bg-primary-600 hover:bg-primary-700 disabled:bg-dark-600 text-white px-4 py-2 rounded-md flex items-center space-x-2 transition-colors"
                >
                  <Save className="h-4 w-4" />
                  <span>{saving ? 'Saving...' : 'Save Roadmap'}</span>
                </button>
              )}
              {saved && (
                <div className="text-green-400 flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5" />
                  <span>Saved!</span>
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-dark-200">Progress</span>
              <span className={`text-sm font-semibold ${calculateProgress() === 100 ? 'text-yellow-400' : 'text-dark-400'}`}>
                {calculateProgress()}%
                {calculateProgress() === 100 && ' 🏆'}
              </span>
            </div>
            <div className="w-full bg-dark-600 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  calculateProgress() === 100 
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' 
                    : 'bg-primary-500'
                }`}
                style={{ width: `${calculateProgress()}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-6">
          {roadmap.steps.map((step, index) => (
            <div key={step.id} className="bg-dark-800 rounded-lg shadow-xl border border-dark-700 p-6">
              <div className="flex items-start space-x-4">
                <button
                  onClick={() => toggleStepCompletion(step.id)}
                  className="mt-1 flex-shrink-0"
                >
                  {progress[step.id] ? (
                    <CheckCircle className="h-6 w-6 text-green-400" />
                  ) : (
                    <Circle className="h-6 w-6 text-dark-400 hover:text-dark-200 transition-colors" />
                  )}
                </button>

                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="bg-primary-600 text-white text-xs font-medium px-2.5 py-0.5 rounded-full">
                      Step {index + 1}
                    </span>
                    <span className="text-sm text-dark-400">{step.duration}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-dark-50 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-dark-300 mb-4">{step.description}</p>

                  {/* Topics */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-dark-200 mb-2">Key Topics:</h4>
                    <div className="flex flex-wrap gap-2">
                      {step.topics.map((topic, topicIndex) => (
                        <span
                          key={topicIndex}
                          className="bg-dark-700 text-dark-200 text-xs px-2 py-1 rounded border border-dark-600"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Resources */}
                  <div>
                    <h4 className="text-sm font-medium text-dark-200 mb-2">Resources:</h4>
                    <div className="space-y-2">
                      {step.resources.map((resource, resourceIndex) => (
                        <a
                          key={resourceIndex}
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-primary-400 hover:text-primary-300 text-sm transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>{resource.title}</span>
                          <span className="text-dark-400">({resource.type})</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center space-x-4">
          <button
            onClick={() => navigate('/create')}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-md transition-colors"
          >
            Create Another Path
          </button>
          
          {/* Debug button for testing confetti */}
          <button
            onClick={() => {
              console.log('Test confetti button clicked')
              triggerConfetti()
            }}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-md transition-colors text-sm"
          >
            🎉 Test Confetti
          </button>
        </div>
      </div>
    </div>
  )
}