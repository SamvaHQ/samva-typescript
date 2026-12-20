export const SamvaErrorMetadata = {
  AnalyticsQueryError: {
    categories: [],
    retryable: false,
  },
  BillingProviderError: {
    categories: ["transient"],
    retryable: true,
  },
  BrandAddressRequiredError: {
    categories: [],
    retryable: false,
  },
  CampaignFooterRequiredError: {
    categories: [],
    retryable: false,
  },
  ConflictError: {
    categories: ["conflict"],
    retryable: false,
  },
  CredentialsError: {
    categories: [],
    retryable: false,
    rules: {
      field: "retryable",
      cases: {
        true: {
          categories: ["transient"],
          retryable: true,
        },
        false: {
          categories: [],
          retryable: false,
        },
      },
    },
  },
  DeliveryUnavailableError: {
    categories: ["transient"],
    retryable: true,
  },
  EmailChannelError: {
    categories: [],
    retryable: false,
    rules: {
      field: "reason",
      cases: {
        transport: {
          categories: ["transient"],
          retryable: true,
        },
        rejected: {
          categories: ["validation"],
          retryable: false,
        },
        rate_limited: {
          categories: ["throttling", "transient"],
          retryable: true,
        },
        auth: {
          categories: ["auth"],
          retryable: false,
        },
      },
    },
  },
  ExternalServiceError: {
    categories: ["transient"],
    retryable: true,
  },
  FlagDisabledError: {
    categories: [],
    retryable: false,
  },
  ForbiddenError: {
    categories: ["auth"],
    retryable: false,
  },
  FromAddressRequiredError: {
    categories: ["validation"],
    retryable: false,
  },
  GatewayTimeoutError: {
    categories: ["transient"],
    retryable: true,
  },
  InternalError: {
    categories: ["transient"],
    retryable: true,
  },
  MailboxSendConflictError: {
    categories: [],
    retryable: false,
  },
  MailboxSendRefusedError: {
    categories: [],
    retryable: false,
  },
  MalformedRequestError: {
    categories: ["validation"],
    retryable: false,
  },
  OnboardingReviewRequiredError: {
    categories: ["validation"],
    retryable: false,
  },
  PaymentRequiredError: {
    categories: ["billing"],
    retryable: false,
  },
  PhoneNumberProvisioningError: {
    categories: [],
    retryable: false,
  },
  RateLimitedError: {
    categories: ["throttling", "transient"],
    retryable: true,
  },
  ResourceNotFoundError: {
    categories: ["notFound"],
    retryable: false,
  },
  SenderNotReadyError: {
    categories: ["transient"],
    retryable: true,
  },
  ServiceUnavailableError: {
    categories: ["transient"],
    retryable: true,
  },
  ShareLinkUnavailable: {
    categories: [],
    retryable: false,
  },
  SlugTaken: {
    categories: [],
    retryable: false,
  },
  TemplateInUseError: {
    categories: ["conflict"],
    retryable: false,
  },
  TemplateSourceError: {
    categories: ["validation"],
    retryable: false,
  },
  UnauthorizedError: {
    categories: ["auth"],
    retryable: false,
  },
  UnsubscribeConfirmationRequiredError: {
    categories: [],
    retryable: false,
  },
  ValidationError: {
    categories: ["validation"],
    retryable: false,
  },
  WhatsAppChannelError: {
    categories: [],
    retryable: false,
    rules: {
      field: "reason",
      cases: {
        transport: {
          categories: ["transient"],
          retryable: true,
        },
        rejected: {
          categories: ["validation"],
          retryable: false,
        },
        rate_limited: {
          categories: ["throttling", "transient"],
          retryable: true,
        },
        auth: {
          categories: ["auth"],
          retryable: false,
        },
        unsupported: {
          categories: [],
          retryable: false,
        },
      },
    },
  },
  WhatsAppFlowRefusedError: {
    categories: [],
    retryable: false,
  },
  WhatsAppServiceWindowClosedError: {
    categories: [],
    retryable: false,
  },
  WhatsAppSetupLinkUnavailableError: {
    categories: [],
    retryable: false,
  },
} as const;

