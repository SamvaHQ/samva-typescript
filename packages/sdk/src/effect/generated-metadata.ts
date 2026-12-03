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
  group: "Campaigns",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata24 = {
  group: "Campaigns",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata25 = {
  group: "Campaigns",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata26 = {
  group: "Campaigns",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata27 = {
  group: "Campaigns",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata28 = {
  group: "Contact Groups",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata29 = {
  group: "Contact Groups",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata30 = {
  group: "Contact Groups",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata31 = {
  group: "Contact Groups",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata32 = {
  group: "Contact Groups",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata33 = {
  group: "Contacts",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata34 = {
  group: "Contacts",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata35 = {
  group: "Contacts",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata36 = {
  group: "Contacts",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata37 = {
  group: "Contacts",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata38 = {
  group: "Contact events",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata39 = {
  group: "Contacts",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata40 = {
  group: "Contacts",
  method: "POST",
  idempotent: true,
  idempotentWhen: { field: "mode", equals: "new" },
  paginated: false,
} as const;

const operationMetadata41 = {
  group: "Conversations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata42 = {
  group: "Conversations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata43 = {
  group: "Conversations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata44 = {
  group: "Conversations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata45 = {
  group: "Conversations",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata46 = {
  group: "Custom Fields",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata47 = {
  group: "Custom Fields",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata48 = {
  group: "Custom Fields",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata49 = {
  group: "Custom Fields",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata50 = {
  group: "Email",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata51 = {
  group: "Email",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata52 = {
  group: "Email",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata53 = {
  group: "Email",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata54 = {
  group: "Email",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata55 = {
  group: "Email",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata56 = {
  group: "Events",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata57 = {
  group: "Feedback",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata58 = {
  group: "Integrations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata59 = {
  group: "Integrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata60 = {
  group: "Integrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata61 = {
  group: "Integrations",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata62 = {
  group: "Integrations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata63 = {
  group: "Integrations catalog",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata64 = {
  group: "Integrations catalog",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata65 = {
  group: "Integrations catalog",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata66 = {
  group: "Integrations catalog",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata67 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata68 = {
  group: "Journeys",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata69 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata70 = {
  group: "Journeys",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata71 = {
  group: "Journeys",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata72 = {
  group: "Journeys",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata73 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata74 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata75 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata76 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata77 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata78 = {
  group: "Mailboxes",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata79 = {
  group: "Mailboxes",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata80 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata81 = {
  group: "Mailboxes",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata82 = {
  group: "Media",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata83 = {
  group: "Media",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata84 = {
  group: "Media",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata85 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata86 = {
  group: "Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata87 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata88 = {
  group: "Messages",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata89 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata90 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata91 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata92 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata93 = {
  group: "Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata94 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata95 = {
  group: "Namespaces",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata96 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata97 = {
  group: "Namespaces",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata98 = {
  group: "Namespaces",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata99 = {
  group: "Newsletters",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata100 = {
  group: "Newsletters",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata101 = {
  group: "Newsletters",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata102 = {
  group: "Newsletters",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata103 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata104 = {
  group: "Newsletter domains",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata105 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata106 = {
  group: "Newsletter domains",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata107 = {
  group: "Newsletter issues",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata108 = {
  group: "Newsletter issues",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata109 = {
  group: "Newsletter issues",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata110 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata111 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata112 = {
  group: "Operations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata113 = {
  group: "Organizations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata114 = {
  group: "Organizations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata115 = {
  group: "Organizations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata116 = {
  group: "Organizations",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata117 = {
  group: "Phone numbers",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata118 = {
  group: "Phone numbers",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata119 = {
  group: "Phone numbers",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata120 = {
  group: "Policies",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata121 = {
  group: "Policies",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata122 = {
  group: "Policies",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata123 = {
  group: "Subscriptions",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata124 = {
  group: "Template share links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata125 = {
  group: "Template share links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata126 = {
  group: "Template share links",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata127 = {
  group: "Template share links",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata128 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata129 = {
  group: "Templates",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata130 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata131 = {
  group: "Templates",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata132 = {
  group: "Templates",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata133 = {
  group: "Templates",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata134 = {
  group: "Template registrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata135 = {
  group: "Template registrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata136 = {
  group: "Templates",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata137 = {
  group: "Templates",
  method: "PUT",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata138 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata139 = {
  group: "Topics",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata140 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata141 = {
  group: "Topics",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata142 = {
  group: "Topics",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata143 = {
  group: "Topic forms",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata144 = {
  group: "Topic forms",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata145 = {
  group: "Topic forms",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata146 = {
  group: "Topic forms",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata147 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata148 = {
  group: "Webhooks",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata149 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata150 = {
  group: "Webhooks",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata151 = {
  group: "Webhooks",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata152 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata153 = {
  group: "WhatsApp",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata154 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata155 = {
  group: "WhatsApp",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata156 = {
  group: "WhatsApp",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata157 = {
  group: "WhatsApp flows",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata158 = {
  group: "WhatsApp flows",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata159 = {
  group: "WhatsApp flows",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata160 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata161 = {
  group: "WhatsApp setup links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata162 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata163 = {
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
  campaignsList: operationMetadata23,
  campaignsCreate: operationMetadata24,
  campaignsGet: operationMetadata25,
  campaignsUpdate: operationMetadata26,
  campaignsArchive: operationMetadata24,
  campaignsListRuns: operationMetadata23,
  campaignsScheduleRun: operationMetadata27,
  campaignsGetRun: operationMetadata25,
  campaignsCancelRun: operationMetadata24,
  campaignsPauseRun: operationMetadata24,
  campaignsListRecipients: operationMetadata23,
  campaignsGetRunReport: operationMetadata25,
  campaignsResumeRun: operationMetadata24,
  campaignsPreview: operationMetadata24,
  campaignsSendTest: operationMetadata24,
  contactGroupsList: operationMetadata28,
  contactGroupsCreate: operationMetadata29,
  contactGroupsGetById: operationMetadata30,
  contactGroupsRemove: operationMetadata31,
  contactGroupsUpdate: operationMetadata32,
  contactGroupsEvaluateDynamic: operationMetadata29,
  contactGroupsGetMembers: operationMetadata28,
  contactGroupsAddMembers: operationMetadata29,
  contactGroupsRemoveMembers: operationMetadata31,
  contactGroupsPreview: operationMetadata29,
  contactsList: operationMetadata33,
  contactsCreate: operationMetadata34,
  contactsGet: operationMetadata35,
  contactsRemove: operationMetadata36,
  contactsUpdate: operationMetadata37,
  contactsGetActivityTimeline: operationMetadata33,
  contactsGetEngagement: operationMetadata35,
  contactEventsListEvents: operationMetadata38,
  contactsGetGroupMemberships: operationMetadata33,
  contactsAddIdentity: operationMetadata34,
  contactsRemoveIdentity: operationMetadata36,
  contactsSetConsent: operationMetadata39,
  contactsMerge: operationMetadata34,
  contactsMergeByConnection: operationMetadata34,
  contactsAddTags: operationMetadata34,
  contactsRemoveTags: operationMetadata36,
  contactsBulkDelete: operationMetadata34,
  contactsBulkUpdateStatus: operationMetadata34,
  contactsBulkUpdateTags: operationMetadata34,
  contactsExport: operationMetadata34,
  contactsFind: operationMetadata34,
  contactsFindOrCreate: operationMetadata34,
  contactsStartImport: operationMetadata40,
  contactsGetImportJob: operationMetadata35,
  contactsPlanImport: operationMetadata34,
  conversationsList: operationMetadata41,
  conversationsCreate: operationMetadata42,
  conversationsGetById: operationMetadata43,
  conversationsUpdate: operationMetadata44,
  conversationsAddCategories: operationMetadata42,
  conversationsRemoveCategories: operationMetadata45,
  conversationsAddChannels: operationMetadata42,
  conversationsRemoveChannels: operationMetadata45,
  conversationsAddContacts: operationMetadata42,
  conversationsRemoveContacts: operationMetadata45,
  conversationsListMessages: operationMetadata41,
  conversationsAddTags: operationMetadata42,
  conversationsRemoveTags: operationMetadata45,
  customFieldsList: operationMetadata46,
  customFieldsCreate: operationMetadata47,
  customFieldsRemove: operationMetadata48,
  customFieldsUpdate: operationMetadata49,
  emailListBlocks: operationMetadata50,
  emailAddBlock: operationMetadata51,
  emailRemoveBlock: operationMetadata52,
  emailUpdateBlock: operationMetadata53,
  emailCheckBlocked: operationMetadata51,
  emailGetBlockLogs: operationMetadata50,
  emailGetCatchAllConfig: operationMetadata54,
  emailUpdateCatchAllConfig: operationMetadata53,
  emailGetCatchAllStats: operationMetadata54,
  emailListDomains: operationMetadata50,
  emailAddDomain: operationMetadata51,
  emailGetDomainById: operationMetadata54,
  emailRemoveDomain: operationMetadata52,
  emailUpdateDomainConfig: operationMetadata53,
  emailGetCustomTracking: operationMetadata54,
  emailEnableCustomTracking: operationMetadata51,
  emailDisableCustomTracking: operationMetadata52,
  emailGetCustomTrackingDomainConnect: operationMetadata54,
  emailBuildCustomTrackingDomainConnectApplyUrl: operationMetadata51,
  emailCompleteCustomTrackingDomainConnect: operationMetadata51,
  emailRecheckCustomTracking: operationMetadata51,
  emailSetDefaultDomain: operationMetadata51,
  emailGetDeliverabilityInsights: operationMetadata54,
  emailDisableCatchAll: operationMetadata51,
  emailGetDomainConnect: operationMetadata54,
  emailBuildDomainConnectApplyUrl: operationMetadata51,
  emailCompleteDomainConnect: operationMetadata51,
  emailEnableCatchAll: operationMetadata51,
  emailEnableReceiving: operationMetadata51,
  emailGetReceivingStatus: operationMetadata54,
  emailDetectRegistrar: operationMetadata51,
  emailRotateDomainDkim: operationMetadata55,
  emailGetDomainVerification: operationMetadata54,
  emailAdvanceDomainVerification: operationMetadata51,
  emailGetDomainWarming: operationMetadata54,
  emailCreateDomainWarmingPlan: operationMetadata51,
  emailCancelDomainWarmingBatch: operationMetadata52,
  emailCompleteDomainWarming: operationMetadata51,
  emailPauseDomainWarming: operationMetadata51,
  emailUpdateDomainWarmingPolicy: operationMetadata53,
  emailResumeDomainWarming: operationMetadata51,
  emailListForwardingRules: operationMetadata54,
  emailCreateForwardingRule: operationMetadata51,
  emailDeleteForwardingRule: operationMetadata52,
  emailUpdateForwardingRule: operationMetadata53,
  emailGetForwardingLog: operationMetadata50,
  emailGetOnboardingReview: operationMetadata54,
  emailReapplyOnboardingReview: operationMetadata51,
  emailRespondToOnboardingInformationRequest: operationMetadata51,
  emailListSenders: operationMetadata50,
  emailAddSender: operationMetadata55,
  emailGetSender: operationMetadata54,
  emailRemoveSender: operationMetadata52,
  emailUpdateSender: operationMetadata53,
  emailSetDefaultSender: operationMetadata51,
  emailCheckSenderVerification: operationMetadata54,
  emailGetStats: operationMetadata54,
  emailListSuppressions: operationMetadata50,
  emailRemoveSuppression: operationMetadata52,
  emailCountSuppressions: operationMetadata54,
  emailGetTrackingDefaults: operationMetadata54,
  emailUpdateTrackingDefaults: operationMetadata53,
  emailGetRecipientTrackingPreference: operationMetadata54,
  emailUpdateRecipientTrackingPreference: operationMetadata53,
  eventsCreate: operationMetadata56,
  eventsBatch: operationMetadata56,
  feedbackSend: operationMetadata57,
  integrationsList: operationMetadata58,
  integrationsInstall: operationMetadata59,
  integrationsGet: operationMetadata60,
  integrationsRemove: operationMetadata61,
  integrationsUpdate: operationMetadata62,
  integrationsListTools: operationMetadata58,
  integrationsReadTool: operationMetadata60,
  integrationCatalogList: operationMetadata63,
  integrationCatalogPrepare: operationMetadata64,
  integrationCatalogRecipeCatalog: operationMetadata63,
  integrationCatalogRecipeConnectionHandoff: operationMetadata63,
  integrationCatalogRecipeTest: operationMetadata64,
  integrationCatalogRecipeTestReceipt: operationMetadata63,
  integrationCatalogRecipeTestHandoff: operationMetadata63,
  integrationCatalogRecipeWhatsAppChallengeBegin: operationMetadata64,
  integrationCatalogRecipeWhatsAppChallengeGet: operationMetadata63,
  integrationCatalogRecipeWhatsAppChallengeConfirm: operationMetadata64,
  integrationCatalogRecipePreview: operationMetadata64,
  integrationCatalogRecipeReadiness: operationMetadata63,
  integrationCatalogRecipeSetupsList: operationMetadata63,
  integrationCatalogRecipeSetupGet: operationMetadata63,
  integrationCatalogRecipeSetupReplace: operationMetadata65,
  integrationCatalogRecipeSetupActivate: operationMetadata64,
  integrationCatalogSearch: operationMetadata66,
  journeysList: operationMetadata67,
  journeysCreate: operationMetadata68,
  journeysGet: operationMetadata69,
  journeysRemove: operationMetadata70,
  journeysUpdate: operationMetadata71,
  journeysArchive: operationMetadata68,
  journeysReplaceDraft: operationMetadata72,
  journeysPause: operationMetadata68,
  journeysPublish: operationMetadata68,
  journeysResume: operationMetadata68,
  journeysListRuns: operationMetadata67,
  journeysGetRun: operationMetadata69,
  journeysStats: operationMetadata69,
  journeysGetVersion: operationMetadata69,
  logsList: operationMetadata73,
  logsGet: operationMetadata74,
  mailboxesList: operationMetadata75,
  mailboxesCreate: operationMetadata76,
  mailboxesGet: operationMetadata77,
  mailboxesRemove: operationMetadata78,
  mailboxesUpdate: operationMetadata79,
  mailboxesListActions: operationMetadata75,
  mailboxesGetAction: operationMetadata77,
  mailboxesApproveAction: operationMetadata80,
  mailboxesCancelAction: operationMetadata80,
  mailboxesDenyAction: operationMetadata80,
  mailboxesRetryAction: operationMetadata80,
  mailboxesListAddresses: operationMetadata77,
  mailboxesGetAgentActivity: operationMetadata77,
  mailboxesListDrafts: operationMetadata75,
  mailboxesCreateDraft: operationMetadata80,
  mailboxesGetDraft: operationMetadata77,
  mailboxesDeleteDraft: operationMetadata78,
  mailboxesUpdateDraft: operationMetadata79,
  mailboxesScheduleDraft: operationMetadata80,
  mailboxesSendDraft: operationMetadata76,
  mailboxesCreateEndpoint: operationMetadata80,
  mailboxesRemoveEndpoint: operationMetadata78,
  mailboxesUpdateEndpoint: operationMetadata79,
  mailboxesListEvents: operationMetadata75,
  mailboxesListFolders: operationMetadata77,
  mailboxesListGrants: operationMetadata75,
  mailboxesCreateGrant: operationMetadata80,
  mailboxesRevokeGrant: operationMetadata78,
  mailboxesUpdateGrant: operationMetadata79,
  mailboxesListImports: operationMetadata77,
  mailboxesGetImport: operationMetadata77,
  mailboxesDiscardImport: operationMetadata78,
  mailboxesStartImport: operationMetadata80,
  mailboxesDiscardImportUpload: operationMetadata78,
  mailboxesCompleteImportUpload: operationMetadata80,
  mailboxesSignImportUploadParts: operationMetadata80,
  mailboxesCreateImportUpload: operationMetadata80,
  mailboxesListLabels: operationMetadata77,
  mailboxesCreateLabel: operationMetadata80,
  mailboxesDeleteLabel: operationMetadata78,
  mailboxesUpdateLabel: operationMetadata79,
  mailboxesSendMessage: operationMetadata76,
  mailboxesGetMessage: operationMetadata77,
  mailboxesGetMessageAttachment: operationMetadata77,
  mailboxesCopyMessageAttachment: operationMetadata80,
  mailboxesForward: operationMetadata76,
  mailboxesGetMessageRaw: operationMetadata77,
  mailboxesReply: operationMetadata76,
  mailboxesReplyAll: operationMetadata76,
  mailboxesPause: operationMetadata80,
  mailboxesResume: operationMetadata80,
  mailboxesListScheduledSends: operationMetadata75,
  mailboxesUnscheduleSend: operationMetadata78,
  mailboxesRescheduleSend: operationMetadata79,
  mailboxesSendScheduledNow: operationMetadata80,
  mailboxesEmptySpam: operationMetadata80,
  mailboxesListSpamHeld: operationMetadata75,
  mailboxesDiscardSpamHeld: operationMetadata80,
  mailboxesListThreads: operationMetadata75,
  mailboxesGetThread: operationMetadata77,
  mailboxesDeleteThread: operationMetadata78,
  mailboxesUpdateThread: operationMetadata79,
  mailboxesGetThreadContent: operationMetadata75,
  mailboxesAddThreadLabels: operationMetadata80,
  mailboxesRemoveThreadLabels: operationMetadata78,
  mailboxesListThreadMessages: operationMetadata75,
  mailboxesListThreadNotes: operationMetadata75,
  mailboxesCreateNote: operationMetadata80,
  mailboxesDeleteNote: operationMetadata78,
  mailboxesUpdateNote: operationMetadata79,
  mailboxesGetThreadReader: operationMetadata77,
  mailboxesEmptyTrash: operationMetadata80,
  mailboxesListOrganizationDrafts: operationMetadata75,
  mailboxesGetNeedsYou: operationMetadata75,
  mailboxesListSplits: operationMetadata77,
  mailboxesCreateSplit: operationMetadata80,
  mailboxesUpdateSplit: operationMetadata81,
  mailboxesDeleteSplit: operationMetadata78,
  mailboxesCountSplits: operationMetadata77,
  mailboxesListOrganizationThreads: operationMetadata75,
  mediaCreate: operationMetadata82,
  mediaGetById: operationMetadata83,
  mediaRemove: operationMetadata84,
  mediaComplete: operationMetadata82,
  mediaDownloadUrl: operationMetadata83,
  messagesList: operationMetadata85,
  messagesSend: operationMetadata86,
  messagesGet: operationMetadata87,
  messagesRemove: operationMetadata88,
  messagesGetContent: operationMetadata87,
  messagesListDeliveries: operationMetadata87,
  messagesGetEmail: operationMetadata87,
  messagesGetEvents: operationMetadata85,
  messagesGetStatus: operationMetadata87,
  scheduledMessagesList: operationMetadata89,
  scheduledMessagesCreate: operationMetadata90,
  scheduledMessagesGet: operationMetadata91,
  scheduledMessagesCancel: operationMetadata92,
  scheduledMessagesResume: operationMetadata92,
  messagesValidateEmail: operationMetadata93,
  namespacesList: operationMetadata94,
  namespacesCreate: operationMetadata95,
  namespacesGet: operationMetadata96,
  namespacesRemove: operationMetadata97,
  namespacesUpdate: operationMetadata98,
  namespacesListPortalLinks: operationMetadata94,
  namespacesCreatePortalLink: operationMetadata95,
  namespacesRevokePortalLink: operationMetadata97,
  namespacesAssignResource: operationMetadata95,
  namespacesRemoveResource: operationMetadata97,
  namespacesGetUsage: operationMetadata96,
  newslettersList: operationMetadata99,
  newslettersCreate: operationMetadata100,
  newslettersGet: operationMetadata99,
  newslettersRemove: operationMetadata101,
  newslettersUpdate: operationMetadata102,
  newsletterDomainsList: operationMetadata103,
  newsletterDomainsAdd: operationMetadata104,
  newsletterDomainsGet: operationMetadata105,
  newsletterDomainsRemove: operationMetadata106,
  newsletterIssuesList: operationMetadata107,
  newsletterIssuesCreate: operationMetadata108,
  newsletterIssuesUpdate: operationMetadata109,
  newsletterIssuesCheck: operationMetadata108,
  newsletterIssuesGet: operationMetadata107,
  newsletterIssuesHead: operationMetadata107,
  newsletterIssuesHistory: operationMetadata107,
  newsletterIssuesRemove: operationMetadata108,
  newsletterIssuesRender: operationMetadata108,
  newsletterIssuesSave: operationMetadata108,
  newsletterIssuesOpen: operationMetadata107,
  operationsList: operationMetadata110,
  operationsGet: operationMetadata111,
  operationsRetry: operationMetadata112,
  organizationsCreate: operationMetadata113,
  organizationsGet: operationMetadata114,
  organizationsUpdate: operationMetadata115,
  organizationsCreateAvatarUpload: operationMetadata113,
  organizationsGetProfile: operationMetadata114,
  organizationsDelete: operationMetadata116,
  organizationsAssignPersonalMailbox: operationMetadata113,
  organizationsInviteMember: operationMetadata113,
  organizationsGetPersonalMailboxAddressOptions: operationMetadata114,
  organizationsListPersonalMailboxAssignments: operationMetadata114,
  organizationsGetTrustTier: operationMetadata114,
  organizationsGetUsage: operationMetadata114,
  phoneNumbersListPhoneNumbers: operationMetadata117,
  phoneNumbersPurchaseNumber: operationMetadata118,
  phoneNumbersGetPhoneNumber: operationMetadata117,
  phoneNumbersReleasePhoneNumber: operationMetadata119,
  phoneNumbersSearchAvailableNumbers: operationMetadata117,
  policiesGetPolicy: operationMetadata120,
  policiesSetPolicy: operationMetadata121,
  policiesDeletePolicy: operationMetadata122,
  subscriptionsSubscribe: operationMetadata123,
  templateShareLinksGet: operationMetadata124,
  templateShareLinksCreate: operationMetadata125,
  templateShareLinksDelete: operationMetadata126,
  templateShareLinksRename: operationMetadata127,
  templateShareLinksUpdate: operationMetadata125,
  templatesList: operationMetadata128,
  templatesCreate: operationMetadata129,
  templatesGetById: operationMetadata130,
  templatesDelete: operationMetadata131,
  templatesUpdate: operationMetadata132,
  templatesListInputContracts: operationMetadata128,
  templatesGetInputContract: operationMetadata130,
  templatesPublish: operationMetadata129,
  templatesGetPublication: operationMetadata130,
  templatesRenderPublication: operationMetadata133,
  templateRegistrationsList: operationMetadata134,
  templateRegistrationsSubmit: operationMetadata135,
  templateRegistrationsGet: operationMetadata134,
  templatesGetGitRepository: operationMetadata130,
  templatesIssueGitCredential: operationMetadata133,
  templatesOpenWorkspace: operationMetadata133,
  templatesPatchWorkspace: operationMetadata136,
  templatesPutWorkspaceAsset: operationMetadata137,
  templatesCheckWorkspace: operationMetadata133,
  templatesResolveWorkspaceConflict: operationMetadata129,
  templatesDiffWorkspace: operationMetadata133,
  templatesRenderWorkspaceFixture: operationMetadata133,
  templatesWorkspaceHistory: operationMetadata130,
  templatesAttachWorkspaceResource: operationMetadata129,
  templatesRemoveWorkspaceResource: operationMetadata129,
  templatesRestoreWorkspace: operationMetadata129,
  templatesSaveWorkspace: operationMetadata129,
  templatesListFamilies: operationMetadata128,
  templatesCreateFamily: operationMetadata133,
  templatesGetFamily: operationMetadata130,
  templatesDeleteFamily: operationMetadata131,
  templatesRenameFamily: operationMetadata132,
  templatesAttachFamilyMember: operationMetadata133,
  templatesDetachFamilyMember: operationMetadata131,
  templatesCreateFamilyFromTemplate: operationMetadata133,
  templatesCreateFromBrief: operationMetadata129,
  templatesCreateFromWebsite: operationMetadata129,
  templatesDeleteProject: operationMetadata131,
  templatesAddEntry: operationMetadata133,
  templatesSuggestStarters: operationMetadata133,
  topicsList: operationMetadata138,
  topicsCreate: operationMetadata139,
  topicsGet: operationMetadata140,
  topicsRemove: operationMetadata141,
  topicsUpdate: operationMetadata142,
  topicsSetDefault: operationMetadata139,
  topicFormsList: operationMetadata143,
  topicFormsCreate: operationMetadata144,
  topicFormsGet: operationMetadata143,
  topicFormsRemove: operationMetadata145,
  topicFormsUpdate: operationMetadata146,
  topicsListSubscriptions: operationMetadata138,
  topicsSetSubscriptions: operationMetadata139,
  topicsCheckSubscription: operationMetadata140,
  webhooksList: operationMetadata147,
  webhooksCreate: operationMetadata148,
  webhooksGet: operationMetadata149,
  webhooksRemove: operationMetadata150,
  webhooksUpdate: operationMetadata151,
  webhooksRetryDelivery: operationMetadata148,
  webhooksGetLogs: operationMetadata147,
  webhooksRegenerateSecret: operationMetadata148,
  webhooksGetSecret: operationMetadata149,
  webhooksGetStats: operationMetadata149,
  webhooksTest: operationMetadata148,
  whatsappListBusinessAccounts: operationMetadata152,
  whatsappConnectBusinessAccount: operationMetadata153,
  whatsappGetBusinessAccount: operationMetadata154,
  whatsappDisconnectBusinessAccount: operationMetadata155,
  whatsappUpdateBusinessAccount: operationMetadata156,
  whatsappReleaseBusinessAccount: operationMetadata153,
  whatsappSetDefaultBusinessAccount: operationMetadata153,
  whatsappSyncAccountStatus: operationMetadata153,
  whatsappFlowsList: operationMetadata157,
  whatsappFlowsCreate: operationMetadata158,
  whatsappFlowsGet: operationMetadata157,
  whatsappFlowsSetEndpoint: operationMetadata159,
  whatsappFlowsRotateEndpointSecret: operationMetadata158,
  whatsappFlowsListRegistrations: operationMetadata157,
  whatsappFlowsRegister: operationMetadata158,
  whatsappFlowsListVersions: operationMetadata157,
  whatsappFlowsRecordVersion: operationMetadata158,
  whatsappFlowsRotateEncryptionKey: operationMetadata158,
  whatsappGetMediaDownloadUrl: operationMetadata154,
  whatsappGetServiceWindowBilling: operationMetadata154,
  whatsappGetServiceWindowStatus: operationMetadata154,
  whatsappSetupLinksList: operationMetadata160,
  whatsappSetupLinksCreate: operationMetadata161,
  whatsappSetupLinksGet: operationMetadata162,
  whatsappSetupLinksRevoke: operationMetadata161,
  whatsappGetStats: operationMetadata154,
  whatsappGetTemplateStats: operationMetadata154,
  whoamiGet: operationMetadata163,
} as const;
