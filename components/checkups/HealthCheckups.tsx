'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Heart, Calendar, CheckCircle, AlertCircle, Info } from 'lucide-react'

interface CheckupRecommendation {
  test: string
  frequency: string
  description: string
  priority: 'high' | 'medium' | 'low'
  ageRange: string
}

const checkupData: Record<string, Record<string, CheckupRecommendation[]>> = {
  male: {
    '18-29': [
      {
        test: 'Blood Pressure',
        frequency: 'Every 2 years',
        description: 'Cardiovascular risk assessment',
        priority: 'medium',
        ageRange: '18-29'
      },
      {
        test: 'Cholesterol Screening',
        frequency: 'Every 5 years',
        description: 'Lipid panel for heart disease prevention',
        priority: 'medium',
        ageRange: '18-29'
      },
      {
        test: 'Testicular Exam',
        frequency: 'Monthly self-exam',
        description: 'Early detection of testicular cancer',
        priority: 'high',
        ageRange: '18-29'
      },
      {
        test: 'Dental Checkup',
        frequency: 'Every 6 months',
        description: 'Oral health maintenance',
        priority: 'medium',
        ageRange: '18-29'
      }
    ],
    '30-39': [
      {
        test: 'Blood Pressure',
        frequency: 'Annually',
        description: 'Cardiovascular risk assessment',
        priority: 'high',
        ageRange: '30-39'
      },
      {
        test: 'Cholesterol Screening',
        frequency: 'Every 5 years',
        description: 'Lipid panel for heart disease prevention',
        priority: 'high',
        ageRange: '30-39'
      },
      {
        test: 'Diabetes Screening',
        frequency: 'Every 3 years',
        description: 'Fasting glucose or HbA1c',
        priority: 'high',
        ageRange: '30-39'
      },
      {
        test: 'Skin Cancer Screening',
        frequency: 'Annually',
        description: 'Full body skin examination',
        priority: 'medium',
        ageRange: '30-39'
      }
    ],
    '40-49': [
      {
        test: 'Blood Pressure',
        frequency: 'Annually',
        description: 'Cardiovascular risk assessment',
        priority: 'high',
        ageRange: '40-49'
      },
      {
        test: 'Cholesterol Screening',
        frequency: 'Every 2 years',
        description: 'Lipid panel for heart disease prevention',
        priority: 'high',
        ageRange: '40-49'
      },
      {
        test: 'Diabetes Screening',
        frequency: 'Every 2 years',
        description: 'Fasting glucose or HbA1c',
        priority: 'high',
        ageRange: '40-49'
      },
      {
        test: 'Prostate Exam',
        frequency: 'Discuss with doctor',
        description: 'PSA test and digital rectal exam',
        priority: 'medium',
        ageRange: '40-49'
      }
    ],
    '50+': [
      {
        test: 'Colonoscopy',
        frequency: 'Every 10 years',
        description: 'Colorectal cancer screening',
        priority: 'high',
        ageRange: '50+'
      },
      {
        test: 'Prostate Exam',
        frequency: 'Annually',
        description: 'PSA test and digital rectal exam',
        priority: 'high',
        ageRange: '50+'
      },
      {
        test: 'Bone Density',
        frequency: 'Every 2 years',
        description: 'Osteoporosis screening',
        priority: 'medium',
        ageRange: '50+'
      },
      {
        test: 'Eye Exam',
        frequency: 'Every 2 years',
        description: 'Glaucoma and vision screening',
        priority: 'high',
        ageRange: '50+'
      }
    ]
  },
  female: {
    '18-29': [
      {
        test: 'Pap Smear',
        frequency: 'Every 3 years',
        description: 'Cervical cancer screening',
        priority: 'high',
        ageRange: '18-29'
      },
      {
        test: 'Breast Self-Exam',
        frequency: 'Monthly',
        description: 'Early breast cancer detection',
        priority: 'high',
        ageRange: '18-29'
      },
      {
        test: 'Blood Pressure',
        frequency: 'Every 2 years',
        description: 'Cardiovascular risk assessment',
        priority: 'medium',
        ageRange: '18-29'
      },
      {
        test: 'Bone Density',
        frequency: 'Baseline at 30',
        description: 'Osteoporosis risk assessment',
        priority: 'low',
        ageRange: '18-29'
      }
    ],
    '30-39': [
      {
        test: 'Pap Smear',
        frequency: 'Every 3 years',
        description: 'Cervical cancer screening',
        priority: 'high',
        ageRange: '30-39'
      },
      {
        test: 'Mammogram',
        frequency: 'Baseline at 35-40',
        description: 'Breast cancer screening',
        priority: 'high',
        ageRange: '30-39'
      },
      {
        test: 'Thyroid Screening',
        frequency: 'Every 5 years',
        description: 'TSH levels for thyroid function',
        priority: 'medium',
        ageRange: '30-39'
      },
      {
        test: 'Diabetes Screening',
        frequency: 'Every 3 years',
        description: 'Fasting glucose or HbA1c',
        priority: 'high',
        ageRange: '30-39'
      }
    ],
    '40-49': [
      {
        test: 'Mammogram',
        frequency: 'Annually',
        description: 'Breast cancer screening',
        priority: 'high',
        ageRange: '40-49'
      },
      {
        test: 'Pap Smear',
        frequency: 'Every 3 years',
        description: 'Cervical cancer screening',
        priority: 'high',
        ageRange: '40-49'
      },
      {
        test: 'Cholesterol Screening',
        frequency: 'Every 2 years',
        description: 'Lipid panel for heart disease prevention',
        priority: 'high',
        ageRange: '40-49'
      },
      {
        test: 'Bone Density',
        frequency: 'Every 2 years',
        description: 'Osteoporosis screening',
        priority: 'medium',
        ageRange: '40-49'
      }
    ],
    '50+': [
      {
        test: 'Mammogram',
        frequency: 'Annually',
        description: 'Breast cancer screening',
        priority: 'high',
        ageRange: '50+'
      },
      {
        test: 'Colonoscopy',
        frequency: 'Every 10 years',
        description: 'Colorectal cancer screening',
        priority: 'high',
        ageRange: '50+'
      },
      {
        test: 'Bone Density',
        frequency: 'Every 2 years',
        description: 'Osteoporosis screening',
        priority: 'high',
        ageRange: '50+'
      },
      {
        test: 'Eye Exam',
        frequency: 'Every 2 years',
        description: 'Glaucoma and vision screening',
        priority: 'high',
        ageRange: '50+'
      }
    ]
  }
}

