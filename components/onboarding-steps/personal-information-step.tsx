"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface PersonalInformationStepProps {
  data: any
  updateData: (data: any) => void
}

export default function PersonalInformationStep({ data, updateData }: PersonalInformationStepProps) {
  const [formData, setFormData] = useState({
    status: data.status || "",
    fullArabicName: data.fullArabicName || "",
    fullEnglishName: data.fullEnglishName || "",
    gender: data.gender || "",
    passportNb: data.passportNb || "",
    nationality: data.nationality || "",
    countryOfBirth: data.countryOfBirth || "",
    otherNationalitiesChecked: data.otherNationalitiesChecked || false,
    otherNationalities: data.otherNationalities || "",
    thirdNationalityChecked: data.thirdNationalityChecked || false,
    thirdNationality: data.thirdNationality || "",
    idNb: data.idNb || "",
    idType: data.idType || "",
    employer: data.employer || "",
    employerAddress: data.employerAddress || "",
    employerContact: data.employerContact || "",
    jobTitle: data.jobTitle || "",
    jobCategory: data.jobCategory || "",
    birthDate: data.birthDate ? new Date(data.birthDate) : undefined,
    passportExpiry: data.passportExpiry ? new Date(data.passportExpiry) : undefined,
    idExpiry: data.idExpiry ? new Date(data.idExpiry) : undefined,
    maritalStatus: data.maritalStatus || "",
    accountType: data.accountType || "Individual",
  })

  useEffect(() => {
    updateData(formData)
  }, [formData, updateData])

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const employmentStatusOptions = [
    { value: "0", label: "Employee" },
    { value: "1", label: "Student" },
    { value: "2", label: "Businessman" },
    { value: "3", label: "Retired" },
    { value: "4", label: "Housewife" },
    { value: "5", label: "Other" },
  ]

  const genderOptions = [
    { value: "0", label: "Male" },
    { value: "1", label: "Female" },
  ]

  const idTypeOptions = [
    { value: "0", label: "Emirates ID" },
    { value: "1", label: "National ID" },
  ]

  const maritalStatusOptions = [
    { value: "0", label: "Single" },
    { value: "1", label: "Married" },
    { value: "2", label: "Unknown" },
    { value: "3", label: "Divorced" },
    { value: "4", label: "Widowed" },
  ]

  const jobCategoryOptions = [
    { value: "0", label: "Bankers, Money Service Providers, Auditors, and Accountants" },
    { value: "1", label: "Exchange Houses, Custodians, Financial Brokers and Agents" },
    { value: "2", label: "Lawyers, Notaries and Other Legal Professionals and Practitioners" },
    { value: "3", label: "Financial Advisers and Consultants, Investment Funds and Asset Managers" },
    { value: "4", label: "Self Employed or Investor" },
    { value: "5", label: "Employee With Salary" },
    { value: "6", label: "Natural Person Classified as Professional Investor" },
    { value: "7", label: "Other" },
    { value: "8", label: "Credit Providers (Finance Companies)" },
    { value: "9", label: "Real Estate Agents and Brokers" },
    { value: "10", label: "Life Insurance and Investment, Property and Casualty (General Insurance)" },
    { value: "11", label: "Dealers in Precious Metals and Stones" },
    { value: "12", label: "Providers of Corporate Services and Trusts Executing on the Behalf of Customers" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Please provide your personal details as they appear on your official documents.
        </p>
      </div>

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Employment Status *</Label>
              <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select employment status" />
                </SelectTrigger>
                <SelectContent>
                  {employmentStatusOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  {genderOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fullEnglishName">Full Name (English) *</Label>
              <Input
                id="fullEnglishName"
                value={formData.fullEnglishName}
                onChange={(e) => handleInputChange("fullEnglishName", e.target.value)}
                placeholder="Enter full name in English"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fullArabicName">Full Name (Arabic) *</Label>
              <Input
                id="fullArabicName"
                value={formData.fullArabicName}
                onChange={(e) => handleInputChange("fullArabicName", e.target.value)}
                placeholder="Enter full name in Arabic"
                dir="rtl"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="birthDate">Date of Birth *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !formData.birthDate && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formData.birthDate ? format(formData.birthDate, "PPP") : "Select date of birth"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.birthDate}
                  onSelect={(date) => handleInputChange("birthDate", date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label htmlFor="maritalStatus">Marital Status *</Label>
            <Select value={formData.maritalStatus} onValueChange={(value) => handleInputChange("maritalStatus", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select marital status" />
              </SelectTrigger>
              <SelectContent>
                {maritalStatusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Identification */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Identification Documents</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="passportNb">Passport Number *</Label>
              <Input
                id="passportNb"
                value={formData.passportNb}
                onChange={(e) => handleInputChange("passportNb", e.target.value)}
                placeholder="Enter passport number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="passportExpiry">Passport Expiry Date *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.passportExpiry && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.passportExpiry ? format(formData.passportExpiry, "PPP") : "Select expiry date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.passportExpiry}
                    onSelect={(date) => handleInputChange("passportExpiry", date)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="idType">ID Type *</Label>
              <Select value={formData.idType} onValueChange={(value) => handleInputChange("idType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select ID type" />
                </SelectTrigger>
                <SelectContent>
                  {idTypeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="idNb">ID Number *</Label>
              <Input
                id="idNb"
                value={formData.idNb}
                onChange={(e) => handleInputChange("idNb", e.target.value)}
                placeholder="Enter ID number"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="idExpiry">ID Expiry Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !formData.idExpiry && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formData.idExpiry ? format(formData.idExpiry, "PPP") : "Select ID expiry date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.idExpiry}
                  onSelect={(date) => handleInputChange("idExpiry", date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
      </Card>

      {/* Nationality */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Nationality Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nationality">Nationality *</Label>
              <Input
                id="nationality"
                value={formData.nationality}
                onChange={(e) => handleInputChange("nationality", e.target.value)}
                placeholder="Enter nationality (3 ISO Code)"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="countryOfBirth">Country of Birth *</Label>
              <Input
                id="countryOfBirth"
                value={formData.countryOfBirth}
                onChange={(e) => handleInputChange("countryOfBirth", e.target.value)}
                placeholder="Enter country of birth (3 ISO Code)"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="otherNationalitiesChecked"
                checked={formData.otherNationalitiesChecked}
                onCheckedChange={(checked) => handleInputChange("otherNationalitiesChecked", checked)}
              />
              <Label htmlFor="otherNationalitiesChecked">I have other nationalities</Label>
            </div>

            {formData.otherNationalitiesChecked && (
              <div className="space-y-2">
                <Label htmlFor="otherNationalities">Other Nationalities</Label>
                <Input
                  id="otherNationalities"
                  value={formData.otherNationalities}
                  onChange={(e) => handleInputChange("otherNationalities", e.target.value)}
                  placeholder="Enter other nationalities (3 ISO Code)"
                />
              </div>
            )}

            <div className="flex items-center space-x-2">
              <Checkbox
                id="thirdNationalityChecked"
                checked={formData.thirdNationalityChecked}
                onCheckedChange={(checked) => handleInputChange("thirdNationalityChecked", checked)}
              />
              <Label htmlFor="thirdNationalityChecked">I have a third nationality</Label>
            </div>

            {formData.thirdNationalityChecked && (
              <div className="space-y-2">
                <Label htmlFor="thirdNationality">Third Nationality</Label>
                <Input
                  id="thirdNationality"
                  value={formData.thirdNationality}
                  onChange={(e) => handleInputChange("thirdNationality", e.target.value)}
                  placeholder="Enter third nationality (3 ISO Code)"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Employment Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Employment Information</CardTitle>
          <CardDescription>Optional employment details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="employer">Employer</Label>
              <Input
                id="employer"
                value={formData.employer}
                onChange={(e) => handleInputChange("employer", e.target.value)}
                placeholder="Enter employer name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobTitle">Job Title</Label>
              <Input
                id="jobTitle"
                value={formData.jobTitle}
                onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                placeholder="Enter job title"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="jobCategory">Job Category</Label>
            <Select value={formData.jobCategory} onValueChange={(value) => handleInputChange("jobCategory", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select job category" />
              </SelectTrigger>
              <SelectContent>
                {jobCategoryOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="employerAddress">Employer Address</Label>
            <Input
              id="employerAddress"
              value={formData.employerAddress}
              onChange={(e) => handleInputChange("employerAddress", e.target.value)}
              placeholder="Enter employer address"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="employerContact">Employer Contact</Label>
            <Input
              id="employerContact"
              value={formData.employerContact}
              onChange={(e) => handleInputChange("employerContact", e.target.value)}
              placeholder="Enter employer contact information"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
