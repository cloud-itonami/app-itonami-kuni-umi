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
  description: "Common governed interface for cloud-itonami/app-itonami-kuni-umi under ADR-2608130100 and ADR-0093.",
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

export const objSiteSurvey = defineObject({
  apiName: "SiteSurvey",
  displayName: "Site Survey Record",
  pluralDisplayName: "Site Survey Records",
  description: "A geological and environmental survey of a deployment site, capturing terrain, soil, and infrastructure-readiness data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    surveyDate: ts(),
    terrainClassification: str(),
    soilStabilityIndex: dbl(),
    jurisdictionCode: str(),
    surveyComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentPlan = defineObject({
  apiName: "DeploymentPlan",
  displayName: "Deployment Plan",
  pluralDisplayName: "Deployment Plans",
  description: "A proposed deployment plan specifying robot fleet assignments, timeline, and resource allocation for a construction phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planVersion: int(),
    proposedStartDate: ts(),
    estimatedDurationDays: int(),
    robotFleetId: str(),
    proportionalityScore: dbl(),
    planApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstructionRecord = defineObject({
  apiName: "ConstructionRecord",
  displayName: "Construction Record",
  pluralDisplayName: "Construction Records",
  description: "A record of physical construction progress at a deployment site, tracking milestones, materials, and robot activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    progressPercent: dbl(),
    lastUpdateTimestamp: ts(),
    robotActivityLog: str(),
    qualityGatePassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommissioningRecord = defineObject({
  apiName: "CommissioningRecord",
  displayName: "Commissioning Record",
  pluralDisplayName: "Commissioning Records",
  description: "A record documenting the commissioning hand-off from construction to operational status, including IEC 61499 PLC integration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plcDeviceId: str(),
    commissioningDate: ts(),
    operationalReadinessScore: dbl(),
    counterpartyClassification: str(),
    commissioningComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditWitness = defineObject({
  apiName: "AuditWitness",
  displayName: "Audit Witness Record",
  pluralDisplayName: "Audit Witness Records",
  description: "An immutable audit witness event capturing physical audit observations, attestations, and compliance evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditEventTimestamp: ts(),
    witnessSignature: str(),
    complianceStatus: str(),
    evidenceHash: str(),
    attestationVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecommissionRecord = defineObject({
  apiName: "DecommissionRecord",
  displayName: "Decommission Record",
  pluralDisplayName: "Decommission Records",
  description: "A record documenting the decommissioning of a deployment site, including asset recovery and site restoration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decommissionDate: ts(),
    assetRecoveryPercent: dbl(),
    siteRestorationComplete: bool(),
    disposalMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteSurveyToDeploymentPlan = defineLink({
  apiName: "siteSurveyToDeploymentPlan",
  one: {
    object: objSiteSurvey,
    metadata: {
      apiName: "deploymentPlans",
      displayName: "deploymentPlans",
      pluralDisplayName: "deploymentPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentPlan,
    metadata: {
      apiName: "sourceSurvey",
      displayName: "sourceSurvey",
      pluralDisplayName: "sourceSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentPlanToConstructionRecord = defineLink({
  apiName: "deploymentPlanToConstructionRecord",
  one: {
    object: objDeploymentPlan,
    metadata: {
      apiName: "constructionRecords",
      displayName: "constructionRecords",
      pluralDisplayName: "constructionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionRecord,
    metadata: {
      apiName: "governingPlan",
      displayName: "governingPlan",
      pluralDisplayName: "governingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstructionRecordToCommissioningRecord = defineLink({
  apiName: "constructionRecordToCommissioningRecord",
  one: {
    object: objConstructionRecord,
    metadata: {
      apiName: "commissioningRecords",
      displayName: "commissioningRecords",
      pluralDisplayName: "commissioningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommissioningRecord,
    metadata: {
      apiName: "sourceConstruction",
      displayName: "sourceConstruction",
      pluralDisplayName: "sourceConstruction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommissioningRecordToAuditWitness = defineLink({
  apiName: "commissioningRecordToAuditWitness",
  one: {
    object: objCommissioningRecord,
    metadata: {
      apiName: "auditWitnesses",
      displayName: "auditWitnesses",
      pluralDisplayName: "auditWitnesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditWitness,
    metadata: {
      apiName: "witnessedRecord",
      displayName: "witnessedRecord",
      pluralDisplayName: "witnessedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommissioningRecordToDecommissionRecord = defineLink({
  apiName: "commissioningRecordToDecommissionRecord",
  one: {
    object: objCommissioningRecord,
    metadata: {
      apiName: "decommissionRecords",
      displayName: "decommissionRecords",
      pluralDisplayName: "decommissionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDecommissionRecord,
    metadata: {
      apiName: "decommissionedRecord",
      displayName: "decommissionedRecord",
      pluralDisplayName: "decommissionedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitSiteSurvey = defineCreateObjectAction({
  objectType: objSiteSurvey,
  apiName: "submit-site-survey",
  displayName: "Submit Site Survey",
  description: "Submit a new site survey record with terrain, soil, and jurisdiction data for a deployment site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    surveyDate: reqTs(),
    terrainClassification: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeDeploymentPlan = defineCreateObjectAction({
  objectType: objDeploymentPlan,
  apiName: "propose-deployment-plan",
  displayName: "Propose Deployment Plan",
  description: "Create a new deployment plan proposal linking to a site survey, specifying fleet assignment and timeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planVersion: reqInt(),
    proposedStartDate: reqTs(),
    estimatedDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordConstructionProgress = defineCreateObjectAction({
  objectType: objConstructionRecord,
  apiName: "record-construction-progress",
  displayName: "Record Construction Progress",
  description: "Update or create a construction progress record for a deployment plan, tracking phase completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    progressPercent: reqDbl(),
    lastUpdateTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommissionDeployment = defineCreateObjectAction({
  objectType: objCommissioningRecord,
  apiName: "commission-deployment",
  displayName: "Commission Deployment",
  description: "Initiate the commissioning hand-off for a completed construction record, including PLC integration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plcDeviceId: reqStr(),
    commissioningDate: reqTs(),
    operationalReadinessScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPhysicalAuditEvent = defineCreateObjectAction({
  objectType: objAuditWitness,
  apiName: "record-physical-audit-event",
  displayName: "Record Physical Audit Event",
  description: "Record an immutable audit witness event with cryptographic attestation for a deployment artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditEventTimestamp: reqTs(),
    witnessSignature: reqStr(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateDecommission = defineCreateObjectAction({
  objectType: objDecommissionRecord,
  apiName: "initiate-decommission",
  displayName: "Initiate Decommission",
  description: "Begin the decommissioning process for a commissioned deployment, tracking asset recovery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decommissionDate: reqTs(),
    assetRecoveryPercent: reqDbl(),
    siteRestorationComplete: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
