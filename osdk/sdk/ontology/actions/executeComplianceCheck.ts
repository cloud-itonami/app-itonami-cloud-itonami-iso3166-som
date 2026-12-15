import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeComplianceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkTimestamp: {
      displayName: 'CheckTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkType: {
      displayName: 'CheckType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceResult: {
      displayName: 'ComplianceResult';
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
      nullable: true;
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
    regulatoryBasis: {
      displayName: 'RegulatoryBasis';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thresholdTriggered: {
      displayName: 'ThresholdTriggered';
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
   * Runs a governed compliance check against the statutory basis, computing threshold-triggered conditions such as beneficial ownership percentage or registration timeliness.
   */
  export interface Params {
    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly checkTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkType: ActionParam.PrimitiveType<'string'>;

    readonly complianceResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryBasis: ActionParam.PrimitiveType<'string'>;

    readonly thresholdTriggered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a governed compliance check against the statutory basis, computing threshold-triggered conditions such as beneficial ownership percentage or registration timeliness.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeComplianceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeComplianceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a governed compliance check against the statutory basis, computing threshold-triggered conditions such as beneficial ownership percentage or registration timeliness.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"timestamp">} checkTimestamp
 * @param {ActionParam.PrimitiveType<"string">} checkType
 * @param {ActionParam.PrimitiveType<"string">} [complianceResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} regulatoryBasis
 * @param {ActionParam.PrimitiveType<"boolean">} [thresholdTriggered]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeComplianceCheck extends ActionDefinition<executeComplianceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeComplianceCheck';
    description: 'Runs a governed compliance check against the statutory basis, computing threshold-triggered conditions such as beneficial ownership percentage or registration timeliness.';
    displayName: 'Execute Compliance Check';
    modifiedEntities: {
      StatutoryComplianceCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: executeComplianceCheck.ParamsDefinition;
    rid: 'ri.action.execute-compliance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-compliance-check';

    signatures: executeComplianceCheck.Signatures;
  };
  apiName: 'executeComplianceCheck';
  type: 'action';
  unsanitizedApiName: 'execute-compliance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeComplianceCheck: executeComplianceCheck = {
  apiName: 'executeComplianceCheck',
  type: 'action',
  unsanitizedApiName: 'execute-compliance-check',
  osdkMetadata: $osdkMetadata,
};
