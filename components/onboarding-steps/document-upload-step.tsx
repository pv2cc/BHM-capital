"use client"

import { useState, useEffect, useCallback } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileText, CheckCircle } from "lucide-react"

interface DocumentUploadStepProps {
  data: any
  updateData: (data: any) => void
}

export default function DocumentUploadStep({ data, updateData }: DocumentUploadStepProps) {
  const [formData, setFormData] = useState({
    // Required Documents
    selfieMedia: data.selfieMedia || "",
    idBackMedia: data.idBackMedia || "",
    idFrontMedia: data.idFrontMedia || "",
    proofOfAddressMedia: data.proofOfAddressMedia || "",
    ibanMedia: data.ibanMedia || "",
    passportMedia: data.passportMedia || "",
    videoMedia: data.videoMedia || "",
  })

  const [uploadStatus, setUploadStatus] = useState<Record<string, boolean>>({})

  const memoizedUpdateData = useCallback(updateData, [updateData])

  useEffect(() => {
    memoizedUpdateData(formData)
  }, [formData, memoizedUpdateData])

  const handleFileUpload = (field: string, file: File | null) => {
    if (file) {
      // In a real implementation, you would upload the file to a server
      // and get back a URL or file ID. For now, we'll simulate this.
      const reader = new FileReader()
      reader.onload = (e) => {
        const base64 = e.target?.result as string
        setFormData((prev) => ({ ...prev, [field]: base64 }))
        setUploadStatus((prev) => ({ ...prev, [field]: true }))
      }
      reader.readAsDataURL(file)
    }
  }

  const requiredDocuments = [
    {
      field: "selfieMedia",
      title: "Selfie Photo",
      description: "Clear selfie photo for identity verification",
      accept: "image/*",
    },
    {
      field: "idFrontMedia",
      title: "ID Front Side",
      description: "Front side of your Emirates ID or National ID",
      accept: "image/*",
    },
    {
      field: "idBackMedia",
      title: "ID Back Side",
      description: "Back side of your Emirates ID or National ID",
      accept: "image/*",
    },
    {
      field: "passportMedia",
      title: "Passport",
      description: "Clear photo of your passport main page",
      accept: "image/*",
    },
    {
      field: "proofOfAddressMedia",
      title: "Proof of Address",
      description: "Utility bill, bank statement, or lease agreement (within 3 months)",
      accept: "image/*,application/pdf",
    },
    {
      field: "ibanMedia",
      title: "IBAN Certificate",
      description: "Bank certificate showing your IBAN details",
      accept: "image/*,application/pdf",
    },
    {
      field: "videoMedia",
      title: "Video Verification",
      description: "Short video for identity verification (max 30 seconds)",
      accept: "video/*",
    },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Required Documents</CardTitle>
          <p className="text-sm text-muted-foreground">
            Please upload all required documents for account verification. All documents must be clear and readable.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {requiredDocuments.map((doc) => (
            <div key={doc.field} className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor={doc.field} className="text-base font-medium">
                    {doc.title} *
                  </Label>
                  <p className="text-sm text-muted-foreground">{doc.description}</p>
                </div>
                {uploadStatus[doc.field] && <CheckCircle className="h-5 w-5 text-green-500" />}
              </div>

              <div className="border-2 border-dashed border-border rounded-lg p-6">
                <div className="text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <div className="space-y-2">
                    <Label htmlFor={doc.field} className="cursor-pointer">
                      <Button variant="outline" className="mb-2 bg-transparent">
                        <FileText className="h-4 w-4 mr-2" />
                        Choose File
                      </Button>
                    </Label>
                    <Input
                      id={doc.field}
                      type="file"
                      accept={doc.accept}
                      className="hidden"
                      onChange={(e) => handleFileUpload(doc.field, e.target.files?.[0] || null)}
                    />
                    <p className="text-xs text-muted-foreground">
                      {doc.accept.includes("video") ? "MP4, MOV, AVI (max 30 seconds)" : "JPG, PNG, PDF (max 10MB)"}
                    </p>
                  </div>
                </div>

                {formData[doc.field] && (
                  <div className="mt-4 p-3 bg-muted rounded-md">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm font-medium">File uploaded successfully</span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, [doc.field]: "" }))
                          setUploadStatus((prev) => ({ ...prev, [doc.field]: false }))
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Upload Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Document Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
              <p>All documents must be clear, readable, and in color</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
              <p>Documents should not be older than 3 months (except ID and passport)</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
              <p>File size should not exceed 10MB per document</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
              <p>Accepted formats: JPG, PNG, PDF for documents; MP4, MOV, AVI for video</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
              <p>Ensure all four corners of documents are visible in photos</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
