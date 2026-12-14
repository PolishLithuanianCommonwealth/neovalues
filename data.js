const categories = [
    "economics",
    "resource_management",
    "culture",
    "authority",
    "nation",
    "foreign",
    "technology",
    "social_control",
    "territorial_organization"
];

const categoryTitles = {
    "economics": "Economics",
    "resource_management": "Resource Management",
    "culture": "Culture",
    "authority": "Authority",
    "nation": "Nation",
    "foreign": "Foreign Policy",
    "technology": "Technology",
    "social_control": "Social Control",
    "territorial_organization": "Territorial Organization"
};

const categoryValues = {
    "economics": [
        "social_market",
        "rhine_capitalism",
        "paternalistic_capitalism",
        "social_solidarity_economy",
        "ordnungspolitik",
        "residualism",
        "basic_income_capitalism",
        "laissez_faire",
        "countereconomics",
        "state_capitalism",
        "state_socialism",
        "communal_planning",
        "municipal_socialism",
        "autonomous_commoning",
        "command_planning",
        "dirigisme",
        "keynesianism",
        "third_way",
        "neo_corporatism",
        "corporatism",
        "social_corporatism",
        "yellow_socialism",
        "mutualism",
        "guild_socialism",
        "syndicalism",
        "market_socialism",
        "gift_economy",
        "council_planning",
        "cyber_council_planning",
        "communization",
        "utopian_socialism",
        "mutual_distributism",
        "social_distributism",
        "agrarian_socialism",
        "distributism",
        "feudalism",
        "cameralism",
        "free_market_distributism",
        "parecon",
        "corporatocracy",
        "hierarchical_communism",
        "cybernetic_socialism",
        "ghent_system",
        "national_distributism",
        "barter_trade",
        "social_credit",
        "integral_humanism"
    ],
    "resource_management": [
        "Voluntaryism",
        "lvt",
        "mixed_lvt",
        "tariff_funding",
        "fair_tax",
        "flat_taxation",
        "Progressive_Taxation",
        "Confiscatory_Taxation",
        "state_rationing",
        "free_access",
        "labor_vouchers",
        "commons_stewardship",
        "regressive_taxation",
        "state_enterprise_revenue",
        "negative_income_taxation",
        "tributary_system",
        "circulus"
    ],
    "culture": [
        "postmodernism",
        "civil_liberalism",
        "progressivism",
        "social_progressivism",
        "revolutionary_progressivism",
        "proletarian_culture",
        "conservative_liberalism",
        "liberal_conservatism",
        "progressive_conservatism",
        "conservatism",
        "traditionalist_conservatism",
        "reactionaryism",
        "paleoconservatism",
        "neoreactionaryism",
        "religious_traditionalism",
        "perennial_traditionalism",
        "reactionary_modernism",
        "alternative_modernism",
        "secular_humanism",
        "amoralism"
    ],
    "authority": [
        "theocracy",
        "absolute",
        "ethical_statism",
        "religious_authoritarianism",
        "autocracy",
        "anarchism",
        "partocracy",
        "vanguardism",
        "referendum_democracy",
        "councilism",
        "communalism",
        "digital_democracy",
        "constitutional",
        "minarchism",
        "meritocracy",
        "technocracy",
        "stratocracy",
        "aristocracy",
        "anarcho_monarchism",
        "neocameralism",
        "syndicracy",
        "demarchy",
        "polycentrism",
        "oligarchy",
        "semi_constitutional",
        "ochlocracy",
        "kratocracy",
        "noocracy",
        "anocracy",
        "scientocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
    ],
    "nation": [
        "Cosmopolitanism",
        "civic_nationalism",
        "cultural_nationalism",
        "religious_nationalism",
        "ethnic_nationalism",
        "pan_nationalism",
        "racial_nationalism",
        "Tribalism",
        "egoism",
        "communitarianism",
        "romantic_nationalism",
        "civilizationism",
        "multiculturalism",
        "dynastic_loyalty"
    ],
    "foreign": [
        "Isolationism",
        "Non_Interventionism",
        "Realpolitik",
        "Imperialism",
        "Interventionism",
        "Globalism",
        "armed_neutrality",
        "Internationalism",
        "proletarian_internationalism",
        "alter_globalism",
        "irredentism",
        "pacifism",
        "mercantilism",
        "settlerism",
        "neo_colonialism"
    ],
    "technology": [
        "primitivism",
        "neoluddism",
        "agrarianism",
        "conservationism",
        "environmentalism",
        "instrumentalism",
        "industrialism",
        "post_industrialism",
        "ecomodernism",
        "technogaianism",
        "prometheanism",
        "cosmism",
        "technocapitalism",
        "extropianism",
        "techno_fatalism",
        "transhumanism",
        "posthumanism",
        "convivialism",
        "digital_commons"
    ],
    "social_control": [
        "civil_libertarianism",
        "permissivism",
        "civic_paternalism",
        "legal_moralism",
        "securitism",
        "disciplinarianism",
        "regimentalism",
        "totalism",
        "retributivism",
        "reputationalism",
        "rehabilitationism",
        "restorative_justice"
    ],
    "territorial_organization": [
        "municipalism",
        "confederalism",
        "federalism",
        "regionalism",
        "centralism",
        "hypercentralism",
        "subsidiarity",
        "non_territorial_autonomy",
        "suzerainty",
        "anti_organizationalism",
        "patchwork"
    ]
};

