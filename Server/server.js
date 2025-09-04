const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const prisma = new PrismaClient();


app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));


const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } 
});

const bufferToBase64 = (buffer) => {
  return buffer.toString('base64');
};

const enumMappings = {
  employmentStatus: {
    '0': 'EMPLOYEE',
    '1': 'STUDENT', 
    '2': 'BUSINESSMAN',
    '3': 'RETIRED',
    '4': 'HOUSEWIFE',
    '5': 'OTHER'
  },
  gender: {
    '0': 'MALE',
    '1': 'FEMALE'
  },
  idType: {
    '0': 'EMIRATES_ID',
    '1': 'NATIONAL_ID'
  },
  maritalStatus: {
    '0': 'SINGLE',
    '1': 'MARRIED',
    '2': 'UNKNOWN',
    '3': 'DIVORCED',
    '4': 'WIDOWED'
  },
  dealingAttribute: {
    '0': 'PERSONAL',
    '1': 'POWER_OF_ATTORNEY',
    '2': 'GUARDIAN'
  },
  beneficiaryDesignation: {
    '0': 'CLIENT_HIMSELF',
    '1': 'BENEFICIARIES_BELOW'
  },
  financialAverageValue: {
    '0': 'ZERO_TO_10K',
    '1': 'TEN_K_TO_100K',
    '2': 'HUNDRED_K_TO_1M',
    '3': 'ONE_M_AND_ABOVE'
  },
  transactionFrequency: {
    '0': 'ZERO_TO_ONE',
    '1': 'ONE_TO_THREE',
    '2': 'THREE_TO_FIVE',
    '3': 'MORE_THAN_FIVE'
  },
  annualIncomeRange: {
    '0': 'LESS_THAN_100K',
    '1': 'HUNDRED_K_TO_500K',
    '2': 'FIVE_HUNDRED_K_TO_2_5M',
    '3': 'TWO_5M_OR_MORE'
  },
  investmentExperience: {
    '0': 'NIL',
    '1': 'LESS_THAN_YEAR',
    '2': 'ONE_TO_THREE_YEARS',
    '3': 'OVER_THREE_YEARS'
  },
  investmentStrategy: {
    '0': 'LONG_TERM',
    '1': 'SHORT_TERM',
    '2': 'SPECULATION'
  },
  fundsSource: {
    '0': 'UAE',
    '1': 'DOMICILE',
    '2': 'FOREIGN_COUNTRY'
  },
  relationshipDuration: {
    '0': 'OVER_12_MONTHS',
    '1': 'LESS_THAN_12_MONTHS',
    '2': 'NO_PREVIOUS_RELATIONSHIP'
  },
  securitiesPreference: {
    '0': 'SHARIA_COMPLIANT_ONLY',
    '1': 'ALL_LISTED_SECURITIES'
  },
  investorClassification: {
    '0': 'ORDINARY_INVESTOR',
    '1': 'PROFESSIONAL_INVESTOR'
  },
  incomeSource: {
    '0': 'SAVINGS',
    '1': 'SALARY',
    '2': 'REAL_ESTATE',
    '3': 'INHERITANCE',
    '4': 'RETIREMENT',
    '5': 'FINANCIAL_MARKETS',
    '6': 'OTHER'
  },
  wealthSource: {
    '0': 'INCOME_SAVINGS',
    '1': 'LIFE_POLICY_MATURITY',
    '2': 'GIFT',
    '3': 'INVESTMENT_LIQUIDATION',
    '4': 'PROPERTY_SALE',
    '5': 'COMPANY_SALE',
    '6': 'INHERITANCE',
    '7': 'DIVORCE_SETTLEMENT',
    '8': 'COMPANY_PROFITS',
    '9': 'RETIREMENT_INCOME',
    '10': 'END_OF_SERVICE',
    '11': 'FIXED_DEPOSIT',
    '12': 'DIVIDEND_PAYMENT',
    '13': 'OTHER'
  },
  tinUnavailableReason: {
    '0': 'NO_TIN_ISSUED',
    '1': 'UNABLE_TO_OBTAIN',
    '2': 'NO_TIN_REQUIRED'
  },
  maxInvestmentPercentage: {
    '0': 'LESS_THAN_1',
    '1': 'ONE_TO_10',
    '2': 'TEN_TO_15',
    '3': 'FIFTEEN_TO_20',
    '4': 'TWENTY_TO_30',
    '5': 'OVER_30'
  },
  investmentTimeHorizon: {
    '0': 'UP_TO_ONE_YEAR',
    '1': 'ONE_TO_THREE_YEARS',
    '2': 'THREE_TO_FIVE_YEARS',
    '3': 'OVER_FIVE_YEARS'
  },
  educationLevel: {
    '0': 'PRIMARY_OR_LOWER',
    '1': 'SECONDARY',
    '2': 'DIPLOMA_OR_HIGHER'
  },
  knowledgeLevel: {
    '0': 'NO_EXPERIENCE',
    '1': 'MODERATE',
    '2': 'EXPERT'
  },
  dividendPaymentMethod: {
    'IVESTOR': 'INVESTOR',
    'BANK': 'INVESTOR',
    'Dividend Payment AED IBAN': 'DIVIDEND_PAYMENT_AED_IBAN',
    'Dividend Payment USD IBAN': 'DIVIDEND_PAYMENT_USD_IBAN',
    'Dividend Payment Foreign IBAN / SWIFT': 'DIVIDEND_PAYMENT_FOREIGN_IBAN_SWIFT'
  }
};

