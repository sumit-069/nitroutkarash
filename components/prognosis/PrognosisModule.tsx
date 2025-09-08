'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { Brain, AlertCircle, FileText, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface PrognosisResult {
  response: string
  timestamp: string
  disclaimer: string
}

export default function PrognosisModule() {
  const [formData, setFormData] = useState({
    symptoms: '',
    age: '',
    gender: '',
    lifestyle: '',
    comorbidities: '',
    duration: '',
    severity: ''
  })
  const [result, setResult] = useState<PrognosisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.symptoms.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter the patient's symptoms.",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) throw new Error('No active session')

      const context = `Age: ${formData.age}, Gender: ${formData.gender}, Lifestyle: ${formData.lifestyle}, Comorbidities: ${formData.comorbidities}, Duration: ${formData.duration}, Severity: ${formData.severity}`
      
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          prompt: formData.symptoms,
          context,
          type: 'prognosis'
        }),
      })

      if (!response.ok) throw new Error('Failed to generate prognosis')
      
      const data = await response.json()
      setResult(data)
      
      toast({
        title: "Prognosis Generated",
        description: "AI analysis completed successfully.",
      })
      
    } catch (error: any) {
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to generate prognosis. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      symptoms: '',
      age: '',
      gender: '',
      lifestyle: '',
      comorbidities: '',
      duration: '',
      severity: ''
    })
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Prognosis Analysis</h1>
          <p className="text-gray-600 mt-2">Predict possible diseases from patient symptoms using AI</p>
        </div>
        <Brain className="h-12 w-12 text-blue-600" />
      </div>

      <Card className="border-yellow-200 bg-yellow-50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-yellow-800 mb-1">Clinical Decision Support</h4>
              <p className="text-sm text-yellow-700">
                This AI prognosis tool provides differential diagnosis suggestions based on symptoms. 
                Always correlate with clinical examination, diagnostic tests, and medical history. 
                Use as an aid to clinical reasoning, not as a replacement for medical judgment.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Information</CardTitle>
            <CardDescription>
              Enter comprehensive patient data for accurate AI analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="symptoms">Chief Complaint & Symptoms *</Label>
                <Textarea
                  id="symptoms"
                  placeholder="Describe the patient's primary symptoms, onset, characteristics, and associated symptoms..."
                  value={formData.symptoms}
                  onChange={(e) => handleInputChange('symptoms', e.target.value)}
                  className="min-h-[100px]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Patient age"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select onValueChange={(value) => handleInputChange('gender', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">Symptom Duration</Label>
                  <Input
                    id="duration"
                    placeholder="e.g., 3 days, 2 weeks"
                    value={formData.duration}
                    onChange={(e) => handleInputChange('duration', e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="severity">Severity (1-10)</Label>
                  <Select onValueChange={(value) => handleInputChange('severity', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pain/symptom severity" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1,2,3,4,5,6,7,8,9,10].map(num => (
                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lifestyle">Lifestyle Factors</Label>
                <Textarea
                  id="lifestyle"
                  placeholder="Smoking, alcohol, diet, exercise, occupation, travel history..."
                  value={formData.lifestyle}
                  onChange={(e) => handleInputChange('lifestyle', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="comorbidities">Medical History & Comorbidities</Label>
                <Textarea
                  id="comorbidities"
                  placeholder="Previous diagnoses, chronic conditions, medications, allergies..."
                  value={formData.comorbidities}
                  onChange={(e) => handleInputChange('comorbidities', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex space-x-3">
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Brain className="mr-2 h-4 w-4" />
                      Generate Prognosis
                    </>
                  )}
                </Button>
                
                <Button type="button" variant="outline" onClick={resetForm}>
                  Clear Form
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Results Display */}
        <Card>
          <CardHeader>
            <CardTitle>AI Analysis Results</CardTitle>
            <CardDescription>
              Differential diagnosis and clinical recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            {result ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="default" className="bg-green-100 text-green-800">
                    Analysis Complete
                  </Badge>
                  <span className="text-xs text-gray-500">
                    {new Date(result.timestamp).toLocaleString()}
                  </span>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div className="prose prose-sm max-w-none">
                    <div className="whitespace-pre-wrap text-gray-800">
                      {result.response}
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <FileText className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-blue-800 mb-1">Clinical Reminder</p>
                      <p className="text-xs text-blue-700">{result.disclaimer}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Brain className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="font-medium text-gray-900 mb-2">Ready for Analysis</h3>
                <p className="text-gray-500 text-sm">
                  Fill out the patient information form and click "Generate Prognosis" to begin AI analysis.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}