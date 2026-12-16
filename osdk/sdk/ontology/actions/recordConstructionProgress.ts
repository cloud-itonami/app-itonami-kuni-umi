import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordConstructionProgress {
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
    kinematicsCalibrationScore: {
      displayName: 'KinematicsCalibrationScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    lastUpdateTimestamp: {
      displayName: 'LastUpdateTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    progressPercent: {
      displayName: 'ProgressPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    robotFleetId: {
      displayName: 'RobotFleetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    safetyCheckPassed: {
      displayName: 'SafetyCheckPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Updates or creates a ConstructionRecord with current phase progress, safety check results, and robotics fleet telemetry.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kinematicsCalibrationScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly lastUpdateTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly progressPercent: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly robotFleetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly safetyCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates or creates a ConstructionRecord with current phase progress, safety check results, and robotics fleet telemetry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordConstructionProgress.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordConstructionProgress.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates or creates a ConstructionRecord with current phase progress, safety check results, and robotics fleet telemetry.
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
 * @param {ActionParam.PrimitiveType<"double">} [kinematicsCalibrationScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastUpdateTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"double">} progressPercent
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [robotFleetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyCheckPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordConstructionProgress extends ActionDefinition<recordConstructionProgress.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordConstructionProgress';
    description: 'Updates or creates a ConstructionRecord with current phase progress, safety check results, and robotics fleet telemetry.';
    displayName: 'Record Construction Progress';
    modifiedEntities: {
      ConstructionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordConstructionProgress.ParamsDefinition;
    rid: 'ri.action.record-construction-progress';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-construction-progress';

    signatures: recordConstructionProgress.Signatures;
  };
  apiName: 'recordConstructionProgress';
  type: 'action';
  unsanitizedApiName: 'record-construction-progress';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordConstructionProgress: recordConstructionProgress = {
  apiName: 'recordConstructionProgress',
  type: 'action',
  unsanitizedApiName: 'record-construction-progress',
  osdkMetadata: $osdkMetadata,
};
