import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCatalogTrack = defineObject({
  apiName: "CatalogTrack",
  displayName: "Catalog Track",
  pluralDisplayName: "Catalog Tracks",
  description: "A musical work registered in the musician's own catalog with licensing metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackTitle: str(),
    durationSeconds: int(),
    genre: str(),
    isPubliclyExposed: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommissionRequest = defineObject({
  apiName: "CommissionRequest",
  displayName: "Commission Request",
  pluralDisplayName: "Commission Requests",
  description: "A request from an external party for a commissioned musical work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterName: str(),
    budgetAmount: dbl(),
    deadline: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLicenseAgreement = defineObject({
  apiName: "LicenseAgreement",
  displayName: "License Agreement",
  pluralDisplayName: "License Agreements",
  description: "A licensing agreement governing usage rights for a catalog track.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseType: str(),
    usageScope: str(),
    requiresHumanSignoff: bool(),
    effectiveDate: ts(),
    expiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStudioSession = defineObject({
  apiName: "StudioSession",
  displayName: "Studio Session",
  pluralDisplayName: "Studio Sessions",
  description: "A recording session captured by the studio automation robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionDate: ts(),
    robotOperatorId: str(),
    equipmentSetup: str(),
    captureQuality: str(),
    isSafetyCritical: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComposerWork = defineObject({
  apiName: "ComposerWork",
  displayName: "Composer Work",
  pluralDisplayName: "Composer Works",
  description: "A composition created through the human-written or AI-generated path (kami-ongaku or ai.gftd.ongakuka).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workTitle: str(),
    creationPath: str(),
    notationFormat: str(),
    sequencerVersion: str(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceGate = defineObject({
  apiName: "GovernanceGate",
  displayName: "Governance Gate",
  pluralDisplayName: "Governance Gates",
  description: "A gate controlled by the Music Governor that approves or blocks actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gatePolicy: str(),
    gateLevel: str(),
    requiresHumanApproval: bool(),
    lastEvaluatedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTrackHasLicense = defineLink({
  apiName: "trackHasLicense",
  one: {
    object: objCatalogTrack,
    metadata: {
      apiName: "licenseAgreements",
      displayName: "licenseAgreements",
      pluralDisplayName: "licenseAgreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicenseAgreement,
    metadata: {
      apiName: "catalogTrack",
      displayName: "catalogTrack",
      pluralDisplayName: "catalogTrack",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommissionProducesTrack = defineLink({
  apiName: "commissionProducesTrack",
  one: {
    object: objCommissionRequest,
    metadata: {
      apiName: "producedTracks",
      displayName: "producedTracks",
      pluralDisplayName: "producedTracks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogTrack,
    metadata: {
      apiName: "commissionRequest",
      displayName: "commissionRequest",
      pluralDisplayName: "commissionRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionCapturesTrack = defineLink({
  apiName: "sessionCapturesTrack",
  one: {
    object: objStudioSession,
    metadata: {
      apiName: "capturedTracks",
      displayName: "capturedTracks",
      pluralDisplayName: "capturedTracks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogTrack,
    metadata: {
      apiName: "studioSession",
      displayName: "studioSession",
      pluralDisplayName: "studioSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComposerWorkBecomesTrack = defineLink({
  apiName: "composerWorkBecomesTrack",
  one: {
    object: objComposerWork,
    metadata: {
      apiName: "catalogTracks",
      displayName: "catalogTracks",
      pluralDisplayName: "catalogTracks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogTrack,
    metadata: {
      apiName: "composerWork",
      displayName: "composerWork",
      pluralDisplayName: "composerWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateGovernsLicense = defineLink({
  apiName: "gateGovernsLicense",
  one: {
    object: objGovernanceGate,
    metadata: {
      apiName: "governedLicenses",
      displayName: "governedLicenses",
      pluralDisplayName: "governedLicenses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicenseAgreement,
    metadata: {
      apiName: "governanceGate",
      displayName: "governanceGate",
      pluralDisplayName: "governanceGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCatalogTrack = defineCreateObjectAction({
  objectType: objCatalogTrack,
  apiName: "register-catalog-track",
  displayName: "Register Catalog Track",
  description: "Register a new musical work in the musician's catalog with licensing metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackTitle: reqStr(),
    durationSeconds: reqInt(),
    genre: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCommissionRequest = defineCreateObjectAction({
  objectType: objCommissionRequest,
  apiName: "approve-commission-request",
  displayName: "Approve Commission Request",
  description: "Accept or decline an incoming commission request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterName: reqStr(),
    budgetAmount: reqDbl(),
    deadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueLicenseAgreement = defineCreateObjectAction({
  objectType: objLicenseAgreement,
  apiName: "issue-license-agreement",
  displayName: "Issue License Agreement",
  description: "Create a licensing agreement for a catalog track, enforcing governor gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseType: reqStr(),
    usageScope: reqStr(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureStudioSession = defineCreateObjectAction({
  objectType: objStudioSession,
  apiName: "capture-studio-session",
  displayName: "Capture Studio Session",
  description: "Record a new studio session performed by the robotics automation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionDate: reqTs(),
    robotOperatorId: reqStr(),
    equipmentSetup: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernanceGate = defineCreateObjectAction({
  objectType: objGovernanceGate,
  apiName: "evaluate-governance-gate",
  displayName: "Evaluate Governance Gate",
  description: "Run the Music Governor policy evaluation against a pending action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gatePolicy: reqStr(),
    gateLevel: reqStr(),
    requiresHumanApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitComposerWork = defineCreateObjectAction({
  objectType: objComposerWork,
  apiName: "submit-composer-work",
  displayName: "Submit Composer Work",
  description: "Submit a completed composition for catalog review and potential registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workTitle: reqStr(),
    creationPath: reqStr(),
    notationFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
