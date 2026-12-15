import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace determineProcurementEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    determinationDate: {
      displayName: 'DeterminationDate';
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
    eligibilityId: {
      displayName: 'EligibilityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eligibilityStatus: {
      displayName: 'EligibilityStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eligibleEntityId: {
      displayName: 'EligibleEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    procurementCategory: {
      displayName: 'ProcurementCategory';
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
    validUntil: {
      displayName: 'ValidUntil';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Issues or updates a procurement eligibility determination for a registered entity, cross-referencing compliance checks and statutory facts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly determinationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityId: ActionParam.PrimitiveType<'string'>;

    readonly eligibilityStatus: ActionParam.PrimitiveType<'string'>;

    readonly eligibleEntityId: ActionParam.PrimitiveType<'string'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly procurementCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validUntil?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues or updates a procurement eligibility determination for a registered entity, cross-referencing compliance checks and statutory facts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: determineProcurementEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<determineProcurementEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues or updates a procurement eligibility determination for a registered entity, cross-referencing compliance checks and statutory facts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} determinationDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eligibilityId
 * @param {ActionParam.PrimitiveType<"string">} eligibilityStatus
 * @param {ActionParam.PrimitiveType<"string">} eligibleEntityId
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [procurementCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [validUntil]
 */
export interface determineProcurementEligibility extends ActionDefinition<determineProcurementEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'determineProcurementEligibility';
    description: 'Issues or updates a procurement eligibility determination for a registered entity, cross-referencing compliance checks and statutory facts.';
    displayName: 'Determine Procurement Eligibility';
    modifiedEntities: {
      ProcurementEligibility: {
        created: true;
        modified: false;
      };
    };
    parameters: determineProcurementEligibility.ParamsDefinition;
    rid: 'ri.action.determine-procurement-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'determine-procurement-eligibility';

    signatures: determineProcurementEligibility.Signatures;
  };
  apiName: 'determineProcurementEligibility';
  type: 'action';
  unsanitizedApiName: 'determine-procurement-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const determineProcurementEligibility: determineProcurementEligibility = {
  apiName: 'determineProcurementEligibility',
  type: 'action',
  unsanitizedApiName: 'determine-procurement-eligibility',
  osdkMetadata: $osdkMetadata,
};
