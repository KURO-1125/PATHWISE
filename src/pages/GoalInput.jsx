import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Target, Sparkles } from 'lucide-react'

export default function GoalInput() {
  const [goal, setGoal] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!goal.trim()) return

    setLoading(true)
    
    try {
      // For development, use mock data instead of API call
      const mockRoadmap = {
        title: `Learning Path: ${goal}`,
        description: `A comprehensive roadmap to master ${goal.toLowerCase()}`,
        estimatedDuration: "12-16 weeks",
        steps: [
          {
            id: 1,
            title: "Foundation & Basics",
            description: "Build a solid foundation with core concepts and terminology",
            duration: "2-3 weeks",
            topics: ["Core Concepts", "Basic Terminology", "Environment Setup", "First Steps"],
            resources: [
              {
                title: "Official Documentation",
                url: "https://developer.mozilla.org",
                type: "documentation"
              },
              {
                title: "Beginner Tutorial Series",
                url: "https://www.freecodecamp.org",
                type: "course"
              }
            ]
          },
          {
            id: 2,
            title: "Intermediate Concepts",
            description: "Dive deeper into intermediate topics and practical applications",
            duration: "3-4 weeks",
            topics: ["Advanced Concepts", "Best Practices", "Common Patterns", "Problem Solving"],
            resources: [
              {
                title: "Interactive Tutorials",
                url: "https://www.codecademy.com",
                type: "course"
              },
              {
                title: "Practice Exercises",
                url: "https://www.hackerrank.com",
                type: "tutorial"
              }
            ]
          },
          {
            id: 3,
            title: "Hands-on Projects",
            description: "Apply your knowledge through practical projects",
            duration: "4-5 weeks",
            topics: ["Project Planning", "Implementation", "Testing", "Debugging"],
            resources: [
              {
                title: "Project Ideas & Tutorials",
                url: "https://github.com",
                type: "tutorial"
              },
              {
                title: "Code Examples",
                url: "https://stackoverflow.com",
                type: "documentation"
              }
            ]
          },
          {
            id: 4,
            title: "Advanced Topics",
            description: "Master advanced concepts and specialized areas",
            duration: "3-4 weeks",
            topics: ["Advanced Techniques", "Performance Optimization", "Security", "Scalability"],
            resources: [
              {
                title: "Advanced Course",
                url: "https://www.coursera.org",
                type: "course"
              },
              {
                title: "Expert Articles",
                url: "https://medium.com",
                type: "tutorial"
              }
            ]
          },
          {
            id: 5,
            title: "Mastery & Portfolio",
            description: "Build a portfolio and prepare for real-world applications",
            duration: "2-3 weeks",
            topics: ["Portfolio Development", "Resume Building", "Interview Prep", "Continuous Learning"],
            resources: [
              {
                title: "Portfolio Examples",
                url: "https://github.com",
                type: "tutorial"
              },
              {
                title: "Career Guidance",
                url: "https://www.linkedin.com/learning",
                type: "course"
              }
            ]
          }
        ]
      }

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Navigate to roadmap display with the generated data
      navigate('/roadmap/new', { state: { roadmap: mockRoadmap, goal } })
    } catch (error) {
      console.error('Error generating roadmap:', error)
      alert('Failed to generate roadmap. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const exampleGoals = [
    "Learn full-stack web development",
    "Master data science with Python",
    "Become proficient in React and Node.js",
    "Learn machine learning fundamentals",
    "Master digital marketing strategies"
  ]

  return (
    <div className="min-h-screen bg-dark-900 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="mx-auto h-16 w-16 bg-primary-600 rounded-full flex items-center justify-center mb-6">
            <Target className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-dark-50 mb-4">
            What do you want to learn?
          </h1>
          <p className="text-xl text-dark-300">
            Describe your learning goal and we'll create a personalized roadmap for you.
          </p>
        </div>

        <div className="bg-dark-800 rounded-lg shadow-xl border border-dark-700 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="goal" className="block text-sm font-medium text-dark-200 mb-2">
                Your Learning Goal
              </label>
              <textarea
                id="goal"
                rows={4}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full px-3 py-2 border border-dark-600 bg-dark-700 text-dark-50 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 placeholder-dark-400"
                placeholder="e.g., I want to learn full-stack web development to build modern web applications..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading || !goal.trim()}
              className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-dark-600 text-white py-3 px-4 rounded-md font-medium flex items-center justify-center space-x-2 transition-colors"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Generating your roadmap...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" />
                  <span>Generate Learning Path</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8">
            <h3 className="text-sm font-medium text-dark-200 mb-3">
              Need inspiration? Try these examples:
            </h3>
            <div className="flex flex-wrap gap-2">
              {exampleGoals.map((example, index) => (
                <button
                  key={index}
                  onClick={() => setGoal(example)}
                  className="text-sm bg-dark-700 hover:bg-dark-600 text-dark-200 hover:text-primary-300 px-3 py-1 rounded-full border border-dark-600 hover:border-primary-500 transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}