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
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata66 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata67 = {
  group: "Journeys",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata68 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata69 = {
  group: "Journeys",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata70 = {
  group: "Journeys",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata71 = {
  group: "Journeys",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata72 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata73 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata74 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata75 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata76 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata77 = {
  group: "Mailboxes",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata78 = {
  group: "Mailboxes",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata79 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata80 = {
  group: "Mailboxes",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata81 = {
  group: "Media",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata82 = {
  group: "Media",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata83 = {
  group: "Media",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata84 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata85 = {
  group: "Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata86 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata87 = {
  group: "Messages",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata88 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata89 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata90 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata91 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata92 = {
  group: "Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata93 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata94 = {
  group: "Namespaces",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata95 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata96 = {
  group: "Namespaces",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata97 = {
  group: "Namespaces",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata98 = {
  group: "Newsletters",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata99 = {
  group: "Newsletters",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata100 = {
  group: "Newsletters",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata101 = {
  group: "Newsletters",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata102 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata103 = {
  group: "Newsletter domains",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata104 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata105 = {
  group: "Newsletter domains",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata106 = {
  group: "Newsletter issues",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata107 = {
  group: "Newsletter issues",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata108 = {
  group: "Newsletter issues",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata109 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata110 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata111 = {
  group: "Operations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata112 = {
  group: "Organizations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata113 = {
  group: "Organizations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata114 = {
  group: "Organizations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata115 = {
  group: "Organizations",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata116 = {
  group: "Phone numbers",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata117 = {
  group: "Phone numbers",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata118 = {
  group: "Phone numbers",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata119 = {
  group: "Policies",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata120 = {
  group: "Policies",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata121 = {
  group: "Policies",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata122 = {
  group: "Subscriptions",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata123 = {
  group: "Template share links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata124 = {
  group: "Template share links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata125 = {
  group: "Template share links",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata126 = {
  group: "Template share links",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata127 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata128 = {
  group: "Templates",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata129 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata130 = {
  group: "Templates",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata131 = {
  group: "Templates",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata132 = {
  group: "Templates",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata133 = {
  group: "Template registrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata134 = {
  group: "Template registrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata135 = {
  group: "Templates",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata136 = {
  group: "Templates",
  method: "PUT",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata137 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata138 = {
  group: "Topics",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata139 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata140 = {
  group: "Topics",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata141 = {
  group: "Topics",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata142 = {
  group: "Topic forms",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata143 = {
  group: "Topic forms",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata144 = {
  group: "Topic forms",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata145 = {
  group: "Topic forms",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata146 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata147 = {
  group: "Webhooks",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata148 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata149 = {
  group: "Webhooks",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata150 = {
  group: "Webhooks",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata151 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata152 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata153 = {
  group: "WhatsApp flows",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata154 = {
  group: "WhatsApp flows",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata155 = {
  group: "WhatsApp flows",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata156 = {
  group: "WhatsApp",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata157 = {
  group: "WhatsApp",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata158 = {
  group: "WhatsApp",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata159 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata160 = {
  group: "WhatsApp setup links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata161 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata162 = {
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
  integrationsListCalendars: operationMetadata60,
  integrationsListTools: operationMetadata58,
  integrationsReadTool: operationMetadata60,
  integrationCatalogList: operationMetadata63,
  integrationCatalogPrepare: operationMetadata64,
  integrationCatalogSearch: operationMetadata65,
  journeysList: operationMetadata66,
  journeysCreate: operationMetadata67,
  journeysGet: operationMetadata68,
  journeysRemove: operationMetadata69,
  journeysUpdate: operationMetadata70,
  journeysArchive: operationMetadata67,
  journeysReplaceDraft: operationMetadata71,
  journeysPause: operationMetadata67,
  journeysPublish: operationMetadata67,
  journeysResume: operationMetadata67,
  journeysListRuns: operationMetadata66,
  journeysGetRun: operationMetadata68,
  journeysStats: operationMetadata68,
  journeysGetVersion: operationMetadata68,
  logsList: operationMetadata72,
  logsGet: operationMetadata73,
  mailboxesList: operationMetadata74,
  mailboxesCreate: operationMetadata75,
  mailboxesGet: operationMetadata76,
  mailboxesRemove: operationMetadata77,
  mailboxesUpdate: operationMetadata78,
  mailboxesListActions: operationMetadata74,
  mailboxesGetAction: operationMetadata76,
  mailboxesApproveAction: operationMetadata79,
  mailboxesCancelAction: operationMetadata79,
  mailboxesDenyAction: operationMetadata79,
  mailboxesRetryAction: operationMetadata79,
  mailboxesListAddresses: operationMetadata76,
  mailboxesGetAgentActivity: operationMetadata76,
  mailboxesListDrafts: operationMetadata74,
  mailboxesCreateDraft: operationMetadata79,
  mailboxesGetDraft: operationMetadata76,
  mailboxesDeleteDraft: operationMetadata77,
  mailboxesUpdateDraft: operationMetadata78,
  mailboxesScheduleDraft: operationMetadata79,
  mailboxesSendDraft: operationMetadata75,
  mailboxesCreateEndpoint: operationMetadata79,
  mailboxesRemoveEndpoint: operationMetadata77,
  mailboxesUpdateEndpoint: operationMetadata78,
  mailboxesListEvents: operationMetadata74,
  mailboxesListFolders: operationMetadata76,
  mailboxesListGrants: operationMetadata74,
  mailboxesCreateGrant: operationMetadata79,
  mailboxesRevokeGrant: operationMetadata77,
  mailboxesUpdateGrant: operationMetadata78,
  mailboxesListImports: operationMetadata76,
  mailboxesGetImport: operationMetadata76,
  mailboxesDiscardImport: operationMetadata77,
  mailboxesStartImport: operationMetadata79,
  mailboxesDiscardImportUpload: operationMetadata77,
  mailboxesCompleteImportUpload: operationMetadata79,
  mailboxesSignImportUploadParts: operationMetadata79,
  mailboxesCreateImportUpload: operationMetadata79,
  mailboxesListInvites: operationMetadata76,
  mailboxesListLabels: operationMetadata76,
  mailboxesCreateLabel: operationMetadata79,
  mailboxesDeleteLabel: operationMetadata77,
  mailboxesUpdateLabel: operationMetadata78,
  mailboxesSendMessage: operationMetadata75,
  mailboxesGetMessage: operationMetadata76,
  mailboxesGetMessageAttachment: operationMetadata76,
  mailboxesCopyMessageAttachment: operationMetadata79,
  mailboxesForward: operationMetadata75,
  mailboxesGetMessageRaw: operationMetadata76,
  mailboxesReply: operationMetadata75,
  mailboxesReplyAll: operationMetadata75,
  mailboxesRsvp: operationMetadata75,
  mailboxesPause: operationMetadata79,
  mailboxesResume: operationMetadata79,
  mailboxesListScheduledSends: operationMetadata74,
  mailboxesUnscheduleSend: operationMetadata77,
  mailboxesRescheduleSend: operationMetadata78,
  mailboxesSendScheduledNow: operationMetadata79,
  mailboxesEmptySpam: operationMetadata79,
  mailboxesListSpamHeld: operationMetadata74,
  mailboxesDiscardSpamHeld: operationMetadata79,
  mailboxesListThreads: operationMetadata74,
  mailboxesGetThread: operationMetadata76,
  mailboxesDeleteThread: operationMetadata77,
  mailboxesUpdateThread: operationMetadata78,
  mailboxesGetThreadContent: operationMetadata74,
  mailboxesListThreadFilterApplications: operationMetadata76,
  mailboxesAddThreadLabels: operationMetadata79,
  mailboxesRemoveThreadLabels: operationMetadata77,
  mailboxesListThreadMessages: operationMetadata74,
  mailboxesListThreadNotes: operationMetadata74,
  mailboxesCreateNote: operationMetadata79,
  mailboxesDeleteNote: operationMetadata77,
  mailboxesUpdateNote: operationMetadata78,
  mailboxesGetThreadReader: operationMetadata76,
  mailboxesUnsubscribeThread: operationMetadata79,
  mailboxesEmptyTrash: operationMetadata79,
  mailboxesListOrganizationDrafts: operationMetadata74,
  mailboxesListFilters: operationMetadata76,
  mailboxesCreateFilter: operationMetadata79,
  mailboxesUpdateFilter: operationMetadata80,
  mailboxesDeleteFilter: operationMetadata77,
  mailboxesApplyFilter: operationMetadata79,
  mailboxesListFilterCatches: operationMetadata76,
  mailboxesCorrectFilterApplication: operationMetadata79,
  mailboxesUndoFilterCorrection: operationMetadata79,
  mailboxesPreviewSavedFilter: operationMetadata79,
  mailboxesTurnOnFilter: operationMetadata79,
  mailboxesListBundles: operationMetadata76,
  mailboxesOpenBundle: operationMetadata79,
  mailboxesDraftFilter: operationMetadata79,
  mailboxesImportGmailFilters: operationMetadata79,
  mailboxesPreviewGmailFilterImport: operationMetadata79,
  mailboxesListFilterHealth: operationMetadata76,
  mailboxesReorderFilters: operationMetadata80,
  mailboxesPreviewFilter: operationMetadata79,
  mailboxesGetFilterRun: operationMetadata76,
  mailboxesUndoFilterRun: operationMetadata79,
  mailboxesListFilterSuggestions: operationMetadata76,
  mailboxesProposeFilter: operationMetadata79,
  mailboxesAcceptFilterSuggestion: operationMetadata79,
  mailboxesDismissFilterSuggestion: operationMetadata79,
  mailboxesGetNeedsYou: operationMetadata74,
  mailboxesListSplits: operationMetadata76,
  mailboxesCreateSplit: operationMetadata79,
  mailboxesUpdateSplit: operationMetadata80,
  mailboxesDeleteSplit: operationMetadata77,
  mailboxesCountSplits: operationMetadata76,
  mailboxesListOrganizationThreads: operationMetadata74,
  mediaCreate: operationMetadata81,
  mediaGetById: operationMetadata82,
  mediaRemove: operationMetadata83,
  mediaComplete: operationMetadata81,
  mediaDownloadUrl: operationMetadata82,
  messagesList: operationMetadata84,
  messagesSend: operationMetadata85,
  messagesGet: operationMetadata86,
  messagesRemove: operationMetadata87,
  messagesGetContent: operationMetadata86,
  messagesListDeliveries: operationMetadata86,
  messagesGetEmail: operationMetadata86,
  messagesGetEvents: operationMetadata84,
  messagesGetStatus: operationMetadata86,
  scheduledMessagesList: operationMetadata88,
  scheduledMessagesCreate: operationMetadata89,
  scheduledMessagesGet: operationMetadata90,
  scheduledMessagesCancel: operationMetadata91,
  scheduledMessagesResume: operationMetadata91,
  messagesValidateEmail: operationMetadata92,
  namespacesList: operationMetadata93,
  namespacesCreate: operationMetadata94,
  namespacesGet: operationMetadata95,
  namespacesRemove: operationMetadata96,
  namespacesUpdate: operationMetadata97,
  namespacesListPortalLinks: operationMetadata93,
  namespacesCreatePortalLink: operationMetadata94,
  namespacesRevokePortalLink: operationMetadata96,
  namespacesAssignResource: operationMetadata94,
  namespacesRemoveResource: operationMetadata96,
  namespacesGetUsage: operationMetadata95,
  newslettersList: operationMetadata98,
  newslettersCreate: operationMetadata99,
  newslettersGet: operationMetadata98,
  newslettersRemove: operationMetadata100,
  newslettersUpdate: operationMetadata101,
  newsletterDomainsList: operationMetadata102,
  newsletterDomainsAdd: operationMetadata103,
  newsletterDomainsGet: operationMetadata104,
  newsletterDomainsRemove: operationMetadata105,
  newsletterIssuesList: operationMetadata106,
  newsletterIssuesCreate: operationMetadata107,
  newsletterIssuesUpdate: operationMetadata108,
  newsletterIssuesCheck: operationMetadata107,
  newsletterIssuesGet: operationMetadata106,
  newsletterIssuesHead: operationMetadata106,
  newsletterIssuesHistory: operationMetadata106,
  newsletterIssuesRemove: operationMetadata107,
  newsletterIssuesRender: operationMetadata107,
  newsletterIssuesSave: operationMetadata107,
  newsletterIssuesOpen: operationMetadata106,
  operationsList: operationMetadata109,
  operationsGet: operationMetadata110,
  operationsRetry: operationMetadata111,
  organizationsCreate: operationMetadata112,
  organizationsGet: operationMetadata113,
  organizationsUpdate: operationMetadata114,
  organizationsCreateAvatarUpload: operationMetadata112,
  organizationsGetProfile: operationMetadata113,
  organizationsDelete: operationMetadata115,
  organizationsAssignPersonalMailbox: operationMetadata112,
  organizationsInviteMember: operationMetadata112,
  organizationsGetPersonalMailboxAddressOptions: operationMetadata113,
  organizationsListPersonalMailboxAssignments: operationMetadata113,
  organizationsGetTrustTier: operationMetadata113,
  organizationsGetUsage: operationMetadata113,
  phoneNumbersListPhoneNumbers: operationMetadata116,
  phoneNumbersPurchaseNumber: operationMetadata117,
  phoneNumbersGetPhoneNumber: operationMetadata116,
  phoneNumbersReleasePhoneNumber: operationMetadata118,
  phoneNumbersSearchAvailableNumbers: operationMetadata116,
  policiesGetPolicy: operationMetadata119,
  policiesSetPolicy: operationMetadata120,
  policiesDeletePolicy: operationMetadata121,
  subscriptionsSubscribe: operationMetadata122,
  templateShareLinksGet: operationMetadata123,
  templateShareLinksCreate: operationMetadata124,
  templateShareLinksDelete: operationMetadata125,
  templateShareLinksRename: operationMetadata126,
  templateShareLinksUpdate: operationMetadata124,
  templatesList: operationMetadata127,
  templatesCreate: operationMetadata128,
  templatesGetById: operationMetadata129,
  templatesDelete: operationMetadata130,
  templatesUpdate: operationMetadata131,
  templatesListInputContracts: operationMetadata127,
  templatesGetInputContract: operationMetadata129,
  templatesPublish: operationMetadata128,
  templatesGetPublication: operationMetadata129,
  templatesRenderPublication: operationMetadata132,
  templateRegistrationsList: operationMetadata133,
  templateRegistrationsSubmit: operationMetadata134,
  templateRegistrationsGet: operationMetadata133,
  templatesGetGitRepository: operationMetadata129,
  templatesIssueGitCredential: operationMetadata132,
  templatesOpenWorkspace: operationMetadata132,
  templatesPatchWorkspace: operationMetadata135,
  templatesPutWorkspaceAsset: operationMetadata136,
  templatesCheckWorkspace: operationMetadata132,
  templatesResolveWorkspaceConflict: operationMetadata128,
  templatesDiffWorkspace: operationMetadata132,
  templatesRenderWorkspaceFixture: operationMetadata132,
  templatesWorkspaceHistory: operationMetadata129,
  templatesAttachWorkspaceResource: operationMetadata128,
  templatesRemoveWorkspaceResource: operationMetadata128,
  templatesRestoreWorkspace: operationMetadata128,
  templatesSaveWorkspace: operationMetadata128,
  templatesListFamilies: operationMetadata127,
  templatesCreateFamily: operationMetadata132,
  templatesGetFamily: operationMetadata129,
  templatesDeleteFamily: operationMetadata130,
  templatesRenameFamily: operationMetadata131,
  templatesAttachFamilyMember: operationMetadata132,
  templatesDetachFamilyMember: operationMetadata130,
  templatesCreateFamilyFromTemplate: operationMetadata132,
  templatesCreateFromBrief: operationMetadata128,
  templatesCreateFromWebsite: operationMetadata128,
  templatesDeleteProject: operationMetadata130,
  templatesAddEntry: operationMetadata132,
  templatesSuggestStarters: operationMetadata132,
  topicsList: operationMetadata137,
  topicsCreate: operationMetadata138,
  topicsGet: operationMetadata139,
  topicsRemove: operationMetadata140,
  topicsUpdate: operationMetadata141,
  topicsSetDefault: operationMetadata138,
  topicFormsList: operationMetadata142,
  topicFormsCreate: operationMetadata143,
  topicFormsGet: operationMetadata142,
  topicFormsRemove: operationMetadata144,
  topicFormsUpdate: operationMetadata145,
  topicsListSubscriptions: operationMetadata137,
  topicsSetSubscriptions: operationMetadata138,
  topicsCheckSubscription: operationMetadata139,
  webhooksList: operationMetadata146,
  webhooksCreate: operationMetadata147,
  webhooksGet: operationMetadata148,
  webhooksRemove: operationMetadata149,
  webhooksUpdate: operationMetadata150,
  webhooksRetryDelivery: operationMetadata147,
  webhooksGetLogs: operationMetadata146,
  webhooksRegenerateSecret: operationMetadata147,
  webhooksGetSecret: operationMetadata148,
  webhooksGetStats: operationMetadata148,
  webhooksTest: operationMetadata147,
  whatsappListAccounts: operationMetadata151,
  whatsappGetAccount: operationMetadata152,
  whatsappFlowsList: operationMetadata153,
  whatsappFlowsCreate: operationMetadata154,
  whatsappFlowsGet: operationMetadata153,
  whatsappFlowsSetEndpoint: operationMetadata155,
  whatsappFlowsRotateEndpointSecret: operationMetadata154,
  whatsappFlowsListRegistrations: operationMetadata153,
  whatsappFlowsRegister: operationMetadata154,
  whatsappFlowsListVersions: operationMetadata153,
  whatsappFlowsRecordVersion: operationMetadata154,
  whatsappFlowsRotateEncryptionKey: operationMetadata154,
  whatsappGetMediaDownloadUrl: operationMetadata152,
  whatsappListNumbers: operationMetadata151,
  whatsappGetNumber: operationMetadata152,
  whatsappDisconnectNumber: operationMetadata156,
  whatsappUpdateNumber: operationMetadata157,
  whatsappReleaseNumber: operationMetadata158,
  whatsappSetDefaultNumber: operationMetadata158,
  whatsappSyncNumberStatus: operationMetadata158,
  whatsappGetServiceWindowBilling: operationMetadata152,
  whatsappGetServiceWindowStatus: operationMetadata152,
  whatsappSetupLinksList: operationMetadata159,
  whatsappSetupLinksCreate: operationMetadata160,
  whatsappSetupLinksGet: operationMetadata161,
  whatsappSetupLinksRevoke: operationMetadata160,
  whatsappCreateSignupSession: operationMetadata158,
  whatsappCompleteSignupSession: operationMetadata158,
  whatsappGetSignupSessionStatus: operationMetadata158,
  whatsappGetStats: operationMetadata152,
  whatsappGetTemplateStats: operationMetadata152,
  whoamiGet: operationMetadata162,
} as const;
