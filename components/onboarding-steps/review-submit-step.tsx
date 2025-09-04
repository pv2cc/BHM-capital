"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, AlertCircle, FileText, User, Building, CreditCard, Shield, Upload } from "lucide-react"

interface ReviewSubmitStepProps {
  data: any
  updateData: (data: any) => void
}

export default function ReviewSubmitStep({ data, updateData }: ReviewSubmitStepProps) {
  const [finalAgreement, setFinalAgreement] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!finalAgreement) return

    setIsSubmitting(true)

    // Simulate API call
    try {
      console.log("[v0] Submitting client onboarding data:", data)

      // In a real implementation, you would send the data to your API
      await new Promise((resolve) => setTimeout(resolve, 2000))

      alert("Application submitted successfully! You will receive a confirmation email shortly.")
    } catch (error) {
      console.error("[v0] Submission error:", error)
      alert("There was an error submitting your application. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const sections = [
    {
      title: "Personal Information",
      icon: User,
      fields: [
        { label: "Full Name (English)", value: data.fullEnglishName },
        { label: "Full Name (Arabic)", value: data.fullArabicName },
        { label: "Nationality", value: data.nationality },
        { label: "Passport Number", value: data.passportNb },
        { label: "Employment Status", value: data.status },
      ],
    },
    {
      title: "Contact Details",
      icon: Building,
      fields: [
        { label: "Email", value: data.email },
        { label: "Phone", value: data.phoneNb },
        { label: "City", value: data.city },
        { label: "Country", value: data.country },
      ],
    },
    {
      title: "Financial Information",
      icon: CreditCard,
      fields: [
        { label: "Annual Income Range", value: data.annualIncomeRange },
        { label: "Investment Experience", value: data.investmentExperience },
        { label: "Bank Name", value: data.bankName },
        { label: "IBAN", value: data.iban },
      ],
    },
    {
      title: "Compliance Status",
      icon: Shield,
      fields: [
        { label: "FATCA Agreement", value: data.agreedOnFatcaDeclaration ? "Agreed" : "Not Agreed" },
        { label: "CRS Agreement", value: data.agreedOnCommonReportingStandard ? "Agreed" : "Not Agreed" },
        { label: "Suitability Agreement", value: data.agreedOnSuitability ? "Agreed" : "Not Agreed" },
      ],
    },
  ]

  const requiredDocuments = [
    "Selfie Photo",
    "ID Front Side",
    "ID Back Side",
    "Passport",
    "Proof of Address",
    "IBAN Certificate",
    "Video Verification",
  ]

  const documentFields = [
    "selfieMedia",
    "idFrontMedia",
    "idBackMedia",
    "passportMedia",
    "proofOfAddressMedia",
    "ibanMedia",
    "videoMedia",
  ]

  const completedDocuments = documentFields.filter((field) => data[field]).length
  const totalDocuments = documentFields.length

  return (
    <div className="space-y-6">
      {/* Application Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Application Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {sections.map((section, index) => (
            <div key={index}>
              <div className="flex items-center gap-2 mb-3">
                <section.icon className="h-4 w-4 text-primary" />
                <h4 className="font-medium">{section.title}</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-6">
                {section.fields.map((field, fieldIndex) => (
                  <div key={fieldIndex} className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{field.label}:</span>
                    <span className="text-sm font-medium">{field.value || "Not provided"}</span>
                  </div>
                ))}
              </div>
              {index < sections.length - 1 && <Separator className="mt-4" />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Document Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Document Upload Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium">
                {completedDocuments} of {totalDocuments} documents uploaded
              </span>
              <span className="text-sm text-muted-foreground">
                {Math.round((completedDocuments / totalDocuments) * 100)}% Complete
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {requiredDocuments.map((doc, index) => (
                <div key={index} className="flex items-center gap-2">
                  {data[documentFields[index]] ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-orange-500" />
                  )}
                  <span className="text-sm">{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Final Agreement */}
      <Card>
        <CardHeader>
          <CardTitle>Final Declaration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-4">By submitting this application, I declare that:</p>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• All information provided is true, complete, and accurate to the best of my knowledge</li>
              <li>• I understand that providing false information may result in account closure</li>
              <li>• I agree to notify the company of any changes to the information provided</li>
              <li>• I have read and agree to all terms and conditions</li>
              <li>• I consent to the processing of my personal data for account opening purposes</li>
              <li>• I understand the risks associated with trading and investment activities</li>
            </ul>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="finalAgreement"
              checked={finalAgreement}
              onCheckedChange={(checked) => setFinalAgreement(checked as boolean)}
            />
            <Label htmlFor="finalAgreement" className="text-sm">
              I have read and agree to the final declaration above *
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-center">
        <Button
          onClick={handleSubmit}
          disabled={!finalAgreement || isSubmitting || completedDocuments < totalDocuments}
          className="w-full md:w-auto px-8 py-3 text-lg"
        >
          {isSubmitting ? "Submitting Application..." : "Submit Application"}
        </Button>
      </div>

      {(!finalAgreement || completedDocuments < totalDocuments) && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {!finalAgreement && "Please agree to the final declaration to submit your application."}
            {completedDocuments < totalDocuments && " Please upload all required documents."}
          </p>
        </div>
      )}
    </div>
  )
}
