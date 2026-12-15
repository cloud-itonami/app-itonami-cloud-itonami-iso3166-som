import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileBeneficialOwnerDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    beneficialOwnerId: {
      displayName: 'BeneficialOwnerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    controlType: {
      displayName: 'ControlType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureDeadline: {
      displayName: 'DisclosureDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    disclosureFiled: {
      displayName: 'DisclosureFiled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    ownerName: {
      displayName: 'OwnerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownershipPercentage: {
      displayName: 'OwnershipPercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records a beneficial owner disclosure with the Registrar, enforcing the 30-working-day deadline from the July 2024 Beneficial Ownership Registration Regulation and validating the >
   */
  export interface Params {
    readonly beneficialOwnerId: ActionParam.PrimitiveType<'string'>;

    readonly controlType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly disclosureFiled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ownerName: ActionParam.PrimitiveType<'string'>;

    readonly ownershipPercentage: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a beneficial owner disclosure with the Registrar, enforcing the 30-working-day deadline from the July 2024 Beneficial Ownership Registration Regulation and validating the >
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileBeneficialOwnerDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileBeneficialOwnerDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a beneficial owner disclosure with the Registrar, enforcing the 30-working-day deadline from the July 2024 Beneficial Ownership Registration Regulation and validating the >
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} beneficialOwnerId
 * @param {ActionParam.PrimitiveType<"string">} controlType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [disclosureDeadline]
 * @param {ActionParam.PrimitiveType<"boolean">} [disclosureFiled]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ownerName
 * @param {ActionParam.PrimitiveType<"double">} ownershipPercentage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileBeneficialOwnerDisclosure extends ActionDefinition<fileBeneficialOwnerDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileBeneficialOwnerDisclosure';
    description: 'Records a beneficial owner disclosure with the Registrar, enforcing the 30-working-day deadline from the July 2024 Beneficial Ownership Registration Regulation and validating the >';
    displayName: 'File Beneficial Owner Disclosure';
    modifiedEntities: {
      BeneficialOwner: {
        created: true;
        modified: false;
      };
    };
    parameters: fileBeneficialOwnerDisclosure.ParamsDefinition;
    rid: 'ri.action.file-beneficial-owner-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-beneficial-owner-disclosure';

    signatures: fileBeneficialOwnerDisclosure.Signatures;
  };
  apiName: 'fileBeneficialOwnerDisclosure';
  type: 'action';
  unsanitizedApiName: 'file-beneficial-owner-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileBeneficialOwnerDisclosure: fileBeneficialOwnerDisclosure = {
  apiName: 'fileBeneficialOwnerDisclosure',
  type: 'action',
  unsanitizedApiName: 'file-beneficial-owner-disclosure',
  osdkMetadata: $osdkMetadata,
};
