import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-som under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRegisteredEntity = defineObject({
  apiName: "RegisteredEntity",
  displayName: "Registered Entity",
  pluralDisplayName: "Registered Entitys",
  description: "A business or company registered with the Registrar of Companies under Companies Law No. 18 (26 December 2019).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationNumber: str(),
    entityType: str(),
    incorporationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBeneficialOwner = defineObject({
  apiName: "BeneficialOwner",
  displayName: "Beneficial Owner",
  pluralDisplayName: "Beneficial Owners",
  description: "A natural or legal person meeting the >10% ownership-or-control threshold defined by the MoCI Beneficial Ownership Registration Regulation (July 2024).",
  primaryKeyPropertyApiName: "beneficialOwnerId",
  titlePropertyApiName: "beneficialOwnerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    beneficialOwnerId: str(),
    ownerName: str(),
    ownershipPercentage: dbl(),
    controlType: str(),
    disclosureDeadline: ts(),
    disclosureFiled: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementEligibility = defineObject({
  apiName: "ProcurementEligibility",
  displayName: "Procurement Eligibility Record",
  pluralDisplayName: "Procurement Eligibility Records",
  description: "An eligibility determination issued by the Department of Public Procurement (Ministry of Finance) for participation in public tenders.",
  primaryKeyPropertyApiName: "eligibilityId",
  titlePropertyApiName: "eligibilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eligibilityId: str(),
    eligibleEntityId: str(),
    eligibilityStatus: str(),
    determinationDate: ts(),
    procurementCategory: str(),
    validUntil: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryComplianceCheck = defineObject({
  apiName: "StatutoryComplianceCheck",
  displayName: "Statutory Compliance Check",
  pluralDisplayName: "Statutory Compliance Checks",
  description: "A governed compliance check executed by the market-entry-compliance governor against Companies Law No. 18, MoCI Regulation 001/2021, or the Beneficial Ownership Registration Regula",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkType: str(),
    regulatoryBasis: str(),
    checkTimestamp: ts(),
    complianceResult: str(),
    thresholdTriggered: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A defined phase in the market-entry lifecycle tracked by the phase.cljk module, from pre-registration through post-incorporation obligations.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    phaseStartedAt: ts(),
    phaseCompletedAt: ts(),
    phaseActive: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryFact = defineObject({
  apiName: "StatutoryFact",
  displayName: "Statutory Fact",
  pluralDisplayName: "Statutory Facts",
  description: "A governed fact derived from statute or regulation, cataloged in statute/facts.cljk and validated against the Companies Law and MoCI regulations.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factSource: str(),
    factContent: str(),
    factEffectiveDate: ts(),
    factVerified: bool(),
    factVersion: int(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasBeneficialOwner = defineLink({
  apiName: "entityHasBeneficialOwner",
  one: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "beneficialOwners",
      displayName: "beneficialOwners",
      pluralDisplayName: "beneficialOwners",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBeneficialOwner,
    metadata: {
      apiName: "ownedEntity",
      displayName: "ownedEntity",
      pluralDisplayName: "ownedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityHasProcurementEligibility = defineLink({
  apiName: "entityHasProcurementEligibility",
  one: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "procurementEligibilities",
      displayName: "procurementEligibilities",
      pluralDisplayName: "procurementEligibilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEligibility,
    metadata: {
      apiName: "eligibleEntity",
      displayName: "eligibleEntity",
      pluralDisplayName: "eligibleEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityHasComplianceCheck = defineLink({
  apiName: "entityHasComplianceCheck",
  one: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "complianceChecks",
      displayName: "complianceChecks",
      pluralDisplayName: "complianceChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryComplianceCheck,
    metadata: {
      apiName: "checkedEntity",
      displayName: "checkedEntity",
      pluralDisplayName: "checkedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceCheckBasedOnFact = defineLink({
  apiName: "complianceCheckBasedOnFact",
  one: {
    object: objStatutoryComplianceCheck,
    metadata: {
      apiName: "basedOnFacts",
      displayName: "basedOnFacts",
      pluralDisplayName: "basedOnFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryFact,
    metadata: {
      apiName: "supportingCheck",
      displayName: "supportingCheck",
      pluralDisplayName: "supportingCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkEntityHasMarketEntryPhase = defineLink({
  apiName: "entityHasMarketEntryPhase",
  one: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "marketEntryPhases",
      displayName: "marketEntryPhases",
      pluralDisplayName: "marketEntryPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "phaseEntity",
      displayName: "phaseEntity",
      pluralDisplayName: "phaseEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewEntity = defineCreateObjectAction({
  objectType: objRegisteredEntity,
  apiName: "register-new-entity",
  displayName: "Register New Entity",
  description: "Creates a new RegisteredEntity record in the Registrar of Companies system under Companies Law No. 18 (2019), validating registration number format and incorporation date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationNumber: reqStr(),
    entityType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileBeneficialOwnerDisclosure = defineCreateObjectAction({
  objectType: objBeneficialOwner,
  apiName: "file-beneficial-owner-disclosure",
  displayName: "File Beneficial Owner Disclosure",
  description: "Records a beneficial owner disclosure with the Registrar, enforcing the 30-working-day deadline from the July 2024 Beneficial Ownership Registration Regulation and validating the >",
  status: "active",
  parameterConfiguration: {
    beneficialOwnerId: reqStr(),
    ownerName: reqStr(),
    ownershipPercentage: reqDbl(),
    controlType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDetermineProcurementEligibility = defineCreateObjectAction({
  objectType: objProcurementEligibility,
  apiName: "determine-procurement-eligibility",
  displayName: "Determine Procurement Eligibility",
  description: "Issues or updates a procurement eligibility determination for a registered entity, cross-referencing compliance checks and statutory facts.",
  status: "active",
  parameterConfiguration: {
    eligibilityId: reqStr(),
    eligibleEntityId: reqStr(),
    eligibilityStatus: reqStr(),
    determinationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteComplianceCheck = defineCreateObjectAction({
  objectType: objStatutoryComplianceCheck,
  apiName: "execute-compliance-check",
  displayName: "Execute Compliance Check",
  description: "Runs a governed compliance check against the statutory basis, computing threshold-triggered conditions such as beneficial ownership percentage or registration timeliness.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkType: reqStr(),
    regulatoryBasis: reqStr(),
    checkTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a registered entity to the next market-entry phase, validating that all prerequisite phases are completed and recording the phase transition timestamp.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    phaseStartedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
