"use client"

import { useState, useEffect, useCallback } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

interface TradingMarketsStepProps {
  data: any
  updateData: (data: any) => void
}

export default function TradingMarketsStep({ data, updateData }: TradingMarketsStepProps) {
  const [formData, setFormData] = useState({
    // ADX
    adxInvNb: data.adxInvNb || "",
    haveAdxNb: data.haveAdxNb || false,
    adxCountry: data.adxCountry || { alpha2Code: "" },
    adxCity: data.adxCity || { cityCode: "", cityNameEn: "" },
    adxBank: data.adxBank || { bankCode: "" },
    adxNinMedia: data.adxNinMedia || "",
    signADX: data.signADX || false,

    // DFM
    dfmInvNb: data.dfmInvNb || "",
    haveDfmNb: data.haveDfmNb || false,
    dividendPaymentMethod: data.dividendPaymentMethod || "",
    bankMethod: data.bankMethod || "",
    ivestorPrintName: data.ivestorPrintName || "",
    aedIBAN: data.aedIBAN || "",
    usdIBAN: data.usdIBAN || "",
    foreignIBAN: data.foreignIBAN || "",
    foreignSwift: data.foreignSwift || "",
    payRouteCode: data.payRouteCode || "",
    signDFM: data.signDFM || false,

    // International Markets
    internationalMarketAgreement: data.internationalMarketAgreement || false,
    internationalMarket: data.internationalMarket || [],
    agreedOnTradingMarkets: data.agreedOnTradingMarkets || false,
  })

  const internationalMarketOptions = [
    "Saudi Tadawul",
    "Cairo Stock Exchange",
    "Qatar Exchange",
    "Bahrain Bourse",
    "Muscat Stock Exchange",
    "Bourse Kuwait",
    "London Stock Exchange",
    "United States Exchanges",
    "Europe (CHI-X)",
    "Tokyo",
    "Singapore",
    "Hong Kong",
    "Australia",
    "Toronto",
    "Mutual Funds C ETFs",
    "Fixed Income (Bonds)",
  ]

  const memoizedUpdateData = useCallback(updateData, [updateData])

  useEffect(() => {
    memoizedUpdateData(formData)
  }, [formData, memoizedUpdateData])

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleNestedInputChange = (parentField: string, field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [parentField]: { ...prev[parentField], [field]: value },
    }))
  }

  const handleArrayChange = (field: string, value: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: checked ? [...prev[field], value] : prev[field].filter((item: string) => item !== value),
    }))
  }

  return (
    <div className="space-y-6">
      {/* ADX (Abu Dhabi Securities Exchange) */}
      <Card>
        <CardHeader>
          <CardTitle>ADX (Abu Dhabi Securities Exchange)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="haveAdxNb"
              checked={formData.haveAdxNb}
              onCheckedChange={(checked) => handleInputChange("haveAdxNb", checked)}
            />
            <Label htmlFor="haveAdxNb">Do you have an investor number in Abu Dhabi Exchange? *</Label>
          </div>

          {formData.haveAdxNb && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="adxInvNb">ADX Investor Number (15 characters) *</Label>
                <Input
                  id="adxInvNb"
                  value={formData.adxInvNb}
                  onChange={(e) => handleInputChange("adxInvNb", e.target.value)}
                  placeholder="Enter 15-character investor number"
                  maxLength={15}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="adxCountryCode">Country Alpha2 Code *</Label>
                  <Input
                    id="adxCountryCode"
                    value={formData.adxCountry.alpha2Code}
                    onChange={(e) => handleNestedInputChange("adxCountry", "alpha2Code", e.target.value)}
                    placeholder="Enter country code (e.g., AE)"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adxCityCode">City Code *</Label>
                  <Input
                    id="adxCityCode"
                    value={formData.adxCity.cityCode}
                    onChange={(e) => handleNestedInputChange("adxCity", "cityCode", e.target.value)}
                    placeholder="Enter city code"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adxCityNameEn">City Name (English) *</Label>
                  <Input
                    id="adxCityNameEn"
                    value={formData.adxCity.cityNameEn}
                    onChange={(e) => handleNestedInputChange("adxCity", "cityNameEn", e.target.value)}
                    placeholder="Enter city name in English"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adxBankCode">Bank Code *</Label>
                  <Input
                    id="adxBankCode"
                    value={formData.adxBank.bankCode}
                    onChange={(e) => handleNestedInputChange("adxBank", "bankCode", e.target.value)}
                    placeholder="Enter bank code"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="adxNinMedia">ADX NIN Forms (Mandatory if no Emirates ID)</Label>
                <Input
                  id="adxNinMedia"
                  value={formData.adxNinMedia}
                  onChange={(e) => handleInputChange("adxNinMedia", e.target.value)}
                  placeholder="Upload ADX NIN forms"
                />
              </div>
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Checkbox
              id="signADX"
              checked={formData.signADX}
              onCheckedChange={(checked) => handleInputChange("signADX", checked)}
            />
            <Label htmlFor="signADX">I agree to ADX trading terms *</Label>
          </div>
        </CardContent>
      </Card>

      {/* DFM (Dubai Financial Market) */}
      <Card>
        <CardHeader>
          <CardTitle>DFM (Dubai Financial Market)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="haveDfmNb"
              checked={formData.haveDfmNb}
              onCheckedChange={(checked) => handleInputChange("haveDfmNb", checked)}
            />
            <Label htmlFor="haveDfmNb">Do you have an investor number in Dubai Financial Market? *</Label>
          </div>

          {formData.haveDfmNb && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="dfmInvNb">DFM Investor Number (15 characters) *</Label>
                <Input
                  id="dfmInvNb"
                  value={formData.dfmInvNb}
                  onChange={(e) => handleInputChange("dfmInvNb", e.target.value)}
                  placeholder="Enter 15-character investor number"
                  maxLength={15}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dividendPaymentMethod">Dividend Payment Method</Label>
                <Select
                  value={formData.dividendPaymentMethod}
                  onValueChange={(value) => handleInputChange("dividendPaymentMethod", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IVESTOR">IVESTOR</SelectItem>
                    <SelectItem value="BANK">BANK</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.dividendPaymentMethod === "BANK" && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="bankMethod">Bank Method</Label>
                    <Select
                      value={formData.bankMethod}
                      onValueChange={(value) => handleInputChange("bankMethod", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select bank method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Dividend Payment AED IBAN">Dividend Payment AED IBAN</SelectItem>
                        <SelectItem value="Dividend Payment USD IBAN">Dividend Payment USD IBAN</SelectItem>
                        <SelectItem value="Dividend Payment Foreign IBAN / SWIFT">
                          Dividend Payment Foreign IBAN / SWIFT
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {formData.bankMethod === "Dividend Payment AED IBAN" && (
                    <div className="space-y-2">
                      <Label htmlFor="aedIBAN">AED IBAN *</Label>
                      <Input
                        id="aedIBAN"
                        value={formData.aedIBAN}
                        onChange={(e) => handleInputChange("aedIBAN", e.target.value)}
                        placeholder="Enter AED IBAN"
                      />
                    </div>
                  )}

                  {formData.bankMethod === "Dividend Payment USD IBAN" && (
                    <div className="space-y-2">
                      <Label htmlFor="usdIBAN">USD IBAN *</Label>
                      <Input
                        id="usdIBAN"
                        value={formData.usdIBAN}
                        onChange={(e) => handleInputChange("usdIBAN", e.target.value)}
                        placeholder="Enter USD IBAN"
                      />
                    </div>
                  )}

                  {formData.bankMethod === "Dividend Payment Foreign IBAN / SWIFT" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="foreignIBAN">Foreign IBAN *</Label>
                        <Input
                          id="foreignIBAN"
                          value={formData.foreignIBAN}
                          onChange={(e) => handleInputChange("foreignIBAN", e.target.value)}
                          placeholder="Enter foreign IBAN"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="foreignSwift">Foreign SWIFT *</Label>
                        <Input
                          id="foreignSwift"
                          value={formData.foreignSwift}
                          onChange={(e) => handleInputChange("foreignSwift", e.target.value)}
                          placeholder="Enter SWIFT code"
                        />
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="payRouteCode">Pay Route Code *</Label>
                        <Input
                          id="payRouteCode"
                          value={formData.payRouteCode}
                          onChange={(e) => handleInputChange("payRouteCode", e.target.value)}
                          placeholder="Enter pay route code"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {formData.dividendPaymentMethod === "IVESTOR" && (
                <div className="space-y-2">
                  <Label htmlFor="ivestorPrintName">Investor Print Name *</Label>
                  <Input
                    id="ivestorPrintName"
                    value={formData.ivestorPrintName}
                    onChange={(e) => handleInputChange("ivestorPrintName", e.target.value)}
                    placeholder="Enter investor print name"
                  />
                </div>
              )}
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Checkbox
              id="signDFM"
              checked={formData.signDFM}
              onCheckedChange={(checked) => handleInputChange("signDFM", checked)}
            />
            <Label htmlFor="signDFM">I agree to DFM trading terms *</Label>
          </div>
        </CardContent>
      </Card>

      {/* International Markets */}
      <Card>
        <CardHeader>
          <CardTitle>International Markets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="internationalMarketAgreement"
              checked={formData.internationalMarketAgreement}
              onCheckedChange={(checked) => handleInputChange("internationalMarketAgreement", checked)}
            />
            <Label htmlFor="internationalMarketAgreement">International Market Agreement</Label>
          </div>

          {formData.internationalMarketAgreement && (
            <div className="space-y-4">
              <Label>Select International Markets</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {internationalMarketOptions.map((market) => (
                  <div key={market} className="flex items-center space-x-2">
                    <Checkbox
                      id={`market-${market}`}
                      checked={formData.internationalMarket.includes(market)}
                      onCheckedChange={(checked) =>
                        handleArrayChange("internationalMarket", market, checked as boolean)
                      }
                    />
                    <Label htmlFor={`market-${market}`} className="text-sm">
                      {market}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator />

          <div className="flex items-center space-x-2">
            <Checkbox
              id="agreedOnTradingMarkets"
              checked={formData.agreedOnTradingMarkets}
              onCheckedChange={(checked) => handleInputChange("agreedOnTradingMarkets", checked)}
            />
            <Label htmlFor="agreedOnTradingMarkets">I agree to the Terms & Conditions *</Label>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
