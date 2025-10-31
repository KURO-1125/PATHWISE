import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { roadmapId, stepId, completed } = req.body

  if (!roadmapId || stepId === undefined || completed === undefined) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  try {
    // Check if progress record exists
    const { data: existingProgress } = await supabase
      .from('progress')
      .select('*')
      .eq('roadmap_id', roadmapId)
      .eq('step_id', stepId)
      .single()

    if (existingProgress) {
      // Update existing progress
      const { data, error } = await supabase
        .from('progress')
        .update({
          completed,
          updated_at: new Date().toISOString(),
        })
        .eq('roadmap_id', roadmapId)
        .eq('step_id', stepId)
        .select()

      if (error) throw error
      res.status(200).json({ success: true, progress: data[0] })
    } else {
      // Create new progress record
      const { data, error } = await supabase
        .from('progress')
        .insert([
          {
            roadmap_id: roadmapId,
            step_id: stepId,
            completed,
            updated_at: new Date().toISOString(),
          },
        ])
        .select()

      if (error) throw error
      res.status(200).json({ success: true, progress: data[0] })
    }
  } catch (error) {
    console.error('Error updating progress:', error)
    res.status(500).json({ error: 'Failed to update progress' })
  }
}