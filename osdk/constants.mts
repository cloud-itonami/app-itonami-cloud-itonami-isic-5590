export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5590" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-559-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.otheraccommodationbooking" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5590" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 5590 Other Accommodation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for hostel, guesthouse, camping cabin and dormitory property registration, booking coordination, capacity enforcement, and occupancy reporting under ISIC Rev.4 5590." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/other-accommodation-booking-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AccommodationProperty": "entityId",
  "BookingRequest": "entityId",
  "OccupancyRecord": "entityId",
  "BookingPartner": "entityId",
  "GovernorCheck": "entityId",
  "OccupancyReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-accommodation-property": {
    "objectType": "AccommodationProperty",
    "primaryKey": "entityId"
  },
  "submit-booking-request": {
    "objectType": "BookingRequest",
    "primaryKey": "entityId"
  },
  "confirm-booking-with-governor": {
    "objectType": "BookingRequest",
    "primaryKey": "entityId"
  },
  "generate-occupancy-report": {
    "objectType": "OccupancyReport",
    "primaryKey": "entityId"
  },
  "revoke-partner-disclosure": {
    "objectType": "BookingPartner",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
