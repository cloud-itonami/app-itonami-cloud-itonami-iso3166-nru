import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessProcurementEligibility {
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
    eligibilityId: {
      displayName: 'EligibilityId';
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
    isEligible: {
      displayName: 'IsEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAssessedAt: {
      displayName: 'LastAssessedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    score: {
      displayName: 'Score';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    status: {
      displayName: 'Status';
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
   * Run or re-run the compliance eligibility assessment for an operator against current Nauru procurement statutes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityId: ActionParam.PrimitiveType<'string'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAssessedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly score: ActionParam.PrimitiveType<'double'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run or re-run the compliance eligibility assessment for an operator against current Nauru procurement statutes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessProcurementEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessProcurementEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run or re-run the compliance eligibility assessment for an operator against current Nauru procurement statutes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eligibilityId
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAssessedAt
 * @param {ActionParam.PrimitiveType<"double">} score
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessProcurementEligibility extends ActionDefinition<assessProcurementEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessProcurementEligibility';
    description: 'Run or re-run the compliance eligibility assessment for an operator against current Nauru procurement statutes.';
    displayName: 'Assess Procurement Eligibility';
    modifiedEntities: {
      ProcurementEligibility: {
        created: true;
        modified: false;
      };
    };
    parameters: assessProcurementEligibility.ParamsDefinition;
    rid: 'ri.action.assess-procurement-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-procurement-eligibility';

    signatures: assessProcurementEligibility.Signatures;
  };
  apiName: 'assessProcurementEligibility';
  type: 'action';
  unsanitizedApiName: 'assess-procurement-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessProcurementEligibility: assessProcurementEligibility = {
  apiName: 'assessProcurementEligibility',
  type: 'action',
  unsanitizedApiName: 'assess-procurement-eligibility',
  osdkMetadata: $osdkMetadata,
};
