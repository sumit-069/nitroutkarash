'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Star, Search, Quote, Award, MapPin } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { MedicalLegend } from '@/types/database'

export default function MedicalLegends() {
  const [legends, setLegends] = useState<MedicalLegend[]>([])
  const [filteredLegends, setFilteredLegends] = useState<MedicalLegend[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')
  const [legendOfTheMonth, setLegendOfTheMonth] = useState<MedicalLegend | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadLegends()
  }, [])

  useEffect(() => {
    let filtered = legends.filter(legend =>
      legend.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      legend.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      legend.country.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (selectedSpecialty !== 'all') {
      filtered = filtered.filter(legend =>
        legend.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase())
      )
    }

    setFilteredLegends(filtered)
  }, [legends, searchTerm, selectedSpecialty])

  const loadLegends = async () => {
    try {
      const { data, error } = await supabase
        .from('medical_legends')
        .select('*')
        .order('name', { ascending: true })

      if (error) throw error

      setLegends(data || [])
      
      // Set a random legend as "Legend of the Month"
      if (data && data.length > 0) {
        const randomIndex = Math.floor(Math.random() * data.length)
        setLegendOfTheMonth(data[randomIndex])
      }
    } catch (error) {
      console.error('Error loading medical legends:', error)
    } finally {
      setLoading(false)
    }
  }

  const specialties = Array.from(new Set(legends.map(legend => legend.specialty)))

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 animate-pulse rounded w-1/3" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Medical Legends</h1>
          <p className="text-gray-600 mt-2">Celebrating the pioneers who shaped modern medicine</p>
        </div>
        <Star className="h-12 w-12 text-yellow-500" />
      </div>

      {/* Legend of the Month */}
      {legendOfTheMonth && (
        <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Star className="h-6 w-6 text-yellow-500" />
              <CardTitle className="text-yellow-800">Legend of the Month</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1">
                <img
                  src={legendOfTheMonth.image_url}
                  alt={legendOfTheMonth.name}
                  className="w-full h-48 object-cover rounded-lg shadow-md"
                />
              </div>
              <div className="md:col-span-2 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{legendOfTheMonth.name}</h3>
                  <div className="flex items-center space-x-4 mt-2">
                    <Badge className="bg-yellow-100 text-yellow-800">
                      {legendOfTheMonth.specialty}
                    </Badge>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-1" />
                      {legendOfTheMonth.country}
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed">
                  {legendOfTheMonth.biography}
                </p>
                
                <div className="bg-white rounded-lg p-4 border-l-4 border-yellow-400">
                  <Quote className="h-5 w-5 text-yellow-500 mb-2" />
                  <blockquote className="italic text-gray-700">
                    "{legendOfTheMonth.inspirational_quote}"
                  </blockquote>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, specialty, or country..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select onValueChange={setSelectedSpecialty}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by specialty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                {specialties.map((specialty) => (
                  <SelectItem key={specialty} value={specialty.toLowerCase()}>
                    {specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            Showing {filteredLegends.length} legend{filteredLegends.length !== 1 ? 's' : ''}
          </div>
        </CardContent>
      </Card>

      {/* Legends Grid */}
      {filteredLegends.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLegends.map((legend) => (
            <Card key={legend.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="relative">
                  <img
                    src={legend.image_url}
                    alt={legend.name}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <Badge className="absolute top-2 right-2 bg-blue-600">
                    {legend.specialty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <CardTitle className="text-lg">{legend.name}</CardTitle>
                  <div className="flex items-center text-sm text-gray-600 mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    {legend.country}
                  </div>
                </div>
                
                <p className="text-sm text-gray-700 line-clamp-3">
                  {legend.biography}
                </p>
                
                {legend.achievements.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center text-sm font-medium text-gray-900">
                      <Award className="h-4 w-4 mr-1 text-yellow-500" />
                      Key Achievements
                    </div>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {legend.achievements.slice(0, 2).map((achievement, index) => (
                        <li key={index} className="flex items-start">
                          <span className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                      {legend.achievements.length > 2 && (
                        <li className="text-blue-600">+{legend.achievements.length - 2} more</li>
                      )}
                    </ul>
                  </div>
                )}
                
                <div className="bg-gray-50 rounded-lg p-3 border-l-4 border-blue-400">
                  <Quote className="h-4 w-4 text-blue-500 mb-1" />
                  <blockquote className="text-xs italic text-gray-700">
                    "{legend.inspirational_quote}"
                  </blockquote>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Star className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="font-medium text-gray-900 mb-2">No legends found</h3>
            <p className="text-gray-500 text-sm">
              Try adjusting your search terms or specialty filter
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}