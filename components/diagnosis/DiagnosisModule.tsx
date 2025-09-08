'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { FileText, AlertCircle, Stethoscope, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface DiagnosisResult {
  response: string
  timestamp: string
  disclaimer: string
}

export default function DiagnosisModule() {
  const [formData, setFormData] = useState({
    condition: '',
    patientHistory: '',
    currentSymptoms: '',
    investigations: '',
    previousTreatments: ''
  })
  const [result, setResult] = useState<DiagnosisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.condition.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter the current condition or working diagnosis.",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) throw new Error('No active session')

      const context = `Patient History: ${formData.patientHistory}, Current Symptoms: ${formData.currentSymptoms}, Investigations: ${formData.investigations}, Previous Treatments: ${formData.previousTreatments}`
      
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          prompt: formData.condition,
          context,
          type: 'diagnosis'
        }),
      })

      if (!response.ok) throw new Error('Failed to generate treatment recommendations')
      
      const data = await response.json()
      setResult(data)
      
      toast({
        title: "Treatment Plan Generated",
        description: "AI analysis completed successfully.",
      })
      
    } catch (error: any) {
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to generate treatment recommendations. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      condition: '',
      patientHistory: '',
      currentSymptoms: '',
      investigations: '',
      previousTreatments: ''
    })
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Treatment Recommendations</h1>
          <p className="text-gray-600 mt-2">Get evidence-based treatment suggestions for confirmed diagnoses</p>
        </div>
        <Stethoscope className="h-12 w-12 text-green-600" />
      </div>

      <Card className="border-yellow-200 bg-yellow-50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-yellow-800 mb-1">Treatment Decision Support</h4>
              <p className="text-sm text-yellow-700">
                This tool provides evidence-based treatment recommendations for established diagnoses. 
                Always consider patient-specific factors, drug interactions, allergies, and contraindications. 
                Follow current clinical guidelines and institutional protocols.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Diagnosis & Patient Details</CardTitle>
            <CardDescription>
              Enter confirmed diagnosis and relevant patient information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="condition">Current Diagnosis/Condition *</Label>
                <Input
                  id="condition"
                  placeholder="e.g., Type 2 Diabetes Mellitus, Hypertension, Pneumonia..."
                  value={formData.condition}
                  onChange={(e) => handleInputChange('condition', e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="currentSymptoms">Current Symptoms & Severity</Label>
                <Textarea
                  id="currentSymptoms"
                  placeholder="Current presenting symptoms, their severity, and impact on daily life..."
                  value={formData.currentSymptoms}
                  onChange={(e) => handleInputChange('currentSymptoms', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="patientHistory">Relevant Medical History</Label>
                <Textarea
                  id="patientHistory"
                  placeholder="Comorbidities, previous similar episodes, family history, medications, allergies..."
                  value={formData.patientHistory}
                  onChange={(e) => handleInputChange('patientHistory', e.target.value)}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="investigations">Recent Investigations</Label>
                <Textarea
                  id="investigations"
                  placeholder="Lab results, imaging findings, vital signs, diagnostic test results..."
                  value={formData.investigations}
                  onChange={(e) => handleInputChange('investigations', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="previousTreatments">Previous Treatments</Label>
                <Textarea
                  id="previousTreatments"
                  placeholder="Previous medications tried, their effectiveness, side effects, adherence issues..."
                  value={formData.previousTreatments}
                  onChange={(e) => handleInputChange('previousTreatments', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex space-x-3">
                <Button type="submit" disabled={loading} className="flex-1 bg-green-600 hover:bg-green-700">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <FileText className="mr-2 h-4 w-4" />
                      Generate Treatment Plan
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
            <CardTitle>Treatment Recommendations</CardTitle>
            <CardDescription>
              Evidence-based treatment options and protocols
            </CardDescription>
          </CardHeader>
          <CardContent>
            {result ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="default" className="bg-green-100 text-green-800">
                    Treatment Plan Ready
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

                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <Stethoscope className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-green-800 mb-1">Clinical Reminder</p>
                      <p className="text-xs text-green-700">{result.disclaimer}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="text-blue-600 border-blue-300 hover:bg-blue-50">
                    Save to Patient Record
                  </Button>
                  <Button variant="outline" className="text-purple-600 border-purple-300 hover:bg-purple-50">
                    Generate Prescription
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="font-medium text-gray-900 mb-2">Ready for Analysis</h3>
                <p className="text-gray-500 text-sm">
                  Enter the diagnosis and patient details to receive evidence-based treatment recommendations.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}