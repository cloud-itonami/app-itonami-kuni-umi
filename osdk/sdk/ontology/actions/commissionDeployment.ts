import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commissionDeployment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    commissioningAgentId: {
      displayName: 'CommissioningAgentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    commissionTimestamp: {
      displayName: 'CommissionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    counterpartyClassification: {
      displayName: 'CounterpartyClassification';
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
    fullyCommissioned: {
      displayName: 'FullyCommissioned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operationalReadinessScore: {
      displayName: 'OperationalReadinessScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    plcValidationDigest: {
      displayName: 'PlcValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Creates a CommissioningRecord validating IEC 61499 PLC compliance, counterparty classification, and operational readiness.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly commissioningAgentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly commissionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly counterpartyClassification?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fullyCommissioned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operationalReadinessScore: ActionParam.PrimitiveType<'double'>;

    readonly plcValidationDigest: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a CommissioningRecord validating IEC 61499 PLC compliance, counterparty classification, and operational readiness.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commissionDeployment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commissionDeployment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a CommissioningRecord validating IEC 61499 PLC compliance, counterparty classification, and operational readiness.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [commissioningAgentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} commissionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [counterpartyClassification]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [fullyCommissioned]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} operationalReadinessScore
 * @param {ActionParam.PrimitiveType<"string">} plcValidationDigest
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commissionDeployment extends ActionDefinition<commissionDeployment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commissionDeployment';
    description: 'Creates a CommissioningRecord validating IEC 61499 PLC compliance, counterparty classification, and operational readiness.';
    displayName: 'Commission Deployment';
    modifiedEntities: {
      CommissioningRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: commissionDeployment.ParamsDefinition;
    rid: 'ri.action.commission-deployment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commission-deployment';

    signatures: commissionDeployment.Signatures;
  };
  apiName: 'commissionDeployment';
  type: 'action';
  unsanitizedApiName: 'commission-deployment';
  osdkMetadata: typeof $osdkMetadata;
}

export const commissionDeployment: commissionDeployment = {
  apiName: 'commissionDeployment',
  type: 'action',
  unsanitizedApiName: 'commission-deployment',
  osdkMetadata: $osdkMetadata,
};
