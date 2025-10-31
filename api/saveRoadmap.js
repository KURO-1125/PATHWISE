import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { goal, roadmap, userId } = req.body

  if (!goal || !roadmap || !userId) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  try {
    const { data, error } = await supabase
      .from('roadmaps')
      .insert([
        {
          user_id: userId,
          goal,
          roadmap_json: roadmap,
          created_at: new Date().toISOString(),
        },
      ])
      .select()

    if (error) {
      throw error
    }

    res.status(200).json({ success: true, roadmap: data[0] })
  } catch (error) {
    console.error('Error saving roadmap:', error)
    res.status(500).json({ error: 'Failed to save roadmap' })
  }
}