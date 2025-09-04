"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2, AlertTriangle } from "lucide-react"

interface ClientRelationshipStepProps {
  data: any
  updateData: (data: any) => void
}

export default function ClientRelationshipStep({ data, updateData }: ClientRelationshipStepProps) {
  const [formData, setFormData] = useState({
    dealingAttribute: data.dealingAttribute || "",
    beneficiariesList: data.beneficiariesList || [],
    beneficiaryOfAcc: data.beneficiaryOfAcc || "",
    clientLicensed: data.clientLicensed || false,
    clientAuthorityLicensed: data.clientAuthorityLicensed || false,
    clientPartnerLicensed: data.clientPartnerLicensed || false,
    insiderSymbol: data.insiderSymbol || "",
    insiderAgreementAcceptance: data.insiderAgreementAcceptance || "",
    clientLicensedList: data.clientLicensedList || [],
    clientAuthorityList: data.clientAuthorityList || [],
    clientPartnerList: data.clientPartnerList || [],
  })

  const [newBeneficiary, setNewBeneficiary] = useState("")

  useEffect(() => {
    updateData(formData)
  }, [formData, updateData])

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addBeneficiary = () => {
    if (newBeneficiary.trim()) {
      setFormData((prev) => ({
        ...prev,
        beneficiariesList: [...prev.beneficiariesList, newBeneficiary.trim()],
      }))
      setNewBeneficiary("")
    }
  }

  const removeBeneficiary = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      beneficiariesList: prev.beneficiariesList.filter((_, i) => i !== index),
    }))
  }

  const addLicensedCompany = () => {
    setFormData((prev) => ({
      ...prev,
      clientLicensedList: [...prev.clientLicensedList, { insiderSymbol: "", jobTitle: "" }],
    }))
  }

  const updateLicensedCompany = (index: number, field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      clientLicensedList: prev.clientLicensedList.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }))
  }

  const removeLicensedCompany = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      clientLicensedList: prev.clientLicensedList.filter((_, i) => i !== index),
    }))
  }

  const dealingAttributeOptions = [
    { value: "0", label: "Personal" },
    { value: "1", label: "As per a legal power of attorney" },
    { value: "2", label: "Guardian" },
  ]

  const beneficiaryOptions = [
    { value: "0", label: "The client himself" },
    { value: "1", label: "The beneficiary(ies) below" },
  ]

  const isInsiderRequired =
    formData.clientLicensed || formData.clientAuthorityLicensed || formData.clientPartnerLicensed

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Client Relationship</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Define account management structure and compliance declarations.
        </p>
      </div>

      {/* Account Management */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Account Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dealingAttribute">Account Management Type *</Label>
            <Select
              value={formData.dealingAttribute}
              onValueChange={(value) => handleInputChange("dealingAttribute", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select account management type" />
              </SelectTrigger>
              <SelectContent>
                {dealingAttributeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {formData.dealingAttribute === "1" && (
            <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-accent" />
                <span className="font-medium text-sm">Power of Attorney Required</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Power of Attorney details will be collected in a separate section.
              </p>
            </div>
          )}

          {formData.dealingAttribute === "2" && (
            <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-accent" />
                <span className="font-medium text-sm">Guardian Details Required</span>
              </div>
              <p className="text-sm text-muted-foreground">Guardian details will be collected in a separate section.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Beneficiaries */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Account Beneficiaries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="beneficiaryOfAcc">Account Beneficiary *</Label>
            <Select
              value={formData.beneficiaryOfAcc}
              onValueChange={(value) => handleInputChange("beneficiaryOfAcc", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select account beneficiary" />
              </SelectTrigger>
              <SelectContent>
                {beneficiaryOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {formData.beneficiaryOfAcc === "1" && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={newBeneficiary}
                  onChange={(e) => setNewBeneficiary(e.target.value)}
                  placeholder="Enter beneficiary name"
                  onKeyPress={(e) => e.key === "Enter" && addBeneficiary()}
                />
                <Button type="button" onClick={addBeneficiary} size="sm">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {formData.beneficiariesList.length > 0 && (
                <div className="space-y-2">
                  <Label>Beneficiaries List</Label>
                  {formData.beneficiariesList.map((beneficiary, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 border rounded">
                      <span className="flex-1">{beneficiary}</span>
                      <Button type="button" variant="ghost" size="sm" onClick={() => removeBeneficiary(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Compliance Declarations */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Compliance Declarations</CardTitle>
          <CardDescription>Please declare any relationships with listed companies or authorities</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="clientLicensed"
                checked={formData.clientLicensed}
                onCheckedChange={(checked) => handleInputChange("clientLicensed", checked)}
              />
              <Label htmlFor="clientLicensed">I am an officer in a listed company</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="clientAuthorityLicensed"
                checked={formData.clientAuthorityLicensed}
                onCheckedChange={(checked) => handleInputChange("clientAuthorityLicensed", checked)}
              />
              <Label htmlFor="clientAuthorityLicensed">I am authority-related (board member/employee)</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="clientPartnerLicensed"
                checked={formData.clientPartnerLicensed}
                onCheckedChange={(checked) => handleInputChange("clientPartnerLicensed", checked)}
              />
              <Label htmlFor="clientPartnerLicensed">I have business partnership with directors</Label>
            </div>
          </div>

          {isInsiderRequired && (
            <div className="space-y-4 p-4 bg-muted rounded-lg">
              <div className="space-y-2">
                <Label htmlFor="insiderSymbol">Insider Trading Symbol *</Label>
                <Input
                  id="insiderSymbol"
                  value={formData.insiderSymbol}
                  onChange={(e) => handleInputChange("insiderSymbol", e.target.value)}
                  placeholder="Enter trading symbol"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="insiderAgreementAcceptance">Insider Agreement Acceptance *</Label>
                <Input
                  id="insiderAgreementAcceptance"
                  type="datetime-local"
                  value={formData.insiderAgreementAcceptance}
                  onChange={(e) => handleInputChange("insiderAgreementAcceptance", e.target.value)}
                />
              </div>
            </div>
          )}

          {formData.clientLicensed && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Listed Companies</Label>
                <Button type="button" onClick={addLicensedCompany} size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Company
                </Button>
              </div>

              {formData.clientLicensedList.map((company, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border rounded-lg">
                  <div className="space-y-2">
                    <Label>Company Symbol</Label>
                    <Input
                      value={company.insiderSymbol}
                      onChange={(e) => updateLicensedCompany(index, "insiderSymbol", e.target.value)}
                      placeholder="Enter company symbol"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Job Title</Label>
                    <div className="flex gap-2">
                      <Input
                        value={company.jobTitle}
                        onChange={(e) => updateLicensedCompany(index, "jobTitle", e.target.value)}
                        placeholder="Enter job title"
                      />
                      <Button type="button" variant="ghost" size="sm" onClick={() => removeLicensedCompany(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
