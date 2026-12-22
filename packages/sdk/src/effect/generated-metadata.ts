export const SamvaErrorMetadata = {
  AgentPublishBlocked: {
    categories: [],
    retryable: false,
  },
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
  group: "Agents",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata10 = {
  group: "Analytics",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata11 = {
  group: "Analytics",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata12 = {
  group: "API Keys",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata13 = {
  group: "API Keys",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata14 = {
  group: "API Keys",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata15 = {
  group: "API Keys",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata16 = {
  group: "Approval requests",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata17 = {
  group: "Approval requests",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata18 = {
  group: "Attachments",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata19 = {
  group: "Attachments",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata20 = {
  group: "Brands",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata21 = {
  group: "Brands",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata22 = {
  group: "Brands",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata23 = {
  group: "Brands",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata24 = {
  group: "Calls",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata25 = {
  group: "Calls",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata26 = {
  group: "Calls",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata27 = {
  group: "Calls",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata28 = {
  group: "Campaigns",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata29 = {
  group: "Campaigns",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata30 = {
  group: "Campaigns",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata31 = {
  group: "Campaigns",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata32 = {
  group: "Campaigns",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata33 = {
  group: "Contact Groups",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata34 = {
  group: "Contact Groups",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata35 = {
  group: "Contact Groups",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata36 = {
  group: "Contact Groups",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata37 = {
  group: "Contact Groups",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata38 = {
  group: "Contacts",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata39 = {
  group: "Contacts",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata40 = {
  group: "Contacts",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata41 = {
  group: "Contacts",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata42 = {
  group: "Contacts",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata43 = {
  group: "Contact events",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata44 = {
  group: "Contacts",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata45 = {
  group: "Contacts",
  method: "POST",
  idempotent: true,
  idempotentWhen: { field: "mode", equals: "new" },
  paginated: false,
} as const;

const operationMetadata46 = {
  group: "Conversations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata47 = {
  group: "Conversations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata48 = {
  group: "Conversations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata49 = {
  group: "Conversations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata50 = {
  group: "Conversations",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata51 = {
  group: "Custom Fields",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata52 = {
  group: "Custom Fields",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata53 = {
  group: "Custom Fields",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata54 = {
  group: "Custom Fields",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata55 = {
  group: "Email",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata56 = {
  group: "Email",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata57 = {
  group: "Email",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata58 = {
  group: "Email",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata59 = {
  group: "Email",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata60 = {
  group: "Email",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata61 = {
  group: "Events",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata62 = {
  group: "Feedback",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata63 = {
  group: "Integrations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata64 = {
  group: "Integrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata65 = {
  group: "Integrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata66 = {
  group: "Integrations",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata67 = {
  group: "Integrations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata68 = {
  group: "Integrations catalog",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata69 = {
  group: "Integrations catalog",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata70 = {
  group: "Integrations catalog",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata71 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata72 = {
  group: "Journeys",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata73 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata74 = {
  group: "Journeys",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata75 = {
  group: "Journeys",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata76 = {
  group: "Journeys",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata77 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata78 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata79 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata80 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata81 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata82 = {
  group: "Mailboxes",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata83 = {
  group: "Mailboxes",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata84 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata85 = {
  group: "Mailboxes",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata86 = {
  group: "Media",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata87 = {
  group: "Media",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata88 = {
  group: "Media",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata89 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata90 = {
  group: "Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata91 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata92 = {
  group: "Messages",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata93 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata94 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata95 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata96 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata97 = {
  group: "Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata98 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata99 = {
  group: "Namespaces",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata100 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata101 = {
  group: "Namespaces",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata102 = {
  group: "Namespaces",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata103 = {
  group: "Newsletters",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata104 = {
  group: "Newsletters",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata105 = {
  group: "Newsletters",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata106 = {
  group: "Newsletters",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata107 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata108 = {
  group: "Newsletter domains",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata109 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata110 = {
  group: "Newsletter domains",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata111 = {
  group: "Newsletter issues",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata112 = {
  group: "Newsletter issues",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata113 = {
  group: "Newsletter issues",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata114 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata115 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata116 = {
  group: "Operations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata117 = {
  group: "Organizations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata118 = {
  group: "Organizations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata119 = {
  group: "Organizations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata120 = {
  group: "Organizations",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata121 = {
  group: "Phone numbers",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata122 = {
  group: "Phone numbers",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata123 = {
  group: "Phone numbers",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata124 = {
  group: "Phone numbers",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata125 = {
  group: "Policies",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata126 = {
  group: "Policies",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata127 = {
  group: "Policies",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata128 = {
  group: "Subscriptions",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata129 = {
  group: "Template share links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata130 = {
  group: "Template share links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata131 = {
  group: "Template share links",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata132 = {
  group: "Template share links",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata133 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata134 = {
  group: "Templates",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata135 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata136 = {
  group: "Templates",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata137 = {
  group: "Templates",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata138 = {
  group: "Templates",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata139 = {
  group: "Template registrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata140 = {
  group: "Template registrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata141 = {
  group: "Templates",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata142 = {
  group: "Templates",
  method: "PUT",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata143 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata144 = {
  group: "Topics",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata145 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata146 = {
  group: "Topics",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata147 = {
  group: "Topics",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata148 = {
  group: "Topic forms",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata149 = {
  group: "Topic forms",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata150 = {
  group: "Topic forms",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata151 = {
  group: "Topic forms",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata152 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata153 = {
  group: "Webhooks",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata154 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata155 = {
  group: "Webhooks",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata156 = {
  group: "Webhooks",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata157 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata158 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata159 = {
  group: "WhatsApp flows",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata160 = {
  group: "WhatsApp flows",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata161 = {
  group: "WhatsApp flows",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata162 = {
  group: "WhatsApp",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata163 = {
  group: "WhatsApp",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata164 = {
  group: "WhatsApp",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata165 = {
  group: "WhatsApp",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata166 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata167 = {
  group: "WhatsApp setup links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata168 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata169 = {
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
  agentsGetProcedureRun: operationMetadata5,
  agentsListProcedures: operationMetadata5,
  agentsGetProcedure: operationMetadata5,
  agentsStartProcedureRun: operationMetadata9,
  agentsPublish: operationMetadata4,
  agentsPublishReview: operationMetadata5,
  agentsReadiness: operationMetadata5,
  agentsRerunTests: operationMetadata4,
  agentsListVersions: operationMetadata3,
  agentsPublishVersion: operationMetadata4,
  agentsGetVersion: operationMetadata5,
  agentsListModels: operationMetadata5,
  analyticsGetChannelStats: operationMetadata10,
  analyticsGetDeliveryMetrics: operationMetadata10,
  analyticsExportData: operationMetadata11,
  analyticsGetHourlyDistribution: operationMetadata10,
  analyticsGetStats: operationMetadata10,
  analyticsGetTopContacts: operationMetadata10,
  apiKeysList: operationMetadata12,
  apiKeysCreate: operationMetadata13,
  apiKeysGet: operationMetadata14,
  apiKeysUpdate: operationMetadata15,
  apiKeysGetActivity: operationMetadata12,
  apiKeysRevoke: operationMetadata13,
  apiKeysRotate: operationMetadata13,
  apiKeysGetStats: operationMetadata14,
  approvalRequestsCreate: operationMetadata16,
  approvalRequestsGet: operationMetadata17,
  approvalRequestsApprove: operationMetadata16,
  approvalRequestsReject: operationMetadata16,
  approvalRequestsApproveAll: operationMetadata16,
  approvalRequestsPropose: operationMetadata16,
  attachmentsList: operationMetadata18,
  attachmentsGetById: operationMetadata18,
  attachmentsRemove: operationMetadata19,
  attachmentsDownloadUrl: operationMetadata18,
  brandsList: operationMetadata20,
  brandsCreate: operationMetadata21,
  brandsGet: operationMetadata20,
  brandsRemove: operationMetadata22,
  brandsUpdate: operationMetadata23,
  brandsSetDefault: operationMetadata21,
  callsList: operationMetadata24,
  callsPlace: operationMetadata25,
  callsGet: operationMetadata26,
  callsCancel: operationMetadata27,
  callsGetRecording: operationMetadata26,
  campaignsList: operationMetadata28,
  campaignsCreate: operationMetadata29,
  campaignsGet: operationMetadata30,
  campaignsUpdate: operationMetadata31,
  campaignsArchive: operationMetadata29,
  campaignsListRuns: operationMetadata28,
  campaignsScheduleRun: operationMetadata32,
  campaignsGetRun: operationMetadata30,
  campaignsCancelRun: operationMetadata29,
  campaignsPauseRun: operationMetadata29,
  campaignsListRecipients: operationMetadata28,
  campaignsGetRunReport: operationMetadata30,
  campaignsResumeRun: operationMetadata29,
  campaignsPreview: operationMetadata29,
  campaignsSendTest: operationMetadata29,
  contactGroupsList: operationMetadata33,
  contactGroupsCreate: operationMetadata34,
  contactGroupsGetById: operationMetadata35,
  contactGroupsRemove: operationMetadata36,
  contactGroupsUpdate: operationMetadata37,
  contactGroupsEvaluateDynamic: operationMetadata34,
  contactGroupsGetMembers: operationMetadata33,
  contactGroupsAddMembers: operationMetadata34,
  contactGroupsRemoveMembers: operationMetadata36,
  contactGroupsPreview: operationMetadata34,
  contactsList: operationMetadata38,
  contactsCreate: operationMetadata39,
  contactsGet: operationMetadata40,
  contactsRemove: operationMetadata41,
  contactsUpdate: operationMetadata42,
  contactsGetActivityTimeline: operationMetadata38,
  contactsGetEngagement: operationMetadata40,
  contactEventsListEvents: operationMetadata43,
  contactsGetGroupMemberships: operationMetadata38,
  contactsAddIdentity: operationMetadata39,
  contactsRemoveIdentity: operationMetadata41,
  contactsSetConsent: operationMetadata44,
  contactsMerge: operationMetadata39,
  contactsMergeByConnection: operationMetadata39,
  contactsAddTags: operationMetadata39,
  contactsRemoveTags: operationMetadata41,
  contactsBulkDelete: operationMetadata39,
  contactsBulkUpdateStatus: operationMetadata39,
  contactsBulkUpdateTags: operationMetadata39,
  contactsExport: operationMetadata39,
  contactsFind: operationMetadata39,
  contactsFindOrCreate: operationMetadata39,
  contactsStartImport: operationMetadata45,
  contactsGetImportJob: operationMetadata40,
  contactsPlanImport: operationMetadata39,
  conversationsList: operationMetadata46,
  conversationsCreate: operationMetadata47,
  conversationsGetById: operationMetadata48,
  conversationsUpdate: operationMetadata49,
  conversationsAddCategories: operationMetadata47,
  conversationsRemoveCategories: operationMetadata50,
  conversationsAddChannels: operationMetadata47,
  conversationsRemoveChannels: operationMetadata50,
  conversationsAddContacts: operationMetadata47,
  conversationsRemoveContacts: operationMetadata50,
  conversationsListMessages: operationMetadata46,
  conversationsAddTags: operationMetadata47,
  conversationsRemoveTags: operationMetadata50,
  customFieldsList: operationMetadata51,
  customFieldsCreate: operationMetadata52,
  customFieldsRemove: operationMetadata53,
  customFieldsUpdate: operationMetadata54,
  emailListBlocks: operationMetadata55,
  emailAddBlock: operationMetadata56,
  emailRemoveBlock: operationMetadata57,
  emailUpdateBlock: operationMetadata58,
  emailCheckBlocked: operationMetadata56,
  emailGetBlockLogs: operationMetadata55,
  emailGetCatchAllConfig: operationMetadata59,
  emailUpdateCatchAllConfig: operationMetadata58,
  emailGetCatchAllStats: operationMetadata59,
  emailListDomains: operationMetadata55,
  emailAddDomain: operationMetadata56,
  emailGetDomainById: operationMetadata59,
  emailRemoveDomain: operationMetadata57,
  emailUpdateDomainConfig: operationMetadata58,
  emailGetCustomTracking: operationMetadata59,
  emailEnableCustomTracking: operationMetadata56,
  emailDisableCustomTracking: operationMetadata57,
  emailGetCustomTrackingDomainConnect: operationMetadata59,
  emailBuildCustomTrackingDomainConnectApplyUrl: operationMetadata56,
  emailCompleteCustomTrackingDomainConnect: operationMetadata56,
  emailRecheckCustomTracking: operationMetadata56,
  emailSetDefaultDomain: operationMetadata56,
  emailGetDeliverabilityInsights: operationMetadata59,
  emailDisableCatchAll: operationMetadata56,
  emailGetDomainConnect: operationMetadata59,
  emailBuildDomainConnectApplyUrl: operationMetadata56,
  emailCompleteDomainConnect: operationMetadata56,
  emailEnableCatchAll: operationMetadata56,
  emailEnableReceiving: operationMetadata56,
  emailGetReceivingStatus: operationMetadata59,
  emailDetectRegistrar: operationMetadata56,
  emailRotateDomainDkim: operationMetadata60,
  emailGetDomainVerification: operationMetadata59,
  emailAdvanceDomainVerification: operationMetadata56,
  emailGetDomainWarming: operationMetadata59,
  emailCreateDomainWarmingPlan: operationMetadata56,
  emailCancelDomainWarmingBatch: operationMetadata57,
  emailCompleteDomainWarming: operationMetadata56,
  emailPauseDomainWarming: operationMetadata56,
  emailUpdateDomainWarmingPolicy: operationMetadata58,
  emailResumeDomainWarming: operationMetadata56,
  emailListForwardingRules: operationMetadata59,
  emailCreateForwardingRule: operationMetadata56,
  emailDeleteForwardingRule: operationMetadata57,
  emailUpdateForwardingRule: operationMetadata58,
  emailGetForwardingLog: operationMetadata55,
  emailGetOnboardingReview: operationMetadata59,
  emailReapplyOnboardingReview: operationMetadata56,
  emailRespondToOnboardingInformationRequest: operationMetadata56,
  emailListSenders: operationMetadata55,
  emailAddSender: operationMetadata60,
  emailGetSender: operationMetadata59,
  emailRemoveSender: operationMetadata57,
  emailUpdateSender: operationMetadata58,
  emailSetDefaultSender: operationMetadata56,
  emailCheckSenderVerification: operationMetadata59,
  emailGetStats: operationMetadata59,
  emailListSuppressions: operationMetadata55,
  emailRemoveSuppression: operationMetadata57,
  emailCountSuppressions: operationMetadata59,
  emailGetTrackingDefaults: operationMetadata59,
  emailUpdateTrackingDefaults: operationMetadata58,
  emailGetRecipientTrackingPreference: operationMetadata59,
  emailUpdateRecipientTrackingPreference: operationMetadata58,
  eventsCreate: operationMetadata61,
  eventsBatch: operationMetadata61,
  feedbackSend: operationMetadata62,
  integrationsList: operationMetadata63,
  integrationsInstall: operationMetadata64,
  integrationsGet: operationMetadata65,
  integrationsRemove: operationMetadata66,
  integrationsUpdate: operationMetadata67,
  integrationsListCalendars: operationMetadata65,
  integrationsListTools: operationMetadata63,
  integrationsReadTool: operationMetadata65,
  integrationCatalogList: operationMetadata68,
  integrationCatalogPrepare: operationMetadata69,
  integrationCatalogSearch: operationMetadata70,
  journeysList: operationMetadata71,
  journeysCreate: operationMetadata72,
  journeysGet: operationMetadata73,
  journeysRemove: operationMetadata74,
  journeysUpdate: operationMetadata75,
  journeysArchive: operationMetadata72,
  journeysReplaceDraft: operationMetadata76,
  journeysPause: operationMetadata72,
  journeysPublish: operationMetadata72,
  journeysResume: operationMetadata72,
  journeysListRuns: operationMetadata71,
  journeysGetRun: operationMetadata73,
  journeysStats: operationMetadata73,
  journeysGetVersion: operationMetadata73,
  logsList: operationMetadata77,
  logsGet: operationMetadata78,
  mailboxesList: operationMetadata79,
  mailboxesCreate: operationMetadata80,
  mailboxesGet: operationMetadata81,
  mailboxesRemove: operationMetadata82,
  mailboxesUpdate: operationMetadata83,
  mailboxesListActions: operationMetadata79,
  mailboxesGetAction: operationMetadata81,
  mailboxesApproveAction: operationMetadata84,
  mailboxesCancelAction: operationMetadata84,
  mailboxesDenyAction: operationMetadata84,
  mailboxesRetryAction: operationMetadata84,
  mailboxesListAddresses: operationMetadata81,
  mailboxesGetAgentActivity: operationMetadata81,
  mailboxesListAutomatedSends: operationMetadata79,
  mailboxesGetAutomatedSend: operationMetadata81,
  mailboxesListDrafts: operationMetadata79,
  mailboxesCreateDraft: operationMetadata84,
  mailboxesGetDraft: operationMetadata81,
  mailboxesDeleteDraft: operationMetadata82,
  mailboxesUpdateDraft: operationMetadata83,
  mailboxesScheduleDraft: operationMetadata84,
  mailboxesSendDraft: operationMetadata80,
  mailboxesChangeDraftSender: operationMetadata84,
  mailboxesCreateEndpoint: operationMetadata84,
  mailboxesRemoveEndpoint: operationMetadata82,
  mailboxesUpdateEndpoint: operationMetadata83,
  mailboxesListEvents: operationMetadata79,
  mailboxesListFolders: operationMetadata81,
  mailboxesListGrants: operationMetadata79,
  mailboxesCreateGrant: operationMetadata84,
  mailboxesRevokeGrant: operationMetadata82,
  mailboxesUpdateGrant: operationMetadata83,
  mailboxesListImports: operationMetadata81,
  mailboxesGetImport: operationMetadata81,
  mailboxesDiscardImport: operationMetadata82,
  mailboxesStartImport: operationMetadata84,
  mailboxesDiscardImportUpload: operationMetadata82,
  mailboxesCompleteImportUpload: operationMetadata84,
  mailboxesSignImportUploadParts: operationMetadata84,
  mailboxesCreateImportUpload: operationMetadata84,
  mailboxesListInvites: operationMetadata81,
  mailboxesListLabels: operationMetadata81,
  mailboxesCreateLabel: operationMetadata84,
  mailboxesDeleteLabel: operationMetadata82,
  mailboxesUpdateLabel: operationMetadata83,
  mailboxesSendMessage: operationMetadata80,
  mailboxesGetMessage: operationMetadata81,
  mailboxesGetMessageAttachment: operationMetadata81,
  mailboxesCopyMessageAttachment: operationMetadata84,
  mailboxesForward: operationMetadata80,
  mailboxesGetMessageRaw: operationMetadata81,
  mailboxesReply: operationMetadata80,
  mailboxesReplyAll: operationMetadata80,
  mailboxesRsvp: operationMetadata80,
  mailboxesPause: operationMetadata84,
  mailboxesResume: operationMetadata84,
  mailboxesListScheduledSends: operationMetadata79,
  mailboxesUnscheduleSend: operationMetadata82,
  mailboxesRescheduleSend: operationMetadata83,
  mailboxesSendScheduledNow: operationMetadata84,
  mailboxesEmptySpam: operationMetadata84,
  mailboxesListSpamHeld: operationMetadata79,
  mailboxesDiscardSpamHeld: operationMetadata84,
  mailboxesListThreads: operationMetadata79,
  mailboxesGetThread: operationMetadata81,
  mailboxesDeleteThread: operationMetadata82,
  mailboxesUpdateThread: operationMetadata83,
  mailboxesGetThreadContent: operationMetadata79,
  mailboxesListThreadFilterApplications: operationMetadata81,
  mailboxesAddThreadLabels: operationMetadata84,
  mailboxesRemoveThreadLabels: operationMetadata82,
  mailboxesListThreadMessages: operationMetadata79,
  mailboxesListThreadNotes: operationMetadata79,
  mailboxesCreateNote: operationMetadata84,
  mailboxesDeleteNote: operationMetadata82,
  mailboxesUpdateNote: operationMetadata83,
  mailboxesGetThreadReader: operationMetadata81,
  mailboxesUnsubscribeThread: operationMetadata84,
  mailboxesEmptyTrash: operationMetadata84,
  mailboxesListOrganizationDrafts: operationMetadata79,
  mailboxesListFilters: operationMetadata81,
  mailboxesCreateFilter: operationMetadata84,
  mailboxesUpdateFilter: operationMetadata85,
  mailboxesDeleteFilter: operationMetadata82,
  mailboxesApplyFilter: operationMetadata84,
  mailboxesListFilterCatches: operationMetadata81,
  mailboxesCorrectFilterApplication: operationMetadata84,
  mailboxesUndoFilterCorrection: operationMetadata84,
  mailboxesPreviewSavedFilter: operationMetadata84,
  mailboxesTurnOnFilter: operationMetadata84,
  mailboxesListBundles: operationMetadata81,
  mailboxesOpenBundle: operationMetadata84,
  mailboxesDraftFilter: operationMetadata84,
  mailboxesImportGmailFilters: operationMetadata84,
  mailboxesPreviewGmailFilterImport: operationMetadata84,
  mailboxesListFilterHealth: operationMetadata81,
  mailboxesReorderFilters: operationMetadata85,
  mailboxesPreviewFilter: operationMetadata84,
  mailboxesGetFilterRun: operationMetadata81,
  mailboxesUndoFilterRun: operationMetadata84,
  mailboxesListFilterSuggestions: operationMetadata81,
  mailboxesProposeFilter: operationMetadata84,
  mailboxesAcceptFilterSuggestion: operationMetadata84,
  mailboxesDismissFilterSuggestion: operationMetadata84,
  mailboxesGetNeedsYou: operationMetadata79,
  mailboxesListSplits: operationMetadata81,
  mailboxesCreateSplit: operationMetadata84,
  mailboxesUpdateSplit: operationMetadata85,
  mailboxesDeleteSplit: operationMetadata82,
  mailboxesCountSplits: operationMetadata81,
  mailboxesListOrganizationThreads: operationMetadata79,
  mediaCreate: operationMetadata86,
  mediaGetById: operationMetadata87,
  mediaRemove: operationMetadata88,
  mediaComplete: operationMetadata86,
  mediaDownloadUrl: operationMetadata87,
  messagesList: operationMetadata89,
  messagesSend: operationMetadata90,
  messagesGet: operationMetadata91,
  messagesRemove: operationMetadata92,
  messagesGetContent: operationMetadata91,
  messagesListDeliveries: operationMetadata91,
  messagesGetEmail: operationMetadata91,
  messagesGetEvents: operationMetadata89,
  messagesGetStatus: operationMetadata91,
  scheduledMessagesList: operationMetadata93,
  scheduledMessagesCreate: operationMetadata94,
  scheduledMessagesGet: operationMetadata95,
  scheduledMessagesCancel: operationMetadata96,
  scheduledMessagesResume: operationMetadata96,
  messagesValidateEmail: operationMetadata97,
  namespacesList: operationMetadata98,
  namespacesCreate: operationMetadata99,
  namespacesGet: operationMetadata100,
  namespacesRemove: operationMetadata101,
  namespacesUpdate: operationMetadata102,
  namespacesListPortalLinks: operationMetadata98,
  namespacesCreatePortalLink: operationMetadata99,
  namespacesRevokePortalLink: operationMetadata101,
  namespacesAssignResource: operationMetadata99,
  namespacesRemoveResource: operationMetadata101,
  namespacesGetUsage: operationMetadata100,
  newslettersList: operationMetadata103,
  newslettersCreate: operationMetadata104,
  newslettersGet: operationMetadata103,
  newslettersRemove: operationMetadata105,
  newslettersUpdate: operationMetadata106,
  newsletterDomainsList: operationMetadata107,
  newsletterDomainsAdd: operationMetadata108,
  newsletterDomainsGet: operationMetadata109,
  newsletterDomainsRemove: operationMetadata110,
  newsletterIssuesList: operationMetadata111,
  newsletterIssuesCreate: operationMetadata112,
  newsletterIssuesUpdate: operationMetadata113,
  newsletterIssuesCheck: operationMetadata112,
  newsletterIssuesGet: operationMetadata111,
  newsletterIssuesHead: operationMetadata111,
  newsletterIssuesHistory: operationMetadata111,
  newsletterIssuesRemove: operationMetadata112,
  newsletterIssuesRender: operationMetadata112,
  newsletterIssuesSave: operationMetadata112,
  newsletterIssuesOpen: operationMetadata111,
  operationsList: operationMetadata114,
  operationsGet: operationMetadata115,
  operationsRetry: operationMetadata116,
  organizationsCreate: operationMetadata117,
  organizationsGet: operationMetadata118,
  organizationsUpdate: operationMetadata119,
  organizationsCreateAvatarUpload: operationMetadata117,
  organizationsGetProfile: operationMetadata118,
  organizationsDelete: operationMetadata120,
  organizationsAssignPersonalMailbox: operationMetadata117,
  organizationsInviteMember: operationMetadata117,
  organizationsGetPersonalMailboxAddressOptions: operationMetadata118,
  organizationsListPersonalMailboxAssignments: operationMetadata118,
  organizationsGetTrustTier: operationMetadata118,
  organizationsGetUsage: operationMetadata118,
  phoneNumbersListPhoneNumbers: operationMetadata121,
  phoneNumbersPurchaseNumber: operationMetadata122,
  phoneNumbersGetPhoneNumber: operationMetadata121,
  phoneNumbersReleasePhoneNumber: operationMetadata123,
  phoneNumbersSetPhoneNumberVoice: operationMetadata124,
  phoneNumbersSearchAvailableNumbers: operationMetadata121,
  policiesGetPolicy: operationMetadata125,
  policiesSetPolicy: operationMetadata126,
  policiesDeletePolicy: operationMetadata127,
  subscriptionsSubscribe: operationMetadata128,
  templateShareLinksGet: operationMetadata129,
  templateShareLinksCreate: operationMetadata130,
  templateShareLinksDelete: operationMetadata131,
  templateShareLinksRename: operationMetadata132,
  templateShareLinksUpdate: operationMetadata130,
  templatesList: operationMetadata133,
  templatesCreate: operationMetadata134,
  templatesGetById: operationMetadata135,
  templatesDelete: operationMetadata136,
  templatesUpdate: operationMetadata137,
  templatesListInputContracts: operationMetadata133,
  templatesGetInputContract: operationMetadata135,
  templatesPublish: operationMetadata134,
  templatesGetPublication: operationMetadata135,
  templatesRenderPublication: operationMetadata138,
  templateRegistrationsList: operationMetadata139,
  templateRegistrationsSubmit: operationMetadata140,
  templateRegistrationsGet: operationMetadata139,
  templatesGetGitRepository: operationMetadata135,
  templatesIssueGitCredential: operationMetadata138,
  templatesOpenWorkspace: operationMetadata138,
  templatesPatchWorkspace: operationMetadata141,
  templatesPutWorkspaceAsset: operationMetadata142,
  templatesCheckWorkspace: operationMetadata138,
  templatesResolveWorkspaceConflict: operationMetadata134,
  templatesDiffWorkspace: operationMetadata138,
  templatesRenderWorkspaceFixture: operationMetadata138,
  templatesWorkspaceHistory: operationMetadata135,
  templatesAttachWorkspaceResource: operationMetadata134,
  templatesRemoveWorkspaceResource: operationMetadata134,
  templatesRestoreWorkspace: operationMetadata134,
  templatesSaveWorkspace: operationMetadata134,
  templatesListFamilies: operationMetadata133,
  templatesCreateFamily: operationMetadata138,
  templatesGetFamily: operationMetadata135,
  templatesDeleteFamily: operationMetadata136,
  templatesRenameFamily: operationMetadata137,
  templatesAttachFamilyMember: operationMetadata138,
  templatesDetachFamilyMember: operationMetadata136,
  templatesCreateFamilyFromTemplate: operationMetadata138,
  templatesCreateFromBrief: operationMetadata134,
  templatesCreateFromWebsite: operationMetadata134,
  templatesDeleteProject: operationMetadata136,
  templatesAddEntry: operationMetadata138,
  templatesSuggestStarters: operationMetadata138,
  topicsList: operationMetadata143,
  topicsCreate: operationMetadata144,
  topicsGet: operationMetadata145,
  topicsRemove: operationMetadata146,
  topicsUpdate: operationMetadata147,
  topicsSetDefault: operationMetadata144,
  topicFormsList: operationMetadata148,
  topicFormsCreate: operationMetadata149,
  topicFormsGet: operationMetadata148,
  topicFormsRemove: operationMetadata150,
  topicFormsUpdate: operationMetadata151,
  topicsListSubscriptions: operationMetadata143,
  topicsSetSubscriptions: operationMetadata144,
  topicsCheckSubscription: operationMetadata145,
  webhooksList: operationMetadata152,
  webhooksCreate: operationMetadata153,
  webhooksGet: operationMetadata154,
  webhooksRemove: operationMetadata155,
  webhooksUpdate: operationMetadata156,
  webhooksRetryDelivery: operationMetadata153,
  webhooksGetLogs: operationMetadata152,
  webhooksRegenerateSecret: operationMetadata153,
  webhooksGetSecret: operationMetadata154,
  webhooksGetStats: operationMetadata154,
  webhooksTest: operationMetadata153,
  whatsappListAccounts: operationMetadata157,
  whatsappGetAccount: operationMetadata158,
  whatsappFlowsList: operationMetadata159,
  whatsappFlowsCreate: operationMetadata160,
  whatsappFlowsGet: operationMetadata159,
  whatsappFlowsSetEndpoint: operationMetadata161,
  whatsappFlowsRotateEndpointSecret: operationMetadata160,
  whatsappFlowsListRegistrations: operationMetadata159,
  whatsappFlowsRegister: operationMetadata160,
  whatsappFlowsListVersions: operationMetadata159,
  whatsappFlowsRecordVersion: operationMetadata160,
  whatsappFlowsRotateEncryptionKey: operationMetadata160,
  whatsappGetMarketingLimit: operationMetadata158,
  whatsappUpdateMarketingLimit: operationMetadata162,
  whatsappGetMediaDownloadUrl: operationMetadata158,
  whatsappListNumbers: operationMetadata157,
  whatsappGetNumber: operationMetadata158,
  whatsappDisconnectNumber: operationMetadata163,
  whatsappUpdateNumber: operationMetadata164,
  whatsappReleaseNumber: operationMetadata165,
  whatsappSetDefaultNumber: operationMetadata165,
  whatsappSyncNumberStatus: operationMetadata165,
  whatsappGetServiceWindowBilling: operationMetadata158,
  whatsappGetServiceWindowStatus: operationMetadata158,
  whatsappSetupLinksList: operationMetadata166,
  whatsappSetupLinksCreate: operationMetadata167,
  whatsappSetupLinksGet: operationMetadata168,
  whatsappSetupLinksRevoke: operationMetadata167,
  whatsappCreateSignupSession: operationMetadata165,
  whatsappGetSignupSessionStatus: operationMetadata158,
  whatsappCompleteSignupSession: operationMetadata165,
  whatsappGetStats: operationMetadata158,
  whatsappGetTemplateStats: operationMetadata158,
  whoamiGet: operationMetadata169,
} as const;
