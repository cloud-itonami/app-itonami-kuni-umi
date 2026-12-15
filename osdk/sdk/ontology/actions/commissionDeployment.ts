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
    commissioningComplete: {
      displayName: 'CommissioningComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    commissioningDate: {
      displayName: 'CommissioningDate';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationalReadinessScore: {
      displayName: 'OperationalReadinessScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    plcDeviceId: {
      displayName: 'PlcDeviceId';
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
   * Initiate the commissioning hand-off for a completed construction record, including PLC integration.
   */
  export interface Params {
    readonly commissioningComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly commissioningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly counterpartyClassification?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationalReadinessScore: ActionParam.PrimitiveType<'double'>;

    readonly plcDeviceId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate the commissioning hand-off for a completed construction record, including PLC integration.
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
 * Initiate the commissioning hand-off for a completed construction record, including PLC integration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [commissioningComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} commissioningDate
 * @param {ActionParam.PrimitiveType<"string">} [counterpartyClassification]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} operationalReadinessScore
 * @param {ActionParam.PrimitiveType<"string">} plcDeviceId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commissionDeployment extends ActionDefinition<commissionDeployment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commissionDeployment';
    description: 'Initiate the commissioning hand-off for a completed construction record, including PLC integration.';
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
