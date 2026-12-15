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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    soilStabilityIndex: {
      displayName: 'SoilStabilityIndex';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    surveyComplete: {
      displayName: 'SurveyComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    surveyDate: {
      displayName: 'SurveyDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    terrainClassification: {
      displayName: 'TerrainClassification';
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
   * Submit a new site survey record with terrain, soil, and jurisdiction data for a deployment site.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly soilStabilityIndex?: ActionParam.PrimitiveType<'double'> | null;

    readonly surveyComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly surveyDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly terrainClassification: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new site survey record with terrain, soil, and jurisdiction data for a deployment site.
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
 * Submit a new site survey record with terrain, soil, and jurisdiction data for a deployment site.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionCode]
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"double">} [soilStabilityIndex]
 * @param {ActionParam.PrimitiveType<"boolean">} [surveyComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} surveyDate
 * @param {ActionParam.PrimitiveType<"string">} terrainClassification
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitSiteSurvey extends ActionDefinition<submitSiteSurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSiteSurvey';
    description: 'Submit a new site survey record with terrain, soil, and jurisdiction data for a deployment site.';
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