const subCategories = {
    "economics": {
        "welfare": [
            "social_market",
            "rhine_capitalism",
            "paternalistic_capitalism",
            "social_solidarity_economy",
            "ordnungspolitik",
            "residualism",
            "basic_income_capitalism",
            "ghent_system"
        ],
        "regulated": [
            "state_capitalism",
            "dirigisme",
            "keynesianism",
            "third_way",
            "neo_corporatism",
            "cameralism",
            "corporatocracy"
        ],
        "free_cap": [
            "laissez_faire",
            "countereconomics"
        ],
        "socialists": [
            "state_socialism",
            "communization",
            "utopian_socialism",
            "syndicalism",
            "guild_socialism",
            "parecon",
            "cybernetic_socialism",
            "gift_economy",
            "council_planning",
            "cyber_council_planning",
            "command_planning",
            "autonomous_commoning",
            "municipal_socialism",
            "communal_planning"
        ],
        "market_left": [
            "agrarian_socialism",
            "mutualism",
            "market_socialism"
        ],
        "corporatists": [
            "corporatism",
            "social_corporatism",
            "yellow_socialism",
            "hierarchical_communism"
        ],
        "distributist": [
            "distributism",
            "social_distributism",
            "mutual_distributism",
            "free_market_distributism",
            "feudalism",
            "national_distributism",
            "integral_humanism",
            "social_credit"
        ],
        "non_monetary": [
            "barter_trade"
        ]
    },
    "resource_management": {
        "standard_tax": [
            "flat_taxation",
            "Progressive_Taxation",
            "negative_income_taxation"
        ],
        "georgist_tax": [
            "lvt",
            "mixed_lvt"
        ],
        "indirect_tax": [
            "tariff_funding",
            "fair_tax",
            "circulus"
        ],
        "regressive_tax": [
            "regressive_taxation",
            "tributary_system"
        ],
        "redistributive_tax": [
            "Confiscatory_Taxation",
            "labor_vouchers",
            "commons_stewardship",
            "free_access"
        ],
        "state_revenue": [
            "state_enterprise_revenue",
            "state_rationing"
        ],
        "voluntary_tax": [
            "Voluntaryism"
        ]
    },
    "culture": {
        "progressive": [
            "progressivism",
            "social_progressivism",
            "civil_liberalism",
            "postmodernism",
            "secular_humanism",
            "revolutionary_progressivism",
            "proletarian_culture"
        ],
        "mainstreamcon": [
            "conservatism",
            "liberal_conservatism",
            "progressive_conservatism",
            "conservative_liberalism"
        ],
        "oldways": [
            "reactionaryism",
            "paleoconservatism",
            "traditionalist_conservatism"
        ],
        "neoold": [
            "neoreactionaryism",
            "reactionary_modernism",
            "religious_traditionalism",
            "perennial_traditionalism",
            "alternative_modernism"
        ],
        "anti_moral": [
            "amoralism"
        ]
    },
    "authority": {
        "divine": [
            "theocracy",
            "absolute",
            "religious_authoritarianism"
        ],
        "auth": [
            "ethical_statism",
            "autocracy",
            "partocracy",
            "stratocracy",
            "technocracy",
            "meritocracy",
            "aristocracy",
            "neocameralism",
            "oligarchy",
            "semi_constitutional",
            "kratocracy",
            "noocracy",
            "anocracy",
            "scientocracy",
            "vanguardism"
        ],
        "mainstreampower": [
            "referendum_democracy",
            "councilism",
            "communalism",
            "digital_democracy",
            "minarchism",
            "constitutional",
            "demarchy",
            "ochlocracy",
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "functional_rep": [
            "syndicracy"
        ],
        "anarch": [
            "anarcho_monarchism",
            "anarchism",
            "polycentrism"
        ]
    },
    "nation": {
        "global": [
            "Cosmopolitanism"
        ],
        "modnat": [
            "civic_nationalism",
            "cultural_nationalism",
            "romantic_nationalism",
            "religious_nationalism",
            "civilizationism",
            "communitarianism",
            "multiculturalism",
            "dynastic_loyalty"
        ],
        "hitler": [
            "ethnic_nationalism",
            "pan_nationalism",
            "racial_nationalism",
            "Tribalism"
        ],
        "individualist": [
            "egoism"
        ]
    },
    "foreign": {
        "close": [
            "Isolationism",
            "Non_Interventionism",
            "armed_neutrality"
        ],
        "neolib": [
            "Interventionism",
            "Globalism",
            "Internationalism",
            "alter_globalism",
            "proletarian_internationalism"
        ],
        "expansionist": [
            "Imperialism",
            "Realpolitik",
            "irredentism",
            "mercantilism",
            "settlerism",
            "neo_colonialism"
        ],
        "pacifist": [
            "pacifism"
        ]
    },
    "technology": {
        "anti_tech": [
            "primitivism",
            "neoluddism",
            "agrarianism"
        ],
        "eco_stewardship": [
            "conservationism",
            "environmentalism",
            "convivialism",
            "digital_commons"
        ],
        "industrial_core": [
            "instrumentalism",
            "industrialism",
            "post_industrialism",
            "ecomodernism"
        ],
        "accelerationist": [
            "prometheanism",
            "technocapitalism",
            "extropianism",
            "techno_fatalism",
            "cosmism"
        ],
        "post_biological": [
            "transhumanism",
            "posthumanism",
            "technogaianism"
        ]
    },
    "social_control": {
        "libertarian_sc": [
            "civil_libertarianism",
            "permissivism",
            "restorative_justice"
        ],
        "paternal_sc": [
            "civic_paternalism",
            "legal_moralism"
        ],
        "surveillance_sc": [
            "securitism",
            "disciplinarianism",
            "retributivism",
            "rehabilitationism"
        ],
        "regime_sc": [
            "regimentalism",
            "totalism"
        ],
        "communal_sc": [
            "reputationalism"
        ]
    },
    "territorial_organization": {
        "decentralist": [
            "municipalism",
            "confederalism",
            "anti_organizationalism",
            "patchwork"
        ],
        "balanced_territory": [
            "federalism",
            "regionalism",
            "subsidiarity",
            "suzerainty",
            "non_territorial_autonomy"
        ],
        "centralist": [
            "centralism",
            "hypercentralism"
        ]
    }
};

const incompatibleSubCategories = {
    "welfare": [
        "socialists"
    ],
    "socialists": [
        "welfare",
        "free_cap"
    ],
    "free_cap": [
        "socialists"
    ],
    "standard_tax": [
        "redistributive_tax"
    ],
    "indirect_tax": [
        "redistributive_tax"
    ],
    "regressive_tax": [
        "redistributive_tax"
    ],
    "redistributive_tax": [
        "standard_tax",
        "indirect_tax",
        "regressive_tax",
        "voluntary_tax"
    ],
    "state_revenue": [
        "voluntary_tax"
    ],
    "voluntary_tax": [
        "redistributive_tax",
        "state_revenue"
    ],
    "progressive": [
        "oldways",
        "neoold"
    ],
    "oldways": [
        "progressive"
    ],
    "neoold": [
        "progressive",
        "mainstreamcon"
    ],
    "mainstreamcon": [
        "neoold"
    ],
    "divine": [
        "mainstreampower",
        "anarch"
    ],
    "mainstreampower": [
        "divine",
        "auth"
    ],
    "auth": [
        "mainstreampower",
        "anarch"
    ],
    "anarch": [
        "auth",
        "divine"
    ],
    "global": [
        "hitler"
    ],
    "hitler": [
        "global"
    ],
    "close": [
        "neolib"
    ],
    "neolib": [
        "close"
    ],
    "libertarian_sc": [
        "regime_sc"
    ],
    "regime_sc": [
        "libertarian_sc"
    ],
    "decentralist": [
        "centralist"
    ],
    "centralist": [
        "decentralist"
    ],
    "anti_tech": [
        "accelerationist",
        "post_biological"
    ],
    "accelerationist": [
        "anti_tech"
    ],
    "post_biological": [
        "anti_tech"
    ]
};

const ideologies = {
    "National Syndicalism": {
        "economics": [
            "syndicalism",
            "hierarchical_communism"
        ],
        "culture": [
            "reactionary_modernism",
            "alternative_modernism"
        ],
        "authority": [
            "ethical_statism",
            "syndicracy"
        ],
        "nation": "romantic_nationalism",
        "social_control": "regimentalism",
        "territorial_organization": "centralism"
    },
    "Brazilian Integralism": {
        "economics": "corporatism",
        "culture": "religious_traditionalism",
        "authority": "religious_authoritarianism",
        "nation": "cultural_nationalism",
        "social_control": "disciplinarianism",
        "territorial_organization": "centralism"
    },
    "Italian Fascism": {
        "economics": "corporatism",
        "culture": "reactionary_modernism",
        "authority": "ethical_statism",
        "nation": "romantic_nationalism",
        "foreign": [
            "Imperialism",
            "settlerism"
        ],
        "technology": "industrialism",
        "social_control": "totalism",
        "territorial_organization": "centralism"
    },
    "Evolianism": {
        "economics": "feudalism",
        "culture": "perennial_traditionalism",
        "authority": "aristocracy",
        "nation": "civilizationism",
        "foreign": "Imperialism",
        "technology": "techno_fatalism",
        "social_control": "disciplinarianism"
    },
    "Futurism": {
        "economics": "corporatism",
        "culture": "alternative_modernism",
        "authority": "technocracy",
        "nation": "romantic_nationalism",
        "foreign": "Imperialism",
        "technology": "prometheanism"
    },
    "National-Socialism": {
        "economics": [
            "dirigisme",
            "state_capitalism",
            "corporatism"
        ],
        "culture": "reactionary_modernism",
        "authority": "ethical_statism",
        "nation": [
            "pan_nationalism",
            "racial_nationalism"
        ],
        "foreign": [
            "Imperialism",
            "settlerism"
        ],
        "technology": "industrialism",
        "social_control": "totalism",
        "territorial_organization": [
            "hypercentralism",
            "centralism"
        ]
    },
    "Agrarian Fascism": {
        "economics": "agrarian_socialism",
        "culture": "traditionalist_conservatism",
        "authority": [
            "autocracy",
            "ethical_statism"
        ],
        "nation": "romantic_nationalism",
        "technology": "agrarianism",
        "social_control": "disciplinarianism"
    },
    "Strasserism": {
        "economics": [
            "social_corporatism",
            "guild_socialism"
        ],
        "culture": "reactionary_modernism",
        "authority": "ethical_statism",
        "nation": [
            "ethnic_nationalism",
            "racial_nationalism"
        ],
        "technology": [
            "agrarianism",
            "instrumentalism"
        ],
        "social_control": "regimentalism",
        "territorial_organization": "centralism"
    },
    "Falangism": {
        "economics": [
            "corporatism",
            "yellow_socialism"
        ],
        "culture": "traditionalist_conservatism",
        "authority": [
            "ethical_statism",
            "syndicracy"
        ],
        "nation": [
            "religious_nationalism",
            "romantic_nationalism"
        ],
        "foreign": "Imperialism",
        "social_control": "regimentalism",
        "territorial_organization": "centralism"
    },
    "Sansepolcrismo": {
        "economics": "corporatism",
        "culture": "progressivism",
        "authority": "autocracy",
        "nation": "civic_nationalism",
        "foreign": "Imperialism",
        "technology": "industrialism"
    },
    "Ecofascism": {
        "economics": "dirigisme",
        "culture": "reactionaryism",
        "authority": "ethical_statism",
        "nation": "ethnic_nationalism",
        "foreign": "Isolationism",
        "technology": [
            "conservationism",
            "primitivism"
        ],
        "social_control": "totalism"
    },
    "Sorelianism": {
        "economics": [
            "syndicalism",
            "hierarchical_communism"
        ],
        "culture": "alternative_modernism",
        "authority": "ethical_statism",
        "nation": "cultural_nationalism",
        "foreign": "Realpolitik"
    },
    "Legionarism": {
        "economics": [
            "corporatism",
            "social_corporatism"
        ],
        "culture": [
            "religious_traditionalism",
            "alternative_modernism"
        ],
        "authority": "ethical_statism",
        "nation": [
            "religious_nationalism",
            "romantic_nationalism"
        ],
        "social_control": "regimentalism",
        "territorial_organization": [
            "regionalism",
            "centralism"
        ]
    },
    "Peronism": {
        "economics": [
            "dirigisme",
            "social_corporatism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": "progressive_conservatism",
        "nation": [
            "cultural_nationalism",
            "civic_nationalism"
        ],
        "foreign": "Non_Interventionism",
        "social_control": "civic_paternalism"
    },
    "Techno-Fascism": {
        "economics": "corporatism",
        "culture": "reactionary_modernism",
        "authority": "ethical_statism",
        "nation": "cultural_nationalism",
        "foreign": "Imperialism",
        "technology": "transhumanism"
    },
    "National Solidarity": {
        "economics": "yellow_socialism",
        "culture": "reactionary_modernism",
        "authority": "autocracy",
        "nation": "cultural_nationalism",
        "foreign": "Imperialism"
    },
    "Clerical Fascism": {
        "economics": "corporatism",
        "culture": "religious_traditionalism",
        "authority": "religious_authoritarianism",
        "nation": "religious_nationalism",
        "foreign": [
            "Imperialism",
            "Realpolitik"
        ],
        "social_control": [
            "legal_moralism",
            "disciplinarianism",
            "regimentalism"
        ],
        "territorial_organization": "centralism"
    },
    "Rexism": {
        "economics": "corporatism",
        "culture": "religious_traditionalism",
        "authority": "religious_authoritarianism",
        "nation": "religious_nationalism",
        "foreign": "armed_neutrality"
    },
    "Ba'athism": {
        "economics": "state_capitalism",
        "resource_management": [
            "state_enterprise_revenue",
            "Progressive_Taxation"
        ],
        "culture": "alternative_modernism",
        "authority": "autocracy",
        "nation": "pan_nationalism",
        "foreign": "Imperialism"
    },
    "Cosmist Vanguardism": {
        "economics": "state_capitalism",
        "culture": "alternative_modernism",
        "authority": "ethical_statism",
        "nation": "pan_nationalism",
        "technology": "extropianism"
    },
    "Duginism": {
        "economics": "corporatism",
        "culture": "perennial_traditionalism",
        "authority": "noocracy",
        "nation": "civilizationism",
        "foreign": "Imperialism",
        "social_control": "legal_moralism",
        "territorial_organization": "suzerainty"
    },
    "Fiumanism": {
        "economics": "social_corporatism",
        "culture": [
            "alternative_modernism",
            "reactionary_modernism"
        ],
        "authority": [
            "ethical_statism",
            "autocracy"
        ],
        "nation": "romantic_nationalism",
        "foreign": "Non_Interventionism",
        "social_control": "permissivism"
    },
    "Eneasism": {
        "economics": [
            "dirigisme",
            "state_capitalism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": [
            "traditionalist_conservatism",
            "conservatism"
        ],
        "authority": "technocracy",
        "nation": "cultural_nationalism",
        "foreign": [
            "armed_neutrality",
            "Realpolitik"
        ],
        "technology": "industrialism",
        "social_control": [
            "disciplinarianism",
            "legal_moralism"
        ],
        "territorial_organization": "centralism"
    },
    "Social Nationalism": {
        "economics": [
            "rhine_capitalism",
            "social_market"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": [
            "traditionalist_conservatism",
            "religious_traditionalism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic",
            "partocracy"
        ],
        "nation": [
            "cultural_nationalism",
            "religious_nationalism"
        ],
        "foreign": "Realpolitik",
        "technology": "industrialism",
        "social_control": "legal_moralism",
        "territorial_organization": "centralism"
    },
    "Ethnocacerismo": {
        "economics": [
            "state_socialism",
            "agrarian_socialism"
        ],
        "resource_management": "state_rationing",
        "culture": [
            "reactionaryism",
            "traditionalist_conservatism"
        ],
        "authority": "stratocracy",
        "nation": [
            "racial_nationalism",
            "ethnic_nationalism"
        ],
        "foreign": [
            "Imperialism",
            "Realpolitik"
        ],
        "technology": [
            "industrialism",
            "instrumentalism"
        ],
        "social_control": "regimentalism",
        "territorial_organization": "centralism"
    },
    "National Primitivism": {
        "economics": [
            "corporatism",
            "distributism",
            "barter_trade"
        ],
        "resource_management": [
            "free_access",
            "commons_stewardship"
        ],
        "culture": [
            "reactionaryism",
            "perennial_traditionalism"
        ],
        "authority": [
            "ethical_statism",
            "autocracy"
        ],
        "nation": [
            "ethnic_nationalism",
            "Tribalism"
        ],
        "foreign": "Isolationism",
        "technology": "primitivism",
        "social_control": [
            "regimentalism",
            "disciplinarianism"
        ],
        "territorial_organization": [
            "centralism",
            "regionalism"
        ]
    },
    "Social-Bonapartism": {
        "economics": "dirigisme",
        "resource_management": "Progressive_Taxation",
        "culture": [
            "alternative_modernism",
            "reactionary_modernism",
            "progressive_conservatism"
        ],
        "authority": "autocracy",
        "nation": [
            "civic_nationalism",
            "cultural_nationalism"
        ],
        "foreign": "Imperialism",
        "technology": "industrialism",
        "social_control": "civic_paternalism",
        "territorial_organization": "centralism"
    },
    "Tridemism": {
        "economics": "dirigisme",
        "resource_management": [
            "lvt",
            "mixed_lvt"
        ],
        "authority": "meritocracy",
        "nation": "civic_nationalism",
        "foreign": "Realpolitik",
        "social_control": "civic_paternalism",
        "territorial_organization": "centralism"
    },
    "Nationalist Kemalism": {
        "economics": [
            "state_capitalism",
            "dirigisme"
        ],
        "resource_management": [
            "flat_taxation",
            "Progressive_Taxation"
        ],
        "culture": [
            "progressive_conservatism",
            "conservatism",
            "reactionary_modernism"
        ],
        "authority": [
            "ethical_statism",
            "autocracy",
            "partocracy"
        ],
        "nation": [
            "cultural_nationalism",
            "ethnic_nationalism"
        ],
        "foreign": [
            "Isolationism",
            "Realpolitik"
        ],
        "technology": "industrialism",
        "social_control": [
            "securitism",
            "disciplinarianism",
            "regimentalism"
        ],
        "territorial_organization": "centralism"
    },
    "National Collectivism": {
        "economics": [
            "command_planning",
            "state_socialism"
        ],
        "resource_management": "state_rationing",
        "culture": "reactionary_modernism",
        "authority": "ethical_statism",
        "nation": "ethnic_nationalism",
        "foreign": "Isolationism",
        "technology": [
            "instrumentalism",
            "industrialism"
        ],
        "social_control": "totalism",
        "territorial_organization": [
            "hypercentralism",
            "centralism"
        ]
    },
    "Nazi-Maoism": {
        "economics": "agrarian_socialism",
        "resource_management": "state_rationing",
        "culture": "reactionary_modernism",
        "authority": [
            "autocracy",
            "ethical_statism"
        ],
        "nation": "racial_nationalism",
        "foreign": "alter_globalism",
        "technology": [
            "instrumentalism",
            "industrialism"
        ],
        "social_control": [
            "totalism",
            "regimentalism"
        ],
        "territorial_organization": "centralism"
    },
    "Savinkovism": {
        "economics": [
            "dirigisme",
            "corporatism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": "reactionary_modernism",
        "authority": "autocracy",
        "nation": "romantic_nationalism",
        "foreign": [
            "Imperialism",
            "irredentism"
        ],
        "technology": "industrialism",
        "social_control": "regimentalism",
        "territorial_organization": "centralism"
    },
    "Mosleyism": {
        "economics": "corporatism",
        "culture": "reactionary_modernism",
        "authority": [
            "ethical_statism",
            "syndicracy"
        ],
        "nation": "civilizationism",
        "foreign": [
            "Imperialism",
            "mercantilism"
        ],
        "technology": "industrialism",
        "social_control": "regimentalism",
        "territorial_organization": "centralism"
    },
    "Revolutionary Nationalism": {
        "economics": [
            "guild_socialism",
            "syndicalism",
            "market_socialism"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "Confiscatory_Taxation"
        ],
        "culture": [
            "reactionary_modernism",
            "alternative_modernism"
        ],
        "authority": [
            "referendum_democracy",
            "councilism",
            "communalism",
            "syndicracy"
        ],
        "nation": [
            "ethnic_nationalism",
            "pan_nationalism",
            "racial_nationalism",
            "romantic_nationalism"
        ],
        "foreign": [
            "Internationalism",
            "alter_globalism",
            "irredentism"
        ],
        "social_control": [
            "securitism",
            "disciplinarianism",
            "regimentalism"
        ],
        "territorial_organization": [
            "federalism",
            "regionalism",
            "subsidiarity"
        ]
    },
    "Chilean National Socialism": {
        "economics": [
            "corporatism",
            "yellow_socialism"
        ],
        "culture": "reactionary_modernism",
        "authority": "ethical_statism",
        "nation": [
            "cultural_nationalism",
            "romantic_nationalism"
        ],
        "foreign": "Isolationism",
        "technology": [
            "instrumentalism",
            "industrialism"
        ],
        "social_control": "regimentalism",
        "territorial_organization": "centralism"
    },
    "Combinationism": {
        "economics": [
            "state_capitalism",
            "third_way",
            "social_corporatism"
        ],
        "culture": "reactionary_modernism",
        "authority": "ethical_statism",
        "nation": "romantic_nationalism",
        "technology": [
            "ecomodernism",
            "technogaianism"
        ],
        "social_control": "civil_libertarianism"
    },
    "Dattopanti Hindutva": {
        "economics": "integral_humanism",
        "resource_management": "tariff_funding",
        "culture": "religious_traditionalism",
        "authority": "syndicracy",
        "nation": "civilizationism",
        "foreign": "alter_globalism",
        "technology": "conservationism",
        "social_control": [
            "civic_paternalism",
            "legal_moralism"
        ],
        "territorial_organization": "regionalism"
    },
    "Maximalist Revisionism": {
        "economics": "corporatism",
        "culture": [
            "reactionary_modernism",
            "alternative_modernism"
        ],
        "authority": [
            "ethical_statism",
            "autocracy"
        ],
        "nation": "romantic_nationalism",
        "foreign": "settlerism",
        "territorial_organization": [
            "centralism",
            "hypercentralism"
        ]
    },
    "Volkism": {
        "economics": [
            "agrarian_socialism",
            "feudalism"
        ],
        "culture": "reactionaryism",
        "authority": "autocracy",
        "nation": [
            "romantic_nationalism",
            "ethnic_nationalism"
        ],
        "technology": "agrarianism",
        "social_control": "legal_moralism"
    },
    "Optimateism": {
        "economics": [
            "feudalism",
            "cameralism"
        ],
        "resource_management": [
            "regressive_taxation",
            "tributary_system"
        ],
        "culture": "traditionalist_conservatism",
        "authority": "aristocracy",
        "foreign": "Imperialism",
        "social_control": "legal_moralism"
    },
    "Integralism": {
        "economics": [
            "social_distributism",
            "distributism",
            "corporatism",
            "social_credit",
            "national_distributism"
        ],
        "culture": "religious_traditionalism",
        "authority": "religious_authoritarianism",
        "nation": "communitarianism",
        "territorial_organization": [
            "regionalism",
            "centralism",
            "subsidiarity"
        ]
    },
    "National Capitalism": {
        "economics": "laissez_faire",
        "resource_management": "tariff_funding",
        "culture": "reactionaryism",
        "authority": "autocracy",
        "nation": "cultural_nationalism",
        "foreign": "Imperialism"
    },
    "Carlism": {
        "economics": [
            "distributism",
            "corporatism"
        ],
        "culture": "religious_traditionalism",
        "authority": "absolute",
        "nation": [
            "religious_nationalism",
            "dynastic_loyalty"
        ],
        "social_control": "legal_moralism",
        "territorial_organization": [
            "regionalism",
            "federalism"
        ]
    },
    "Autocratic Monarchism": {
        "economics": [
            "cameralism",
            "feudalism",
            "dirigisme",
            "state_capitalism"
        ],
        "resource_management": "tributary_system",
        "culture": "traditionalist_conservatism",
        "authority": "absolute",
        "nation": [
            "cultural_nationalism",
            "dynastic_loyalty"
        ],
        "foreign": "Realpolitik",
        "technology": [
            "industrialism",
            "instrumentalism"
        ]
    },
    "Theocratic Distributism": {
        "economics": "distributism",
        "culture": "religious_traditionalism",
        "authority": "theocracy",
        "nation": "communitarianism",
        "foreign": "Isolationism"
    },
    "Reactionary Feudalism": {
        "economics": "feudalism",
        "resource_management": [
            "regressive_taxation",
            "tributary_system"
        ],
        "culture": "reactionaryism",
        "authority": "aristocracy",
        "nation": [
            "cultural_nationalism",
            "dynastic_loyalty"
        ],
        "foreign": "Isolationism",
        "social_control": "legal_moralism"
    },
    "Neo-Absolutism": {
        "economics": "state_capitalism",
        "culture": "neoreactionaryism",
        "authority": "absolute",
        "nation": [
            "cultural_nationalism",
            "dynastic_loyalty"
        ],
        "foreign": "Realpolitik"
    },
    "Aristocratic Cameralism": {
        "economics": "cameralism",
        "culture": "reactionaryism",
        "authority": "aristocracy",
        "nation": "cultural_nationalism",
        "foreign": "Isolationism"
    },
    "Feudal Monarchism": {
        "economics": "feudalism",
        "resource_management": "tributary_system",
        "culture": [
            "religious_traditionalism",
            "traditionalist_conservatism"
        ],
        "authority": "absolute",
        "nation": "dynastic_loyalty",
        "foreign": [
            "Non_Interventionism",
            "Isolationism",
            "armed_neutrality"
        ],
        "technology": "neoluddism",
        "territorial_organization": "suzerainty"
    },
    "Clerical Monarchism": {
        "economics": "cameralism",
        "culture": "religious_traditionalism",
        "authority": "semi_constitutional",
        "nation": [
            "religious_nationalism",
            "dynastic_loyalty"
        ],
        "foreign": "Non_Interventionism"
    },
    "Developmental Theocracy": {
        "economics": "third_way",
        "culture": "traditionalist_conservatism",
        "authority": "theocracy",
        "nation": "religious_nationalism",
        "technology": "industrialism"
    },
    "Classical Eurasianism": {
        "economics": "dirigisme",
        "culture": "traditionalist_conservatism",
        "authority": [
            "meritocracy",
            "noocracy"
        ],
        "nation": "civilizationism",
        "foreign": "Realpolitik",
        "social_control": "disciplinarianism",
        "territorial_organization": [
            "federalism",
            "suzerainty"
        ]
    },
    "Mladorossism": {
        "economics": "state_socialism",
        "culture": [
            "traditionalist_conservatism",
            "religious_traditionalism"
        ],
        "authority": "absolute",
        "nation": "civilizationism",
        "social_control": "regimentalism"
    },
    "National Social Capitalism": {
        "economics": [
            "social_market",
            "rhine_capitalism"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": [
            "reactionaryism",
            "traditionalist_conservatism"
        ],
        "authority": [
            "autocracy",
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "ethnic_nationalism",
        "foreign": [
            "Isolationism",
            "Realpolitik"
        ],
        "technology": "industrialism",
        "social_control": [
            "legal_moralism",
            "disciplinarianism"
        ],
        "territorial_organization": "centralism"
    },
    "Right-State Liberalism": {
        "economics": "laissez_faire",
        "resource_management": "flat_taxation",
        "culture": [
            "progressivism",
            "civil_liberalism"
        ],
        "authority": "autocracy",
        "nation": [
            "racial_nationalism",
            "civilizationism"
        ],
        "foreign": "Imperialism",
        "technology": [
            "transhumanism",
            "industrialism"
        ],
        "social_control": [
            "disciplinarianism",
            "regimentalism"
        ],
        "territorial_organization": [
            "hypercentralism",
            "centralism"
        ]
    },
    "Monarquia Syndicalista": {
        "economics": "syndicalism",
        "resource_management": "Progressive_Taxation",
        "culture": "religious_traditionalism",
        "authority": [
            "constitutional",
            "semi_constitutional"
        ],
        "nation": "cultural_nationalism",
        "foreign": "Non_Interventionism",
        "social_control": "disciplinarianism",
        "territorial_organization": [
            "regionalism",
            "subsidiarity"
        ]
    },
    "Serenissimism": {
        "economics": [
            "cameralism",
            "corporatism"
        ],
        "resource_management": "tariff_funding",
        "culture": "traditionalist_conservatism",
        "authority": "aristocracy",
        "nation": "communitarianism",
        "foreign": "mercantilism",
        "social_control": "legal_moralism",
        "territorial_organization": "suzerainty"
    },
    "Platonism": {
        "economics": "feudalism",
        "culture": "perennial_traditionalism",
        "authority": "noocracy",
        "nation": "communitarianism",
        "social_control": "regimentalism",
        "territorial_organization": "centralism"
    },
    "Legitimism": {
        "economics": [
            "feudalism",
            "cameralism"
        ],
        "culture": [
            "reactionaryism",
            "religious_traditionalism"
        ],
        "authority": "absolute",
        "nation": "dynastic_loyalty",
        "foreign": "Non_Interventionism",
        "social_control": "legal_moralism",
        "territorial_organization": [
            "regionalism",
            "centralism"
        ]
    },
    "Kahanism": {
        "economics": [
            "paternalistic_capitalism",
            "free_market_distributism"
        ],
        "resource_management": "flat_taxation",
        "culture": "religious_traditionalism",
        "authority": [
            "theocracy",
            "religious_authoritarianism"
        ],
        "nation": [
            "religious_nationalism",
            "ethnic_nationalism"
        ],
        "foreign": "settlerism",
        "social_control": "legal_moralism",
        "territorial_organization": [
            "centralism",
            "suzerainty"
        ]
    },
    "National Conservatism": {
        "economics": "residualism",
        "resource_management": "Progressive_Taxation",
        "culture": [
            "conservatism",
            "traditionalist_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": "Realpolitik",
        "social_control": "legal_moralism",
        "territorial_organization": [
            "centralism",
            "federalism",
            "regionalism"
        ]
    },
    "Paleoconservatism": {
        "economics": [
            "distributism",
            "free_market_distributism",
            "dirigisme",
            "cameralism",
            "paternalistic_capitalism",
            "residualism",
            "national_distributism"
        ],
        "resource_management": [
            "tariff_funding",
            "flat_taxation"
        ],
        "culture": "paleoconservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": "Isolationism",
        "social_control": "legal_moralism"
    },
    "Neoconservatism": {
        "economics": "residualism",
        "culture": [
            "liberal_conservatism",
            "progressive_conservatism",
            "conservative_liberalism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "civic_nationalism",
            "civilizationism"
        ],
        "foreign": [
            "Interventionism",
            "neo_colonialism"
        ]
    },
    "Mesoconservatism": {
        "economics": "residualism",
        "culture": [
            "traditionalist_conservatism",
            "conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Interventionism",
        "social_control": "legal_moralism"
    },
    "Red Toryism": {
        "economics": [
            "paternalistic_capitalism",
            "social_distributism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": "traditionalist_conservatism",
        "authority": "constitutional",
        "nation": "cultural_nationalism",
        "foreign": "Non_Interventionism"
    },
    "Green Conservatism": {
        "economics": "social_market",
        "culture": [
            "conservatism",
            "traditionalist_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "cultural_nationalism",
            "communitarianism"
        ],
        "technology": "conservationism"
    },
    "Clerical Conservatism": {
        "economics": "paternalistic_capitalism",
        "culture": "religious_traditionalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "religious_nationalism",
        "foreign": "Non_Interventionism",
        "social_control": "legal_moralism"
    },
    "Gaullism": {
        "economics": "dirigisme",
        "culture": [
            "conservatism",
            "alternative_modernism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": "armed_neutrality",
        "social_control": "civic_paternalism",
        "territorial_organization": "centralism"
    },
    "Free-Market Conservatism": {
        "economics": "laissez_faire",
        "resource_management": [
            "flat_taxation",
            "tariff_funding"
        ],
        "culture": "conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Realpolitik",
        "social_control": [
            "legal_moralism",
            "civil_libertarianism"
        ],
        "territorial_organization": [
            "federalism",
            "centralism",
            "regionalism"
        ]
    },
    "Agrarian Conservatism": {
        "economics": [
            "distributism",
            "national_distributism"
        ],
        "culture": [
            "conservatism",
            "traditionalist_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "communitarianism",
        "technology": "agrarianism"
    },
    "Liberal Toryism": {
        "economics": "keynesianism",
        "culture": "progressive_conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic",
            "constitutional"
        ],
        "nation": "cultural_nationalism",
        "foreign": "Globalism",
        "social_control": "civic_paternalism",
        "territorial_organization": [
            "centralism",
            "regionalism"
        ]
    },
    "Social Gaullism": {
        "economics": [
            "yellow_socialism",
            "neo_corporatism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": "progressive_conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "armed_neutrality",
        "technology": "industrialism",
        "social_control": "civic_paternalism",
        "territorial_organization": [
            "regionalism",
            "centralism"
        ]
    },
    "Neo-Gaullism": {
        "economics": "rhine_capitalism",
        "culture": "liberal_conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Realpolitik",
            "neo_colonialism"
        ],
        "technology": "instrumentalism",
        "social_control": "civic_paternalism",
        "territorial_organization": "centralism"
    },
    "Bonapartist Gaullism": {
        "economics": "dirigisme",
        "resource_management": "Progressive_Taxation",
        "culture": "conservatism",
        "authority": "autocracy",
        "nation": "cultural_nationalism",
        "foreign": "armed_neutrality",
        "technology": "industrialism",
        "social_control": "disciplinarianism",
        "territorial_organization": "hypercentralism"
    },
    "One-Nation Conservatism": {
        "economics": [
            "paternalistic_capitalism",
            "social_market",
            "keynesianism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": [
            "progressive_conservatism",
            "liberal_conservatism"
        ],
        "authority": "constitutional",
        "nation": [
            "cultural_nationalism",
            "civic_nationalism"
        ],
        "foreign": "Realpolitik",
        "technology": [
            "instrumentalism",
            "industrialism"
        ],
        "social_control": "civic_paternalism",
        "territorial_organization": [
            "regionalism",
            "centralism"
        ]
    },
    "Conservative Technoliberalism": {
        "economics": [
            "social_market",
            "basic_income_capitalism"
        ],
        "resource_management": [
            "flat_taxation",
            "negative_income_taxation"
        ],
        "culture": [
            "liberal_conservatism",
            "conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "civic_nationalism",
            "civilizationism"
        ],
        "foreign": "Globalism",
        "technology": "post_industrialism",
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "federalism",
            "regionalism"
        ]
    },
    "Right-Social Authoritarianism": {
        "economics": [
            "third_way",
            "residualism"
        ],
        "resource_management": [
            "flat_taxation",
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": [
            "liberal_conservatism",
            "conservatism"
        ],
        "authority": [
            "autocracy",
            "stratocracy",
            "anocracy"
        ],
        "nation": "civic_nationalism",
        "foreign": "Realpolitik",
        "technology": [
            "industrialism",
            "instrumentalism"
        ],
        "social_control": "securitism",
        "territorial_organization": "centralism"
    },
    "Kjærsgaardism": {
        "economics": "rhine_capitalism",
        "resource_management": "Progressive_Taxation",
        "culture": "traditionalist_conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": "Isolationism",
        "social_control": [
            "legal_moralism",
            "disciplinarianism"
        ],
        "territorial_organization": "centralism"
    },
    "Kekkonism": {
        "economics": "neo_corporatism",
        "culture": "progressive_conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": [
            "Realpolitik",
            "armed_neutrality"
        ],
        "technology": "industrialism",
        "territorial_organization": [
            "centralism",
            "regionalism"
        ]
    },
    "Putinism": {
        "economics": [
            "state_capitalism",
            "dirigisme",
            "corporatocracy"
        ],
        "resource_management": "flat_taxation",
        "culture": [
            "conservatism",
            "traditionalist_conservatism"
        ],
        "authority": [
            "autocracy",
            "oligarchy",
            "anocracy"
        ],
        "nation": "civilizationism",
        "foreign": [
            "Imperialism",
            "Realpolitik",
            "irredentism",
            "neo_colonialism"
        ],
        "technology": [
            "industrialism",
            "instrumentalism"
        ],
        "social_control": "securitism",
        "territorial_organization": [
            "centralism",
            "regionalism"
        ]
    },
    "Post-Soviet Autocracy": {
        "economics": [
            "state_capitalism",
            "corporatocracy"
        ],
        "resource_management": [
            "flat_taxation",
            "Progressive_Taxation"
        ],
        "culture": "conservatism",
        "authority": [
            "autocracy",
            "oligarchy",
            "anocracy"
        ],
        "nation": "civic_nationalism",
        "foreign": "Realpolitik",
        "technology": "industrialism",
        "social_control": "securitism",
        "territorial_organization": "centralism"
    },
    "Jacksonianism": {
        "economics": [
            "laissez_faire",
            "free_market_distributism"
        ],
        "resource_management": "tariff_funding",
        "culture": "conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "civic_nationalism",
            "cultural_nationalism"
        ],
        "foreign": "settlerism",
        "technology": "agrarianism",
        "social_control": "civil_libertarianism",
        "territorial_organization": "federalism"
    },
    "Monroeism": {
        "economics": "laissez_faire",
        "resource_management": "tariff_funding",
        "culture": "conservative_liberalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "neo_colonialism",
        "territorial_organization": "federalism"
    },
    "Revisionist Zionism": {
        "economics": [
            "ordnungspolitik",
            "residualism",
            "laissez_faire"
        ],
        "resource_management": "flat_taxation",
        "culture": [
            "conservative_liberalism",
            "liberal_conservatism",
            "conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": "settlerism",
        "social_control": "disciplinarianism",
        "territorial_organization": "centralism"
    },
    "Religious Zionism": {
        "economics": [
            "social_market",
            "paternalistic_capitalism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": "religious_traditionalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "religious_nationalism",
        "foreign": "settlerism",
        "social_control": "legal_moralism",
        "territorial_organization": [
            "regionalism",
            "centralism"
        ]
    },
    "Zogism": {
        "economics": [
            "state_capitalism",
            "dirigisme"
        ],
        "resource_management": [
            "tariff_funding",
            "flat_taxation"
        ],
        "culture": "progressive_conservatism",
        "authority": "semi_constitutional",
        "nation": "cultural_nationalism",
        "foreign": [
            "Realpolitik",
            "armed_neutrality"
        ],
        "technology": "industrialism",
        "territorial_organization": "centralism"
    },
    "Radicalism": {
        "economics": [
            "social_solidarity_economy",
            "social_market"
        ],
        "culture": [
            "civil_liberalism",
            "secular_humanism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic",
            "referendum_democracy",
            "demarchy"
        ],
        "nation": "civic_nationalism",
        "foreign": "Internationalism"
    },
    "Third Way": {
        "economics": "third_way",
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "civil_liberalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Globalism",
            "Interventionism"
        ],
        "technology": "post_industrialism"
    },
    "Christian Democracy": {
        "economics": [
            "social_market",
            "paternalistic_capitalism"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": [
            "liberal_conservatism",
            "conservative_liberalism",
            "progressive_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Internationalism"
    },
    "Compassionate Conservatism": {
        "economics": "residualism",
        "culture": [
            "progressive_conservatism",
            "conservative_liberalism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Globalism",
        "social_control": "civic_paternalism"
    },
    "Rockefeller Republicanism": {
        "economics": [
            "keynesianism",
            "social_market"
        ],
        "culture": "liberal_conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Realpolitik",
            "Internationalism"
        ]
    },
    "Democratic Transhumanism": {
        "economics": "basic_income_capitalism",
        "culture": [
            "progressivism",
            "social_progressivism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "Cosmopolitanism",
        "foreign": "Globalism",
        "technology": [
            "transhumanism",
            "technogaianism"
        ]
    },
    "Neo-Solidarism": {
        "economics": "social_solidarity_economy",
        "culture": "social_progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Internationalism",
        "technology": [
            "ecomodernism",
            "environmentalism"
        ]
    },
    "Steppe Eurasianism": {
        "economics": [
            "dirigisme",
            "state_capitalism"
        ],
        "resource_management": "state_enterprise_revenue",
        "culture": "progressive_conservatism",
        "authority": "technocracy",
        "nation": "civilizationism",
        "foreign": "Realpolitik",
        "social_control": "civic_paternalism"
    },
    "Classical Kemalism": {
        "economics": "dirigisme",
        "resource_management": "Progressive_Taxation",
        "culture": [
            "progressivism",
            "secular_humanism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Non_Interventionism",
        "technology": "industrialism",
        "social_control": "civic_paternalism",
        "territorial_organization": "centralism"
    },
    "Catholic Social Teaching": {
        "economics": [
            "paternalistic_capitalism",
            "social_corporatism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": [
            "progressive_conservatism",
            "conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "communitarianism",
        "foreign": "Internationalism",
        "technology": [
            "conservationism",
            "environmentalism"
        ],
        "social_control": "civic_paternalism",
        "territorial_organization": [
            "regionalism",
            "confederalism",
            "federalism",
            "subsidiarity"
        ]
    },
    "Bleeding-Heart Authoritarianism": {
        "economics": [
            "ordnungspolitik",
            "laissez_faire"
        ],
        "resource_management": "flat_taxation",
        "culture": [
            "progressivism",
            "social_progressivism"
        ],
        "authority": "autocracy",
        "nation": [
            "Cosmopolitanism",
            "civic_nationalism"
        ],
        "foreign": "Globalism",
        "technology": "instrumentalism",
        "social_control": "permissivism",
        "territorial_organization": "centralism"
    },
    "Austro-Corporatism": {
        "economics": "neo_corporatism",
        "culture": [
            "liberal_conservatism",
            "progressive_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": "armed_neutrality",
        "territorial_organization": "federalism"
    },
    "Davos System": {
        "economics": [
            "rhine_capitalism",
            "third_way"
        ],
        "resource_management": [
            "mixed_lvt",
            "Progressive_Taxation"
        ],
        "culture": [
            "progressivism",
            "civil_liberalism"
        ],
        "authority": [
            "technocracy",
            "scientocracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": "Globalism",
        "technology": [
            "post_industrialism",
            "ecomodernism"
        ],
        "social_control": "civic_paternalism",
        "territorial_organization": "federalism"
    },
    "Social Authoritarianism": {
        "economics": [
            "social_market",
            "social_solidarity_economy",
            "dirigisme"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "state_enterprise_revenue"
        ],
        "culture": [
            "civil_liberalism",
            "progressive_conservatism"
        ],
        "authority": [
            "autocracy",
            "anocracy"
        ],
        "nation": [
            "civic_nationalism",
            "cultural_nationalism"
        ],
        "foreign": [
            "Realpolitik",
            "armed_neutrality"
        ],
        "technology": [
            "instrumentalism",
            "industrialism"
        ],
        "social_control": [
            "civic_paternalism",
            "securitism",
            "disciplinarianism"
        ],
        "territorial_organization": [
            "regionalism",
            "centralism"
        ]
    },
    "Social Credit": {
        "economics": "social_credit",
        "resource_management": [
            "tariff_funding",
            "flat_taxation"
        ],
        "culture": "conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": "Non_Interventionism",
        "social_control": "legal_moralism",
        "territorial_organization": "federalism"
    },
    "Ballism": {
        "economics": [
            "social_market",
            "social_distributism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": "conservative_liberalism",
        "authority": "parliamentary_republic",
        "nation": "ethnic_nationalism",
        "foreign": "irredentism",
        "technology": "agrarianism",
        "social_control": "civil_libertarianism",
        "territorial_organization": "centralism"
    },
    "Nordic Model": {
        "economics": [
            "neo_corporatism",
            "ghent_system"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": [
            "social_progressivism",
            "civil_liberalism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Internationalism",
            "Globalism"
        ],
        "social_control": [
            "civic_paternalism",
            "rehabilitationism"
        ],
        "territorial_organization": [
            "centralism",
            "federalism",
            "regionalism"
        ]
    },
    "Social Democracy": {
        "economics": [
            "social_market",
            "rhine_capitalism",
            "keynesianism",
            "ghent_system"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "social_progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Internationalism",
            "Globalism",
            "alter_globalism",
            "armed_neutrality"
        ],
        "technology": [
            "industrialism",
            "instrumentalism"
        ],
        "social_control": [
            "civic_paternalism",
            "rehabilitationism"
        ],
        "territorial_organization": [
            "federalism",
            "centralism",
            "regionalism"
        ]
    },
    "Conservative Social Democracy": {
        "economics": [
            "social_market",
            "rhine_capitalism",
            "keynesianism",
            "ghent_system"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "communitarianism",
            "cultural_nationalism"
        ],
        "foreign": [
            "Internationalism",
            "Realpolitik",
            "armed_neutrality"
        ]
    },
    "Social Distributism": {
        "economics": [
            "social_distributism",
            "social_credit"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt",
            "lvt"
        ],
        "culture": [
            "social_progressivism",
            "civil_liberalism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "communitarianism",
        "foreign": "alter_globalism"
    },
    "Liberal Socialism": {
        "economics": "market_socialism",
        "resource_management": [
            "state_enterprise_revenue",
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "civil_liberalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Internationalism",
            "Globalism"
        ]
    },
    "Social Georgism": {
        "economics": "social_market",
        "resource_management": [
            "lvt",
            "mixed_lvt"
        ],
        "culture": "social_progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Globalism",
            "Internationalism"
        ]
    },
    "Agrarian Social Democracy": {
        "economics": [
            "social_distributism",
            "social_market"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "progressive_conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "communitarianism",
        "foreign": [
            "Internationalism",
            "alter_globalism",
            "armed_neutrality"
        ],
        "technology": "agrarianism"
    },
    "Progressive Corporatism": {
        "economics": [
            "neo_corporatism",
            "rhine_capitalism",
            "ghent_system"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "social_progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "foreign": "Internationalism"
    },
    "Left-Gaullism": {
        "economics": [
            "dirigisme",
            "social_solidarity_economy"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": "social_progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "armed_neutrality"
    },
    "Green Social Democracy": {
        "economics": [
            "social_market",
            "keynesianism"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": [
            "social_progressivism",
            "progressivism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "civic_nationalism",
            "Cosmopolitanism"
        ],
        "foreign": [
            "Internationalism",
            "alter_globalism",
            "armed_neutrality",
            "Globalism"
        ],
        "technology": "environmentalism",
        "social_control": "civic_paternalism",
        "territorial_organization": [
            "federalism",
            "regionalism",
            "centralism"
        ]
    },
    "Geo-Social Democracy": {
        "economics": [
            "social_corporatism",
            "keynesianism"
        ],
        "resource_management": [
            "lvt",
            "mixed_lvt"
        ],
        "culture": [
            "social_progressivism",
            "progressivism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Internationalism",
            "alter_globalism",
            "armed_neutrality",
            "Globalism"
        ],
        "technology": [
            "environmentalism",
            "instrumentalism"
        ],
        "social_control": "civic_paternalism",
        "territorial_organization": [
            "federalism",
            "centralism",
            "regionalism"
        ]
    },
    "Christian Social Democracy": {
        "economics": [
            "social_solidarity_economy",
            "social_market"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "progressive_conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "communitarianism",
            "civic_nationalism"
        ],
        "foreign": [
            "Internationalism",
            "alter_globalism",
            "armed_neutrality",
            "Globalism"
        ],
        "technology": [
            "environmentalism",
            "instrumentalism"
        ],
        "social_control": "civic_paternalism",
        "territorial_organization": [
            "federalism",
            "regionalism"
        ]
    },
    "Police Labourism": {
        "economics": [
            "social_corporatism",
            "keynesianism"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": [
            "social_progressivism",
            "progressive_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Realpolitik",
            "Interventionism"
        ],
        "technology": [
            "industrialism",
            "instrumentalism"
        ],
        "social_control": [
            "securitism",
            "retributivism"
        ],
        "territorial_organization": "centralism"
    },
    "Left Kemalism": {
        "economics": [
            "state_socialism",
            "market_socialism"
        ],
        "resource_management": "Confiscatory_Taxation",
        "culture": "social_progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "armed_neutrality",
        "technology": "industrialism",
        "social_control": "civic_paternalism",
        "territorial_organization": "centralism"
    },
    "Progressive Social Authoritarianism": {
        "economics": [
            "state_capitalism",
            "social_corporatism"
        ],
        "resource_management": [
            "state_enterprise_revenue",
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": [
            "progressivism",
            "social_progressivism"
        ],
        "authority": [
            "autocracy",
            "partocracy"
        ],
        "nation": "civic_nationalism",
        "foreign": "Realpolitik",
        "technology": "industrialism",
        "social_control": [
            "disciplinarianism",
            "regimentalism"
        ],
        "territorial_organization": "centralism"
    },
    "Left-Wing Populism": {
        "economics": [
            "keynesianism",
            "market_socialism"
        ],
        "resource_management": "Confiscatory_Taxation",
        "culture": "social_progressivism",
        "authority": [
            "referendum_democracy",
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "alter_globalism",
        "technology": [
            "environmentalism",
            "instrumentalism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "federalism",
            "regionalism"
        ]
    },
    "Left-Social Democracy": {
        "economics": "market_socialism",
        "resource_management": "Confiscatory_Taxation",
        "culture": "social_progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "communitarianism",
        "foreign": [
            "Internationalism",
            "alter_globalism"
        ],
        "technology": "industrialism",
        "social_control": "civic_paternalism",
        "territorial_organization": "centralism"
    },
    "Social-Helveticism": {
        "economics": [
            "social_market",
            "rhine_capitalism",
            "keynesianism"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "social_progressivism",
        "authority": "referendum_democracy",
        "nation": "civic_nationalism",
        "foreign": "armed_neutrality",
        "social_control": "civic_paternalism",
        "territorial_organization": "federalism"
    },
    "Longism": {
        "economics": [
            "keynesianism",
            "paternalistic_capitalism"
        ],
        "resource_management": "Confiscatory_Taxation",
        "culture": "progressive_conservatism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Isolationism",
        "technology": [
            "industrialism",
            "instrumentalism"
        ],
        "social_control": "civic_paternalism",
        "territorial_organization": "federalism"
    },
    "Czechoslovak National Socialism": {
        "economics": "ghent_system",
        "resource_management": "Progressive_Taxation",
        "culture": "secular_humanism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Non_Interventionism",
        "technology": "instrumentalism",
        "social_control": "civil_libertarianism",
        "territorial_organization": "regionalism"
    },
    "Nolism": {
        "economics": [
            "social_distributism",
            "agrarian_socialism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": "social_progressivism",
        "authority": "parliamentary_republic",
        "nation": "civic_nationalism",
        "foreign": "pacifism",
        "technology": "agrarianism"
    },
    "Left-Social Authoritarianism": {
        "economics": [
            "dirigisme",
            "social_corporatism",
            "guild_socialism"
        ],
        "resource_management": [
            "mixed_lvt",
            "Progressive_Taxation",
            "state_enterprise_revenue"
        ],
        "culture": [
            "social_progressivism",
            "progressive_conservatism",
            "alternative_modernism"
        ],
        "authority": "autocracy",
        "nation": [
            "civic_nationalism",
            "pan_nationalism"
        ],
        "foreign": [
            "Non_Interventionism",
            "Realpolitik"
        ],
        "technology": "industrialism",
        "social_control": [
            "civic_paternalism",
            "disciplinarianism"
        ],
        "territorial_organization": "centralism"
    },
    "Christian Socialism": {
        "economics": [
            "utopian_socialism",
            "guild_socialism"
        ],
        "culture": [
            "social_progressivism",
            "progressive_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "communitarianism",
        "foreign": "Non_Interventionism"
    },
    "National Bolshevism": {
        "economics": [
            "command_planning",
            "state_socialism"
        ],
        "resource_management": "state_rationing",
        "culture": [
            "perennial_traditionalism",
            "reactionary_modernism"
        ],
        "authority": "partocracy",
        "nation": [
            "cultural_nationalism",
            "romantic_nationalism",
            "civilizationism"
        ],
        "foreign": "Imperialism"
    },
    "Democratic Socialism": {
        "economics": [
            "market_socialism",
            "municipal_socialism",
            "state_socialism"
        ],
        "culture": "social_progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "alter_globalism",
            "Internationalism"
        ],
        "social_control": "rehabilitationism"
    },
    "Conservative Socialism": {
        "economics": "state_socialism",
        "resource_management": "Confiscatory_Taxation",
        "culture": [
            "conservatism",
            "traditionalist_conservatism"
        ],
        "authority": "partocracy",
        "nation": [
            "cultural_nationalism",
            "communitarianism"
        ],
        "foreign": "Realpolitik"
    },
    "Paleosocialism": {
        "economics": "state_socialism",
        "resource_management": "Confiscatory_Taxation",
        "culture": "paleoconservatism",
        "nation": [
            "communitarianism",
            "cultural_nationalism"
        ],
        "foreign": "Isolationism"
    },
    "Cybernetic Socialism": {
        "economics": "cybernetic_socialism",
        "resource_management": [
            "Progressive_Taxation",
            "Confiscatory_Taxation"
        ],
        "culture": [
            "social_progressivism",
            "progressivism"
        ],
        "authority": [
            "digital_democracy",
            "councilism"
        ],
        "foreign": "Internationalism",
        "technology": "prometheanism"
    },
    "Utopian Communitarianism": {
        "economics": "utopian_socialism",
        "resource_management": [
            "free_access",
            "Voluntaryism"
        ],
        "culture": [
            "social_progressivism",
            "progressivism"
        ],
        "authority": "communalism",
        "nation": "communitarianism",
        "foreign": [
            "Non_Interventionism",
            "alter_globalism"
        ],
        "social_control": [
            "permissivism",
            "civil_libertarianism"
        ],
        "territorial_organization": "municipalism"
    },
    "Syndicalist Republicanism": {
        "economics": "syndicalism",
        "resource_management": [
            "free_access",
            "Progressive_Taxation"
        ],
        "culture": "social_progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic",
            "syndicracy"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Internationalism",
            "armed_neutrality"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "federalism",
            "centralism",
            "regionalism",
            "subsidiarity"
        ]
    },
    "Left-Eurasianism": {
        "economics": [
            "state_socialism",
            "command_planning"
        ],
        "resource_management": "state_rationing",
        "culture": "alternative_modernism",
        "authority": "partocracy",
        "nation": "civilizationism",
        "foreign": "alter_globalism",
        "social_control": "regimentalism"
    },
    "Socialist Technoliberalism": {
        "economics": "market_socialism",
        "resource_management": [
            "Progressive_Taxation",
            "Confiscatory_Taxation"
        ],
        "culture": [
            "progressivism",
            "civil_liberalism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic",
            "digital_democracy"
        ],
        "nation": [
            "Cosmopolitanism",
            "civic_nationalism"
        ],
        "foreign": "alter_globalism",
        "technology": [
            "ecomodernism",
            "prometheanism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "federalism",
            "regionalism"
        ]
    },
    "Mugabeism": {
        "economics": [
            "agrarian_socialism",
            "state_socialism"
        ],
        "resource_management": [
            "Confiscatory_Taxation",
            "state_rationing"
        ],
        "culture": [
            "conservatism",
            "traditionalist_conservatism"
        ],
        "authority": [
            "autocracy",
            "partocracy"
        ],
        "nation": "pan_nationalism",
        "foreign": [
            "Non_Interventionism",
            "alter_globalism"
        ],
        "technology": "instrumentalism",
        "social_control": [
            "disciplinarianism",
            "legal_moralism"
        ],
        "territorial_organization": "centralism"
    },
    "Old Left-Populism": {
        "economics": [
            "state_socialism",
            "agrarian_socialism"
        ],
        "resource_management": "Confiscatory_Taxation",
        "culture": [
            "conservatism",
            "traditionalist_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": [
            "Non_Interventionism",
            "alter_globalism"
        ],
        "technology": [
            "industrialism",
            "instrumentalism"
        ],
        "social_control": "legal_moralism",
        "territorial_organization": [
            "centralism",
            "regionalism"
        ]
    },
    "Left-State Liberalism": {
        "economics": [
            "state_capitalism",
            "dirigisme"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": [
            "postmodernism",
            "progressivism"
        ],
        "authority": [
            "autocracy",
            "partocracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": "Globalism",
        "technology": "instrumentalism",
        "social_control": [
            "totalism",
            "disciplinarianism"
        ],
        "territorial_organization": [
            "hypercentralism",
            "centralism"
        ]
    },
    "American Technocracy": {
        "economics": "state_socialism",
        "resource_management": "state_rationing",
        "culture": "progressivism",
        "authority": "technocracy",
        "nation": "civic_nationalism",
        "foreign": "Isolationism",
        "technology": "prometheanism",
        "social_control": "civic_paternalism",
        "territorial_organization": "federalism"
    },
    "Fabian Socialism": {
        "economics": [
            "state_socialism",
            "dirigisme"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": "progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic",
            "technocracy"
        ],
        "nation": "civic_nationalism",
        "foreign": "Internationalism",
        "technology": [
            "post_industrialism",
            "instrumentalism"
        ],
        "social_control": "civic_paternalism",
        "territorial_organization": "municipalism"
    },
    "Ujamaa": {
        "economics": "agrarian_socialism",
        "resource_management": "state_rationing",
        "culture": "progressive_conservatism",
        "authority": "partocracy",
        "nation": "pan_nationalism",
        "foreign": "Non_Interventionism",
        "technology": "agrarianism",
        "social_control": "civic_paternalism",
        "territorial_organization": "regionalism"
    },
    "Veblenism": {
        "economics": "guild_socialism",
        "resource_management": "state_enterprise_revenue",
        "authority": "technocracy",
        "technology": "industrialism",
        "social_control": [
            "disciplinarianism",
            "regimentalism",
            "totalism"
        ],
        "territorial_organization": "centralism"
    },
    "Saint-Simonianism": {
        "economics": "utopian_socialism",
        "culture": "secular_humanism",
        "authority": [
            "technocracy",
            "scientocracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": "Internationalism",
        "technology": "industrialism",
        "territorial_organization": "centralism"
    },
    "Labor Zionism": {
        "economics": [
            "state_socialism",
            "social_corporatism",
            "agrarian_socialism"
        ],
        "resource_management": [
            "free_access",
            "state_enterprise_revenue"
        ],
        "culture": [
            "social_progressivism",
            "secular_humanism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "civic_nationalism",
            "cultural_nationalism"
        ],
        "foreign": "settlerism",
        "technology": [
            "agrarianism",
            "industrialism"
        ],
        "social_control": "civic_paternalism",
        "territorial_organization": "centralism"
    },
    "Classical Liberalism": {
        "economics": "laissez_faire",
        "resource_management": [
            "flat_taxation",
            "tariff_funding",
            "lvt",
            "Voluntaryism"
        ],
        "culture": "civil_liberalism",
        "authority": [
            "minarchism",
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Non_Interventionism",
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "federalism",
            "centralism",
            "regionalism"
        ]
    },
    "Neoliberalism": {
        "economics": [
            "residualism",
            "laissez_faire"
        ],
        "resource_management": [
            "flat_taxation",
            "negative_income_taxation"
        ],
        "culture": [
            "civil_liberalism",
            "progressivism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Globalism",
        "technology": [
            "post_industrialism",
            "extropianism"
        ]
    },
    "National Liberalism": {
        "economics": "laissez_faire",
        "resource_management": "flat_taxation",
        "culture": "conservative_liberalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": "Realpolitik"
    },
    "Social Liberalism": {
        "economics": "social_market",
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": [
            "civil_liberalism",
            "social_progressivism",
            "progressivism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Globalism",
            "Internationalism"
        ],
        "technology": "post_industrialism",
        "social_control": [
            "civil_libertarianism",
            "rehabilitationism"
        ],
        "territorial_organization": [
            "federalism",
            "centralism",
            "regionalism"
        ]
    },
    "Ordoliberalism": {
        "economics": "ordnungspolitik",
        "culture": [
            "conservative_liberalism",
            "liberal_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Globalism",
            "Internationalism"
        ]
    },
    "Bleeding-Heart Liberalism": {
        "economics": "basic_income_capitalism",
        "resource_management": [
            "Progressive_Taxation",
            "negative_income_taxation"
        ],
        "culture": "social_progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "Cosmopolitanism",
        "foreign": "Globalism",
        "social_control": "civil_libertarianism"
    },
    "Geo-Liberalism": {
        "economics": [
            "basic_income_capitalism",
            "laissez_faire"
        ],
        "resource_management": [
            "lvt",
            "mixed_lvt"
        ],
        "culture": "civil_liberalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "civic_nationalism",
            "Cosmopolitanism"
        ],
        "foreign": "Globalism"
    },
    "Green Liberalism": {
        "economics": "social_market",
        "resource_management": "Progressive_Taxation",
        "culture": "civil_liberalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "civic_nationalism",
            "Cosmopolitanism"
        ],
        "foreign": "Globalism",
        "technology": "environmentalism"
    },
    "Whiggism": {
        "economics": "laissez_faire",
        "culture": "conservative_liberalism",
        "authority": "constitutional",
        "nation": "civic_nationalism",
        "foreign": "Realpolitik"
    },
    "Muscular Liberalism": {
        "economics": [
            "third_way",
            "residualism"
        ],
        "culture": "civil_liberalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "cultural_nationalism",
            "civilizationism"
        ],
        "foreign": [
            "Interventionism",
            "neo_colonialism"
        ],
        "social_control": "civic_paternalism"
    },
    "Transatlantic Federalism": {
        "economics": [
            "ordnungspolitik",
            "social_market",
            "third_way"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "civil_liberalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civilizationism",
        "foreign": [
            "Globalism",
            "Interventionism",
            "Internationalism"
        ],
        "technology": [
            "post_industrialism",
            "industrialism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": "federalism"
    },
    "New Deal Liberalism": {
        "economics": "keynesianism",
        "resource_management": "Progressive_Taxation",
        "culture": [
            "civil_liberalism",
            "progressive_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Internationalism",
            "Interventionism"
        ],
        "technology": "industrialism",
        "social_control": "civic_paternalism",
        "territorial_organization": "federalism"
    },
    "Venizelism": {
        "economics": [
            "social_solidarity_economy",
            "social_market"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": [
            "conservative_liberalism",
            "liberal_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "pan_nationalism",
            "cultural_nationalism"
        ],
        "foreign": [
            "Imperialism",
            "irredentism"
        ],
        "technology": [
            "industrialism",
            "instrumentalism"
        ],
        "social_control": "civic_paternalism",
        "territorial_organization": "centralism"
    },
    "Liberal Social Authoritarianism": {
        "economics": [
            "third_way",
            "keynesianism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": [
            "social_progressivism",
            "civil_liberalism"
        ],
        "authority": [
            "partocracy",
            "autocracy",
            "anocracy"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Globalism",
            "Interventionism"
        ],
        "technology": [
            "instrumentalism",
            "industrialism"
        ],
        "social_control": [
            "securitism",
            "disciplinarianism"
        ],
        "territorial_organization": "centralism"
    },
    "Technoliberalism": {
        "economics": "ordnungspolitik",
        "resource_management": "Progressive_Taxation",
        "culture": "civil_liberalism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "Cosmopolitanism",
        "foreign": "Globalism",
        "technology": "post_industrialism",
        "social_control": "civil_libertarianism",
        "territorial_organization": "federalism"
    },
    "American Model": {
        "economics": [
            "laissez_faire",
            "residualism"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": [
            "civil_liberalism",
            "conservative_liberalism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Interventionism",
        "technology": [
            "industrialism",
            "instrumentalism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": "federalism"
    },
    "Techno-Neoliberalism": {
        "economics": [
            "residualism",
            "laissez_faire"
        ],
        "resource_management": "flat_taxation",
        "culture": [
            "civil_liberalism",
            "progressivism"
        ],
        "authority": [
            "technocracy",
            "scientocracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "Globalism",
            "Interventionism"
        ],
        "technology": "post_industrialism",
        "social_control": [
            "securitism",
            "civic_paternalism"
        ],
        "territorial_organization": [
            "centralism",
            "federalism",
            "regionalism"
        ]
    },
    "Tsaingwenism": {
        "economics": "third_way",
        "resource_management": [
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "progressivism",
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": "Globalism",
        "technology": "environmentalism",
        "social_control": "civil_libertarianism",
        "territorial_organization": "centralism"
    },
    "Liberal Imperialism": {
        "economics": [
            "laissez_faire",
            "ordnungspolitik"
        ],
        "resource_management": [
            "flat_taxation",
            "Progressive_Taxation"
        ],
        "culture": [
            "conservative_liberalism",
            "civil_liberalism",
            "liberal_conservatism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic",
            "meritocracy"
        ],
        "nation": [
            "cultural_nationalism",
            "romantic_nationalism",
            "civic_nationalism"
        ],
        "foreign": [
            "Imperialism",
            "settlerism",
            "neo_colonialism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "federalism",
            "centralism",
            "regionalism"
        ]
    },
    "Liberal Meritocracy": {
        "economics": [
            "social_market",
            "third_way"
        ],
        "resource_management": "Progressive_Taxation",
        "culture": "civil_liberalism",
        "authority": "meritocracy",
        "nation": "civic_nationalism",
        "foreign": [
            "Interventionism",
            "Globalism"
        ],
        "technology": [
            "ecomodernism",
            "post_industrialism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "federalism",
            "centralism"
        ]
    },
    "State Liberalism": {
        "economics": [
            "ordnungspolitik",
            "residualism"
        ],
        "resource_management": [
            "flat_taxation",
            "Progressive_Taxation"
        ],
        "culture": "progressivism",
        "authority": "autocracy",
        "nation": "civic_nationalism",
        "foreign": "Globalism",
        "technology": "instrumentalism",
        "social_control": "retributivism",
        "territorial_organization": [
            "centralism",
            "hypercentralism"
        ]
    },
    "General Zionism": {
        "economics": [
            "social_market",
            "paternalistic_capitalism",
            "ordnungspolitik",
            "residualism",
            "laissez_faire"
        ],
        "resource_management": [
            "flat_taxation",
            "Progressive_Taxation"
        ],
        "culture": [
            "civil_liberalism",
            "secular_humanism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": [
            "civic_nationalism",
            "cultural_nationalism"
        ],
        "foreign": "settlerism",
        "social_control": "civil_libertarianism"
    },
    "Italian Left Communism": {
        "economics": "communization",
        "resource_management": "free_access",
        "culture": [
            "proletarian_culture",
            "progressivism",
            "social_progressivism",
            "revolutionary_progressivism",
            "secular_humanism"
        ],
        "authority": [
            "vanguardism",
            "partocracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "territorial_organization": [
            "centralism",
            "hypercentralism"
        ]
    },
    "Juche": {
        "economics": [
            "command_planning",
            "state_socialism"
        ],
        "resource_management": [
            "state_rationing",
            "state_enterprise_revenue"
        ],
        "culture": [
            "conservatism",
            "traditionalist_conservatism",
            "reactionary_modernism"
        ],
        "authority": "autocracy",
        "nation": "cultural_nationalism",
        "foreign": "Isolationism",
        "technology": "industrialism",
        "social_control": "regimentalism"
    },
    "Mao Zedong Thought": {
        "economics": [
            "agrarian_socialism",
            "state_socialism",
            "command_planning"
        ],
        "resource_management": [
            "state_rationing",
            "state_enterprise_revenue"
        ],
        "culture": [
            "proletarian_culture",
            "social_progressivism",
            "revolutionary_progressivism"
        ],
        "authority": [
            "vanguardism",
            "partocracy"
        ],
        "nation": [
            "cultural_nationalism",
            "civic_nationalism"
        ],
        "foreign": "Realpolitik"
    },
    "Marxism Leninism Maoism": {
        "economics": [
            "agrarian_socialism",
            "command_planning"
        ],
        "resource_management": "state_rationing",
        "culture": [
            "proletarian_culture",
            "social_progressivism",
            "revolutionary_progressivism"
        ],
        "authority": [
            "vanguardism",
            "partocracy"
        ],
        "nation": [
            "Cosmopolitanism",
            "multiculturalism"
        ],
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "Interventionism",
            "alter_globalism"
        ]
    },
    "Trotskyism": {
        "economics": "state_socialism",
        "resource_management": [
            "free_access",
            "state_rationing",
            "labor_vouchers",
            "state_enterprise_revenue"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "proletarian_culture",
            "progressivism",
            "secular_humanism"
        ],
        "authority": [
            "vanguardism",
            "partocracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "Interventionism"
        ]
    },
    "Marxism-Leninism": {
        "economics": [
            "state_socialism",
            "command_planning"
        ],
        "resource_management": [
            "state_enterprise_revenue",
            "state_rationing"
        ],
        "culture": [
            "social_progressivism",
            "proletarian_culture",
            "secular_humanism"
        ],
        "authority": [
            "vanguardism",
            "partocracy"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Internationalism",
            "Interventionism",
            "proletarian_internationalism"
        ],
        "technology": [
            "industrialism",
            "post_industrialism",
            "ecomodernism"
        ],
        "territorial_organization": [
            "centralism",
            "federalism"
        ]
    },
    "Stalinism": {
        "economics": [
            "command_planning",
            "state_socialism",
            "state_capitalism"
        ],
        "resource_management": [
            "state_enterprise_revenue",
            "state_rationing"
        ],
        "culture": "conservatism",
        "authority": [
            "partocracy",
            "autocracy"
        ],
        "nation": "cultural_nationalism",
        "foreign": "Realpolitik",
        "technology": "industrialism",
        "social_control": "totalism",
        "territorial_organization": [
            "centralism",
            "hypercentralism"
        ]
    },
    "Titoism": {
        "economics": "market_socialism",
        "resource_management": [
            "state_enterprise_revenue",
            "state_rationing"
        ],
        "culture": "social_progressivism",
        "authority": "partocracy",
        "nation": [
            "civic_nationalism",
            "multiculturalism"
        ],
        "foreign": [
            "Non_Interventionism",
            "Internationalism"
        ],
        "territorial_organization": [
            "federalism",
            "regionalism"
        ]
    },
    "Dengism": {
        "economics": "state_capitalism",
        "resource_management": "state_enterprise_revenue",
        "culture": [
            "alternative_modernism",
            "conservatism",
            "social_progressivism"
        ],
        "authority": "partocracy",
        "nation": [
            "civic_nationalism",
            "cultural_nationalism"
        ],
        "foreign": "Realpolitik",
        "technology": [
            "industrialism",
            "post_industrialism"
        ],
        "social_control": [
            "disciplinarianism",
            "securitism"
        ],
        "territorial_organization": [
            "centralism",
            "regionalism"
        ]
    },
    "Luxemburgism": {
        "economics": [
            "council_planning",
            "state_socialism"
        ],
        "resource_management": [
            "labor_vouchers",
            "free_access"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "proletarian_culture",
            "progressivism",
            "secular_humanism"
        ],
        "authority": "councilism",
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "social_control": [
            "civil_libertarianism",
            "restorative_justice"
        ],
        "territorial_organization": "centralism"
    },
    "Eurocommunism": {
        "economics": "market_socialism",
        "resource_management": [
            "Progressive_Taxation",
            "Confiscatory_Taxation"
        ],
        "culture": "social_progressivism",
        "authority": [
            "parliamentary_republic",
            "semi_presidential",
            "presidential"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Internationalism",
            "alter_globalism"
        ]
    },
    "Hoxhaism": {
        "economics": [
            "command_planning",
            "state_socialism"
        ],
        "resource_management": [
            "state_rationing",
            "state_enterprise_revenue"
        ],
        "culture": "conservatism",
        "authority": "partocracy",
        "nation": "cultural_nationalism",
        "foreign": "Isolationism",
        "technology": "industrialism",
        "social_control": "totalism"
    },
    "Castroism": {
        "economics": [
            "state_socialism",
            "state_capitalism",
            "command_planning"
        ],
        "resource_management": [
            "state_enterprise_revenue",
            "state_rationing"
        ],
        "culture": "social_progressivism",
        "authority": [
            "autocracy",
            "partocracy"
        ],
        "nation": "cultural_nationalism",
        "foreign": [
            "Interventionism",
            "alter_globalism"
        ],
        "technology": "industrialism"
    },
    "Guevarism": {
        "economics": [
            "command_planning",
            "state_socialism",
            "agrarian_socialism"
        ],
        "resource_management": [
            "state_rationing",
            "free_access"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism"
        ],
        "authority": [
            "vanguardism",
            "partocracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "Interventionism",
            "proletarian_internationalism"
        ]
    },
    "Cyber-Communism": {
        "economics": "cybernetic_socialism",
        "resource_management": [
            "labor_vouchers",
            "free_access"
        ],
        "culture": [
            "social_progressivism",
            "proletarian_culture",
            "progressivism",
            "secular_humanism"
        ],
        "authority": [
            "technocracy",
            "digital_democracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "technology": [
            "prometheanism",
            "cosmism",
            "posthumanism"
        ]
    },
    "De Leonism": {
        "economics": "syndicalism",
        "resource_management": [
            "labor_vouchers",
            "free_access"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "secular_humanism"
        ],
        "authority": [
            "syndicracy",
            "councilism"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "technology": "industrialism"
    },
    "National Communism": {
        "economics": [
            "state_socialism",
            "command_planning"
        ],
        "resource_management": [
            "state_rationing",
            "state_enterprise_revenue"
        ],
        "culture": "social_progressivism",
        "authority": "partocracy",
        "nation": "cultural_nationalism",
        "foreign": "Realpolitik",
        "technology": "industrialism",
        "social_control": [
            "civic_paternalism",
            "disciplinarianism"
        ],
        "territorial_organization": "centralism"
    },
    "Ho Chi Minh Thought": {
        "economics": [
            "state_socialism",
            "dirigisme",
            "agrarian_socialism",
            "command_planning"
        ],
        "resource_management": [
            "state_rationing",
            "state_enterprise_revenue"
        ],
        "culture": "social_progressivism",
        "authority": "partocracy",
        "nation": "cultural_nationalism",
        "foreign": "alter_globalism",
        "technology": "industrialism",
        "social_control": "disciplinarianism",
        "territorial_organization": "centralism"
    },
    "Council Communism": {
        "economics": "council_planning",
        "resource_management": [
            "labor_vouchers",
            "free_access"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "proletarian_culture",
            "progressivism",
            "secular_humanism"
        ],
        "authority": "councilism",
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "social_control": [
            "civil_libertarianism",
            "permissivism",
            "restorative_justice"
        ],
        "territorial_organization": [
            "confederalism",
            "municipalism",
            "anti_organizationalism"
        ]
    },
    "Internationalist Communism": {
        "economics": [
            "communization",
            "council_planning"
        ],
        "resource_management": [
            "free_access",
            "labor_vouchers"
        ],
        "culture": [
            "proletarian_culture",
            "social_progressivism",
            "revolutionary_progressivism",
            "secular_humanism"
        ],
        "authority": "vanguardism",
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism"
        ],
        "social_control": [
            "civil_libertarianism",
            "permissivism",
            "restorative_justice"
        ],
        "territorial_organization": [
            "confederalism",
            "municipalism",
            "anti_organizationalism"
        ]
    },
    "Communization": {
        "economics": [
            "communization",
            "gift_economy"
        ],
        "resource_management": [
            "free_access",
            "commons_stewardship"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "proletarian_culture",
            "progressivism",
            "postmodernism",
            "secular_humanism"
        ],
        "authority": [
            "anarchism",
            "councilism"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "social_control": [
            "permissivism",
            "civil_libertarianism",
            "restorative_justice"
        ],
        "territorial_organization": "anti_organizationalism"
    },
    "Camattism": {
        "economics": [
            "communization",
            "gift_economy"
        ],
        "resource_management": [
            "free_access",
            "commons_stewardship"
        ],
        "culture": [
            "postmodernism",
            "alternative_modernism",
            "amoralism"
        ],
        "authority": "anarchism",
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Non_Interventionism",
            "alter_globalism"
        ],
        "technology": [
            "primitivism",
            "neoluddism",
            "convivialism"
        ],
        "social_control": [
            "permissivism",
            "restorative_justice"
        ],
        "territorial_organization": "anti_organizationalism"
    },
    "Situationism": {
        "economics": [
            "communization",
            "council_planning",
            "autonomous_commoning"
        ],
        "resource_management": [
            "free_access",
            "labor_vouchers"
        ],
        "culture": [
            "alternative_modernism",
            "postmodernism"
        ],
        "authority": "councilism",
        "nation": [
            "Cosmopolitanism",
            "egoism"
        ],
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "social_control": [
            "permissivism",
            "civil_libertarianism"
        ],
        "territorial_organization": [
            "anti_organizationalism",
            "municipalism",
            "confederalism"
        ]
    },
    "Autonomist Marxism": {
        "economics": [
            "autonomous_commoning",
            "communization",
            "cyber_council_planning"
        ],
        "resource_management": "free_access",
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "postmodernism",
            "progressivism"
        ],
        "authority": [
            "councilism",
            "communalism",
            "digital_democracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "alter_globalism",
            "proletarian_internationalism",
            "Internationalism"
        ],
        "technology": [
            "post_industrialism",
            "prometheanism"
        ],
        "social_control": [
            "permissivism",
            "civil_libertarianism"
        ],
        "territorial_organization": [
            "anti_organizationalism",
            "municipalism"
        ]
    },
    "Orthodox Marxism": {
        "economics": [
            "state_socialism",
            "ghent_system"
        ],
        "resource_management": [
            "state_enterprise_revenue",
            "Confiscatory_Taxation",
            "Progressive_Taxation"
        ],
        "culture": [
            "proletarian_culture",
            "secular_humanism",
            "social_progressivism",
            "progressivism"
        ],
        "authority": "parliamentary_republic",
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism"
        ],
        "technology": "industrialism",
        "social_control": [
            "civil_libertarianism",
            "rehabilitationism"
        ],
        "territorial_organization": "centralism"
    },
    "Austromarxism": {
        "economics": [
            "state_socialism",
            "market_socialism"
        ],
        "resource_management": [
            "Progressive_Taxation",
            "Confiscatory_Taxation",
            "state_enterprise_revenue"
        ],
        "culture": [
            "social_progressivism",
            "proletarian_culture",
            "progressivism",
            "secular_humanism"
        ],
        "authority": [
            "parliamentary_republic",
            "semi_presidential",
            "presidential",
            "councilism"
        ],
        "nation": "multiculturalism",
        "foreign": [
            "Internationalism",
            "proletarian_internationalism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "non_territorial_autonomy",
            "federalism"
        ]
    },
    "Bundism": {
        "economics": [
            "syndicalism",
            "guild_socialism"
        ],
        "resource_management": [
            "free_access",
            "labor_vouchers",
            "Progressive_Taxation"
        ],
        "culture": [
            "proletarian_culture",
            "social_progressivism",
            "secular_humanism"
        ],
        "authority": [
            "councilism",
            "syndicracy",
            "parliamentary_republic",
            "semi_presidential",
            "presidential"
        ],
        "nation": "multiculturalism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "social_control": [
            "civil_libertarianism",
            "restorative_justice"
        ],
        "territorial_organization": "non_territorial_autonomy"
    },
    "Bukharinism": {
        "economics": [
            "market_socialism",
            "state_capitalism"
        ],
        "resource_management": [
            "state_enterprise_revenue",
            "Progressive_Taxation"
        ],
        "culture": [
            "social_progressivism",
            "proletarian_culture",
            "secular_humanism"
        ],
        "authority": [
            "vanguardism",
            "partocracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism"
        ],
        "technology": [
            "agrarianism",
            "industrialism"
        ],
        "territorial_organization": [
            "federalism",
            "centralism"
        ]
    },
    "Cyber-Councilism": {
        "economics": [
            "cyber_council_planning",
            "cybernetic_socialism"
        ],
        "resource_management": [
            "labor_vouchers",
            "free_access"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "proletarian_culture",
            "progressivism",
            "secular_humanism"
        ],
        "authority": [
            "councilism",
            "digital_democracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "technology": [
            "digital_commons",
            "transhumanism",
            "cosmism",
            "prometheanism",
            "post_industrialism"
        ],
        "social_control": [
            "civil_libertarianism",
            "permissivism",
            "restorative_justice"
        ],
        "territorial_organization": [
            "confederalism",
            "municipalism",
            "anti_organizationalism"
        ]
    },
    "Communalism": {
        "economics": [
            "municipal_socialism",
            "gift_economy"
        ],
        "resource_management": [
            "commons_stewardship",
            "free_access"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "progressivism"
        ],
        "authority": "communalism",
        "nation": [
            "communitarianism",
            "Cosmopolitanism"
        ],
        "foreign": [
            "alter_globalism",
            "Internationalism",
            "proletarian_internationalism"
        ],
        "technology": [
            "environmentalism",
            "convivialism"
        ],
        "social_control": [
            "restorative_justice",
            "civil_libertarianism",
            "permissivism"
        ],
        "territorial_organization": [
            "municipalism",
            "confederalism"
        ]
    },
    "Minarcho-Socialism": {
        "economics": [
            "social_solidarity_economy",
            "market_socialism"
        ],
        "resource_management": [
            "commons_stewardship",
            "labor_vouchers"
        ],
        "culture": "social_progressivism",
        "authority": "minarchism",
        "foreign": "Non_Interventionism"
    },
    "Libertarian Socialism": {
        "economics": [
            "communal_planning",
            "municipal_socialism",
            "guild_socialism",
            "syndicalism"
        ],
        "resource_management": [
            "free_access",
            "labor_vouchers"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "progressivism"
        ],
        "authority": [
            "councilism",
            "communalism"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "alter_globalism",
            "Internationalism",
            "proletarian_internationalism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "municipalism",
            "confederalism"
        ]
    },
    "Democratic Confederalism": {
        "economics": [
            "municipal_socialism",
            "parecon"
        ],
        "resource_management": "free_access",
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism"
        ],
        "authority": "communalism",
        "nation": "multiculturalism",
        "foreign": "alter_globalism",
        "technology": [
            "environmentalism",
            "convivialism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": "municipalism"
    },
    "Guild Socialism": {
        "economics": [
            "guild_socialism",
            "social_credit"
        ],
        "resource_management": [
            "free_access",
            "Progressive_Taxation",
            "Confiscatory_Taxation"
        ],
        "culture": "social_progressivism",
        "authority": "councilism",
        "nation": "communitarianism",
        "foreign": "Non_Interventionism",
        "territorial_organization": [
            "municipalism",
            "confederalism",
            "federalism"
        ]
    },
    "Eco-Socialism": {
        "economics": [
            "municipal_socialism",
            "communal_planning",
            "council_planning",
            "parecon",
            "cyber_council_planning"
        ],
        "resource_management": [
            "free_access",
            "labor_vouchers"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "progressivism"
        ],
        "authority": [
            "communalism",
            "councilism"
        ],
        "foreign": [
            "Internationalism",
            "alter_globalism",
            "proletarian_internationalism"
        ],
        "technology": [
            "conservationism",
            "environmentalism"
        ]
    },
    "Fourierism": {
        "economics": "utopian_socialism",
        "culture": "social_progressivism",
        "authority": [
            "communalism",
            "anarchism"
        ],
        "nation": "communitarianism",
        "foreign": "alter_globalism",
        "social_control": "permissivism",
        "resource_management": [
            "circulus",
            "Voluntaryism"
        ]
    },
    "Gandhian Socialism": {
        "economics": "market_socialism",
        "culture": "religious_traditionalism",
        "authority": "communalism",
        "nation": "communitarianism",
        "foreign": [
            "Internationalism",
            "pacifism"
        ],
        "technology": [
            "agrarianism",
            "convivialism"
        ],
        "social_control": "reputationalism",
        "territorial_organization": "municipalism"
    },
    "Scythianism": {
        "economics": "agrarian_socialism",
        "culture": "alternative_modernism",
        "authority": [
            "referendum_democracy",
            "anarchism",
            "ochlocracy"
        ],
        "nation": "civilizationism",
        "social_control": "permissivism"
    },
    "Proutism": {
        "economics": [
            "social_solidarity_economy",
            "municipal_socialism",
            "market_socialism"
        ],
        "resource_management": "commons_stewardship",
        "culture": [
            "progressivism",
            "social_progressivism"
        ],
        "authority": "referendum_democracy",
        "nation": "Cosmopolitanism",
        "foreign": [
            "Globalism",
            "alter_globalism"
        ],
        "technology": "conservationism",
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "confederalism",
            "municipalism"
        ]
    },
    "Neozapatismo": {
        "economics": [
            "agrarian_socialism",
            "gift_economy"
        ],
        "resource_management": [
            "commons_stewardship",
            "free_access"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "progressivism"
        ],
        "authority": "communalism",
        "nation": "multiculturalism",
        "foreign": "alter_globalism",
        "technology": [
            "agrarianism",
            "environmentalism",
            "convivialism"
        ],
        "social_control": [
            "restorative_justice",
            "reputationalism",
            "civil_libertarianism"
        ],
        "territorial_organization": [
            "municipalism",
            "confederalism"
        ]
    },
    "Libre Socialism": {
        "economics": [
            "gift_economy",
            "autonomous_commoning",
            "social_solidarity_economy"
        ],
        "resource_management": [
            "commons_stewardship",
            "free_access",
            "Voluntaryism"
        ],
        "culture": [
            "progressivism",
            "social_progressivism",
            "civil_liberalism",
            "secular_humanism"
        ],
        "authority": [
            "digital_democracy",
            "anarchism",
            "communalism",
            "councilism"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "alter_globalism",
            "Globalism",
            "Internationalism"
        ],
        "technology": "digital_commons",
        "social_control": [
            "civil_libertarianism",
            "permissivism",
            "restorative_justice"
        ],
        "territorial_organization": [
            "anti_organizationalism",
            "municipalism",
            "confederalism"
        ]
    },
    "Participatory Socialism": {
        "economics": "parecon",
        "resource_management": [
            "labor_vouchers",
            "free_access"
        ],
        "culture": [
            "social_progressivism",
            "progressivism",
            "secular_humanism"
        ],
        "authority": [
            "councilism",
            "communalism",
            "referendum_democracy"
        ],
        "nation": [
            "Cosmopolitanism",
            "communitarianism",
            "multiculturalism"
        ],
        "foreign": [
            "alter_globalism",
            "Internationalism",
            "proletarian_internationalism"
        ],
        "social_control": [
            "civil_libertarianism",
            "permissivism"
        ],
        "territorial_organization": [
            "municipalism",
            "confederalism",
            "federalism"
        ]
    },
    "Geolibertarianism": {
        "economics": "laissez_faire",
        "resource_management": "lvt",
        "culture": [
            "civil_liberalism",
            "progressivism",
            "conservative_liberalism",
            "secular_humanism"
        ],
        "authority": "minarchism",
        "foreign": [
            "Non_Interventionism",
            "Globalism"
        ],
        "social_control": "civil_libertarianism"
    },
    "Social Libertarianism": {
        "economics": "basic_income_capitalism",
        "resource_management": "lvt",
        "culture": [
            "civil_liberalism",
            "progressivism",
            "social_progressivism",
            "conservative_liberalism",
            "secular_humanism"
        ],
        "authority": "minarchism",
        "nation": "civic_nationalism",
        "foreign": "Globalism",
        "social_control": "civil_libertarianism"
    },
    "Helvetic Model": {
        "economics": [
            "ordnungspolitik",
            "social_market",
            "laissez_faire"
        ],
        "culture": [
            "civil_liberalism",
            "conservative_liberalism"
        ],
        "authority": "referendum_democracy",
        "nation": "civic_nationalism",
        "foreign": "armed_neutrality",
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "confederalism",
            "federalism"
        ]
    },
    "Bleeding-Heart Libertarianism": {
        "economics": "laissez_faire",
        "resource_management": [
            "Voluntaryism",
            "negative_income_taxation"
        ],
        "culture": [
            "progressivism",
            "social_progressivism"
        ],
        "authority": "minarchism",
        "nation": "Cosmopolitanism",
        "foreign": "Globalism",
        "social_control": "civil_libertarianism"
    },
    "Minarcho-Distributism": {
        "economics": [
            "free_market_distributism",
            "distributism"
        ],
        "culture": "traditionalist_conservatism",
        "authority": "minarchism",
        "nation": "communitarianism",
        "technology": "neoluddism"
    },
    "Pirate Politics": {
        "economics": "basic_income_capitalism",
        "culture": [
            "civil_liberalism",
            "social_progressivism"
        ],
        "authority": "digital_democracy",
        "nation": "Cosmopolitanism",
        "foreign": [
            "Globalism",
            "alter_globalism"
        ],
        "technology": "prometheanism",
        "social_control": "civil_libertarianism"
    },
    "Agorist Minarchism": {
        "economics": "countereconomics",
        "culture": "civil_liberalism",
        "authority": "minarchism",
        "foreign": "Non_Interventionism",
        "social_control": "civil_libertarianism"
    },
    "Communal Distributism": {
        "economics": "social_distributism",
        "culture": "social_progressivism",
        "authority": "communalism",
        "nation": "communitarianism",
        "foreign": "alter_globalism",
        "territorial_organization": [
            "municipalism",
            "confederalism"
        ]
    },
    "Yangism": {
        "economics": "basic_income_capitalism",
        "resource_management": "Progressive_Taxation",
        "culture": [
            "progressivism",
            "social_progressivism"
        ],
        "authority": [
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Internationalism",
            "Interventionism"
        ],
        "technology": "ecomodernism",
        "social_control": "civil_libertarianism",
        "territorial_organization": "federalism"
    },
    "Libertarian Social Democracy": {
        "economics": [
            "social_market",
            "basic_income_capitalism"
        ],
        "resource_management": [
            "lvt",
            "Progressive_Taxation",
            "mixed_lvt"
        ],
        "culture": "social_progressivism",
        "authority": "minarchism",
        "nation": [
            "Cosmopolitanism",
            "civic_nationalism"
        ],
        "foreign": [
            "Non_Interventionism",
            "Globalism"
        ],
        "technology": [
            "environmentalism",
            "instrumentalism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": "federalism"
    },
    "Progressive Helveticism": {
        "economics": "social_market",
        "culture": [
            "progressivism",
            "social_progressivism"
        ],
        "authority": "referendum_democracy",
        "nation": [
            "civic_nationalism",
            "communitarianism"
        ],
        "foreign": "armed_neutrality",
        "technology": [
            "ecomodernism",
            "environmentalism"
        ],
        "social_control": [
            "permissivism",
            "civil_libertarianism"
        ],
        "territorial_organization": [
            "federalism",
            "confederalism"
        ]
    },
    "Cosmopolitan Distributism": {
        "economics": "social_distributism",
        "resource_management": [
            "commons_stewardship",
            "Progressive_Taxation"
        ],
        "culture": "social_progressivism",
        "authority": "communalism",
        "nation": "Cosmopolitanism",
        "foreign": "alter_globalism",
        "technology": [
            "conservationism",
            "environmentalism"
        ],
        "social_control": [
            "permissivism",
            "civil_libertarianism"
        ],
        "territorial_organization": "municipalism"
    },
    "Cyber-Federalism": {
        "economics": [
            "social_solidarity_economy",
            "social_market",
            "ordnungspolitik"
        ],
        "resource_management": [
            "flat_taxation",
            "mixed_lvt"
        ],
        "culture": [
            "conservative_liberalism",
            "civil_liberalism"
        ],
        "authority": "digital_democracy",
        "nation": [
            "communitarianism",
            "civic_nationalism"
        ],
        "foreign": [
            "Realpolitik",
            "armed_neutrality"
        ],
        "technology": [
            "ecomodernism",
            "post_industrialism"
        ],
        "social_control": [
            "permissivism",
            "civil_libertarianism"
        ],
        "territorial_organization": "federalism"
    },
    "Neolibertarianism": {
        "economics": "laissez_faire",
        "resource_management": "flat_taxation",
        "culture": [
            "civil_liberalism",
            "progressivism",
            "conservative_liberalism",
            "liberal_conservatism",
            "progressive_conservatism"
        ],
        "authority": "minarchism",
        "nation": "civic_nationalism",
        "foreign": "Interventionism",
        "social_control": [
            "civil_libertarianism",
            "securitism"
        ],
        "territorial_organization": "federalism"
    },
    "Libertarian Conservatism": {
        "economics": "laissez_faire",
        "resource_management": "flat_taxation",
        "culture": [
            "conservatism",
            "liberal_conservatism",
            "conservative_liberalism",
            "traditionalist_conservatism"
        ],
        "authority": [
            "minarchism",
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "cultural_nationalism",
        "foreign": "Non_Interventionism",
        "social_control": "civil_libertarianism",
        "territorial_organization": "federalism"
    },
    "National Libertarianism": {
        "economics": "laissez_faire",
        "resource_management": "flat_taxation",
        "culture": [
            "paleoconservatism",
            "conservatism"
        ],
        "authority": "minarchism",
        "nation": [
            "cultural_nationalism",
            "ethnic_nationalism"
        ],
        "foreign": "Isolationism",
        "social_control": "securitism",
        "territorial_organization": "federalism"
    },
    "Paleolibertarianism": {
        "economics": "laissez_faire",
        "resource_management": "Voluntaryism",
        "culture": [
            "paleoconservatism",
            "traditionalist_conservatism"
        ],
        "authority": "minarchism",
        "nation": [
            "cultural_nationalism",
            "communitarianism"
        ],
        "foreign": "Non_Interventionism",
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "confederalism",
            "federalism"
        ]
    },
    "Yarvinism": {
        "economics": [
            "cameralism",
            "laissez_faire"
        ],
        "resource_management": [
            "flat_taxation",
            "regressive_taxation"
        ],
        "culture": "neoreactionaryism",
        "authority": "neocameralism",
        "technology": [
            "instrumentalism",
            "industrialism"
        ],
        "social_control": [
            "securitism",
            "disciplinarianism"
        ],
        "territorial_organization": "patchwork"
    },
    "Landianism": {
        "economics": [
            "laissez_faire",
            "countereconomics"
        ],
        "culture": "neoreactionaryism",
        "authority": [
            "neocameralism",
            "polycentrism"
        ],
        "technology": [
            "technocapitalism",
            "posthumanism"
        ],
        "social_control": "permissivism",
        "territorial_organization": [
            "patchwork",
            "confederalism"
        ]
    },
    "Cyber-Libertarianism": {
        "economics": "laissez_faire",
        "culture": [
            "postmodernism",
            "civil_liberalism",
            "progressivism",
            "conservative_liberalism",
            "secular_humanism"
        ],
        "authority": "minarchism",
        "nation": "Cosmopolitanism",
        "foreign": [
            "Non_Interventionism",
            "Globalism"
        ],
        "technology": [
            "technocapitalism",
            "extropianism"
        ],
        "social_control": "civil_libertarianism"
    },
    "Objectivism": {
        "economics": "laissez_faire",
        "resource_management": "Voluntaryism",
        "culture": [
            "civil_liberalism",
            "secular_humanism"
        ],
        "authority": "minarchism",
        "nation": "egoism",
        "foreign": "Non_Interventionism",
        "technology": "industrialism",
        "social_control": "civil_libertarianism"
    },
    "Fusionism": {
        "economics": "laissez_faire",
        "culture": "traditionalist_conservatism",
        "authority": [
            "minarchism",
            "presidential",
            "semi_presidential",
            "parliamentary_republic"
        ],
        "nation": "civic_nationalism",
        "foreign": [
            "Interventionism",
            "Realpolitik"
        ],
        "technology": "industrialism",
        "social_control": "civil_libertarianism",
        "territorial_organization": "federalism"
    },
    "Minarcho-Avaritionism": {
        "economics": "laissez_faire",
        "resource_management": "Voluntaryism",
        "culture": "postmodernism",
        "authority": "minarchism",
        "nation": "egoism",
        "technology": "technocapitalism",
        "social_control": "permissivism"
    },
    "Friedmanism": {
        "economics": "laissez_faire",
        "resource_management": "negative_income_taxation",
        "culture": "civil_liberalism",
        "authority": "minarchism",
        "nation": "civic_nationalism",
        "foreign": "Globalism",
        "social_control": "civil_libertarianism",
        "territorial_organization": "federalism"
    },
    "Hayekism": {
        "economics": "basic_income_capitalism",
        "resource_management": [
            "mixed_lvt",
            "flat_taxation"
        ],
        "culture": [
            "civil_liberalism",
            "conservative_liberalism"
        ],
        "authority": "minarchism",
        "nation": "civic_nationalism",
        "foreign": "Globalism",
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "confederalism",
            "federalism"
        ]
    },
    "Anarcho-Syndicalism": {
        "economics": "syndicalism",
        "resource_management": [
            "free_access",
            "labor_vouchers"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "progressivism",
            "secular_humanism"
        ],
        "authority": "anarchism",
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "technology": "industrialism",
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "confederalism",
            "municipalism"
        ]
    },
    "Left-Agorism": {
        "economics": "countereconomics",
        "resource_management": [
            "Voluntaryism",
            "commons_stewardship"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism"
        ],
        "authority": "anarchism",
        "nation": "Cosmopolitanism",
        "foreign": "alter_globalism",
        "social_control": [
            "civil_libertarianism",
            "permissivism"
        ],
        "territorial_organization": [
            "municipalism",
            "confederalism"
        ]
    },
    "Lys Noir": {
        "economics": [
            "agrarian_socialism",
            "feudalism"
        ],
        "culture": "reactionaryism",
        "authority": "anarcho_monarchism",
        "nation": [
            "ethnic_nationalism",
            "romantic_nationalism"
        ],
        "foreign": "Isolationism",
        "technology": [
            "neoluddism",
            "conservationism"
        ],
        "social_control": "legal_moralism",
        "territorial_organization": [
            "regionalism",
            "confederalism"
        ]
    },
    "Anarcho-Communism": {
        "economics": [
            "communal_planning",
            "gift_economy",
            "communization"
        ],
        "resource_management": [
            "free_access",
            "commons_stewardship"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "progressivism",
            "secular_humanism"
        ],
        "authority": "anarchism",
        "nation": [
            "Cosmopolitanism",
            "communitarianism"
        ],
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "alter_globalism"
        ],
        "technology": [
            "environmentalism",
            "industrialism",
            "convivialism",
            "instrumentalism",
            "digital_commons"
        ],
        "social_control": [
            "civil_libertarianism",
            "permissivism",
            "restorative_justice"
        ],
        "territorial_organization": [
            "confederalism",
            "municipalism"
        ]
    },
    "Solarpunk Anarchism": {
        "economics": [
            "municipal_socialism",
            "gift_economy"
        ],
        "resource_management": "free_access",
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism"
        ],
        "authority": [
            "anarchism",
            "communalism"
        ],
        "nation": "Cosmopolitanism",
        "foreign": "alter_globalism",
        "technology": [
            "technogaianism",
            "convivialism"
        ],
        "social_control": [
            "permissivism",
            "reputationalism"
        ],
        "territorial_organization": "municipalism"
    },
    "Christian Anarchism": {
        "economics": [
            "utopian_socialism",
            "distributism"
        ],
        "resource_management": "Voluntaryism",
        "culture": "religious_traditionalism",
        "authority": "anarchism",
        "nation": "communitarianism",
        "foreign": "pacifism",
        "social_control": "reputationalism",
        "territorial_organization": "municipalism"
    },
    "Insurrectionary Anarchism": {
        "economics": [
            "communization",
            "communal_planning"
        ],
        "resource_management": "free_access",
        "culture": [
            "postmodernism",
            "revolutionary_progressivism",
            "social_progressivism"
        ],
        "authority": "anarchism",
        "nation": "egoism",
        "foreign": "alter_globalism",
        "social_control": "permissivism",
        "territorial_organization": "municipalism"
    },
    "Catholic Workerism": {
        "economics": [
            "mutual_distributism",
            "utopian_socialism"
        ],
        "resource_management": "free_access",
        "culture": "religious_traditionalism",
        "authority": "anarchism",
        "nation": "communitarianism",
        "foreign": [
            "Non_Interventionism",
            "pacifism"
        ],
        "technology": [
            "agrarianism",
            "convivialism"
        ],
        "social_control": "reputationalism",
        "territorial_organization": "municipalism"
    },
    "Platformism": {
        "economics": [
            "communal_planning",
            "syndicalism",
            "communization"
        ],
        "resource_management": [
            "free_access",
            "labor_vouchers"
        ],
        "culture": "proletarian_culture",
        "authority": "anarchism",
        "nation": "Cosmopolitanism",
        "foreign": "proletarian_internationalism",
        "technology": [
            "industrialism",
            "instrumentalism",
            "environmentalism"
        ],
        "social_control": [
            "civil_libertarianism",
            "restorative_justice"
        ],
        "territorial_organization": "confederalism"
    },
    "Mutualism": {
        "economics": "mutualism",
        "culture": [
            "civil_liberalism",
            "social_progressivism"
        ],
        "authority": "anarchism",
        "nation": "communitarianism",
        "foreign": [
            "alter_globalism",
            "Internationalism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": "confederalism"
    },
    "Market Anarchism": {
        "economics": [
            "market_socialism",
            "mutualism"
        ],
        "culture": "civil_liberalism",
        "authority": "anarchism",
        "nation": "Cosmopolitanism",
        "foreign": [
            "alter_globalism",
            "Non_Interventionism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "confederalism",
            "municipalism"
        ]
    },
    "Mutualist Distributism": {
        "economics": "mutual_distributism",
        "culture": [
            "traditionalist_conservatism",
            "social_progressivism"
        ],
        "authority": "anarchism",
        "nation": "communitarianism",
        "foreign": [
            "Non_Interventionism",
            "alter_globalism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "municipalism",
            "confederalism"
        ]
    },
    "Panarchism": {
        "economics": "laissez_faire",
        "resource_management": "Voluntaryism",
        "culture": "civil_liberalism",
        "authority": "polycentrism",
        "nation": "Cosmopolitanism",
        "foreign": "Non_Interventionism",
        "social_control": "permissivism",
        "territorial_organization": "patchwork"
    },
    "Geoanarchism": {
        "economics": [
            "laissez_faire",
            "mutualism"
        ],
        "resource_management": "lvt",
        "culture": "civil_liberalism",
        "authority": "anarchism",
        "nation": "Cosmopolitanism",
        "foreign": [
            "Non_Interventionism",
            "alter_globalism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "municipalism",
            "confederalism"
        ]
    },
    "Green Anarchism": {
        "economics": [
            "communal_planning",
            "gift_economy"
        ],
        "resource_management": "free_access",
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism"
        ],
        "authority": "anarchism",
        "nation": "communitarianism",
        "foreign": "alter_globalism",
        "technology": [
            "conservationism",
            "environmentalism"
        ],
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "confederalism",
            "municipalism"
        ]
    },
    "Anarcho-Primitivism": {
        "economics": [
            "gift_economy",
            "barter_trade"
        ],
        "authority": "anarchism",
        "nation": "Tribalism",
        "foreign": "Isolationism",
        "technology": "primitivism",
        "social_control": "permissivism",
        "territorial_organization": "anti_organizationalism"
    },
    "Post-Anarchism": {
        "economics": "autonomous_commoning",
        "culture": "postmodernism",
        "authority": "anarchism",
        "nation": "Cosmopolitanism",
        "foreign": "alter_globalism",
        "social_control": [
            "permissivism",
            "civil_libertarianism"
        ],
        "territorial_organization": "confederalism"
    },
    "Post-left": {
        "economics": [
            "autonomous_commoning",
            "gift_economy",
            "communization",
            "countereconomics"
        ],
        "culture": [
            "postmodernism",
            "amoralism"
        ],
        "authority": "anarchism",
        "nation": "egoism",
        "technology": [
            "neoluddism",
            "primitivism",
            "convivialism",
            "conservationism"
        ],
        "social_control": "permissivism",
        "territorial_organization": "anti_organizationalism"
    },
    "Anarcho-Transhumanism": {
        "economics": [
            "autonomous_commoning",
            "mutualism",
            "communization"
        ],
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism"
        ],
        "authority": "anarchism",
        "technology": [
            "transhumanism",
            "technogaianism"
        ],
        "social_control": "permissivism",
        "territorial_organization": "confederalism"
    },
    "Ego-Communism": {
        "economics": [
            "communization",
            "autonomous_commoning"
        ],
        "resource_management": "free_access",
        "culture": [
            "amoralism",
            "postmodernism"
        ],
        "authority": [
            "anarchism",
            "councilism"
        ],
        "nation": "egoism",
        "foreign": [
            "proletarian_internationalism",
            "alter_globalism",
            "Internationalism",
            "Non_Interventionism"
        ],
        "technology": [
            "industrialism",
            "post_industrialism",
            "instrumentalism",
            "prometheanism",
            "environmentalism",
            "convivialism"
        ],
        "social_control": [
            "permissivism",
            "civil_libertarianism"
        ],
        "territorial_organization": [
            "anti_organizationalism",
            "municipalism",
            "confederalism"
        ]
    },
    "National-Anarchism": {
        "economics": [
            "distributism",
            "mutual_distributism"
        ],
        "culture": [
            "perennial_traditionalism",
            "reactionaryism"
        ],
        "authority": "anarchism",
        "nation": [
            "Tribalism",
            "ethnic_nationalism"
        ],
        "foreign": "Isolationism",
        "technology": "neoluddism",
        "social_control": [
            "legal_moralism",
            "disciplinarianism"
        ],
        "territorial_organization": "municipalism"
    },
    "Ego-Mutualism": {
        "economics": "mutualism",
        "culture": [
            "postmodernism",
            "civil_liberalism"
        ],
        "authority": "anarchism",
        "nation": "egoism",
        "foreign": [
            "alter_globalism",
            "Non_Interventionism"
        ],
        "social_control": [
            "civil_libertarianism",
            "permissivism"
        ],
        "territorial_organization": [
            "municipalism",
            "confederalism"
        ]
    },
    "Anarcho-Capitalism": {
        "economics": "laissez_faire",
        "resource_management": "Voluntaryism",
        "culture": "civil_liberalism",
        "authority": [
            "anarchism",
            "polycentrism"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "Non_Interventionism",
            "Globalism"
        ],
        "social_control": [
            "civil_libertarianism",
            "permissivism"
        ],
        "territorial_organization": [
            "confederalism",
            "municipalism"
        ]
    },
    "Hoppeanism": {
        "economics": "laissez_faire",
        "resource_management": "Voluntaryism",
        "culture": [
            "paleoconservatism",
            "reactionaryism"
        ],
        "authority": "anarcho_monarchism",
        "nation": [
            "communitarianism",
            "Tribalism"
        ],
        "foreign": [
            "Non_Interventionism",
            "Isolationism"
        ],
        "social_control": "disciplinarianism",
        "territorial_organization": [
            "patchwork",
            "municipalism",
            "confederalism"
        ]
    },
    "Bleeding-Heart Anarcho-Capitalism": {
        "economics": "laissez_faire",
        "resource_management": "Voluntaryism",
        "culture": [
            "social_progressivism",
            "progressivism"
        ],
        "authority": "anarchism",
        "nation": "Cosmopolitanism",
        "foreign": "Globalism",
        "social_control": [
            "civil_libertarianism",
            "permissivism"
        ],
        "territorial_organization": "confederalism"
    },
    "Traditionalist Anarcho-Distributism": {
        "economics": "distributism",
        "resource_management": "Voluntaryism",
        "culture": [
            "religious_traditionalism",
            "traditionalist_conservatism"
        ],
        "authority": "anarchism",
        "nation": "communitarianism",
        "foreign": "Non_Interventionism",
        "technology": "neoluddism",
        "social_control": [
            "legal_moralism",
            "civil_libertarianism"
        ],
        "territorial_organization": [
            "municipalism",
            "confederalism"
        ]
    },
    "Crypto-Anarchism": {
        "economics": [
            "countereconomics",
            "laissez_faire"
        ],
        "resource_management": "Voluntaryism",
        "culture": "civil_liberalism",
        "authority": "anarchism",
        "nation": "Cosmopolitanism",
        "foreign": [
            "Globalism",
            "Non_Interventionism"
        ],
        "technology": [
            "technocapitalism",
            "extropianism"
        ],
        "social_control": "civil_libertarianism"
    },
    "Avaritionism": {
        "economics": [
            "laissez_faire",
            "countereconomics"
        ],
        "resource_management": "Voluntaryism",
        "culture": [
            "postmodernism",
            "amoralism"
        ],
        "authority": [
            "anarchism",
            "polycentrism"
        ],
        "nation": "egoism",
        "technology": "technocapitalism",
        "social_control": "permissivism"
    },
    "Autarchism": {
        "economics": "laissez_faire",
        "resource_management": "Voluntaryism",
        "culture": "civil_liberalism",
        "authority": "anarchism",
        "nation": "egoism",
        "foreign": [
            "Isolationism",
            "Non_Interventionism"
        ],
        "social_control": [
            "civil_libertarianism",
            "permissivism"
        ]
    },
    "Free-Market Anarcho-Distributism": {
        "economics": "free_market_distributism",
        "resource_management": "Voluntaryism",
        "culture": [
            "traditionalist_conservatism",
            "civil_liberalism"
        ],
        "authority": "anarchism",
        "nation": "communitarianism",
        "social_control": "civil_libertarianism",
        "territorial_organization": [
            "municipalism",
            "confederalism"
        ]
    },
    "Agorism": {
        "economics": "countereconomics",
        "resource_management": "Voluntaryism",
        "culture": "civil_liberalism",
        "authority": "anarchism",
        "nation": [
            "egoism",
            "Cosmopolitanism"
        ],
        "foreign": "Non_Interventionism",
        "social_control": [
            "civil_libertarianism",
            "permissivism"
        ],
        "territorial_organization": [
            "confederalism",
            "municipalism"
        ]
    },
    "Left-Accelerationism": {
        "economics": [
            "autonomous_commoning",
            "cybernetic_socialism",
            "communization",
            "cyber_council_planning"
        ],
        "resource_management": "free_access",
        "culture": [
            "social_progressivism",
            "revolutionary_progressivism",
            "postmodernism",
            "alternative_modernism"
        ],
        "authority": [
            "digital_democracy",
            "minarchism",
            "councilism"
        ],
        "foreign": [
            "proletarian_internationalism",
            "Internationalism",
            "Globalism"
        ],
        "technology": "prometheanism"
    },
    "Right-Accelerationism": {
        "economics": "countereconomics",
        "resource_management": "Voluntaryism",
        "culture": "postmodernism",
        "authority": "anarchism",
        "technology": "technocapitalism",
        "territorial_organization": "patchwork"
    },
    "Effective Accelerationism": {
        "economics": "laissez_faire",
        "culture": [
            "progressivism",
            "civil_liberalism"
        ],
        "authority": "minarchism",
        "technology": "extropianism"
    },
    "Unconditional Accelerationism": {
        "economics": "laissez_faire",
        "culture": [
            "postmodernism",
            "amoralism"
        ],
        "authority": "anarchism",
        "nation": "egoism",
        "technology": "techno_fatalism"
    },
    "Biocosmism": {
        "economics": [
            "autonomous_commoning",
            "communization",
            "gift_economy",
            "state_socialism",
            "cybernetic_socialism",
            "cyber_council_planning"
        ],
        "resource_management": [
            "free_access",
            "commons_stewardship",
            "labor_vouchers"
        ],
        "culture": [
            "alternative_modernism",
            "proletarian_culture",
            "secular_humanism",
            "progressivism"
        ],
        "authority": [
            "anarchism",
            "councilism",
            "vanguardism",
            "technocracy"
        ],
        "nation": "Cosmopolitanism",
        "foreign": [
            "proletarian_internationalism",
            "Globalism",
            "Internationalism"
        ],
        "technology": "cosmism",
        "social_control": [
            "permissivism",
            "civil_libertarianism"
        ]
    },
    "Neo-Libertarian Falangism": {
        "economics": "yellow_socialism",
        "culture": "religious_traditionalism",
        "authority": "minarchism",
        "nation": "ethnic_nationalism",
        "foreign": "Imperialism",
        "technology": "industrialism",
        "social_control": "civil_libertarianism",
        "territorial_organization": "hypercentralism"
    },
    "Ingsoc": {
        "economics": [
            "command_planning",
            "state_socialism"
        ],
        "resource_management": "state_rationing",
        "culture": "postmodernism",
        "authority": "partocracy",
        "foreign": "Imperialism",
        "technology": "industrialism",
        "social_control": "totalism",
        "territorial_organization": "hypercentralism"
    },
    "Neo-Bolshevism": {
        "economics": [
            "command_planning",
            "state_socialism"
        ],
        "resource_management": "state_rationing",
        "authority": "partocracy",
        "foreign": "Imperialism",
        "technology": "industrialism",
        "social_control": "totalism",
        "territorial_organization": "hypercentralism"
    },
    "Obliteration of the Self": {
        "economics": [
            "command_planning",
            "state_socialism"
        ],
        "culture": "alternative_modernism",
        "authority": "ethical_statism",
        "foreign": "Imperialism",
        "social_control": "totalism",
        "territorial_organization": "hypercentralism"
    },
    "World State Fordism": {
        "economics": "state_capitalism",
        "authority": [
            "technocracy",
            "meritocracy",
            "scientocracy"
        ],
        "foreign": "Globalism",
        "technology": "transhumanism",
        "social_control": [
            "disciplinarianism",
            "civic_paternalism"
        ],
        "territorial_organization": "hypercentralism"
    },
    "Gileadism": {
        "culture": "religious_traditionalism",
        "authority": [
            "theocracy",
            "religious_authoritarianism"
        ],
        "nation": "religious_nationalism",
        "social_control": "totalism",
        "territorial_organization": "centralism"
    },
    "One State Benefactorism": {
        "culture": "progressivism",
        "authority": [
            "technocracy",
            "autocracy",
            "scientocracy"
        ],
        "technology": [
            "prometheanism",
            "industrialism"
        ],
        "social_control": "totalism",
        "territorial_organization": "hypercentralism"
    },
    "Cyberpunk Corpostatism": {
        "economics": "corporatocracy",
        "resource_management": "regressive_taxation",
        "culture": "neoreactionaryism",
        "authority": [
            "neocameralism",
            "oligarchy"
        ],
        "nation": "egoism",
        "foreign": "Imperialism",
        "technology": "transhumanism",
        "social_control": "securitism",
        "territorial_organization": "confederalism"
    },
    "Fireman Statism": {
        "economics": "state_capitalism",
        "culture": "postmodernism",
        "authority": "autocracy",
        "foreign": "Isolationism",
        "technology": "industrialism",
        "social_control": "totalism",
        "territorial_organization": "centralism"
    },
    "Soylentism": {
        "economics": "state_capitalism",
        "culture": "reactionary_modernism",
        "authority": "autocracy",
        "foreign": "Isolationism",
        "technology": "industrialism",
        "social_control": "totalism",
        "territorial_organization": "centralism"
    },
    "Burgundian System": {
        "economics": [
            "command_planning",
            "state_socialism"
        ],
        "resource_management": "state_rationing",
        "culture": "reactionary_modernism",
        "authority": [
            "stratocracy",
            "kratocracy"
        ],
        "nation": "racial_nationalism",
        "foreign": "Isolationism",
        "technology": "techno_fatalism",
        "social_control": "totalism",
        "territorial_organization": "hypercentralism"
    },
    "Russian Imperial Cult": {
        "economics": "state_capitalism",
        "resource_management": "Confiscatory_Taxation",
        "culture": "religious_traditionalism",
        "authority": "absolute",
        "nation": "ethnic_nationalism",
        "foreign": "Isolationism",
        "technology": "industrialism",
        "social_control": "disciplinarianism",
        "territorial_organization": "hypercentralism"
    }
};

const ideologyGroups = {
    "Third Position": [
        "National Syndicalism",
        "Brazilian Integralism",
        "Italian Fascism",
        "Evolianism",
        "Futurism",
        "National-Socialism",
        "Agrarian Fascism",
        "Strasserism",
        "Falangism",
        "Sansepolcrismo",
        "Ecofascism",
        "Sorelianism",
        "Legionarism",
        "Peronism",
        "Techno-Fascism",
        "National Solidarity",
        "Clerical Fascism",
        "Rexism",
        "Ba'athism",
        "Cosmist Vanguardism",
        "Duginism",
        "Fiumanism",
        "Eneasism",
        "Social Nationalism",
        "Ethnocacerismo",
        "National Primitivism",
        "Social-Bonapartism",
        "Tridemism",
        "Nationalist Kemalism",
        "National Collectivism",
        "Nazi-Maoism",
        "Savinkovism",
        "Mosleyism",
        "Revolutionary Nationalism",
        "Chilean National Socialism",
        "Combinationism",
        "Dattopanti Hindutva",
        "Maximalist Revisionism"
    ],
    "Reactionary": [
        "Volkism",
        "Optimateism",
        "Integralism",
        "National Capitalism",
        "Carlism",
        "Autocratic Monarchism",
        "Theocratic Distributism",
        "Reactionary Feudalism",
        "Neo-Absolutism",
        "Aristocratic Cameralism",
        "Feudal Monarchism",
        "Clerical Monarchism",
        "Developmental Theocracy",
        "Classical Eurasianism",
        "Mladorossism",
        "National Social Capitalism",
        "Right-State Liberalism",
        "Monarquia Syndicalista",
        "Serenissimism",
        "Platonism",
        "Legitimism",
        "Kahanism"
    ],
    "Conservative": [
        "National Conservatism",
        "Paleoconservatism",
        "Neoconservatism",
        "Mesoconservatism",
        "Red Toryism",
        "Green Conservatism",
        "Clerical Conservatism",
        "Gaullism",
        "Free-Market Conservatism",
        "Agrarian Conservatism",
        "Liberal Toryism",
        "Social Gaullism",
        "Neo-Gaullism",
        "Bonapartist Gaullism",
        "One-Nation Conservatism",
        "Conservative Technoliberalism",
        "Right-Social Authoritarianism",
        "Kjærsgaardism",
        "Kekkonism",
        "Putinism",
        "Post-Soviet Autocracy",
        "Jacksonianism",
        "Monroeism",
        "Revisionist Zionism",
        "Religious Zionism",
        "Zogism"
    ],
    "Centrist": [
        "Radicalism",
        "Third Way",
        "Christian Democracy",
        "Compassionate Conservatism",
        "Rockefeller Republicanism",
        "Democratic Transhumanism",
        "Neo-Solidarism",
        "Steppe Eurasianism",
        "Classical Kemalism",
        "Catholic Social Teaching",
        "Bleeding-Heart Authoritarianism",
        "Austro-Corporatism",
        "Davos System",
        "Social Authoritarianism",
        "Social Credit",
        "Ballism"
    ],
    "Centre-Left": [
        "Nordic Model",
        "Social Democracy",
        "Conservative Social Democracy",
        "Social Distributism",
        "Liberal Socialism",
        "Social Georgism",
        "Agrarian Social Democracy",
        "Progressive Corporatism",
        "Left-Gaullism",
        "Green Social Democracy",
        "Geo-Social Democracy",
        "Christian Social Democracy",
        "Police Labourism",
        "Left Kemalism",
        "Progressive Social Authoritarianism",
        "Left-Wing Populism",
        "Left-Social Democracy",
        "Social-Helveticism",
        "Longism",
        "Czechoslovak National Socialism",
        "Nolism"
    ],
    "Socialist": [
        "Left-Social Authoritarianism",
        "Christian Socialism",
        "National Bolshevism",
        "Democratic Socialism",
        "Conservative Socialism",
        "Paleosocialism",
        "Cybernetic Socialism",
        "Utopian Communitarianism",
        "Syndicalist Republicanism",
        "Left-Eurasianism",
        "Socialist Technoliberalism",
        "Mugabeism",
        "Old Left-Populism",
        "Left-State Liberalism",
        "American Technocracy",
        "Fabian Socialism",
        "Ujamaa",
        "Veblenism",
        "Saint-Simonianism",
        "Labor Zionism"
    ],
    "Liberal": [
        "Classical Liberalism",
        "Neoliberalism",
        "National Liberalism",
        "Social Liberalism",
        "Ordoliberalism",
        "Bleeding-Heart Liberalism",
        "Geo-Liberalism",
        "Green Liberalism",
        "Whiggism",
        "Muscular Liberalism",
        "Transatlantic Federalism",
        "New Deal Liberalism",
        "Venizelism",
        "Liberal Social Authoritarianism",
        "Technoliberalism",
        "American Model",
        "Techno-Neoliberalism",
        "Tsaingwenism",
        "Liberal Imperialism",
        "Liberal Meritocracy",
        "State Liberalism",
        "General Zionism"
    ],
    "Marxist": [
        "Italian Left Communism",
        "Juche",
        "Mao Zedong Thought",
        "Marxism Leninism Maoism",
        "Trotskyism",
        "Marxism-Leninism",
        "Stalinism",
        "Titoism",
        "Dengism",
        "Luxemburgism",
        "Eurocommunism",
        "Hoxhaism",
        "Castroism",
        "Guevarism",
        "Cyber-Communism",
        "De Leonism",
        "National Communism",
        "Ho Chi Minh Thought",
        "Council Communism",
        "Internationalist Communism",
        "Communization",
        "Camattism",
        "Situationism",
        "Autonomist Marxism",
        "Orthodox Marxism",
        "Austromarxism",
        "Bundism",
        "Bukharinism",
        "Cyber-Councilism"
    ],
    "Left-Libertarian": [
        "Communalism",
        "Minarcho-Socialism",
        "Libertarian Socialism",
        "Democratic Confederalism",
        "Guild Socialism",
        "Eco-Socialism",
        "Fourierism",
        "Gandhian Socialism",
        "Scythianism",
        "Proutism",
        "Neozapatismo",
        "Libre Socialism",
        "Participatory Socialism"
    ],
    "Centre-Libertarian": [
        "Geolibertarianism",
        "Social Libertarianism",
        "Helvetic Model",
        "Bleeding-Heart Libertarianism",
        "Minarcho-Distributism",
        "Pirate Politics",
        "Agorist Minarchism",
        "Communal Distributism",
        "Yangism",
        "Libertarian Social Democracy",
        "Progressive Helveticism",
        "Cosmopolitan Distributism",
        "Cyber-Federalism"
    ],
    "Right-Libertarian": [
        "Neolibertarianism",
        "Libertarian Conservatism",
        "National Libertarianism",
        "Paleolibertarianism",
        "Yarvinism",
        "Landianism",
        "Cyber-Libertarianism",
        "Objectivism",
        "Fusionism",
        "Minarcho-Avaritionism",
        "Friedmanism",
        "Hayekism"
    ],
    "Left-Anarchist": [
        "Anarcho-Syndicalism",
        "Left-Agorism",
        "Lys Noir",
        "Anarcho-Communism",
        "Solarpunk Anarchism",
        "Christian Anarchism",
        "Insurrectionary Anarchism",
        "Catholic Workerism",
        "Platformism"
    ],
    "Centre-Anarchist": [
        "Mutualism",
        "Market Anarchism",
        "Mutualist Distributism",
        "Panarchism",
        "Geoanarchism",
        "Green Anarchism",
        "Anarcho-Primitivism",
        "Post-Anarchism",
        "Post-left",
        "Anarcho-Transhumanism",
        "Ego-Communism",
        "National-Anarchism",
        "Ego-Mutualism"
    ],
    "Right-Anarchist": [
        "Anarcho-Capitalism",
        "Hoppeanism",
        "Bleeding-Heart Anarcho-Capitalism",
        "Traditionalist Anarcho-Distributism",
        "Crypto-Anarchism",
        "Avaritionism",
        "Autarchism",
        "Free-Market Anarcho-Distributism",
        "Agorism"
    ],
    "Accelerationist": [
        "Left-Accelerationism",
        "Right-Accelerationism",
        "Effective Accelerationism",
        "Unconditional Accelerationism",
        "Biocosmism"
    ],
    "Dystopian": [
        "Neo-Libertarian Falangism",
        "Ingsoc",
        "Neo-Bolshevism",
        "Obliteration of the Self",
        "World State Fordism",
        "Gileadism",
        "One State Benefactorism",
        "Cyberpunk Corpostatism",
        "Fireman Statism",
        "Soylentism",
        "Burgundian System",
        "Russian Imperial Cult"
    ]
};

const labelColors = {
    "National Syndicalism": "#372f53ff",
    "Brazilian Integralism": "#253f50ff",
    "Italian Fascism": "#663718ff",
    "Evolianism": "#3c2e4bff",
    "Futurism": "#2b314eff",
    "National-Socialism": "#2B2B2B",
    "Agrarian Fascism": "#1f421cff",
    "Strasserism": "#3f1e1eff",
    "Falangism": "#4a1c1cff",
    "Sansepolcrismo": "#59331eff",
    "Ecofascism": "#1b381eff",
    "Sorelianism": "#4a2424ff",
    "Legionarism": "#183820ff",
    "Peronism": "#23506eff",
    "Techno-Fascism": "#2b2e53ff",
    "National Solidarity": "#4f2b38ff",
    "Clerical Fascism": "#58542cff",
    "Rexism": "#461b2eff",
    "Ba'athism": "#1e4d2bff",
    "Cosmist Vanguardism": "#36214f",
    "Duginism": "#3d1833",
    "Fiumanism": "#542238",
    "Eneasism": "#1e4638",
    "Social Nationalism": "#592834",
    "Ethnocacerismo": "#6b1d1d",
    "National Primitivism": "#2b3d1f",
    "Social-Bonapartism": "#1f3a60",
    "Tridemism": "#002b80",
    "Nationalist Kemalism": "#5c2020",
    "National Collectivism": "#421212",
    "Nazi-Maoism": "#7a1a1a",
    "Savinkovism": "#5c3317",
    "Mosleyism": "#1a1a36",
    "Revolutionary Nationalism": "#59202cff",
    "Chilean National Socialism": "#293d66",
    "Combinationism": "#2f4858",
    "Dattopanti Hindutva": "#ff7800ff",
    "Maximalist Revisionism": "#4a2525",
    "Volkism": "#3b1515ff",
    "Optimateism": "#21273dff",
    "Integralism": "#63a9c5ff",
    "National Capitalism": "#77632aff",
    "Carlism": "#822424ff",
    "Autocratic Monarchism": "#1d233dff",
    "Theocratic Distributism": "#634727ff",
    "Reactionary Feudalism": "#2c1c38ff",
    "Neo-Absolutism": "#1a1e36ff",
    "Aristocratic Cameralism": "#2f3825ff",
    "Feudal Monarchism": "#2a2d47ff",
    "Clerical Monarchism": "#442b57ff",
    "Developmental Theocracy": "#614e2d",
    "Classical Eurasianism": "#263e36",
    "Mladorossism": "#1c2e47",
    "National Social Capitalism": "#635324",
    "Right-State Liberalism": "#3b5675",
    "Monarquia Syndicalista": "#1b4370",
    "Serenissimism": "#7d1d2b",
    "Platonism": "#3b426e",
    "Legitimism": "#23396b",
    "Kahanism": "#8c6d14",
    "National Conservatism": "#002366",
    "Paleoconservatism": "#442d52ff",
    "Neoconservatism": "#25257aff",
    "Mesoconservatism": "#3c1e5fff",
    "Red Toryism": "#5e345eff",
    "Green Conservatism": "#284f37ff",
    "Clerical Conservatism": "#3e386eff",
    "Gaullism": "#1c3866ff",
    "Free-Market Conservatism": "#2b4d7aff",
    "Agrarian Conservatism": "#4d4a27ff",
    "Liberal Toryism": "#206095",
    "Social Gaullism": "#274878",
    "Neo-Gaullism": "#1f569c",
    "Bonapartist Gaullism": "#193561",
    "One-Nation Conservatism": "#1a4380",
    "Conservative Technoliberalism": "#2d5f7a",
    "Right-Social Authoritarianism": "#3a496b",
    "Kjærsgaardism": "#8c2e2e",
    "Kekkonism": "#235368",
    "Putinism": "#1c385c",
    "Post-Soviet Autocracy": "#385266",
    "Jacksonianism": "#3c4d73",
    "Monroeism": "#284b7a",
    "Revisionist Zionism": "#1b3f8b",
    "Religious Zionism": "#2c4c7e",
    "Zogism": "#6e1b26",
    "Radicalism": "#a15c8dff",
    "Third Way": "#58789eff",
    "Christian Democracy": "#3C5A99",
    "Compassionate Conservatism": "#314a8fff",
    "Rockefeller Republicanism": "#692828ff",
    "Democratic Transhumanism": "#277a94",
    "Neo-Solidarism": "#6e5d31",
    "Steppe Eurasianism": "#2d6b63",
    "Classical Kemalism": "#b82929",
    "Catholic Social Teaching": "#5c3d75",
    "Bleeding-Heart Authoritarianism": "#6e5485",
    "Austro-Corporatism": "#9e2f43ff",
    "Davos System": "#00487c",
    "Social Authoritarianism": "#4b5d78",
    "Social Credit": "#2b7a58",
    "Ballism": "#8c232c",
    "Nordic Model": "#fa6161ff",
    "Social Democracy": "#FF3333",
    "Conservative Social Democracy": "#c92b2bff",
    "Social Distributism": "#cf5338ff",
    "Liberal Socialism": "#d14b4bff",
    "Social Georgism": "#478f54ff",
    "Agrarian Social Democracy": "#a84b36ff",
    "Progressive Corporatism": "#c74242ff",
    "Left-Gaullism": "#214c78",
    "Green Social Democracy": "#2e8555",
    "Geo-Social Democracy": "#3b9468",
    "Christian Social Democracy": "#a8384b",
    "Police Labourism": "#8c2735",
    "Left Kemalism": "#d92b2b",
    "Progressive Social Authoritarianism": "#9e2a45",
    "Left-Wing Populism": "#db3246",
    "Left-Social Democracy": "#c42735",
    "Social-Helveticism": "#cf3838",
    "Longism": "#a8501f",
    "Czechoslovak National Socialism": "#3b6e8cff",
    "Nolism": "#b5333a",
    "Left-Social Authoritarianism": "#8f2424",
    "Christian Socialism": "#8B0000",
    "National Bolshevism": "#690000ff",
    "Democratic Socialism": "#E34234",
    "Conservative Socialism": "#7e1e1eff",
    "Paleosocialism": "#77223eff",
    "Cybernetic Socialism": "#822639ff",
    "Utopian Communitarianism": "#963629ff",
    "Syndicalist Republicanism": "#a82020ff",
    "Left-Eurasianism": "#782222",
    "Socialist Technoliberalism": "#bd334b",
    "Mugabeism": "#2f5926",
    "Old Left-Populism": "#822424",
    "Left-State Liberalism": "#702963",
    "American Technocracy": "#1d4e89",
    "Fabian Socialism": "#9e2a2b",
    "Ujamaa": "#1b7a42",
    "Veblenism": "#6e2135",
    "Saint-Simonianism": "#8f3a4a",
    "Labor Zionism": "#b8292f",
    "Classical Liberalism": "#71beebff",
    "Neoliberalism": "#54ABC7",
    "National Liberalism": "#3D5A80",
    "Social Liberalism": "#4B92DB",
    "Ordoliberalism": "#518699",
    "Bleeding-Heart Liberalism": "#5ca0d3ff",
    "Geo-Liberalism": "#4f9e61ff",
    "Green Liberalism": "#38a169ff",
    "Whiggism": "#846594ff",
    "Muscular Liberalism": "#2b6cb0",
    "Transatlantic Federalism": "#4688b8",
    "New Deal Liberalism": "#3474b4",
    "Venizelism": "#2e6da4",
    "Liberal Social Authoritarianism": "#385e82",
    "Technoliberalism": "#3399b8",
    "American Model": "#244c8a",
    "Techno-Neoliberalism": "#33738f",
    "Tsaingwenism": "#1b8a36",
    "Liberal Imperialism": "#2a5f78",
    "Liberal Meritocracy": "#2b82a3",
    "State Liberalism": "#3d6b99",
    "General Zionism": "#3b7eb8",
    "Italian Left Communism": "#B22222",
    "Juche": "#C00000",
    "Mao Zedong Thought": "#EE1C25",
    "Marxism Leninism Maoism": "#ED1C24",
    "Trotskyism": "#CC0000",
    "Marxism-Leninism": "#CD0000",
    "Stalinism": "#A52A2A",
    "Titoism": "#bb4747ff",
    "Dengism": "#DE2910",
    "Luxemburgism": "#ad1818ff",
    "Eurocommunism": "#bd2828ff",
    "Hoxhaism": "#781414ff",
    "Castroism": "#b82323ff",
    "Guevarism": "#c71e1eff",
    "Cyber-Communism": "#872235ff",
    "De Leonism": "#a32121ff",
    "National Communism": "#b81d24",
    "Ho Chi Minh Thought": "#da251d",
    "Council Communism": "#740909ff",
    "Internationalist Communism": "#94101f",
    "Communization": "#5c0612",
    "Camattism": "#5e1914",
    "Situationism": "#8f1133",
    "Autonomist Marxism": "#c91c38",
    "Orthodox Marxism": "#b0151e",
    "Austromarxism": "#a8192e",
    "Bundism": "#9e1c47",
    "Bukharinism": "#bf261b",
    "Cyber-Councilism": "#99154b",
    "Communalism": "#bb5030ff",
    "Minarcho-Socialism": "#FF4D4D",
    "Libertarian Socialism": "#ac3232ff",
    "Democratic Confederalism": "#387a38ff",
    "Guild Socialism": "#a83e20ff",
    "Eco-Socialism": "#2f6b36ff",
    "Fourierism": "#a64966",
    "Gandhian Socialism": "#94552b",
    "Scythianism": "#8c4e20",
    "Proutism": "#c45a25",
    "Neozapatismo": "#245c36",
    "Libre Socialism": "#0e6b7d",
    "Participatory Socialism": "#008f53",
    "Geolibertarianism": "#709e3cff",
    "Social Libertarianism": "#eebb2fff",
    "Helvetic Model": "#77ccccff",
    "Bleeding-Heart Libertarianism": "#887f00ff",
    "Minarcho-Distributism": "#ad8326ff",
    "Pirate Politics": "#5d43a6ff",
    "Agorist Minarchism": "#73802eff",
    "Communal Distributism": "#a65d28ff",
    "Yangism": "#4a77b5",
    "Libertarian Social Democracy": "#e07a38",
    "Progressive Helveticism": "#43afa1ff",
    "Cosmopolitan Distributism": "#4871a7ff",
    "Cyber-Federalism": "#20808a",
    "Neolibertarianism": "#B8860B",
    "Libertarian Conservatism": "#c5b30fff",
    "National Libertarianism": "#6b5d2fff",
    "Paleolibertarianism": "#72406aff",
    "Yarvinism": "#6d5000ff",
    "Landianism": "#4a3819ff",
    "Cyber-Libertarianism": "#3b8094ff",
    "Objectivism": "#256285ff",
    "Fusionism": "#7c7224ff",
    "Minarcho-Avaritionism": "#8c7e1e",
    "Friedmanism": "#c9a227",
    "Hayekism": "#5c92bd",
    "Anarcho-Syndicalism": "#941313",
    "Left-Agorism": "#632f2fff",
    "Lys Noir": "#242424ff",
    "Anarcho-Communism": "#a11111ff",
    "Solarpunk Anarchism": "#428a47ff",
    "Christian Anarchism": "#802222ff",
    "Insurrectionary Anarchism": "#851212ff",
    "Catholic Workerism": "#7a2020",
    "Platformism": "#7d0c14",
    "Mutualism": "#db4804ff",
    "Market Anarchism": "#C74A0A",
    "Mutualist Distributism": "#b8531dff",
    "Panarchism": "#7f73bdff",
    "Geoanarchism": "#8cb148ff",
    "Green Anarchism": "#1f6b2aff",
    "Anarcho-Primitivism": "#234d20ff",
    "Post-Anarchism": "#520000ff",
    "Post-left": "#700000",
    "Anarcho-Transhumanism": "#3a6073ff",
    "Ego-Communism": "#005a5aff",
    "National-Anarchism": "#533027ff",
    "Ego-Mutualism": "#c26b1aff",
    "Anarcho-Capitalism": "#D4CB20",
    "Hoppeanism": "#e0bf00ff",
    "Bleeding-Heart Anarcho-Capitalism": "#faca47ff",
    "Traditionalist Anarcho-Distributism": "#a8811eff",
    "Crypto-Anarchism": "#3f7a8cff",
    "Avaritionism": "#aeb645ff",
    "Autarchism": "#c2a632ff",
    "Free-Market Anarcho-Distributism": "#c49823ff",
    "Agorism": "#8c821eff",
    "Left-Accelerationism": "#c93c3cff",
    "Right-Accelerationism": "#75631eff",
    "Effective Accelerationism": "#d69e15ff",
    "Unconditional Accelerationism": "#1f1f1fff",
    "Biocosmism": "#2c1f7a",
    "Neo-Libertarian Falangism": "#726e3aff",
    "Ingsoc": "#1a1a24",
    "Neo-Bolshevism": "#631515",
    "Obliteration of the Self": "#4a3818",
    "World State Fordism": "#2b5c70",
    "Gileadism": "#631b26",
    "One State Benefactorism": "#4a708b",
    "Cyberpunk Corpostatism": "#822987",
    "Fireman Statism": "#a33612",
    "Soylentism": "#4b6336",
    "Burgundian System": "#1b122c",
    "Russian Imperial Cult": "#3a152d"
};

const iconSources = {
    "social_market": "https://www.reddit.com/r/vexillology/comments/lawj47/social_democracy_flag/",
    "rhine_capitalism": "",
    "paternalistic_capitalism": "https://wiki.polcompball.co.uk/Paternalistic_Conservatism",
    "social_solidarity_economy": "https://www.itcilo.org/courses/mooc-social-and-solidarity-economy",
    "ordnungspolitik": "",
    "residualism": "https://wiki.polcompball.co.uk/Welfarism",
    "basic_income_capitalism": "https://wiki.polcompball.co.uk/Social_Libertarianism",
    "laissez_faire": "",
    "countereconomics": "https://commons.wikimedia.org/wiki/File:Agorism-symbol.svg",
    "state_capitalism": "",
    "dirigisme": "https://quark88.github.io/ideosorter/",
    "keynesianism": "",
    "third_way": "https://quark88.github.io/ideosorter/",
    "neo_corporatism": "",
    "corporatism": "",
    "yellow_socialism": "https://quark88.github.io/ideosorter/",
    "mutualism": "https://commons.wikimedia.org/wiki/File:Mutualismo.svg",
    "guild_socialism": "https://www.reddit.com/r/leftistvexillology/comments/1cex7kz/my_take_on_a_flag_for_guild_socialism/",
    "syndicalism": "https://commons.wikimedia.org/wiki/File:Hammer_Torch_and_Cog_Syndicalism.png",
    "market_socialism": "https://www.reddit.com/r/leftistvexillology/comments/1kqh025/market_socialism_flag3_versions/",
    "state_socialism": "https://polcompball.wiki/Socialism",
    "utopian_socialism": "https://www.reddit.com/r/leftistvexillology/comments/1cryitt/possible_flags_for_the_utopian_community_of/",
    "agrarian_socialism": "https://polcompball.wiki/Agrarian_Socialism",
    "feudalism": "https://en.wikipedia.org/wiki/File:Flag_of_medieval_France.png",
    "cameralism": "ai",
    "parecon": "https://libcom.org/article/parecon-or-libertarian-communism",
    "corporatocracy": "https://quark88.github.io/ideosorter/",
    "hierarchical_communism": "ai",
    "ghent_system": "ai",
    "Voluntaryism": "https://en.wikipedia.org/wiki/File:VforVoluntary_normal.svg",
    "lvt": "https://www.reddit.com/r/georgism/comments/ffs4yt/inspired_by_uwufflytimes_design_on_rvexillology_i/",
    "flat_taxation": "",
    "Progressive_Taxation": "",
    "Confiscatory_Taxation": "",
    "mixed_lvt": "https://www.redbubble.com/i/poster/Georgist-Symbol-by-selfreference2/122142872/flk2",
    "tariff_funding": "https://wiki.polcompball.co.uk/Protectionism",
    "fair_tax": "",
    "regressive_taxation": "",
    "state_enterprise_revenue": "ai",
    "postmodernism": "https://commons.wikimedia.org/wiki/File:Chaos_star.svg",
    "civil_liberalism": "https://www.reddit.com/r/vexillology/comments/10jfwzi/flag_for_liberalism/",
    "progressivism": "",
    "conservative_liberalism": "https://polcompball.wiki/Conservative_Liberalism",
    "liberal_conservatism": "https://polcompball.wiki/Liberal_Conservatism",
    "progressive_conservatism": "",
    "conservatism": "ai",
    "traditionalist_conservatism": "https://wiki.polcompball.co.uk/File:Trad_flag.svg",
    "reactionaryism": "https://polcompball.wiki/Reactionaryism",
    "paleoconservatism": "ai",
    "neoreactionaryism": "https://polcompball.wiki/Neoreactionaryism",
    "religious_traditionalism": "https://commons.wikimedia.org/wiki/File:Traditionalist_Catholicism_Symbol.jpg",
    "perennial_traditionalism": "",
    "reactionary_modernism": "https://polcompball.wiki/Reactionary_Modernism",
    "alternative_modernism": "",
    "amoralism": "https://www.reddit.com/r/vexillology/comments/1hpycru/nihilism_flag/",
    "theocracy": "https://commons.wikimedia.org/wiki/File:Emblem_of_the_Holy_See_(vatican.va).svg",
    "absolute": "",
    "ethical_statism": "https://commons.wikimedia.org/wiki/File:Flag_of_the_National_Fascist_Party_(PNF)_variant_2.svg",
    "religious_authoritarianism": "https://commons.wikimedia.org/wiki/File:Cross_Santiago.svg",
    "autocracy": "",
    "anarchism": "https://commons.wikimedia.org/wiki/File:Anarchy-symbol.svg",
    "referendum_democracy": "",
    "communalism": "https://historica.fandom.com/wiki/Collectivism",
    "digital_democracy": "https://digitaldemocracy.world/digital-democracy/",
    "constitutional": "",
    "minarchism": "https://commons.wikimedia.org/wiki/File:Minarchist_Flag.jpg",
    "meritocracy": "https://commons.wikimedia.org/wiki/File:Meritocracy_symbol.jpg",
    "technocracy": "https://commons.wikimedia.org/wiki/File:TechnocracyMonad.svg",
    "stratocracy": "ai",
    "aristocracy": "ai",
    "anarcho_monarchism": "https://www.reddit.com/r/vexillology/comments/aqt0of/flag_of_anarchomonarchy/",
    "neocameralism": "",
    "syndicracy": "https://kaiserreich.wiki/Syndicalist_Workers_League",
    "demarchy": "https://www.sortitionfoundation.org/lab",
    "polycentrism": "",
    "oligarchy": "https://wiki.polcompball.co.uk/Oligarchy",
    "semi_constitutional": "ai",
    "ochlocracy": "",
    "kratocracy": "https://wiki.polcompball.co.uk/Kraterocracy",
    "Cosmopolitanism": "https://commons.wikimedia.org/wiki/File:International_Flag_of_Planet_Earth.svg",
    "civic_nationalism": "",
    "cultural_nationalism": "",
    "ethnic_nationalism": "",
    "pan_nationalism": "",
    "racial_nationalism": "",
    "Tribalism": "https://polcompball.wiki/Tribalism",
    "egoism": "",
    "communitarianism": "https://polcompball.wiki/Communitarianism",
    "religious_nationalism": "",
    "romantic_nationalism": "",
    "civilizationism": "",
    "multiculturalism": "https://static.vecteezy.com/system/resources/previews/059/414/717/non_2x/group-of-people-holding-hands-icon-vector.jpg",
    "Isolationism": "",
    "Non_Interventionism": "",
    "Realpolitik": "",
    "Imperialism": "https://polcompball.wiki/Imperialism",
    "Interventionism": "",
    "Globalism": "https://commons.wikimedia.org/wiki/File:Flag_of_the_United_Nations.svg",
    "armed_neutrality": "",
    "alter_globalism": "https://www.reddit.com/r/vexillology/comments/1g7z6gu/the_liberanarchist_flag_a_flag_for_a_fictional/",
    "pacifism": "https://www.fotw.info/flags/de%7Ddove.html",
    "mercantilism": "https://www.pinterest.com/pin/725149977497576069/",
    "irredentism": "",
    "primitivism": "",
    "neoluddism": "https://www.reddit.com/r/vexillology/comments/1tq54tc/flag_design_for_neoluddism/",
    "conservationism": "",
    "environmentalism": "https://commons.wikimedia.org/wiki/File:Ecology_symbol.svg",
    "instrumentalism": "https://iconscout.com/free-icon/free-technical-tools-icon_1317001",
    "industrialism": "",
    "ecomodernism": "https://www.reddit.com/r/solarpunk/comments/1cvs20p/redesigned_my_solarpunk_iconlogo_from_2022_and/",
    "prometheanism": "https://www.goodreads.com/book/show/55207396-prometheism",
    "technocapitalism": "https://www.reddit.com/r/chaosmagick/comments/1cnd9h1/ccrus_numogram/",
    "extropianism": "https://www.reddit.com/r/vexillology/comments/isiysk/a_flag_for_anarchoextropianism/",
    "techno_fatalism": "",
    "transhumanism": "https://en.wikipedia.org/wiki/File:Transhumanism_h+.svg",
    "posthumanism": "",
    "technogaianism": "",
    "agrarianism": "https://wiki.polcompball.co.uk/File:Agrarian_flag.svg",
    "post_industrialism": "https://wiki.polcompball.co.uk/File:Postindusnewflag.png",
    "convivialism": "https://convivialism.org/",
    "civil_libertarianism": "https://wiki.polcompball.co.uk/File:Civilbert_flag.svg",
    "permissivism": "",
    "civic_paternalism": "https://wiki.polcompball.co.uk/Paternalism",
    "legal_moralism": "ai",
    "securitism": "",
    "disciplinarianism": "",
    "regimentalism": "",
    "totalism": "",
    "retributivism": "ai",
    "reputationalism": "ai",
    "municipalism": "https://www.reddit.com/r/vexillology/comments/4o8mfw/flag_for_the_communalistlibertarian_municipalist/",
    "confederalism": "https://commons.wikimedia.org/wiki/File:Democratic_confederalism.png",
    "federalism": "",
    "regionalism": "",
    "centralism": "",
    "hypercentralism": "https://www.reddit.com/r/vexillology/comments/1h5uzl8/created_flags_for_my_fictional_totalitarian/",
    "subsidiarity": "ai",
    "suzerainty": "ai",
    "anti_organizationalism": "https://www.britannica.com/topic/anarchism",
    "patchwork": "",
    "national_distributism": "https://wiki.polcompball.co.uk/Distributism",
    "noocracy": "https://wiki.polcompball.co.uk/Noocracy",
    "integral_humanism": "k.6746",
    "social_credit": "https://quark88.github.io/ideoslopper/",
    "circulus": "https://wiki.polcompball.co.uk/Circulus_Theory",
    "scientocracy": "https://wiki.polcompball.co.uk/Scientocracy",
    "mutual_distributism": "https://commons.wikimedia.org/wiki/File:Hound_of_Distributism.svg",
    "social_distributism": "https://commons.wikimedia.org/wiki/File:Hound_of_Distributism.svg",
    "distributism": "https://commons.wikimedia.org/wiki/File:Hound_of_Distributism.svg"
};
