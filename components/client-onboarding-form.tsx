"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Shield, FileText, User, Building, CreditCard, Globe, TrendingUp, Upload } from "lucide-react"
import PersonalInformationStep from "./onboarding-steps/personal-information-step"
import ContactDetailsStep from "./onboarding-steps/contact-details-step"
import ClientRelationshipStep from "./onboarding-steps/client-relationship-step"
import FinancialInformationStep from "./onboarding-steps/financial-information-step"
import ComplianceStep from "./onboarding-steps/compliance-step"
import TradingMarketsStep from "./onboarding-steps/trading-markets-step"
import DocumentUploadStep from "./onboarding-steps/document-upload-step"
import ReviewSubmitStep from "./onboarding-steps/review-submit-step"

const steps = [
  { id: 1, title: "Personal Information", icon: User, description: "Basic personal details and identification" },
  { id: 2, title: "Contact Details", icon: Globe, description: "Address and communication information" },
  { id: 3, title: "Client Relationship", icon: Building, description: "Account management and beneficiaries" },
  { id: 4, title: "Financial Information", icon: CreditCard, description: "Income, wealth sources, and banking" },
  { id: 5, title: "Compliance & Tax", icon: Shield, description: "FATCA, CRS, and regulatory compliance" },
  { id: 6, title: "Trading Markets", icon: TrendingUp, description: "Investment preferences and markets" },
  { id: 7, title: "Document Upload", icon: Upload, description: "Required identification documents" },
  { id: 8, title: "Review & Submit", icon: FileText, description: "Final review and submission" },
]

export default function ClientOnboardingForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({})

  const updateFormData = useCallback((stepData: any) => {
    setFormData((prev) => ({ ...prev, ...stepData }))
  }, [])

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInformationStep data={formData} updateData={updateFormData} />
      case 2:
        return <ContactDetailsStep data={formData} updateData={updateFormData} />
      case 3:
        return <ClientRelationshipStep data={formData} updateData={updateFormData} />
      case 4:
        return <FinancialInformationStep data={formData} updateData={updateFormData} />
      case 5:
        return <ComplianceStep data={formData} updateData={updateFormData} />
      case 6:
        return <TradingMarketsStep data={formData} updateData={updateFormData} />
      case 7:
        return <DocumentUploadStep data={formData} updateData={updateFormData} />
      case 8:
        return <ReviewSubmitStep data={formData} updateData={updateFormData} />
      default:
        return null
    }
  }

  const currentStepData = steps[currentStep - 1]
  const progress = (currentStep / steps.length) * 100

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Client Onboarding</h1>
        <p className="text-muted-foreground">Complete your account setup with our secure onboarding process</p>
      </div>

      {/* Progress Bar */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <currentStepData.icon className="h-5 w-5 text-primary" />
              <span className="font-medium">
                Step {currentStep} of {steps.length}
              </span>
            </div>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="mb-4" />
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold">{currentStepData.title}</h2>
            <Shield className="h-4 w-4 text-accent" />
          </div>
          <p className="text-sm text-muted-foreground">{currentStepData.description}</p>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card className="mb-8">
        <CardContent className="pt-6">{renderStep()}</CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
          Previous
        </Button>
        <Button onClick={nextStep} disabled={currentStep === steps.length} className="bg-primary hover:bg-primary/90">
          {currentStep === steps.length ? "Submit Application" : "Next Step"}
        </Button>
      </div>

      {/* Security Notice */}
      <div className="mt-8 p-4 bg-muted rounded-lg border border-border">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="h-4 w-4 text-primary" />
          <span className="font-medium text-sm">Secure & Confidential</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Your information is protected with bank-level security. All data is encrypted and handled in compliance with
          financial regulations.
        </p>
      </div>
    </div>
  )
}
