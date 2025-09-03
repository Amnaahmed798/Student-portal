import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import redis from '@/lib/redis'

export async function GET() {
  try {
    // Check Redis cache first (if Redis is available)
    if (redis) {
      const cachedCourses = await redis.get('courses')
      
      if (cachedCourses) {
        console.log('Returning cached courses')
        return NextResponse.json({ courses: cachedCourses, cached: true })
      }
    }

    // If not in cache, fetch from Supabase
    console.log('Fetching courses from Supabase')
    const { data: courses, error } = await supabase
      .from('courses')
      .select('*')
      .order('id')

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to fetch courses' },
        { status: 500 }
      )
    }

    // Cache the result in Redis with 30 seconds expiration (if Redis is available)
    if (redis) {
      await redis.setex('courses', 30, courses)
      console.log('Courses cached in Redis')
    }

    return NextResponse.json({ courses, cached: false })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
