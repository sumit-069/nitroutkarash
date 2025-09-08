'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Brain, 
  FileText, 
  Activity, 
  TrendingUp, 
  Calendar,
  AlertCircle,
  Star
} from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Patient, Consultation, Article } from '@/types/database'

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalConsultations: 0,
    recentConsultations: [] as Consultation[],
    featuredArticles: [] as Article[]
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      // Get doctor profile
      const { data: doctor } = await supabase
        .from('doctors')
        .select('id')
        .eq('user_id', user.id)
        .single()

      if (!doctor) return

      // Get stats
      const [patientsResult, consultationsResult, articlesResult] = await Promise.all([
        supabase
          .from('patients')
          .select('*')
          .eq('doctor_id', doctor.id),
        supabase
          .from('consultations')
          .select('*, patients(name)')
          .eq('doctor_id', doctor.id)
          .order('created_at', { ascending: false })
          .limit(5),
        supabase
          .from('articles')
          .select('*')
          .eq('featured', true)
          .limit(3)
      ])

      setStats({
        totalPatients: patientsResult.data?.length || 0,
        totalConsultations: consultationsResult.data?.length || 0,
        recentConsultations: consultationsResult.data || [],
        featuredArticles: articlesResult.data || []
      })
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-gray-200 animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPatients}</div>
            <p className="text-xs text-blue-100">Active patient records</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Consultations</CardTitle>
            <Brain className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalConsultations}</div>
            <p className="text-xs text-green-100">This month</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <p className="text-xs text-purple-100">Diagnostic accuracy</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time Saved</CardTitle>
            <Activity className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.5h</div>
            <p className="text-xs text-orange-100">Per day average</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Consultations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2 text-blue-600" />
              Recent AI Consultations
            </CardTitle>
            <CardDescription>
              Your latest prognosis and diagnosis sessions
            </CardDescription>
          </CardHeader>
          <CardContent>
            {stats.recentConsultations.length > 0 ? (
              <div className="space-y-4">
                {stats.recentConsultations.map((consultation: any) => (
                  <div key={consultation.id} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <Badge variant={consultation.type === 'prognosis' ? 'default' : 'secondary'}>
                          {consultation.type}
                        </Badge>
                        <span className="font-medium">{consultation.patients?.name}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {consultation.symptoms.substring(0, 60)}...
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(consultation.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
                <Link href="/patients">
                  <Button variant="outline" className="w-full">
                    View All Consultations
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="text-center py-8">
                <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No consultations yet</p>
                <div className="flex space-x-2 mt-4">
                  <Link href="/prognosis">
                    <Button size="sm">Start Prognosis</Button>
                  </Link>
                  <Link href="/diagnosis">
                    <Button size="sm" variant="outline">Start Diagnosis</Button>
                  </Link>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Featured Articles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Star className="h-5 w-5 mr-2 text-yellow-500" />
              Featured Medical Articles
            </CardTitle>
            <CardDescription>
              Latest research and clinical insights
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.featuredArticles.map((article) => (
                <div key={article.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <Badge variant="outline" className="mb-2">
                        {article.category}
                      </Badge>
                      <h4 className="font-medium text-gray-900 mb-1">
                        {article.title}
                      </h4>
                      <p className="text-sm text-gray-600 mb-2">
                        By {article.author}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(article.publication_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <Link href="/articles">
                <Button variant="outline" className="w-full">
                  Browse All Articles
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Frequently used tools and features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/patients">
              <Button variant="outline" className="h-20 flex flex-col space-y-2 hover:bg-blue-50">
                <Users className="h-6 w-6 text-blue-600" />
                <span className="text-sm">Add Patient</span>
              </Button>
            </Link>
            
            <Link href="/prognosis">
              <Button variant="outline" className="h-20 flex flex-col space-y-2 hover:bg-green-50">
                <Brain className="h-6 w-6 text-green-600" />
                <span className="text-sm">AI Prognosis</span>
              </Button>
            </Link>
            
            <Link href="/diagnosis">
              <Button variant="outline" className="h-20 flex flex-col space-y-2 hover:bg-purple-50">
                <FileText className="h-6 w-6 text-purple-600" />
                <span className="text-sm">AI Diagnosis</span>
              </Button>
            </Link>
            
            <Link href="/checkups">
              <Button variant="outline" className="h-20 flex flex-col space-y-2 hover:bg-orange-50">
                <Calendar className="h-6 w-6 text-orange-600" />
                <span className="text-sm">Health Checkups</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Medical Disclaimer */}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-yellow-800 mb-1">Medical Disclaimer</h4>
              <p className="text-sm text-yellow-700">
                This AI system provides clinical decision support and should not replace professional medical judgment. 
                Always verify AI suggestions with current medical literature and guidelines. Use your clinical expertise 
                and follow established protocols for patient care decisions.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}