export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2652" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-265-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.musicpracticeisco2652" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2652" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Music Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 2652 (Musicians, Singers and Composers) covering catalog, licensing, commission, and governance workflows for an independent music practice." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/music-practice-isco-2652-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CatalogTrack": "entityId",
  "CommissionRequest": "entityId",
  "LicenseAgreement": "entityId",
  "StudioSession": "entityId",
  "ComposerWork": "entityId",
  "GovernanceGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-catalog-track": {
    "objectType": "CatalogTrack",
    "primaryKey": "entityId"
  },
  "approve-commission-request": {
    "objectType": "CommissionRequest",
    "primaryKey": "entityId"
  },
  "issue-license-agreement": {
    "objectType": "LicenseAgreement",
    "primaryKey": "entityId"
  },
  "capture-studio-session": {
    "objectType": "StudioSession",
    "primaryKey": "entityId"
  },
  "evaluate-governance-gate": {
    "objectType": "GovernanceGate",
    "primaryKey": "entityId"
  },
  "submit-composer-work": {
    "objectType": "ComposerWork",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
