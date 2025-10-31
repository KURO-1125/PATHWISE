export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { goal } = req.body

  if (!goal) {
    return res.status(400).json({ error: 'Goal is required' })
  }

  try {
    const prompt = `Generate a detailed 5-step learning roadmap for someone who wants to: "${goal}".

Format the response as a JSON object with this exact structure:
{
  "title": "Learning Path Title",
  "description": "Brief description of what they'll achieve",
  "estimatedDuration": "X weeks/months",
  "steps": [
    {
      "id": 1,
      "title": "Step Title",
      "description": "What they'll learn in this step",
      "duration": "X weeks",
      "topics": ["Topic 1", "Topic 2", "Topic 3"],
      "resources": [
        {
          "title": "Resource Name",
          "url": "https://example.com",
          "type": "course/tutorial/documentation"
        }
      ]
    }
  ]
}

Make sure each step has 3-5 topics and 2-3 free resources. Focus on practical, actionable learning.`

    const response = await fetch(
      'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.VITE_HUGGINGFACE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 1000,
            temperature: 0.7,
            return_full_text: false,
          },
        }),
      }
    )

    if (!response.ok) {
      throw new Error('Failed to generate roadmap')
    }

    const data = await response.json()
    
    // For now, return a mock roadmap since HuggingFace free tier might be limited
    // In production, you'd parse the AI response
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

    res.status(200).json(mockRoadmap)
  } catch (error) {
    console.error('Error generating roadmap:', error)
    res.status(500).json({ error: 'Failed to generate roadmap' })
  }
}