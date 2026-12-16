import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAccommodationProperty {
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
    fireSafetyCertified: {
      displayName: 'FireSafetyCertified';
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseExpiryDate: {
      displayName: 'LicenseExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxOccupancy: {
      displayName: 'MaxOccupancy';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    propertyName: {
      displayName: 'PropertyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    propertyType: {
      displayName: 'PropertyType';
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
   * Registers a new hostel, guesthouse, camping cabin, or dormitory property into the ontology with license and fire-safety metadata.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fireSafetyCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly licenseExpiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxOccupancy?: ActionParam.PrimitiveType<'integer'> | null;

    readonly propertyName: ActionParam.PrimitiveType<'string'>;

    readonly propertyType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new hostel, guesthouse, camping cabin, or dormitory property into the ontology with license and fire-safety metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAccommodationProperty.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAccommodationProperty.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new hostel, guesthouse, camping cabin, or dormitory property into the ontology with license and fire-safety metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [fireSafetyCertified]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [licenseExpiryDate]
 * @param {ActionParam.PrimitiveType<"integer">} [maxOccupancy]
 * @param {ActionParam.PrimitiveType<"string">} propertyName
 * @param {ActionParam.PrimitiveType<"string">} propertyType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAccommodationProperty extends ActionDefinition<registerAccommodationProperty.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAccommodationProperty';
    description: 'Registers a new hostel, guesthouse, camping cabin, or dormitory property into the ontology with license and fire-safety metadata.';
    displayName: 'Register Accommodation Property';
    modifiedEntities: {
      AccommodationProperty: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAccommodationProperty.ParamsDefinition;
    rid: 'ri.action.register-accommodation-property';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-accommodation-property';

    signatures: registerAccommodationProperty.Signatures;
  };
  apiName: 'registerAccommodationProperty';
  type: 'action';
  unsanitizedApiName: 'register-accommodation-property';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAccommodationProperty: registerAccommodationProperty = {
  apiName: 'registerAccommodationProperty',
  type: 'action',
  unsanitizedApiName: 'register-accommodation-property',
  osdkMetadata: $osdkMetadata,
};