export default function HealthCheckups() {
  const [selectedGender, setSelectedGender] = useState<'male' | 'female' | ''>('')
  const [selectedAgeRange, setSelectedAgeRange] = useState('')
  const [recommendations, setRecommendations] = useState<CheckupRecommendation[]>([])

  const handleSelectionChange = (gender: 'male' | 'female', ageRange: string) => {
    if (checkupData[gender] && checkupData[gender][ageRange]) {
      setRecommendations(checkupData[gender][ageRange])
    } else {
      setRecommendations([])
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="h-4 w-4" />
      case 'medium':
        return <Info className="h-4 w-4" />
      case 'low':
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Info className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Health Checkup Recommendations</h1>
          <p className="text-gray-600 mt-2">Evidence-based screening guidelines from WHO and CDC</p>
        </div>
        <Heart className="h-12 w-12 text-red-500" />
      </div>

      {/* Selection Interface */}
      <Card>
        <CardHeader>
          <CardTitle>Patient Demographics</CardTitle>
          <CardDescription>
            Select patient age and gender to view personalized screening recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Gender</label>
              <Select onValueChange={(value: 'male' | 'female') => {
                setSelectedGender(value)
                if (selectedAgeRange) {
                  handleSelectionChange(value, selectedAgeRange)
                }
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Age Range</label>
              <Select onValueChange={(value) => {
                setSelectedAgeRange(value)
                if (selectedGender) {
                  handleSelectionChange(selectedGender, value)
                }
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select age range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="18-29">18-29 years</SelectItem>
                  <SelectItem value="30-39">30-39 years</SelectItem>
                  <SelectItem value="40-49">40-49 years</SelectItem>
                  <SelectItem value="50+">50+ years</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations Display */}
      {recommendations.length > 0 ? (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                Recommended Screenings for {selectedGender} ({selectedAgeRange} years)
              </CardTitle>
              <CardDescription>
                Based on current medical guidelines and evidence-based medicine
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.map((rec, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{rec.test}</CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge className={getPriorityColor(rec.priority)}>
                          {getPriorityIcon(rec.priority)}
                          <span className="ml-1 capitalize">{rec.priority}</span>
                        </Badge>
                        <Badge variant="outline">{rec.frequency}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{rec.description}</p>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-start space-x-2">
                      <Info className="h-4 w-4 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-xs font-medium text-blue-800 mb-1">Frequency Guide</p>
                        <p className="text-xs text-blue-700">
                          {rec.frequency === 'Monthly self-exam' 
                            ? 'Perform self-examination monthly, report any changes to healthcare provider'
                            : rec.frequency === 'Discuss with doctor'
                            ? 'Individual risk assessment required, discuss timing with your physician'
                            : `Schedule this screening ${rec.frequency.toLowerCase()}`
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Information */}
          <Card className="border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-green-800 mb-2">Important Notes</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• These recommendations are based on average risk individuals</li>
                    <li>• Patients with family history or risk factors may need earlier or more frequent screening</li>
                    <li>• Always consult with healthcare providers for personalized recommendations</li>
                    <li>• Guidelines may vary based on individual health conditions and current research</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-16">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="font-medium text-gray-900 mb-2">Select Demographics</h3>
            <p className="text-gray-500 text-sm">
              Choose gender and age range to view personalized health screening recommendations
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}