const mapEnumValue = (enumType, value) => {
  if (!value) return null;
  return enumMappings[enumType]?.[value] || value;
};

const mapEnumArray = (enumType, values) => {
  if (!Array.isArray(values)) return [];
  return values.map(value => mapEnumValue(enumType, value)).filter(Boolean);
};


const validateClientData = (data) => {
  const errors = [];

  // Validate required personal information
  const personalInfo = data.personalInformation || {};
  const requiredPersonalFields = [
    'fullArabicName', 'fullEnglishName', 'status', 'gender', 
    'passportNb', 'nationality', 'countryOfBirth', 'idNb', 
    'idType', 'birthDate', 'passportExpiry', 'idExpiry', 'maritalStatus'
  ];

  requiredPersonalFields.forEach(field => {
    if (!personalInfo[field]) {
      errors.push(`Personal information: ${field} is required`);
    }
  });

  // Validate contact details
  const contactDetails = data.contactDetails || {};
  const requiredContactFields = [
    'phoneNb', 'phoneNbCountry', 'email', 'poBox', 'residentialArea',
    'street', 'flatNb', 'city', 'permanentAddress', 'country'
  ];

  requiredContactFields.forEach(field => {
    if (!contactDetails[field]) {
      errors.push(`Contact details: ${field} is required`);
    }
  });

  // Validate email format
  if (contactDetails.email && !/\S+@\S+\.\S+/.test(contactDetails.email)) {
    errors.push('Invalid email format');
  }

  // Validate conditional requirements
  const clientRelationship = data.clientRelationship || {};
  
  if (clientRelationship.dealingAttribute === '1' && !data.powerOfAttorney?.name) {
    errors.push('Power of Attorney details are required');
  }
  
  if (clientRelationship.dealingAttribute === '2' && !data.guardianDetails?.name) {
    errors.push('Guardian details are required');
  }
  
  // Validate insider trading compliance
  const needsInsiderInfo = clientRelationship.clientLicensed || 
                          clientRelationship.clientAuthorityLicensed || 
                          clientRelationship.clientPartnerLicensed;
  
  if (needsInsiderInfo && !clientRelationship.insiderSymbol) {
    errors.push('Insider symbol is required for licensed clients');
  }

  // Validate ADX/DFM investor numbers (must be exactly 15 characters)
  const tradingMarkets = data.tradingMarkets || {};
  if (tradingMarkets.adxInvNb && tradingMarkets.adxInvNb.length !== 15) {
    errors.push('ADX Investor Number must be exactly 15 characters');
  }
  if (tradingMarkets.dfmInvNb && tradingMarkets.dfmInvNb.length !== 15) {
    errors.push('DFM Investor Number must be exactly 15 characters');
  }

  const financialInfo = data.financialInformation || {};
  if (!financialInfo.agreedOnClientFinancialInformation) {
    errors.push('Agreement to financial information is required');
  }

  const fatca = data.fatcaDeclaration || {};
  if (!fatca.agreedOnFatcaDeclaration) {
    errors.push('FATCA declaration agreement is required');
  }

  const crs = data.crs || {};
  if (!crs.agreedOnCommonReportingStandard) {
    errors.push('CRS declaration agreement is required');
  }

  const suitability = data.suitability || {};
  if (!suitability.agreedOnSuitability) {
    errors.push('Suitability agreement is required');
  }

  const trading = data.tradingMarkets || {};
  if (!trading.agreedOnTradingMarkets) {
    errors.push('Trading markets agreement is required');
  }

  return errors;
};

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/api/clients', async (req, res) => {
  try {
    const clients = await prisma.client.findMany({
      include: {
        clientRelationship: {
          include: {
            clientLicensedList: true,
            clientAuthorityList: true,
            clientPartnerList: true,
            powerOfAttorney: true,
            guardianDetails: true
          }
        },
        financialInformation: true,
        bankData: true,
        fatcaDeclaration: true,
        crsDeclaration: {
          include: {
            countryOfTaxResidence: true
          }
        },
        suitability: {
          include: {
            dfmSecuritiesConfig: true,
            adxSecuritiesConfig: true
          }
        },
        tradingMarkets: true,
        mediaUploads: true
      }
    });
    res.json(clients);
  } catch (error) {
    console.error('Error fetching clients:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


app.get('/api/clients/:id', async (req, res) => {
  try {
    const client = await prisma.client.findUnique({
      where: { id: req.params.id },
      include: {
        clientRelationship: {
          include: {
            clientLicensedList: true,
            clientAuthorityList: true,
            clientPartnerList: true,
            powerOfAttorney: true,
            guardianDetails: true
          }
        },
        financialInformation: true,
        bankData: true,
        fatcaDeclaration: true,
        crsDeclaration: {
          include: {
            countryOfTaxResidence: true
          }
        },
        suitability: {
          include: {
            dfmSecuritiesConfig: true,
            adxSecuritiesConfig: true
          }
        },
        tradingMarkets: true,
        mediaUploads: true
      }
    });

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    res.json(client);
  } catch (error) {
    console.error('Error fetching client:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Submit client onboarding data
app.post('/api/clients', async (req, res) => {
  try {
    const formData = req.body;

    
    const validationErrors = validateClientData(formData);
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        error: 'Validation failed',
        errors: validationErrors 
      });
    }

    const result = await prisma.$transaction(async (prisma) => {

      const client = await prisma.client.create({
        data: {
          // Personal Information
          employmentStatus: mapEnumValue('employmentStatus', formData.personalInformation?.status),
          fullArabicName: formData.personalInformation?.fullArabicName,
          fullEnglishName: formData.personalInformation?.fullEnglishName,
          gender: mapEnumValue('gender', formData.personalInformation?.gender),
          passportNb: formData.personalInformation?.passportNb,
          nationality: formData.personalInformation?.nationality,
          countryOfBirth: formData.personalInformation?.countryOfBirth,
          otherNationalitiesChecked: formData.personalInformation?.otherNationalitiesChecked || false,
          otherNationalities: formData.personalInformation?.otherNationalities,
          thirdNationalityChecked: formData.personalInformation?.thirdNationalityChecked || false,
          thirdNationality: formData.personalInformation?.thirdNationality,
          idNb: formData.personalInformation?.idNb,
          idType: mapEnumValue('idType', formData.personalInformation?.idType),
          employer: formData.personalInformation?.employer,
          employerAddress: formData.personalInformation?.employerAddress,
          employerContact: formData.personalInformation?.employerContact,
          jobTitle: formData.personalInformation?.jobTitle,
          jobCategory: formData.personalInformation?.jobCategory ? parseInt(formData.personalInformation.jobCategory) : null,
          birthDate: new Date(formData.personalInformation?.birthDate),
          passportExpiry: new Date(formData.personalInformation?.passportExpiry),
          idExpiry: new Date(formData.personalInformation?.idExpiry),
          maritalStatus: mapEnumValue('maritalStatus', formData.personalInformation?.maritalStatus),
          accountType: 'Individual',

          // Contact Details
          phoneNb: formData.contactDetails?.phoneNb,
          phoneNbCountry: formData.contactDetails?.phoneNbCountry,
          email: formData.contactDetails?.email,
          poBox: formData.contactDetails?.poBox,
          residentialArea: formData.contactDetails?.residentialArea,
          street: formData.contactDetails?.street,
          flatNb: formData.contactDetails?.flatNb,
          city: formData.contactDetails?.city,
          permanentAddress: formData.contactDetails?.permanentAddress,
          residentInUAE: formData.contactDetails?.residentInUAE || false,
          country: formData.contactDetails?.country,
          emailVerified: formData.contactDetails?.emailVerified || false,
          phoneVerified: formData.contactDetails?.phoneVerified || false,
        }
      });

      // Create Client Relationship
      if (formData.clientRelationship) {
        const relationship = await prisma.clientRelationship.create({
          data: {
            clientId: client.id,
            dealingAttribute: mapEnumValue('dealingAttribute', formData.clientRelationship.dealingAttribute),
            beneficiaryOfAcc: mapEnumValue('beneficiaryDesignation', formData.clientRelationship.beneficiaryOfAcc),
            beneficiaries: Array.isArray(formData.clientRelationship.beneficiaries) 
              ? formData.clientRelationship.beneficiaries 
              : formData.clientRelationship.beneficiaries 
                ? formData.clientRelationship.beneficiaries.split(', ').filter(Boolean)
                : [],
            clientLicensed: formData.clientRelationship.clientLicensed || false,
            clientAuthorityLicensed: formData.clientRelationship.clientAuthorityLicensed || false,
            clientPartnerLicensed: formData.clientRelationship.clientPartnerLicensed || false,
            insiderSymbol: formData.clientRelationship.insiderSymbol,
            insiderAgreementAcceptance: formData.clientRelationship.insiderAgreementAcceptance 
              ? new Date(formData.clientRelationship.insiderAgreementAcceptance) 
              : null,
          }
        });

        // Create Power of Attorney if needed
        if (formData.clientRelationship.dealingAttribute === '1' && formData.powerOfAttorney) {
          await prisma.powerOfAttorney.create({
            data: {
              clientRelationshipId: relationship.id,
              name: formData.powerOfAttorney.name,
              nationality: formData.powerOfAttorney.nationality,
              birthDate: new Date(formData.powerOfAttorney.birthDate),
              employer: formData.powerOfAttorney.employer,
              occupation: formData.powerOfAttorney.occupation,
              mobile: formData.powerOfAttorney.mobile,
              mobileCountry: formData.powerOfAttorney.mobileCountry,
              poBox: formData.powerOfAttorney.poBox,
              city: formData.powerOfAttorney.city,
              email: formData.powerOfAttorney.email,
              poaNumber: formData.powerOfAttorney.poaNumber,
              placeOfIssue: formData.powerOfAttorney.placeOfIssue,
              powerOfAttorneyBckSideIdMedia: formData.mediaUploads?.powerOfAttorneyBckSideIdMedia || '',
              powerOfAttorneyFrontSideIdMedia: formData.mediaUploads?.powerOfAttorneyFrontSideIdMedia || '',
              powerOfAttorneyPassportMedia: formData.mediaUploads?.powerOfAttorneyPassportMedia 
                ? [formData.mediaUploads.powerOfAttorneyPassportMedia] 
                : [],
              powerOfAttorneyPoaMedia: formData.mediaUploads?.powerOfAttorneyPoaMedia 
                ? [formData.mediaUploads.powerOfAttorneyPoaMedia] 
                : [],
            }
          });
        }

        // Create Guardian Details if needed
        if (formData.clientRelationship.dealingAttribute === '2' && formData.guardianDetails) {
          await prisma.guardianDetails.create({
            data: {
              clientRelationshipId: relationship.id,
              name: formData.guardianDetails.name,
              nationality: formData.guardianDetails.nationality,
              employer: formData.guardianDetails.employer,
              occupation: formData.guardianDetails.occupation,
              mobile: formData.guardianDetails.mobile,
              mobileCountry: formData.guardianDetails.mobileCountry,
              poBox: formData.guardianDetails.poBox,
              city: formData.guardianDetails.city,
              email: formData.guardianDetails.email,
              guardianInvestorNumber: formData.guardianDetails.guardianInvestorNumber,
              emailVerified: formData.guardianDetails.emailVerified || false,
              mobileVerified: formData.guardianDetails.mobileVerified || false,
              birthDate: new Date(formData.guardianDetails.birthDate),
              guardianBckSideIdMedia: formData.mediaUploads?.guardianBckSideIdMedia || '',
              guardianFrontSideIdMedia: formData.mediaUploads?.guardianFrontSideIdMedia || '',
              guardianPassportMedia: formData.mediaUploads?.guardianPassportMedia 
                ? [formData.mediaUploads.guardianPassportMedia] 
                : [],
            }
          });
        }
      }

      // Create Financial Information
      if (formData.financialInformation) {
        await prisma.clientFinancialInformation.create({
          data: {
            clientId: client.id,
            annualSpendingAvg: BigInt(formData.financialInformation.annualSpendingAvg || 0),
            investmentAmount: BigInt(formData.financialInformation.investmentAmount || 0),
            financialAverageValue: mapEnumValue('financialAverageValue', formData.financialInformation.financialAverageValue),
            transactionsAmount: mapEnumValue('transactionFrequency', formData.financialInformation.transactionsAmount),
            annualIncomeRange: mapEnumValue('annualIncomeRange', formData.financialInformation.annualIncomeRange),
            investmentExperience: mapEnumValue('investmentExperience', formData.financialInformation.investmentExperience),
            investmentStrategy: mapEnumValue('investmentStrategy', formData.financialInformation.investmentStrategy),
            fundsToInvest: mapEnumValue('fundsSource', formData.financialInformation.fundsToInvest),
            durationOfRelationship: mapEnumValue('relationshipDuration', formData.financialInformation.durationOfRelationship),
            securitiesAvailable: mapEnumValue('securitiesPreference', formData.financialInformation.securitiesAvailable),
            aedWayOfTreatment: mapEnumValue('investorClassification', formData.financialInformation.aedWayOfTreatment),
            clientApprovedWayOfTreatment: mapEnumValue('investorClassification', formData.financialInformation.clientApprovedWayOfTreatment),
            moreThan4MillionsAED: formData.financialInformation.moreThan4MillionsAED || false,
            clientApproved: formData.financialInformation.clientApproved || false,
            incomeSources: mapEnumArray('incomeSource', formData.financialInformation.incomeSources),
            otherIncomeSources: formData.financialInformation.otherIncomeSources,
            sourcesOfWealth: mapEnumArray('wealthSource', formData.financialInformation.sourcesOfWealth),
            descOfSourcesOfWealth: formData.financialInformation.descOfSourcesOfWealth || '',
            otherWealthSources: formData.financialInformation.otherWealthSources,
            agreedOnClientFinancialInformation: formData.financialInformation.agreedOnClientFinancialInformation || false,
          }
        });
      }

      // Create Bank Data
      if (formData.bankData) {
        await prisma.bankData.create({
          data: {
            clientId: client.id,
            bankName: formData.bankData.bankName,
            accNb: formData.bankData.accNb,
            branchName: formData.bankData.branchName,
            iban: formData.bankData.iban,
            country: formData.bankData.country,
            currency: formData.bankData.currency,
            accType: formData.bankData.accType,
          }
        });
      }

      // Create FATCA Declaration
      if (formData.fatcaDeclaration) {
        await prisma.fatcaDeclaration.create({
          data: {
            clientId: client.id,
            usaCitizen: formData.fatcaDeclaration.usaCitizen || false,
            usaBirth: formData.fatcaDeclaration.usaBirth || false,
            holdUsaResidence: formData.fatcaDeclaration.holdUsaResidence || false,
            transferFundsToUsaAbility: formData.fatcaDeclaration.transferFundsToUsaAbility || false,
            poaHolderUsaCitizen: formData.fatcaDeclaration.poaHolderUsaCitizen || false,
            payTaxInUsa: formData.fatcaDeclaration.payTaxInUsa || false,
            holdTaxIdentification: formData.fatcaDeclaration.holdTaxIdentification || false,
            taxIdentificationNb: formData.fatcaDeclaration.taxIdentificationNb,
            signedW9From: formData.fatcaDeclaration.signedW9From || false,
            provideW8BenForm: formData.fatcaDeclaration.provideW8BenForm || false,
            holdUSGreenCard: formData.fatcaDeclaration.holdUSGreenCard || false,
            taxLetterFatcaMedia: formData.mediaUploads?.taxLetterFatcaMedia,
            agreedOnFatcaDeclaration: formData.fatcaDeclaration.agreedOnFatcaDeclaration || false,
          }
        });
      }

      // Create CRS Declaration
      if (formData.crs) {
        const crsDeclaration = await prisma.crsDeclaration.create({
          data: {
            clientId: client.id,
            taxResidentCountryNotUae: formData.crs.taxResidentCountryNotUae || false,
            uaeTaxResidencyScheme: formData.crs.uaeTaxResidencyScheme || false,
            residentOfAnyOtherCountry: formData.crs.residentOfAnyOtherCountry || false,
            spentMoreThan90DaysJurisdiction: formData.crs.spentMoreThan90DaysJurisdiction || false,
            jurisdiction: formData.crs.jurisdiction,
            agreedOnCommonReportingStandard: formData.crs.agreedOnCommonReportingStandard || false,
          }
        });

        // Create Country of Tax Residence records
        if (formData.crs.countryOfTaxResidenceList && Array.isArray(formData.crs.countryOfTaxResidenceList)) {
          for (const country of formData.crs.countryOfTaxResidenceList) {
            await prisma.countryOfTaxResidence.create({
              data: {
                crsDeclarationId: crsDeclaration.id,
                tin: country.tin,
                taxResidenceCountry: country.taxResidenceCountry,
                reasonIfTinUnavailable: mapEnumValue('tinUnavailableReason', country.reasonIfTinUnavailable),
                reasonExtendedIfTinUnavailable: country.reasonExtendedIfTinUnavailable,
                taxLetterCRSMedia: country.taxLetterCRSMedia,
                haveTaxNumber: country.haveTaxNumber || '',
                haveTaxResidence: country.haveTaxResidence || '',
              }
            });
          }
        }
      }

      if (formData.suitability) {
        await prisma.suitability.create({
          data: {
            clientId: client.id,
            maxInvestmentPercentage: mapEnumValue('maxInvestmentPercentage', formData.suitability.maxInvestmentPercentage),
            longestInvestmentTime: mapEnumValue('investmentTimeHorizon', formData.suitability.longestInvestmentTime),
            highestLevelOfEducation: mapEnumValue('educationLevel', formData.suitability.highestLevelOfEducation),
            clientHasFinQualifications: formData.suitability.clientHasFinQualifications || false,
            financialMarketQualifications: formData.suitability.financialMarketQualifications,
            clientRelyOnInvestment: formData.suitability.clientRelyOnInvestment || false,
            equitiesKnowledgeLevel: mapEnumValue('knowledgeLevel', formData.suitability.equitiesKnowledgeLevel) || 'NO_EXPERIENCE',
            derivativesKnowledgeLevel: mapEnumValue('knowledgeLevel', formData.suitability.derivativesKnowledgeLevel) || 'NO_EXPERIENCE',
            marginTradingKnowledgeLevel: mapEnumValue('knowledgeLevel', formData.suitability.marginTradingKnowledgeLevel) || 'NO_EXPERIENCE',
            bondKnowledgeLevel: mapEnumValue('knowledgeLevel', formData.suitability.bondKnowledgeLevel) || 'NO_EXPERIENCE',
            sukukKnowledgeLevel: mapEnumValue('knowledgeLevel', formData.suitability.sukukKnowledgeLevel) || 'NO_EXPERIENCE',
            commoditiesKnowledgeLevel: mapEnumValue('knowledgeLevel', formData.suitability.commoditiesKnowledgeLevel) || 'NO_EXPERIENCE',
            currenciesKnowledgeLevel: mapEnumValue('knowledgeLevel', formData.suitability.currenciesKnowledgeLevel) || 'NO_EXPERIENCE',
            fundsKnowledgeLevel: mapEnumValue('knowledgeLevel', formData.suitability.fundsKnowledgeLevel) || 'NO_EXPERIENCE',
            shortSellingKnowledgeLevel: mapEnumValue('knowledgeLevel', formData.suitability.shortSellingKnowledgeLevel) || 'NO_EXPERIENCE',
            notSuitableToTrade: formData.suitability.NotSuitableToTrade || false,
            notSuitableToTradeMarginShortTerm: formData.suitability.notSuitableToTradeMarginShortTerm || false,
            notSuitableToTradeShortSelling: formData.suitability.notSuitableToTradeShortSelling || false,
            agreedOnSuitability: formData.suitability.agreedOnSuitability || false,
          }
        });
      }

      if (formData.tradingMarkets) {
        await prisma.tradingMarkets.create({
          data: {
            clientId: client.id,
            haveAdxNb: formData.tradingMarkets.haveAdxNb || false,
            adxInvNb: formData.tradingMarkets.adxInvNb,
            adxCountryAlpha2Code: formData.tradingMarkets.adxCountryAlpha2Code,
            adxCityCode: formData.tradingMarkets.adxCityCode,
            adxCityNameEn: formData.tradingMarkets.adxCityNameEn,
            adxBankCode: formData.tradingMarkets.adxBankCode,
            adxNinMedia: formData.mediaUploads?.adxNinMedia,
            signADX: formData.tradingMarkets.signADX || false,
            haveDfmNb: formData.tradingMarkets.haveDfmNb || false,
            dfmInvNb: formData.tradingMarkets.dfmInvNb,
            dividendPaymentMethod: mapEnumValue('dividendPaymentMethod', formData.tradingMarkets.dividendPaymentMethod),
            bankMethod: formData.tradingMarkets.bankMethod,
            investorPrintName: formData.tradingMarkets.ivestorPrintName,
            aedIBAN: formData.tradingMarkets.aedIBAN,
            usdIBAN: formData.tradingMarkets.usdIBAN,
            foreignIBAN: formData.tradingMarkets.foreignIBAN,
            foreignSwift: formData.tradingMarkets.foreignSwift,
            payRouteCode: formData.tradingMarkets.payRouteCode,
            signDFM: formData.tradingMarkets.signDFM || false,
            internationalMarketAgreement: formData.tradingMarkets.internationalMarketAgreement || false,
            internationalMarkets: Array.isArray(formData.tradingMarkets.internationalMarket) 
              ? formData.tradingMarkets.internationalMarket 
              : [],
            agreedOnTradingMarkets: formData.tradingMarkets.agreedOnTradingMarkets || false,
          }
        });
      }

      if (formData.mediaUploads) {
        const mediaTypes = [
          { key: 'selfieMedia', type: 'selfie' },
          { key: 'idFrontMedia', type: 'idFront' },
          { key: 'idBackMedia', type: 'idBack' },
          { key: 'passportMedia', type: 'passport' },
          { key: 'proofOfAddressMedia', type: 'proofOfAddress' },
          { key: 'ibanMedia', type: 'iban' },
          { key: 'videoMedia', type: 'video' }
        ];

        for (const media of mediaTypes) {
          if (formData.mediaUploads[media.key]) {
            await prisma.mediaUpload.create({
              data: {
                clientId: client.id,
                documentType: media.type,
                mediaData: formData.mediaUploads[media.key],
                fileName: `${media.type}_${client.id}`,
                mimeType: media.type === 'video' ? 'video/mp4' : 'image/jpeg',
              }
            });
          }
        }
      }

     
      await prisma.auditLog.create({
        data: {
          clientId: client.id,
          action: 'CREATE',
          entityType: 'CLIENT',
          entityId: client.id,
          newValues: formData,
          userId: req.headers['x-user-id'] || 'system',
        }
      });

      return client;
    });

    res.status(201).json({
      success: true,
      clientId: result.id,
      message: 'Client onboarding completed successfully'
    });

  } catch (error) {
    console.error('Error creating client:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

app.put('/api/clients/:id', async (req, res) => {
  try {
    const clientId = req.params.id;
    const formData = req.body;

    const validationErrors = validateClientData(formData);
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        error: 'Validation failed',
        errors: validationErrors 
      });
    }

    const result = await prisma.$transaction(async (prisma) => {

      const client = await prisma.client.update({
        where: { id: clientId },
        data: {
          // Personal Information
          employmentStatus: mapEnumValue('employmentStatus', formData.personalInformation?.status),
          fullArabicName: formData.personalInformation?.fullArabicName,
          fullEnglishName: formData.personalInformation?.fullEnglishName,
          gender: mapEnumValue('gender', formData.personalInformation?.gender),
          passportNb: formData.personalInformation?.passportNb,
          nationality: formData.personalInformation?.nationality,
          countryOfBirth: formData.personalInformation?.countryOfBirth,
          otherNationalitiesChecked: formData.personalInformation?.otherNationalitiesChecked || false,
          otherNationalities: formData.personalInformation?.otherNationalities,
          thirdNationalityChecked: formData.personalInformation?.thirdNationalityChecked || false,
          thirdNationality: formData.personalInformation?.thirdNationality,
          idNb: formData.personalInformation?.idNb,
          idType: mapEnumValue('idType', formData.personalInformation?.idType),
          employer: formData.personalInformation?.employer,
          employerAddress: formData.personalInformation?.employerAddress,
          employerContact: formData.personalInformation?.employerContact,
          jobTitle: formData.personalInformation?.jobTitle,
          jobCategory: formData.personalInformation?.jobCategory ? parseInt(formData.personalInformation.jobCategory) : null,
          birthDate: new Date(formData.personalInformation?.birthDate),
          passportExpiry: new Date(formData.personalInformation?.passportExpiry),
          idExpiry: new Date(formData.personalInformation?.idExpiry),
          maritalStatus: mapEnumValue('maritalStatus', formData.personalInformation?.maritalStatus),

          phoneNb: formData.contactDetails?.phoneNb,
          phoneNbCountry: formData.contactDetails?.phoneNbCountry,
          email: formData.contactDetails?.email,
          poBox: formData.contactDetails?.poBox,
          residentialArea: formData.contactDetails?.residentialArea,
          street: formData.contactDetails?.street,
          flatNb: formData.contactDetails?.flatNb,
          city: formData.contactDetails?.city,
          permanentAddress: formData.contactDetails?.permanentAddress,
          residentInUAE: formData.contactDetails?.residentInUAE || false,
          country: formData.contactDetails?.country,
          emailVerified: formData.contactDetails?.emailVerified || false,
          phoneVerified: formData.contactDetails?.phoneVerified || false,
        }
      });

      await prisma.auditLog.create({
        data: {
          clientId: client.id,
          action: 'UPDATE',
          entityType: 'CLIENT',
          entityId: client.id,
          newValues: formData,
          userId: req.headers['x-user-id'] || 'system',
        }
      });

      return client;
    });

    res.json({
      success: true,
      clientId: result.id,
      message: 'Client updated successfully'
    });

  } catch (error) {
    console.error('Error updating client:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

app.delete('/api/clients/:id', async (req, res) => {
  try {
    const clientId = req.params.id;

    const existingClient = await prisma.client.findUnique({
      where: { id: clientId }
    });

    if (!existingClient) {
      return res.status(404).json({ error: 'Client not found' });
    }

    await prisma.client.delete({
      where: { id: clientId }
    });

    await prisma.auditLog.create({
      data: {
        clientId: clientId,
        action: 'DELETE',
        entityType: 'CLIENT',
        entityId: clientId,
        oldValues: existingClient,
        userId: req.headers['x-user-id'] || 'system',
      }
    });

    res.json({ 
      success: true,
      message: 'Client deleted successfully' 
    });

  } catch (error) {
    console.error('Error deleting client:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

app.post('/api/upload', upload.array('files', 10), async (req, res) => {
  try {
    const files = req.files;
    const clientId = req.body.clientId;
    
    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const uploadedFiles = [];

    for (const file of files) {
      const base64Data = bufferToBase64(file.buffer);
      
      const mediaUpload = await prisma.mediaUpload.create({
        data: {
          clientId: clientId,
          documentType: file.fieldname,
          mediaData: base64Data,
          fileName: file.originalname,
          mimeType: file.mimetype,
        }
      });

      uploadedFiles.push({
        id: mediaUpload.id,
        fileName: file.originalname,
        mimeType: file.mimetype,
        size: file.size
      });
    }

    res.json({
      success: true,
      files: uploadedFiles,
      message: 'Files uploaded successfully'
    });

  } catch (error) {
    console.error('Error uploading files:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const stats = await prisma.$transaction([
      prisma.client.count(),
      prisma.client.count({ where: { emailVerified: true } }),
      prisma.client.count({ where: { phoneVerified: true } }),
      prisma.fatcaDeclaration.count({ where: { usaCitizen: true } }),
      prisma.tradingMarkets.count({ where: { signADX: true } }),
      prisma.tradingMarkets.count({ where: { signDFM: true } }),
    ]);

    res.json({
      totalClients: stats[0],
      emailVerified: stats[1],
      phoneVerified: stats[2],
      usaCitizens: stats[3],
      adxTraders: stats[4],
      dfmTraders: stats[5],
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/clients/search', async (req, res) => {
  try {
    const { q, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = q ? {
      OR: [
        { fullEnglishName: { contains: q, mode: 'insensitive' } },
        { fullArabicName: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } },
        { passportNb: { contains: q, mode: 'insensitive' } },
        { idNb: { contains: q, mode: 'insensitive' } },
      ]
    } : {};

    const [clients, total] = await Promise.all([
      prisma.client.findMany({
        where,
        skip: offset,
        take: parseInt(limit),
        select: {
          id: true,
          fullEnglishName: true,
          fullArabicName: true,
          email: true,
          phoneNb: true,
          nationality: true,
          createdAt: true,
          emailVerified: true,
          phoneVerified: true,
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.client.count({ where })
    ]);

    res.json({
      clients,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error searching clients:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({ 
    error: 'Internal server error',
    message: error.message 
  });
});


app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});


process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('Shutting down gracefully...');
  await prisma.$disconnect();
  process.exit(0);
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

module.exports = app;