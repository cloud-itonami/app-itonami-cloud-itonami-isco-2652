import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitComposerWork {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creationPath: {
      displayName: 'CreationPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    notationFormat: {
      displayName: 'NotationFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequencerVersion: {
      displayName: 'SequencerVersion';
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
    workTitle: {
      displayName: 'WorkTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit a completed composition for catalog review and potential registration.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creationPath: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notationFormat: ActionParam.PrimitiveType<'string'>;

    readonly sequencerVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workTitle: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a completed composition for catalog review and potential registration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitComposerWork.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitComposerWork.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a completed composition for catalog review and potential registration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} creationPath
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} notationFormat
 * @param {ActionParam.PrimitiveType<"string">} [sequencerVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workTitle
 */
export interface submitComposerWork extends ActionDefinition<submitComposerWork.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitComposerWork';
    description: 'Submit a completed composition for catalog review and potential registration.';
    displayName: 'Submit Composer Work';
    modifiedEntities: {
      ComposerWork: {
        created: true;
        modified: false;
      };
    };
    parameters: submitComposerWork.ParamsDefinition;
    rid: 'ri.action.submit-composer-work';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-composer-work';

    signatures: submitComposerWork.Signatures;
  };
  apiName: 'submitComposerWork';
  type: 'action';
  unsanitizedApiName: 'submit-composer-work';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitComposerWork: submitComposerWork = {
  apiName: 'submitComposerWork',
  type: 'action',
  unsanitizedApiName: 'submit-composer-work',
  osdkMetadata: $osdkMetadata,
};
