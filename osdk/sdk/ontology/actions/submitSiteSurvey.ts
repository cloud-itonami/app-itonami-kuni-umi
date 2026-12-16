import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitSiteSurvey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionEligible: {
      displayName: 'JurisdictionEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resourceAvailabilityScore: {
      displayName: 'ResourceAvailabilityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyorId: {
      displayName: 'SurveyorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    surveyTimestamp: {
      displayName: 'SurveyTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    terrainGrade: {
      displayName: 'TerrainGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new SiteSurvey record from field-collected survey data, validating jurisdiction eligibility and terrain assessments.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resourceAvailabilityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly surveyorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly surveyTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly terrainGrade: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new SiteSurvey record from field-collected survey data, validating jurisdiction eligibility and terrain assessments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitSiteSurvey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitSiteSurvey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new SiteSurvey record from field-collected survey data, validating jurisdiction eligibility and terrain assessments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [jurisdictionEligible]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [resourceAvailabilityScore]
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"string">} [surveyorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} surveyTimestamp
 * @param {ActionParam.PrimitiveType<"string">} terrainGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitSiteSurvey extends ActionDefinition<submitSiteSurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSiteSurvey';
    description: 'Creates a new SiteSurvey record from field-collected survey data, validating jurisdiction eligibility and terrain assessments.';
    displayName: 'Submit Site Survey';
    modifiedEntities: {
      SiteSurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: submitSiteSurvey.ParamsDefinition;
    rid: 'ri.action.submit-site-survey';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-site-survey';

    signatures: submitSiteSurvey.Signatures;
  };
  apiName: 'submitSiteSurvey';
  type: 'action';
  unsanitizedApiName: 'submit-site-survey';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitSiteSurvey: submitSiteSurvey = {
  apiName: 'submitSiteSurvey',
  type: 'action',
  unsanitizedApiName: 'submit-site-survey',
  osdkMetadata: $osdkMetadata,
};
