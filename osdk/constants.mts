export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-som" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sommarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Som" as const;
export const ONTOLOGY_DISPLAY_NAME = "Somalia Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Somalia's public-sector market-entry compliance, covering company registration under Companies Law No. 18 (2019), beneficial-ownership disclosure per MoCI Regulation 001/2021 and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/som-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegisteredEntity": "entityId",
  "BeneficialOwner": "beneficialOwnerId",
  "ProcurementEligibility": "eligibilityId",
  "StatutoryComplianceCheck": "checkId",
  "MarketEntryPhase": "phaseId",
  "StatutoryFact": "factId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-entity": {
    "objectType": "RegisteredEntity",
    "primaryKey": "entityId"
  },
  "file-beneficial-owner-disclosure": {
    "objectType": "BeneficialOwner",
    "primaryKey": "beneficialOwnerId"
  },
  "determine-procurement-eligibility": {
    "objectType": "ProcurementEligibility",
    "primaryKey": "eligibilityId"
  },
  "execute-compliance-check": {
    "objectType": "StatutoryComplianceCheck",
    "primaryKey": "checkId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
