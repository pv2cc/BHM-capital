"use client"

import { useState, useEffect, useCallback } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

interface FinancialInformationStepProps {
  data: any
  updateData: (data: any) => void
}

export default function FinancialInformationStep({ data, updateData }: FinancialInformationStepProps) {
  const [formData, setFormData] = useState({
    // Financial Information
    annualSpendingAvg: data.annualSpendingAvg || "",
    investmentAmount: data.investmentAmount || "",
    financialAverageValue: data.financialAverageValue || "",
    transactionsAmount: data.transactionsAmount || "",
    annualIncomeRange: data.annualIncomeRange || "",
    investmentExperience: data.investmentExperience || "",
    investmentStrategy: data.investmentStrategy || "",
    fundsToInvest: data.fundsToInvest || "",
    durationOfRelationship: data.durationOfRelationship || "",
    securitiesAvailable: data.securitiesAvailable || "",
    aedWayOfTreatment: data.aedWayOfTreatment || "",
    clientApprovedWayOfTreatment: data.clientApprovedWayOfTreatment || "",
    moreThan4MillionsAED: data.moreThan4MillionsAED || false,
    clientApproved: data.clientApproved || false,
    incomeSources: data.incomeSources || [],
    otherIncomeSources: data.otherIncomeSources || "",
    sourcesOfWealth: data.sourcesOfWealth || [],
    descOfSourcesOfWealth: data.descOfSourcesOfWealth || "",
    otherWealthSources: data.otherWealthSources || "",
    agreedOnClientFinancialInformation: data.agreedOnClientFinancialInformation || false,

    // Bank Data
    bankName: data.bankName || "",
    accNb: data.accNb || "",
    branchName: data.branchName || "",
    iban: data.iban || "",
    country: data.country || "",
    currency: data.currency || "",
    accType: data.accType || "",
  })

  const incomeSourceOptions = [
    { value: "0", label: "Savings" },
    { value: "1", label: "Salary" },
    { value: "2", label: "Real Estate" },
    { value: "3", label: "Inheritance" },
    { value: "4", label: "Retirement" },
    { value: "5", label: "Financial Markets" },
    { value: "6", label: "Other" },
  ]

  const wealthSourceOptions = [
    { value: "0", label: "Income savings from professional activity" },
    { value: "1", label: "Maturity or surrender of life policy" },
    { value: "2", label: "Gift" },
    { value: "3", label: "Sale/liquidation of Investments" },
    { value: "4", label: "Sale of property" },
    { value: "5", label: "Company Sale" },
    { value: "6", label: "Inheritance" },
    { value: "7", label: "Divorce Settlement" },
    { value: "8", label: "Company profits" },
    { value: "9", label: "Retirement Income" },
    { value: "10", label: "End of service" },
    { value: "11", label: "Fixed deposit - saving" },
    { value: "12", label: "Dividend Payment" },
    { value: "13", label: "Other" },
  ]

  const memoizedUpdateData = useCallback(updateData, [updateData])

  useEffect(() => {
    memoizedUpdateData(formData)
  }, [formData, memoizedUpdateData])

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleArrayChange = (field: string, value: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: checked ? [...prev[field], value] : prev[field].filter((item: string) => item !== value),
    }))
  }

  return (
    <div className="space-y-6">
      {/* Financial Information */}
      <Card>
        <CardHeader>
          <CardTitle>Financial Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="annualSpendingAvg">Annual Spending Average *</Label>
              <Input
                id="annualSpendingAvg"
                type="number"
                value={formData.annualSpendingAvg}
                onChange={(e) => handleInputChange("annualSpendingAvg", e.target.value)}
                placeholder="Enter annual spending"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="investmentAmount">Investment Amount *</Label>
              <Input
                id="investmentAmount"
                type="number"
                value={formData.investmentAmount}
                onChange={(e) => handleInputChange("investmentAmount", e.target.value)}
                placeholder="Enter investment amount"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="financialAverageValue">Financial Average Value Range *</Label>
              <Select
                value={formData.financialAverageValue}
                onValueChange={(value) => handleInputChange("financialAverageValue", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0 to 10,000</SelectItem>
                  <SelectItem value="1">10,000 to 100,000</SelectItem>
                  <SelectItem value="2">100,000 to 1,000,000</SelectItem>
                  <SelectItem value="3">1,000,000 and above</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="transactionsAmount">Transaction Frequency *</Label>
              <Select
                value={formData.transactionsAmount}
                onValueChange={(value) => handleInputChange("transactionsAmount", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0 to 1</SelectItem>
                  <SelectItem value="1">1 to 3</SelectItem>
                  <SelectItem value="2">3 to 5</SelectItem>
                  <SelectItem value="3">More than 5 times</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="annualIncomeRange">Annual Income Range *</Label>
              <Select
                value={formData.annualIncomeRange}
                onValueChange={(value) => handleInputChange("annualIncomeRange", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select income range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Less than 100,000</SelectItem>
                  <SelectItem value="1">100,000 - 500,000</SelectItem>
                  <SelectItem value="2">500,001 – 2,500,000</SelectItem>
                  <SelectItem value="3">2,500,001 or more</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="investmentExperience">Investment Experience *</Label>
              <Select
                value={formData.investmentExperience}
                onValueChange={(value) => handleInputChange("investmentExperience", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select experience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Nil</SelectItem>
                  <SelectItem value="1">Less than a year</SelectItem>
                  <SelectItem value="2">1 to 3 years</SelectItem>
                  <SelectItem value="3">Over 3 years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="investmentStrategy">Investment Strategy *</Label>
              <Select
                value={formData.investmentStrategy}
                onValueChange={(value) => handleInputChange("investmentStrategy", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select strategy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Long term</SelectItem>
                  <SelectItem value="1">Short term</SelectItem>
                  <SelectItem value="2">Speculation</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fundsToInvest">Source of Funds *</Label>
              <Select
                value={formData.fundsToInvest}
                onValueChange={(value) => handleInputChange("fundsToInvest", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">UAE</SelectItem>
                  <SelectItem value="1">Domicile</SelectItem>
                  <SelectItem value="2">Foreign Country</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="durationOfRelationship">Relationship Duration *</Label>
              <Select
                value={formData.durationOfRelationship}
                onValueChange={(value) => handleInputChange("durationOfRelationship", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Over 12 months</SelectItem>
                  <SelectItem value="1">Less than 12 months</SelectItem>
                  <SelectItem value="2">No previous relationship</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="securitiesAvailable">Securities Preference *</Label>
              <Select
                value={formData.securitiesAvailable}
                onValueChange={(value) => handleInputChange("securitiesAvailable", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select preference" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Sharia Compliant Securities Only</SelectItem>
                  <SelectItem value="1">All listed Securities</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="aedWayOfTreatment">Professional Investor Classification (4M AED) *</Label>
              <Select
                value={formData.aedWayOfTreatment}
                onValueChange={(value) => handleInputChange("aedWayOfTreatment", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select classification" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Ordinary Investor</SelectItem>
                  <SelectItem value="1">Professional Investor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="clientApprovedWayOfTreatment">Authority-Approved Classification *</Label>
              <Select
                value={formData.clientApprovedWayOfTreatment}
                onValueChange={(value) => handleInputChange("clientApprovedWayOfTreatment", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select classification" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Ordinary Investor</SelectItem>
                  <SelectItem value="1">Professional Investor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="moreThan4MillionsAED"
                checked={formData.moreThan4MillionsAED}
                onCheckedChange={(checked) => handleInputChange("moreThan4MillionsAED", checked)}
              />
              <Label htmlFor="moreThan4MillionsAED">Net assets &gt; 4M AED *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="clientApproved"
                checked={formData.clientApproved}
                onCheckedChange={(checked) => handleInputChange("clientApproved", checked)}
              />
              <Label htmlFor="clientApproved">Authority approved status *</Label>
            </div>
          </div>

          <Separator />

          {/* Income Sources */}
          <div className="space-y-4">
            <Label>Source of Income *</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {incomeSourceOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`income-${option.value}`}
                    checked={formData.incomeSources.includes(option.value)}
                    onCheckedChange={(checked) => handleArrayChange("incomeSources", option.value, checked as boolean)}
                  />
                  <Label htmlFor={`income-${option.value}`} className="text-sm">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
            {formData.incomeSources.includes("6") && (
              <div className="space-y-2">
                <Label htmlFor="otherIncomeSources">Other Income Sources</Label>
                <Input
                  id="otherIncomeSources"
                  value={formData.otherIncomeSources}
                  onChange={(e) => handleInputChange("otherIncomeSources", e.target.value)}
                  placeholder="Specify other income sources"
                />
              </div>
            )}
          </div>

          <Separator />

          {/* Sources of Wealth */}
          <div className="space-y-4">
            <Label>Source of Wealth *</Label>
            <div className="grid grid-cols-1 gap-2">
              {wealthSourceOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`wealth-${option.value}`}
                    checked={formData.sourcesOfWealth.includes(option.value)}
                    onCheckedChange={(checked) =>
                      handleArrayChange("sourcesOfWealth", option.value, checked as boolean)
                    }
                  />
                  <Label htmlFor={`wealth-${option.value}`} className="text-sm">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="descOfSourcesOfWealth">Total Wealth Description *</Label>
              <Textarea
                id="descOfSourcesOfWealth"
                value={formData.descOfSourcesOfWealth}
                onChange={(e) => handleInputChange("descOfSourcesOfWealth", e.target.value)}
                placeholder="Provide total wealth description"
                rows={3}
              />
            </div>

            {formData.sourcesOfWealth.includes("13") && (
              <div className="space-y-2">
                <Label htmlFor="otherWealthSources">Other Wealth Sources</Label>
                <Input
                  id="otherWealthSources"
                  value={formData.otherWealthSources}
                  onChange={(e) => handleInputChange("otherWealthSources", e.target.value)}
                  placeholder="Specify other wealth sources"
                />
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="agreedOnClientFinancialInformation"
              checked={formData.agreedOnClientFinancialInformation}
              onCheckedChange={(checked) => handleInputChange("agreedOnClientFinancialInformation", checked)}
            />
            <Label htmlFor="agreedOnClientFinancialInformation">I agree to the financial information provided *</Label>
          </div>
        </CardContent>
      </Card>

      {/* Bank Data */}
      <Card>
        <CardHeader>
          <CardTitle>Banking Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bankName">Bank Name *</Label>
              <Input
                id="bankName"
                value={formData.bankName}
                onChange={(e) => handleInputChange("bankName", e.target.value)}
                placeholder="Enter bank name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accNb">Account Number *</Label>
              <Input
                id="accNb"
                value={formData.accNb}
                onChange={(e) => handleInputChange("accNb", e.target.value)}
                placeholder="Enter account number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branchName">Branch Name *</Label>
              <Input
                id="branchName"
                value={formData.branchName}
                onChange={(e) => handleInputChange("branchName", e.target.value)}
                placeholder="Enter branch name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="iban">IBAN *</Label>
              <Input
                id="iban"
                value={formData.iban}
                onChange={(e) => handleInputChange("iban", e.target.value)}
                placeholder="Enter IBAN"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="country">Bank Country *</Label>
              <Input
                id="country"
                value={formData.country}
                onChange={(e) => handleInputChange("country", e.target.value)}
                placeholder="Enter bank country"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">Account Currency</Label>
              <Input
                id="currency"
                value={formData.currency}
                onChange={(e) => handleInputChange("currency", e.target.value)}
                placeholder="Enter currency (optional)"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="accType">Account Type</Label>
              <Input
                id="accType"
                value={formData.accType}
                onChange={(e) => handleInputChange("accType", e.target.value)}
                placeholder="Enter account type (optional)"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