const operationMetadata0 = {
  group: "Accounts",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata1 = {
  group: "Accounts",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata2 = {
  group: "Accounts",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata3 = {
  group: "Agents",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata4 = {
  group: "Agents",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata5 = {
  group: "Agents",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata6 = {
  group: "Agents",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata7 = {
  group: "Agents",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata8 = {
  group: "Agents",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata9 = {
  group: "Analytics",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata10 = {
  group: "Analytics",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata11 = {
  group: "API Keys",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata12 = {
  group: "API Keys",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata13 = {
  group: "API Keys",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata14 = {
  group: "API Keys",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata15 = {
  group: "Approval requests",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata16 = {
  group: "Approval requests",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata17 = {
  group: "Attachments",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata18 = {
  group: "Attachments",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata19 = {
  group: "Brands",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata20 = {
  group: "Brands",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata21 = {
  group: "Brands",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata22 = {
  group: "Brands",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata23 = {
  group: "Calls",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata24 = {
  group: "Calls",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata25 = {
  group: "Calls",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata26 = {
  group: "Calls",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata27 = {
  group: "Campaigns",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata28 = {
  group: "Campaigns",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata29 = {
  group: "Campaigns",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata30 = {
  group: "Campaigns",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata31 = {
  group: "Campaigns",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata32 = {
  group: "Contact Groups",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata33 = {
  group: "Contact Groups",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata34 = {
  group: "Contact Groups",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata35 = {
  group: "Contact Groups",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata36 = {
  group: "Contact Groups",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata37 = {
  group: "Contacts",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata38 = {
  group: "Contacts",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata39 = {
  group: "Contacts",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata40 = {
  group: "Contacts",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata41 = {
  group: "Contacts",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata42 = {
  group: "Contact events",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata43 = {
  group: "Contacts",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata44 = {
  group: "Contacts",
  method: "POST",
  idempotent: true,
  idempotentWhen: { field: "mode", equals: "new" },
  paginated: false,
} as const;

const operationMetadata45 = {
  group: "Conversations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata46 = {
  group: "Conversations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata47 = {
  group: "Conversations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata48 = {
  group: "Conversations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata49 = {
  group: "Conversations",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata50 = {
  group: "Custom Fields",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata51 = {
  group: "Custom Fields",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata52 = {
  group: "Custom Fields",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata53 = {
  group: "Custom Fields",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata54 = {
  group: "Email",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata55 = {
  group: "Email",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata56 = {
  group: "Email",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata57 = {
  group: "Email",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata58 = {
  group: "Email",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata59 = {
  group: "Email",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata60 = {
  group: "Events",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata61 = {
  group: "Feedback",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata62 = {
  group: "Integrations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata63 = {
  group: "Integrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata64 = {
  group: "Integrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata65 = {
  group: "Integrations",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata66 = {
  group: "Integrations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata67 = {
  group: "Integrations catalog",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata68 = {
  group: "Integrations catalog",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata69 = {
  group: "Integrations catalog",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata70 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata71 = {
  group: "Journeys",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata72 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata73 = {
  group: "Journeys",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata74 = {
  group: "Journeys",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata75 = {
  group: "Journeys",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata76 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata77 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata78 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata79 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata80 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata81 = {
  group: "Mailboxes",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata82 = {
  group: "Mailboxes",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata83 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata84 = {
  group: "Mailboxes",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata85 = {
  group: "Media",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata86 = {
  group: "Media",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata87 = {
  group: "Media",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata88 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata89 = {
  group: "Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata90 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata91 = {
  group: "Messages",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata92 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata93 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata94 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata95 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata96 = {
  group: "Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata97 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata98 = {
  group: "Namespaces",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata99 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata100 = {
  group: "Namespaces",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata101 = {
  group: "Namespaces",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata102 = {
  group: "Newsletters",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata103 = {
  group: "Newsletters",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata104 = {
  group: "Newsletters",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata105 = {
  group: "Newsletters",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata106 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata107 = {
  group: "Newsletter domains",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata108 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata109 = {
  group: "Newsletter domains",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata110 = {
  group: "Newsletter issues",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata111 = {
  group: "Newsletter issues",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata112 = {
  group: "Newsletter issues",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata113 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata114 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata115 = {
  group: "Operations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata116 = {
  group: "Organizations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata117 = {
  group: "Organizations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata118 = {
  group: "Organizations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata119 = {
  group: "Organizations",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata120 = {
  group: "Phone numbers",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata121 = {
  group: "Phone numbers",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata122 = {
  group: "Phone numbers",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata123 = {
  group: "Phone numbers",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata124 = {
  group: "Policies",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata125 = {
  group: "Policies",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata126 = {
  group: "Policies",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata127 = {
  group: "Subscriptions",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata128 = {
  group: "Template share links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata129 = {
  group: "Template share links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata130 = {
  group: "Template share links",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata131 = {
  group: "Template share links",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata132 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata133 = {
  group: "Templates",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata134 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata135 = {
  group: "Templates",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata136 = {
  group: "Templates",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata137 = {
  group: "Templates",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata138 = {
  group: "Template registrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata139 = {
  group: "Template registrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata140 = {
  group: "Templates",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata141 = {
  group: "Templates",
  method: "PUT",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata142 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata143 = {
  group: "Topics",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata144 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata145 = {
  group: "Topics",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata146 = {
  group: "Topics",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata147 = {
  group: "Topic forms",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata148 = {
  group: "Topic forms",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata149 = {
  group: "Topic forms",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata150 = {
  group: "Topic forms",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata151 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata152 = {
  group: "Webhooks",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata153 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata154 = {
  group: "Webhooks",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata155 = {
  group: "Webhooks",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata156 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata157 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata158 = {
  group: "WhatsApp flows",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata159 = {
  group: "WhatsApp flows",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata160 = {
  group: "WhatsApp flows",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata161 = {
  group: "WhatsApp",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata162 = {
  group: "WhatsApp",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata163 = {
  group: "WhatsApp",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata164 = {
  group: "WhatsApp",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata165 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata166 = {
  group: "WhatsApp setup links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata167 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata168 = {
  group: "Whoami",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

export const SamvaOperations = {
  accountsList: operationMetadata0,
  accountsGet: operationMetadata0,
  accountsRemove: operationMetadata1,
  accountsCheck: operationMetadata2,
  accountsConnect: operationMetadata2,
  accountsListContactConnections: operationMetadata0,
  agentsList: operationMetadata3,
  agentsCreate: operationMetadata4,
  agentsGet: operationMetadata5,
  agentsRemove: operationMetadata6,
  agentsUpdate: operationMetadata7,
  agentsContinueOnStandard: operationMetadata4,
  agentsReplaceDraft: operationMetadata8,
  agentsPublish: operationMetadata4,
  agentsRerunTests: operationMetadata4,
  agentsListVersions: operationMetadata3,
  agentsPublishVersion: operationMetadata4,
  agentsGetVersion: operationMetadata5,
  agentsListModels: operationMetadata5,
  analyticsGetChannelStats: operationMetadata9,
  analyticsGetDeliveryMetrics: operationMetadata9,
  analyticsExportData: operationMetadata10,
  analyticsGetHourlyDistribution: operationMetadata9,
  analyticsGetStats: operationMetadata9,
  analyticsGetTopContacts: operationMetadata9,
  apiKeysList: operationMetadata11,
  apiKeysCreate: operationMetadata12,
  apiKeysGet: operationMetadata13,
  apiKeysUpdate: operationMetadata14,
  apiKeysGetActivity: operationMetadata11,
  apiKeysRevoke: operationMetadata12,
  apiKeysRotate: operationMetadata12,
  apiKeysGetStats: operationMetadata13,
  approvalRequestsCreate: operationMetadata15,
  approvalRequestsGet: operationMetadata16,
  approvalRequestsApprove: operationMetadata15,
  approvalRequestsReject: operationMetadata15,
  approvalRequestsApproveAll: operationMetadata15,
  approvalRequestsPropose: operationMetadata15,
  attachmentsList: operationMetadata17,
  attachmentsGetById: operationMetadata17,
  attachmentsRemove: operationMetadata18,
  attachmentsDownloadUrl: operationMetadata17,
  brandsList: operationMetadata19,
  brandsCreate: operationMetadata20,
  brandsGet: operationMetadata19,
  brandsRemove: operationMetadata21,
  brandsUpdate: operationMetadata22,
  brandsSetDefault: operationMetadata20,
  callsList: operationMetadata23,
  callsPlace: operationMetadata24,
  callsGet: operationMetadata25,
  callsCancel: operationMetadata26,
  callsGetRecording: operationMetadata25,
  campaignsList: operationMetadata27,
  campaignsCreate: operationMetadata28,
  campaignsGet: operationMetadata29,
  campaignsUpdate: operationMetadata30,
  campaignsArchive: operationMetadata28,
  campaignsListRuns: operationMetadata27,
  campaignsScheduleRun: operationMetadata31,
  campaignsGetRun: operationMetadata29,
  campaignsCancelRun: operationMetadata28,
  campaignsPauseRun: operationMetadata28,
  campaignsListRecipients: operationMetadata27,
  campaignsGetRunReport: operationMetadata29,
  campaignsResumeRun: operationMetadata28,
  campaignsPreview: operationMetadata28,
  campaignsSendTest: operationMetadata28,
  contactGroupsList: operationMetadata32,
  contactGroupsCreate: operationMetadata33,
  contactGroupsGetById: operationMetadata34,
  contactGroupsRemove: operationMetadata35,
  contactGroupsUpdate: operationMetadata36,
  contactGroupsEvaluateDynamic: operationMetadata33,
  contactGroupsGetMembers: operationMetadata32,
  contactGroupsAddMembers: operationMetadata33,
  contactGroupsRemoveMembers: operationMetadata35,
  contactGroupsPreview: operationMetadata33,
  contactsList: operationMetadata37,
  contactsCreate: operationMetadata38,
  contactsGet: operationMetadata39,
  contactsRemove: operationMetadata40,
  contactsUpdate: operationMetadata41,
  contactsGetActivityTimeline: operationMetadata37,
  contactsGetEngagement: operationMetadata39,
  contactEventsListEvents: operationMetadata42,
  contactsGetGroupMemberships: operationMetadata37,
  contactsAddIdentity: operationMetadata38,
  contactsRemoveIdentity: operationMetadata40,
  contactsSetConsent: operationMetadata43,
  contactsMerge: operationMetadata38,
  contactsMergeByConnection: operationMetadata38,
  contactsAddTags: operationMetadata38,
  contactsRemoveTags: operationMetadata40,
  contactsBulkDelete: operationMetadata38,
  contactsBulkUpdateStatus: operationMetadata38,
  contactsBulkUpdateTags: operationMetadata38,
  contactsExport: operationMetadata38,
  contactsFind: operationMetadata38,
  contactsFindOrCreate: operationMetadata38,
  contactsStartImport: operationMetadata44,
  contactsGetImportJob: operationMetadata39,
  contactsPlanImport: operationMetadata38,
  conversationsList: operationMetadata45,
  conversationsCreate: operationMetadata46,
  conversationsGetById: operationMetadata47,
  conversationsUpdate: operationMetadata48,
  conversationsAddCategories: operationMetadata46,
  conversationsRemoveCategories: operationMetadata49,
  conversationsAddChannels: operationMetadata46,
  conversationsRemoveChannels: operationMetadata49,
  conversationsAddContacts: operationMetadata46,
  conversationsRemoveContacts: operationMetadata49,
  conversationsListMessages: operationMetadata45,
  conversationsAddTags: operationMetadata46,
  conversationsRemoveTags: operationMetadata49,
  customFieldsList: operationMetadata50,
  customFieldsCreate: operationMetadata51,
  customFieldsRemove: operationMetadata52,
  customFieldsUpdate: operationMetadata53,
  emailListBlocks: operationMetadata54,
  emailAddBlock: operationMetadata55,
  emailRemoveBlock: operationMetadata56,
  emailUpdateBlock: operationMetadata57,
  emailCheckBlocked: operationMetadata55,
  emailGetBlockLogs: operationMetadata54,
  emailGetCatchAllConfig: operationMetadata58,
  emailUpdateCatchAllConfig: operationMetadata57,
  emailGetCatchAllStats: operationMetadata58,
  emailListDomains: operationMetadata54,
  emailAddDomain: operationMetadata55,
  emailGetDomainById: operationMetadata58,
  emailRemoveDomain: operationMetadata56,
  emailUpdateDomainConfig: operationMetadata57,
  emailGetCustomTracking: operationMetadata58,
  emailEnableCustomTracking: operationMetadata55,
  emailDisableCustomTracking: operationMetadata56,
  emailGetCustomTrackingDomainConnect: operationMetadata58,
  emailBuildCustomTrackingDomainConnectApplyUrl: operationMetadata55,
  emailCompleteCustomTrackingDomainConnect: operationMetadata55,
  emailRecheckCustomTracking: operationMetadata55,
  emailSetDefaultDomain: operationMetadata55,
  emailGetDeliverabilityInsights: operationMetadata58,
  emailDisableCatchAll: operationMetadata55,
  emailGetDomainConnect: operationMetadata58,
  emailBuildDomainConnectApplyUrl: operationMetadata55,
  emailCompleteDomainConnect: operationMetadata55,
  emailEnableCatchAll: operationMetadata55,
  emailEnableReceiving: operationMetadata55,
  emailGetReceivingStatus: operationMetadata58,
  emailDetectRegistrar: operationMetadata55,
  emailRotateDomainDkim: operationMetadata59,
  emailGetDomainVerification: operationMetadata58,
  emailAdvanceDomainVerification: operationMetadata55,
  emailGetDomainWarming: operationMetadata58,
  emailCreateDomainWarmingPlan: operationMetadata55,
  emailCancelDomainWarmingBatch: operationMetadata56,
  emailCompleteDomainWarming: operationMetadata55,
  emailPauseDomainWarming: operationMetadata55,
  emailUpdateDomainWarmingPolicy: operationMetadata57,
  emailResumeDomainWarming: operationMetadata55,
  emailListForwardingRules: operationMetadata58,
  emailCreateForwardingRule: operationMetadata55,
  emailDeleteForwardingRule: operationMetadata56,
  emailUpdateForwardingRule: operationMetadata57,
  emailGetForwardingLog: operationMetadata54,
  emailGetOnboardingReview: operationMetadata58,
  emailReapplyOnboardingReview: operationMetadata55,
  emailRespondToOnboardingInformationRequest: operationMetadata55,
  emailListSenders: operationMetadata54,
  emailAddSender: operationMetadata59,
  emailGetSender: operationMetadata58,
  emailRemoveSender: operationMetadata56,
  emailUpdateSender: operationMetadata57,
  emailSetDefaultSender: operationMetadata55,
  emailCheckSenderVerification: operationMetadata58,
  emailGetStats: operationMetadata58,
  emailListSuppressions: operationMetadata54,
  emailRemoveSuppression: operationMetadata56,
  emailCountSuppressions: operationMetadata58,
  emailGetTrackingDefaults: operationMetadata58,
  emailUpdateTrackingDefaults: operationMetadata57,
  emailGetRecipientTrackingPreference: operationMetadata58,
  emailUpdateRecipientTrackingPreference: operationMetadata57,
  eventsCreate: operationMetadata60,
  eventsBatch: operationMetadata60,
  feedbackSend: operationMetadata61,
  integrationsList: operationMetadata62,
  integrationsInstall: operationMetadata63,
  integrationsGet: operationMetadata64,
  integrationsRemove: operationMetadata65,
  integrationsUpdate: operationMetadata66,
  integrationsListCalendars: operationMetadata64,
  integrationsListTools: operationMetadata62,
  integrationsReadTool: operationMetadata64,
  integrationCatalogList: operationMetadata67,
  integrationCatalogPrepare: operationMetadata68,
  integrationCatalogSearch: operationMetadata69,
  journeysList: operationMetadata70,
  journeysCreate: operationMetadata71,
  journeysGet: operationMetadata72,
  journeysRemove: operationMetadata73,
  journeysUpdate: operationMetadata74,
  journeysArchive: operationMetadata71,
  journeysReplaceDraft: operationMetadata75,
  journeysPause: operationMetadata71,
  journeysPublish: operationMetadata71,
  journeysResume: operationMetadata71,
  journeysListRuns: operationMetadata70,
  journeysGetRun: operationMetadata72,
  journeysStats: operationMetadata72,
  journeysGetVersion: operationMetadata72,
  logsList: operationMetadata76,
  logsGet: operationMetadata77,
  mailboxesList: operationMetadata78,
  mailboxesCreate: operationMetadata79,
  mailboxesGet: operationMetadata80,
  mailboxesRemove: operationMetadata81,
  mailboxesUpdate: operationMetadata82,
  mailboxesListActions: operationMetadata78,
  mailboxesGetAction: operationMetadata80,
  mailboxesApproveAction: operationMetadata83,
  mailboxesCancelAction: operationMetadata83,
  mailboxesDenyAction: operationMetadata83,
  mailboxesRetryAction: operationMetadata83,
  mailboxesListAddresses: operationMetadata80,
  mailboxesGetAgentActivity: operationMetadata80,
  mailboxesListAutomatedSends: operationMetadata78,
  mailboxesGetAutomatedSend: operationMetadata80,
  mailboxesListDrafts: operationMetadata78,
  mailboxesCreateDraft: operationMetadata83,
  mailboxesGetDraft: operationMetadata80,
  mailboxesDeleteDraft: operationMetadata81,
  mailboxesUpdateDraft: operationMetadata82,
  mailboxesScheduleDraft: operationMetadata83,
  mailboxesSendDraft: operationMetadata79,
  mailboxesChangeDraftSender: operationMetadata83,
  mailboxesCreateEndpoint: operationMetadata83,
  mailboxesRemoveEndpoint: operationMetadata81,
  mailboxesUpdateEndpoint: operationMetadata82,
  mailboxesListEvents: operationMetadata78,
  mailboxesListFolders: operationMetadata80,
  mailboxesListGrants: operationMetadata78,
  mailboxesCreateGrant: operationMetadata83,
  mailboxesRevokeGrant: operationMetadata81,
  mailboxesUpdateGrant: operationMetadata82,
  mailboxesListImports: operationMetadata80,
  mailboxesGetImport: operationMetadata80,
  mailboxesDiscardImport: operationMetadata81,
  mailboxesStartImport: operationMetadata83,
  mailboxesDiscardImportUpload: operationMetadata81,
  mailboxesCompleteImportUpload: operationMetadata83,
  mailboxesSignImportUploadParts: operationMetadata83,
  mailboxesCreateImportUpload: operationMetadata83,
  mailboxesListInvites: operationMetadata80,
  mailboxesListLabels: operationMetadata80,
  mailboxesCreateLabel: operationMetadata83,
  mailboxesDeleteLabel: operationMetadata81,
  mailboxesUpdateLabel: operationMetadata82,
  mailboxesSendMessage: operationMetadata79,
  mailboxesGetMessage: operationMetadata80,
  mailboxesGetMessageAttachment: operationMetadata80,
  mailboxesCopyMessageAttachment: operationMetadata83,
  mailboxesForward: operationMetadata79,
  mailboxesGetMessageRaw: operationMetadata80,
  mailboxesReply: operationMetadata79,
  mailboxesReplyAll: operationMetadata79,
  mailboxesRsvp: operationMetadata79,
  mailboxesPause: operationMetadata83,
  mailboxesResume: operationMetadata83,
  mailboxesListScheduledSends: operationMetadata78,
  mailboxesUnscheduleSend: operationMetadata81,
  mailboxesRescheduleSend: operationMetadata82,
  mailboxesSendScheduledNow: operationMetadata83,
  mailboxesEmptySpam: operationMetadata83,
  mailboxesListSpamHeld: operationMetadata78,
  mailboxesDiscardSpamHeld: operationMetadata83,
  mailboxesListThreads: operationMetadata78,
  mailboxesGetThread: operationMetadata80,
  mailboxesDeleteThread: operationMetadata81,
  mailboxesUpdateThread: operationMetadata82,
  mailboxesGetThreadContent: operationMetadata78,
  mailboxesListThreadFilterApplications: operationMetadata80,
  mailboxesAddThreadLabels: operationMetadata83,
  mailboxesRemoveThreadLabels: operationMetadata81,
  mailboxesListThreadMessages: operationMetadata78,
  mailboxesListThreadNotes: operationMetadata78,
  mailboxesCreateNote: operationMetadata83,
  mailboxesDeleteNote: operationMetadata81,
  mailboxesUpdateNote: operationMetadata82,
  mailboxesGetThreadReader: operationMetadata80,
  mailboxesUnsubscribeThread: operationMetadata83,
  mailboxesEmptyTrash: operationMetadata83,
  mailboxesListOrganizationDrafts: operationMetadata78,
  mailboxesListFilters: operationMetadata80,
  mailboxesCreateFilter: operationMetadata83,
  mailboxesUpdateFilter: operationMetadata84,
  mailboxesDeleteFilter: operationMetadata81,
  mailboxesApplyFilter: operationMetadata83,
  mailboxesListFilterCatches: operationMetadata80,
  mailboxesCorrectFilterApplication: operationMetadata83,
  mailboxesUndoFilterCorrection: operationMetadata83,
  mailboxesPreviewSavedFilter: operationMetadata83,
  mailboxesTurnOnFilter: operationMetadata83,
  mailboxesListBundles: operationMetadata80,
  mailboxesOpenBundle: operationMetadata83,
  mailboxesDraftFilter: operationMetadata83,
  mailboxesImportGmailFilters: operationMetadata83,
  mailboxesPreviewGmailFilterImport: operationMetadata83,
  mailboxesListFilterHealth: operationMetadata80,
  mailboxesReorderFilters: operationMetadata84,
  mailboxesPreviewFilter: operationMetadata83,
  mailboxesGetFilterRun: operationMetadata80,
  mailboxesUndoFilterRun: operationMetadata83,
  mailboxesListFilterSuggestions: operationMetadata80,
  mailboxesProposeFilter: operationMetadata83,
  mailboxesAcceptFilterSuggestion: operationMetadata83,
  mailboxesDismissFilterSuggestion: operationMetadata83,
  mailboxesGetNeedsYou: operationMetadata78,
  mailboxesListSplits: operationMetadata80,
  mailboxesCreateSplit: operationMetadata83,
  mailboxesUpdateSplit: operationMetadata84,
  mailboxesDeleteSplit: operationMetadata81,
  mailboxesCountSplits: operationMetadata80,
  mailboxesListOrganizationThreads: operationMetadata78,
  mediaCreate: operationMetadata85,
  mediaGetById: operationMetadata86,
  mediaRemove: operationMetadata87,
  mediaComplete: operationMetadata85,
  mediaDownloadUrl: operationMetadata86,
  messagesList: operationMetadata88,
  messagesSend: operationMetadata89,
  messagesGet: operationMetadata90,
  messagesRemove: operationMetadata91,
  messagesGetContent: operationMetadata90,
  messagesListDeliveries: operationMetadata90,
  messagesGetEmail: operationMetadata90,
  messagesGetEvents: operationMetadata88,
  messagesGetStatus: operationMetadata90,
  scheduledMessagesList: operationMetadata92,
  scheduledMessagesCreate: operationMetadata93,
  scheduledMessagesGet: operationMetadata94,
  scheduledMessagesCancel: operationMetadata95,
  scheduledMessagesResume: operationMetadata95,
  messagesValidateEmail: operationMetadata96,
  namespacesList: operationMetadata97,
  namespacesCreate: operationMetadata98,
  namespacesGet: operationMetadata99,
  namespacesRemove: operationMetadata100,
  namespacesUpdate: operationMetadata101,
  namespacesListPortalLinks: operationMetadata97,
  namespacesCreatePortalLink: operationMetadata98,
  namespacesRevokePortalLink: operationMetadata100,
  namespacesAssignResource: operationMetadata98,
  namespacesRemoveResource: operationMetadata100,
  namespacesGetUsage: operationMetadata99,
  newslettersList: operationMetadata102,
  newslettersCreate: operationMetadata103,
  newslettersGet: operationMetadata102,
  newslettersRemove: operationMetadata104,
  newslettersUpdate: operationMetadata105,
  newsletterDomainsList: operationMetadata106,
  newsletterDomainsAdd: operationMetadata107,
  newsletterDomainsGet: operationMetadata108,
  newsletterDomainsRemove: operationMetadata109,
  newsletterIssuesList: operationMetadata110,
  newsletterIssuesCreate: operationMetadata111,
  newsletterIssuesUpdate: operationMetadata112,
  newsletterIssuesCheck: operationMetadata111,
  newsletterIssuesGet: operationMetadata110,
  newsletterIssuesHead: operationMetadata110,
  newsletterIssuesHistory: operationMetadata110,
  newsletterIssuesRemove: operationMetadata111,
  newsletterIssuesRender: operationMetadata111,
  newsletterIssuesSave: operationMetadata111,
  newsletterIssuesOpen: operationMetadata110,
  operationsList: operationMetadata113,
  operationsGet: operationMetadata114,
  operationsRetry: operationMetadata115,
  organizationsCreate: operationMetadata116,
  organizationsGet: operationMetadata117,
  organizationsUpdate: operationMetadata118,
  organizationsCreateAvatarUpload: operationMetadata116,
  organizationsGetProfile: operationMetadata117,
  organizationsDelete: operationMetadata119,
  organizationsAssignPersonalMailbox: operationMetadata116,
  organizationsInviteMember: operationMetadata116,
  organizationsGetPersonalMailboxAddressOptions: operationMetadata117,
  organizationsListPersonalMailboxAssignments: operationMetadata117,
  organizationsGetTrustTier: operationMetadata117,
  organizationsGetUsage: operationMetadata117,
  phoneNumbersListPhoneNumbers: operationMetadata120,
  phoneNumbersPurchaseNumber: operationMetadata121,
  phoneNumbersGetPhoneNumber: operationMetadata120,
  phoneNumbersReleasePhoneNumber: operationMetadata122,
  phoneNumbersSetPhoneNumberVoice: operationMetadata123,
  phoneNumbersSearchAvailableNumbers: operationMetadata120,
  policiesGetPolicy: operationMetadata124,
  policiesSetPolicy: operationMetadata125,
  policiesDeletePolicy: operationMetadata126,
  subscriptionsSubscribe: operationMetadata127,
  templateShareLinksGet: operationMetadata128,
  templateShareLinksCreate: operationMetadata129,
  templateShareLinksDelete: operationMetadata130,
  templateShareLinksRename: operationMetadata131,
  templateShareLinksUpdate: operationMetadata129,
  templatesList: operationMetadata132,
  templatesCreate: operationMetadata133,
  templatesGetById: operationMetadata134,
  templatesDelete: operationMetadata135,
  templatesUpdate: operationMetadata136,
  templatesListInputContracts: operationMetadata132,
  templatesGetInputContract: operationMetadata134,
  templatesPublish: operationMetadata133,
  templatesGetPublication: operationMetadata134,
  templatesRenderPublication: operationMetadata137,
  templateRegistrationsList: operationMetadata138,
  templateRegistrationsSubmit: operationMetadata139,
  templateRegistrationsGet: operationMetadata138,
  templatesGetGitRepository: operationMetadata134,
  templatesIssueGitCredential: operationMetadata137,
  templatesOpenWorkspace: operationMetadata137,
  templatesPatchWorkspace: operationMetadata140,
  templatesPutWorkspaceAsset: operationMetadata141,
  templatesCheckWorkspace: operationMetadata137,
  templatesResolveWorkspaceConflict: operationMetadata133,
  templatesDiffWorkspace: operationMetadata137,
  templatesRenderWorkspaceFixture: operationMetadata137,
  templatesWorkspaceHistory: operationMetadata134,
  templatesAttachWorkspaceResource: operationMetadata133,
  templatesRemoveWorkspaceResource: operationMetadata133,
  templatesRestoreWorkspace: operationMetadata133,
  templatesSaveWorkspace: operationMetadata133,
  templatesListFamilies: operationMetadata132,
  templatesCreateFamily: operationMetadata137,
  templatesGetFamily: operationMetadata134,
  templatesDeleteFamily: operationMetadata135,
  templatesRenameFamily: operationMetadata136,
  templatesAttachFamilyMember: operationMetadata137,
  templatesDetachFamilyMember: operationMetadata135,
  templatesCreateFamilyFromTemplate: operationMetadata137,
  templatesCreateFromBrief: operationMetadata133,
  templatesCreateFromWebsite: operationMetadata133,
  templatesDeleteProject: operationMetadata135,
  templatesAddEntry: operationMetadata137,
  templatesSuggestStarters: operationMetadata137,
  topicsList: operationMetadata142,
  topicsCreate: operationMetadata143,
  topicsGet: operationMetadata144,
  topicsRemove: operationMetadata145,
  topicsUpdate: operationMetadata146,
  topicsSetDefault: operationMetadata143,
  topicFormsList: operationMetadata147,
  topicFormsCreate: operationMetadata148,
  topicFormsGet: operationMetadata147,
  topicFormsRemove: operationMetadata149,
  topicFormsUpdate: operationMetadata150,
  topicsListSubscriptions: operationMetadata142,
  topicsSetSubscriptions: operationMetadata143,
  topicsCheckSubscription: operationMetadata144,
  webhooksList: operationMetadata151,
  webhooksCreate: operationMetadata152,
  webhooksGet: operationMetadata153,
  webhooksRemove: operationMetadata154,
  webhooksUpdate: operationMetadata155,
  webhooksRetryDelivery: operationMetadata152,
  webhooksGetLogs: operationMetadata151,
  webhooksRegenerateSecret: operationMetadata152,
  webhooksGetSecret: operationMetadata153,
  webhooksGetStats: operationMetadata153,
  webhooksTest: operationMetadata152,
  whatsappListAccounts: operationMetadata156,
  whatsappGetAccount: operationMetadata157,
  whatsappFlowsList: operationMetadata158,
  whatsappFlowsCreate: operationMetadata159,
  whatsappFlowsGet: operationMetadata158,
  whatsappFlowsSetEndpoint: operationMetadata160,
  whatsappFlowsRotateEndpointSecret: operationMetadata159,
  whatsappFlowsListRegistrations: operationMetadata158,
  whatsappFlowsRegister: operationMetadata159,
  whatsappFlowsListVersions: operationMetadata158,
  whatsappFlowsRecordVersion: operationMetadata159,
  whatsappFlowsRotateEncryptionKey: operationMetadata159,
  whatsappGetMarketingLimit: operationMetadata157,
  whatsappUpdateMarketingLimit: operationMetadata161,
  whatsappGetMediaDownloadUrl: operationMetadata157,
  whatsappListNumbers: operationMetadata156,
  whatsappGetNumber: operationMetadata157,
  whatsappDisconnectNumber: operationMetadata162,
  whatsappUpdateNumber: operationMetadata163,
  whatsappReleaseNumber: operationMetadata164,
  whatsappSetDefaultNumber: operationMetadata164,
  whatsappSyncNumberStatus: operationMetadata164,
  whatsappGetServiceWindowBilling: operationMetadata157,
  whatsappGetServiceWindowStatus: operationMetadata157,
  whatsappSetupLinksList: operationMetadata165,
  whatsappSetupLinksCreate: operationMetadata166,
  whatsappSetupLinksGet: operationMetadata167,
  whatsappSetupLinksRevoke: operationMetadata166,
  whatsappCreateSignupSession: operationMetadata164,
  whatsappGetSignupSessionStatus: operationMetadata157,
  whatsappCompleteSignupSession: operationMetadata164,
  whatsappGetStats: operationMetadata157,
  whatsappGetTemplateStats: operationMetadata157,
  whoamiGet: operationMetadata168,
} as const;
