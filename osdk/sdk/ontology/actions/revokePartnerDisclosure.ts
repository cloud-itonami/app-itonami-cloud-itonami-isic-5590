import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokePartnerDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    apiEndpoint: {
      displayName: 'ApiEndpoint';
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
    disclosureEntitlement: {
      displayName: 'DisclosureEntitlement';
      multiplicity: false;
      nullable: false;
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
    partnerName: {
      displayName: 'PartnerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partnerTier: {
      displayName: 'PartnerTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Removes a booking partner's entitlement to receive governed occupancy reports.
   */
  export interface Params {
    readonly apiEndpoint?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureEntitlement: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly partnerName: ActionParam.PrimitiveType<'string'>;

    readonly partnerTier: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Removes a booking partner's entitlement to receive governed occupancy reports.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokePartnerDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokePartnerDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Removes a booking partner's entitlement to receive governed occupancy reports.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [apiEndpoint]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} disclosureEntitlement
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} partnerName
 * @param {ActionParam.PrimitiveType<"string">} partnerTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokePartnerDisclosure extends ActionDefinition<revokePartnerDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokePartnerDisclosure';
    description: "Removes a booking partner's entitlement to receive governed occupancy reports.";
    displayName: 'Revoke Partner Disclosure Entitlement';
    modifiedEntities: {
      BookingPartner: {
        created: true;
        modified: false;
      };
    };
    parameters: revokePartnerDisclosure.ParamsDefinition;
    rid: 'ri.action.revoke-partner-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-partner-disclosure';

    signatures: revokePartnerDisclosure.Signatures;
  };
  apiName: 'revokePartnerDisclosure';
  type: 'action';
  unsanitizedApiName: 'revoke-partner-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokePartnerDisclosure: revokePartnerDisclosure = {
  apiName: 'revokePartnerDisclosure',
  type: 'action',
  unsanitizedApiName: 'revoke-partner-disclosure',
  osdkMetadata: $osdkMetadata,
};
