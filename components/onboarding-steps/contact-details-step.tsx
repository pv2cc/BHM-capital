"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle } from "lucide-react"

interface ContactDetailsStepProps {
  data: any
  updateData: (data: any) => void
}

export default function ContactDetailsStep({ data, updateData }: ContactDetailsStepProps) {
  const [formData, setFormData] = useState({
    phoneNb: data.phoneNb || "",
    phoneNbCountry: data.phoneNbCountry || "",
    email: data.email || "",
    poBox: data.poBox || "",
    residentialArea: data.residentialArea || "",
    street: data.street || "",
    flatNb: data.flatNb || "",
    city: data.city || "",
    permanentAddress: data.permanentAddress || "",
    residentInUAE: data.residentInUAE || false,
    country: data.country || "",
    emailVerified: data.emailVerified || false,
    phoneVerified: data.phoneVerified || false,
  })

  useEffect(() => {
    updateData(formData)
  }, [formData, updateData])

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Contact Details</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Please provide your current contact information and address details.
        </p>
      </div>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phoneNbCountry">Country Code *</Label>
              <Input
                id="phoneNbCountry"
                value={formData.phoneNbCountry}
                onChange={(e) => handleInputChange("phoneNbCountry", e.target.value)}
                placeholder="+971"
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="phoneNb">Phone Number *</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="phoneNb"
                  value={formData.phoneNb}
                  onChange={(e) => handleInputChange("phoneNb", e.target.value)}
                  placeholder="Enter phone number"
                />
                {formData.phoneVerified ? (
                  <Badge variant="secondary" className="bg-accent/10 text-accent">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                ) : (
                  <Badge variant="outline">
                    <XCircle className="h-3 w-3 mr-1" />
                    Not Verified
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <div className="flex items-center gap-2">
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter email address"
              />
              {formData.emailVerified ? (
                <Badge variant="secondary" className="bg-accent/10 text-accent">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Verified
                </Badge>
              ) : (
                <Badge variant="outline">
                  <XCircle className="h-3 w-3 mr-1" />
                  Not Verified
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Address Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Address Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="poBox">P.O. Box *</Label>
              <Input
                id="poBox"
                value={formData.poBox}
                onChange={(e) => handleInputChange("poBox", e.target.value)}
                placeholder="Enter P.O. Box"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                placeholder="Enter city"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="residentialArea">Residential Area *</Label>
              <Input
                id="residentialArea"
                value={formData.residentialArea}
                onChange={(e) => handleInputChange("residentialArea", e.target.value)}
                placeholder="Enter residential area"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="flatNb">Flat/Apartment Number *</Label>
              <Input
                id="flatNb"
                value={formData.flatNb}
                onChange={(e) => handleInputChange("flatNb", e.target.value)}
                placeholder="Enter flat/apartment number"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="street">Street Address *</Label>
            <Input
              id="street"
              value={formData.street}
              onChange={(e) => handleInputChange("street", e.target.value)}
              placeholder="Enter street address"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="permanentAddress">Permanent Address *</Label>
            <Input
              id="permanentAddress"
              value={formData.permanentAddress}
              onChange={(e) => handleInputChange("permanentAddress", e.target.value)}
              placeholder="Enter permanent address"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="country">Country *</Label>
              <Input
                id="country"
                value={formData.country}
                onChange={(e) => handleInputChange("country", e.target.value)}
                placeholder="Enter country"
              />
            </div>

            <div className="flex items-center space-x-2 pt-8">
              <Checkbox
                id="residentInUAE"
                checked={formData.residentInUAE}
                onCheckedChange={(checked) => handleInputChange("residentInUAE", checked)}
              />
              <Label htmlFor="residentInUAE">UAE Resident</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Verification Status */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Verification Status</CardTitle>
          <CardDescription>Contact verification will be completed during the onboarding process</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-medium">Email Verification</p>
              <p className="text-sm text-muted-foreground">Verify your email address</p>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="emailVerified"
                checked={formData.emailVerified}
                onCheckedChange={(checked) => handleInputChange("emailVerified", checked)}
              />
              <Label htmlFor="emailVerified">Verified</Label>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-medium">Phone Verification</p>
              <p className="text-sm text-muted-foreground">Verify your phone number</p>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="phoneVerified"
                checked={formData.phoneVerified}
                onCheckedChange={(checked) => handleInputChange("phoneVerified", checked)}
              />
              <Label htmlFor="phoneVerified">Verified</Label>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
