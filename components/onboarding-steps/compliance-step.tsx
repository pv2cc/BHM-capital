"use client"

import { useState, useEffect, useCallback } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Plus, Trash2 } from "lucide-react"

interface ComplianceStepProps {
  data: any
  updateData: (data: any) => void
}

export default function ComplianceStep({ data, updateData }: ComplianceStepProps) {
  const [formData, setFormData] = useState({
    // FATCA Declaration
    usaCitizen: data.usaCitizen || false,
    usaBirth: data.usaBirth || false,
    holdUsaResidence: data.holdUsaResidence || false,
    transferFundsToUsaAbility: data.transferFundsToUsaAbility || false,
    poaHolderUsaCitizen: data.poaHolderUsaCitizen || false,
    payTaxInUsa: data.payTaxInUsa || false,
    holdTaxIdentification: data.holdTaxIdentification || false,
    taxIdentificationNb: data.taxIdentificationNb || "",
    signedW9From: data.signedW9From || false,
    provideW8BenForm: data.provideW8BenForm || false,
    holdUSGreenCard: data.holdUSGreenCard || false,
    taxLetterFatcaMedia: data.taxLetterFatcaMedia || "",
    agreedOnFatcaDeclaration: data.agreedOnFatcaDeclaration || false,

    // CRS
    countryOfTaxResidenceList: data.countryOfTaxResidenceList || [],
    taxResidentCountryNotUae: data.taxResidentCountryNotUae || false,
    uaeTaxResidencyScheme: data.uaeTaxResidencyScheme || false,
    residentOfAnyOtherCountry: data.residentOfAnyOtherCountry || false,
    spentMoreThan90DaysJurisdiction: data.spentMoreThan90DaysJurisdiction || false,
    jurisdiction: data.jurisdiction || "",
    agreedOnCommonReportingStandard: data.agreedOnCommonReportingStandard || false,

    // Suitability
    maxInvestmentPercentage: data.maxInvestmentPercentage || "0",
    longestInvestmentTime: data.longestInvestmentTime || "0",
    highestLevelOfEducation: data.highestLevelOfEducation || "0",
    clientHasFinQualifications: data.clientHasFinQualifications || false,
    financialMarketQualifications: data.financialMarketQualifications || "",
    clientRelyOnInvestment: data.clientRelyOnInvestment || false,

    // Knowledge Levels
    equitiesKnowledgeLevel: data.equitiesKnowledgeLevel || "0",
    derivativesKnowledgeLevel: data.derivativesKnowledgeLevel || "0",
    marginTradingKnowledgeLevel: data.marginTradingKnowledgeLevel || "0",
    bondKnowledgeLevel: data.bondKnowledgeLevel || "0",
    sukukKnowledgeLevel: data.sukukKnowledgeLevel || "0",
    commoditiesKnowledgeLevel: data.commoditiesKnowledgeLevel || "0",
    currenciesKnowledgeLevel: data.currenciesKnowledgeLevel || "0",
    fundsKnowledgeLevel: data.fundsKnowledgeLevel || "0",
    shortSellingKnowledgeLevel: data.shortSellingKnowledgeLevel || "0",

    // Securities Selection
    dfmSecuritiesAvailable: data.dfmSecuritiesAvailable || { allListedSecurities: false, securitiesExcludedList: [] },
    adxSecuritiesAvailable: data.adxSecuritiesAvailable || { allListedSecurities: false, securitiesExcludedList: [] },

    // Trading Restrictions
    NotSuitableToTrade: data.NotSuitableToTrade || false,
    notSuitableToTradeMarginShortTerm: data.notSuitableToTradeMarginShortTerm || false,
    notSuitableToTradeShortSelling: data.notSuitableToTradeShortSelling || false,
    agreedOnSuitability: data.agreedOnSuitability || false,
  })

  const memoizedUpdateData = useCallback(updateData, [updateData])

  useEffect(() => {
    memoizedUpdateData(formData)
  }, [formData, memoizedUpdateData])

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addTaxResidenceCountry = () => {
    const newCountry = {
      id: "",
      tin: "",
      taxResidenceCountry: "",
      reasonIfTinUnavailable: null,
      reasonExtendedIfTinUnavailable: "",
      taxLetterCRSMedia: "",
      haveTaxNumber: "",
      haveTaxResidence: "",
    }
    setFormData((prev) => ({
      ...prev,
      countryOfTaxResidenceList: [...prev.countryOfTaxResidenceList, newCountry],
    }))
  }

  const removeTaxResidenceCountry = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      countryOfTaxResidenceList: prev.countryOfTaxResidenceList.filter((_: any, i: number) => i !== index),
    }))
  }

  const updateTaxResidenceCountry = (index: number, field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      countryOfTaxResidenceList: prev.countryOfTaxResidenceList.map((country: any, i: number) =>
        i === index ? { ...country, [field]: value } : country,
      ),
    }))
  }

  const knowledgeLevelOptions = [
    { value: "0", label: "No Experience" },
    { value: "1", label: "Moderate" },
    { value: "2", label: "Expert" },
  ]

  return (
    <div className="space-y-6">
      {/* FATCA Declaration */}
      <Card>
        <CardHeader>
          <CardTitle>FATCA Declaration (US Tax Compliance)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="usaCitizen"
                checked={formData.usaCitizen}
                onCheckedChange={(checked) => handleInputChange("usaCitizen", checked)}
              />
              <Label htmlFor="usaCitizen">US citizen or resident status *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="usaBirth"
                checked={formData.usaBirth}
                onCheckedChange={(checked) => handleInputChange("usaBirth", checked)}
              />
              <Label htmlFor="usaBirth">Born in USA *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="holdUsaResidence"
                checked={formData.holdUsaResidence}
                onCheckedChange={(checked) => handleInputChange("holdUsaResidence", checked)}
              />
              <Label htmlFor="holdUsaResidence">Has US address or phone *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="transferFundsToUsaAbility"
                checked={formData.transferFundsToUsaAbility}
                onCheckedChange={(checked) => handleInputChange("transferFundsToUsaAbility", checked)}
              />
              <Label htmlFor="transferFundsToUsaAbility">Standing instructions to US account *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="poaHolderUsaCitizen"
                checked={formData.poaHolderUsaCitizen}
                onCheckedChange={(checked) => handleInputChange("poaHolderUsaCitizen", checked)}
              />
              <Label htmlFor="poaHolderUsaCitizen">POA holder US status *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="payTaxInUsa"
                checked={formData.payTaxInUsa}
                onCheckedChange={(checked) => handleInputChange("payTaxInUsa", checked)}
              />
              <Label htmlFor="payTaxInUsa">Pays US taxes *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="holdTaxIdentification"
                checked={formData.holdTaxIdentification}
                onCheckedChange={(checked) => handleInputChange("holdTaxIdentification", checked)}
              />
              <Label htmlFor="holdTaxIdentification">Has US TIN *</Label>
            </div>

            {(formData.usaCitizen ||
              formData.usaBirth ||
              formData.holdUsaResidence ||
              formData.transferFundsToUsaAbility ||
              formData.poaHolderUsaCitizen ||
              formData.payTaxInUsa ||
              formData.holdTaxIdentification) && (
              <div className="space-y-2">
                <Label htmlFor="taxIdentificationNb">US TIN (Required if any above is Yes) *</Label>
                <Input
                  id="taxIdentificationNb"
                  value={formData.taxIdentificationNb}
                  onChange={(e) => handleInputChange("taxIdentificationNb", e.target.value)}
                  placeholder="Enter US Tax Identification Number"
                />
              </div>
            )}

            <div className="flex items-center space-x-2">
              <Checkbox
                id="signedW9From"
                checked={formData.signedW9From}
                onCheckedChange={(checked) => handleInputChange("signedW9From", checked)}
              />
              <Label htmlFor="signedW9From">Submitted W9 form *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="provideW8BenForm"
                checked={formData.provideW8BenForm}
                onCheckedChange={(checked) => handleInputChange("provideW8BenForm", checked)}
              />
              <Label htmlFor="provideW8BenForm">Provided W8-BEN form *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="holdUSGreenCard"
                checked={formData.holdUSGreenCard}
                onCheckedChange={(checked) => handleInputChange("holdUSGreenCard", checked)}
              />
              <Label htmlFor="holdUSGreenCard">Previously held US Green Card *</Label>
            </div>

            <div className="space-y-2">
              <Label htmlFor="taxLetterFatcaMedia">FATCA Tax Letter Media</Label>
              <Input
                id="taxLetterFatcaMedia"
                value={formData.taxLetterFatcaMedia}
                onChange={(e) => handleInputChange("taxLetterFatcaMedia", e.target.value)}
                placeholder="Upload FATCA tax letter"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="agreedOnFatcaDeclaration"
                checked={formData.agreedOnFatcaDeclaration}
                onCheckedChange={(checked) => handleInputChange("agreedOnFatcaDeclaration", checked)}
              />
              <Label htmlFor="agreedOnFatcaDeclaration">I agree to FATCA declaration *</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Common Reporting Standard (CRS) */}
      <Card>
        <CardHeader>
          <CardTitle>Common Reporting Standard (CRS)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="taxResidentCountryNotUae"
                checked={formData.taxResidentCountryNotUae}
                onCheckedChange={(checked) => handleInputChange("taxResidentCountryNotUae", checked)}
              />
              <Label htmlFor="taxResidentCountryNotUae">Tax resident of country other than UAE *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="uaeTaxResidencyScheme"
                checked={formData.uaeTaxResidencyScheme}
                onCheckedChange={(checked) => handleInputChange("uaeTaxResidencyScheme", checked)}
              />
              <Label htmlFor="uaeTaxResidencyScheme">Subject to UAE tax residency scheme *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="residentOfAnyOtherCountry"
                checked={formData.residentOfAnyOtherCountry}
                onCheckedChange={(checked) => handleInputChange("residentOfAnyOtherCountry", checked)}
              />
              <Label htmlFor="residentOfAnyOtherCountry">Resident of any other country for tax purposes *</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="spentMoreThan90DaysJurisdiction"
                checked={formData.spentMoreThan90DaysJurisdiction}
                onCheckedChange={(checked) => handleInputChange("spentMoreThan90DaysJurisdiction", checked)}
              />
              <Label htmlFor="spentMoreThan90DaysJurisdiction">Spent more than 90 days in any jurisdiction *</Label>
            </div>

            {formData.spentMoreThan90DaysJurisdiction && (
              <div className="space-y-2">
                <Label htmlFor="jurisdiction">Jurisdiction (Required if above is true) *</Label>
                <Input
                  id="jurisdiction"
                  value={formData.jurisdiction}
                  onChange={(e) => handleInputChange("jurisdiction", e.target.value)}
                  placeholder="Enter jurisdiction where 90+ days spent"
                />
              </div>
            )}
          </div>

          <Separator />

          {/* Tax Residence Countries */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Tax Residence Countries *</Label>
              <Button type="button" variant="outline" size="sm" onClick={addTaxResidenceCountry}>
                <Plus className="h-4 w-4 mr-2" />
                Add Country
              </Button>
            </div>

            {formData.countryOfTaxResidenceList.map((country: any, index: number) => (
              <Card key={index} className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium">Tax Residence Country {index + 1}</h4>
                  <Button type="button" variant="outline" size="sm" onClick={() => removeTaxResidenceCountry(index)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Country *</Label>
                    <Input
                      value={country.taxResidenceCountry}
                      onChange={(e) => updateTaxResidenceCountry(index, "taxResidenceCountry", e.target.value)}
                      placeholder="Enter country"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Tax Identification Number</Label>
                    <Input
                      value={country.tin}
                      onChange={(e) => updateTaxResidenceCountry(index, "tin", e.target.value)}
                      placeholder="Enter TIN"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Reason if TIN Unavailable</Label>
                    <Select
                      value={country.reasonIfTinUnavailable || "0"}
                      onValueChange={(value) =>
                        updateTaxResidenceCountry(index, "reasonIfTinUnavailable", value === "" ? null : value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select reason" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">No reason</SelectItem>
                        <SelectItem value="1">Country does not issue TINs</SelectItem>
                        <SelectItem value="2">Unable to obtain TIN</SelectItem>
                        <SelectItem value="3">No TIN required</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {country.reasonIfTinUnavailable === "2" && (
                    <div className="space-y-2">
                      <Label>Extended Explanation *</Label>
                      <Input
                        value={country.reasonExtendedIfTinUnavailable}
                        onChange={(e) =>
                          updateTaxResidenceCountry(index, "reasonExtendedIfTinUnavailable", e.target.value)
                        }
                        placeholder="Explain why unable to obtain TIN"
                      />
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="agreedOnCommonReportingStandard"
              checked={formData.agreedOnCommonReportingStandard}
              onCheckedChange={(checked) => handleInputChange("agreedOnCommonReportingStandard", checked)}
            />
            <Label htmlFor="agreedOnCommonReportingStandard">I agree to CRS declaration *</Label>
          </div>
        </CardContent>
      </Card>

      {/* Suitability Assessment */}
      <Card>
        <CardHeader>
          <CardTitle>Investment Suitability Assessment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="maxInvestmentPercentage">Maximum Affordable Loss Percentage *</Label>
              <Select
                value={formData.maxInvestmentPercentage}
                onValueChange={(value) => handleInputChange("maxInvestmentPercentage", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select percentage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Less than 1%</SelectItem>
                  <SelectItem value="1">1-10%</SelectItem>
                  <SelectItem value="2">10-15%</SelectItem>
                  <SelectItem value="3">15-20%</SelectItem>
                  <SelectItem value="4">20-30%</SelectItem>
                  <SelectItem value="5">Over 30%</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="longestInvestmentTime">Investment Time Horizon *</Label>
              <Select
                value={formData.longestInvestmentTime}
                onValueChange={(value) => handleInputChange("longestInvestmentTime", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select time horizon" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Up to one year</SelectItem>
                  <SelectItem value="1">1-3 years</SelectItem>
                  <SelectItem value="2">3-5 years</SelectItem>
                  <SelectItem value="3">Over 5 years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="highestLevelOfEducation">Education Level *</Label>
              <Select
                value={formData.highestLevelOfEducation}
                onValueChange={(value) => handleInputChange("highestLevelOfEducation", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select education level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Primary or Lower</SelectItem>
                  <SelectItem value="1">Secondary</SelectItem>
                  <SelectItem value="2">Diploma or Higher</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="clientHasFinQualifications"
                checked={formData.clientHasFinQualifications}
                onCheckedChange={(checked) => handleInputChange("clientHasFinQualifications", checked)}
              />
              <Label htmlFor="clientHasFinQualifications">Has financial qualifications *</Label>
            </div>

            {formData.clientHasFinQualifications && (
              <div className="space-y-2">
                <Label htmlFor="financialMarketQualifications">Financial Qualifications Details *</Label>
                <Input
                  id="financialMarketQualifications"
                  value={formData.financialMarketQualifications}
                  onChange={(e) => handleInputChange("financialMarketQualifications", e.target.value)}
                  placeholder="Describe financial qualifications"
                />
              </div>
            )}

            <div className="flex items-center space-x-2">
              <Checkbox
                id="clientRelyOnInvestment"
                checked={formData.clientRelyOnInvestment}
                onCheckedChange={(checked) => handleInputChange("clientRelyOnInvestment", checked)}
              />
              <Label htmlFor="clientRelyOnInvestment">Relies on investments for living *</Label>
            </div>
          </div>

          <Separator />

          {/* Knowledge Level Assessment */}
          <div className="space-y-4">
            <h4 className="font-medium">Investment Knowledge Levels</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { field: "equitiesKnowledgeLevel", label: "Equities" },
                { field: "derivativesKnowledgeLevel", label: "Derivatives" },
                { field: "marginTradingKnowledgeLevel", label: "Margin Trading" },
                { field: "bondKnowledgeLevel", label: "Bonds" },
                { field: "sukukKnowledgeLevel", label: "Sukuk" },
                { field: "commoditiesKnowledgeLevel", label: "Commodities" },
                { field: "currenciesKnowledgeLevel", label: "Currencies" },
                { field: "fundsKnowledgeLevel", label: "Funds" },
                { field: "shortSellingKnowledgeLevel", label: "Short Selling" },
              ].map((item) => (
                <div key={item.field} className="space-y-2">
                  <Label>{item.label}</Label>
                  <Select value={formData[item.field]} onValueChange={(value) => handleInputChange(item.field, value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      {knowledgeLevelOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Trading Restrictions */}
          <div className="space-y-4">
            <h4 className="font-medium">Trading Restrictions</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="NotSuitableToTrade"
                  checked={formData.NotSuitableToTrade}
                  onCheckedChange={(checked) => handleInputChange("NotSuitableToTrade", checked)}
                />
                <Label htmlFor="NotSuitableToTrade">Not suitable for trading</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="notSuitableToTradeMarginShortTerm"
                  checked={formData.notSuitableToTradeMarginShortTerm}
                  onCheckedChange={(checked) => handleInputChange("notSuitableToTradeMarginShortTerm", checked)}
                />
                <Label htmlFor="notSuitableToTradeMarginShortTerm">Not suitable for margin/short-term</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="notSuitableToTradeShortSelling"
                  checked={formData.notSuitableToTradeShortSelling}
                  onCheckedChange={(checked) => handleInputChange("notSuitableToTradeShortSelling", checked)}
                />
                <Label htmlFor="notSuitableToTradeShortSelling">Not suitable for short selling</Label>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="agreedOnSuitability"
              checked={formData.agreedOnSuitability}
              onCheckedChange={(checked) => handleInputChange("agreedOnSuitability", checked)}
            />
            <Label htmlFor="agreedOnSuitability">I agree to suitability assessment *</Label>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
