import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSiteSurvey = defineObject({
  apiName: "SiteSurvey",
  displayName: "Site Survey",
  pluralDisplayName: "Site Surveys",
  description: "Physical survey record of a deployment site including terrain, jurisdiction eligibility, and resource availability assessments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    surveyTimestamp: ts(),
    terrainGrade: str(),
    jurisdictionEligible: bool(),
    resourceAvailabilityScore: dbl(),
    surveyorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentPlan = defineObject({
  apiName: "DeploymentPlan",
  displayName: "Deployment Plan",
  pluralDisplayName: "Deployment Plans",
  description: "Proposed deployment plan linking a site survey to construction orchestration parameters and resource allocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    proposedTimestamp: ts(),
    estimatedDurationDays: int(),
    resourceBudget: dbl(),
    proportionalityCheckPassed: bool(),
    planningAgentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstructionRecord = defineObject({
  apiName: "ConstructionRecord",
  displayName: "Construction Record",
  pluralDisplayName: "Construction Records",
  description: "Progress tracking record for physical infrastructure construction at a deployment site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    progressPercent: dbl(),
    lastUpdateTimestamp: ts(),
    robotFleetId: str(),
    safetyCheckPassed: bool(),
    kinematicsCalibrationScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommissioningRecord = defineObject({
  apiName: "CommissioningRecord",
  displayName: "Commissioning Record",
  pluralDisplayName: "Commissioning Records",
  description: "Final commissioning record validating that deployed infrastructure meets operational readiness criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commissionTimestamp: ts(),
    operationalReadinessScore: dbl(),
    plcValidationDigest: str(),
    counterpartyClassification: str(),
    fullyCommissioned: bool(),
    commissioningAgentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditWitness = defineObject({
  apiName: "AuditWitness",
  displayName: "Audit Witness",
  pluralDisplayName: "Audit Witnesses",
  description: "Immutable audit trail record capturing physical audit events across the deployment lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditEventTimestamp: ts(),
    eventCategory: str(),
    witnessSignature: str(),
    tamperDetected: bool(),
    chainOfCustodyDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecommissionRecord = defineObject({
  apiName: "DecommissionRecord",
  displayName: "Decommission Record",
  pluralDisplayName: "Decommission Records",
  description: "Record governing the decommissioning of deployed infrastructure assets at end-of-life or when superseded.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decommissionTimestamp: ts(),
    reasonCode: str(),
    assetRecoveryPercent: dbl(),
    environmentalImpactScore: dbl(),
    decommissionAuthorized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteSurveySupportsDeploymentPlan = defineLink({
  apiName: "siteSurveySupportsDeploymentPlan",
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
      apiName: "supportingSiteSurvey",
      displayName: "supportingSiteSurvey",
      pluralDisplayName: "supportingSiteSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentPlanDrivesConstructionRecord = defineLink({
  apiName: "deploymentPlanDrivesConstructionRecord",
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
      apiName: "drivingDeploymentPlan",
      displayName: "drivingDeploymentPlan",
      pluralDisplayName: "drivingDeploymentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstructionRecordFeedsCommissioningRecord = defineLink({
  apiName: "constructionRecordFeedsCommissioningRecord",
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
      apiName: "feedingConstructionRecord",
      displayName: "feedingConstructionRecord",
      pluralDisplayName: "feedingConstructionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditWitnessCoversSiteSurvey = defineLink({
  apiName: "auditWitnessCoversSiteSurvey",
  one: {
    object: objAuditWitness,
    metadata: {
      apiName: "siteSurveys",
      displayName: "siteSurveys",
      pluralDisplayName: "siteSurveys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteSurvey,
    metadata: {
      apiName: "coveringAuditWitness",
      displayName: "coveringAuditWitness",
      pluralDisplayName: "coveringAuditWitness",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommissioningRecordTriggersDecommissionRecord = defineLink({
  apiName: "commissioningRecordTriggersDecommissionRecord",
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
      apiName: "triggeringCommissioningRecord",
      displayName: "triggeringCommissioningRecord",
      pluralDisplayName: "triggeringCommissioningRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kuniUmiPlanetaryInfraFleetToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kuniUmiPlanetaryInfraFleetGovernedRecords",
      displayName: "kuniUmiPlanetaryInfraFleetGovernedRecords",
      pluralDisplayName: "kuniUmiPlanetaryInfraFleetGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteSurvey,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kuniUmiPlanetaryInfraFleetToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kuniUmiPlanetaryInfraFleetDomainItems",
      displayName: "kuniUmiPlanetaryInfraFleetDomainItems",
      pluralDisplayName: "kuniUmiPlanetaryInfraFleetDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteSurvey,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitSiteSurvey = defineCreateObjectAction({
  objectType: objSiteSurvey,
  apiName: "submit-site-survey",
  displayName: "Submit Site Survey",
  description: "Creates a new SiteSurvey record from field-collected survey data, validating jurisdiction eligibility and terrain assessments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    surveyTimestamp: reqTs(),
    terrainGrade: reqStr(),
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
  description: "Creates a DeploymentPlan linked to an eligible SiteSurvey, running proportionality checks and resource budget allocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    proposedTimestamp: reqTs(),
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
  description: "Updates or creates a ConstructionRecord with current phase progress, safety check results, and robotics fleet telemetry.",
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
  description: "Creates a CommissioningRecord validating IEC 61499 PLC compliance, counterparty classification, and operational readiness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commissionTimestamp: reqTs(),
    operationalReadinessScore: reqDbl(),
    plcValidationDigest: reqStr(),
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
  description: "Appends an immutable audit witness entry with cryptographic signature and chain-of-custody digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditEventTimestamp: reqTs(),
    eventCategory: reqStr(),
    witnessSignature: reqStr(),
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
  description: "Creates a DecommissionRecord for a previously commissioned asset, requiring authorization and environmental impact assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decommissionTimestamp: reqTs(),
    reasonCode: reqStr(),
    assetRecoveryPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
