import { NOVEXP_I18N as NOV_I18N } from './novexp-routes-i18n.js';
import { FEST } from './fest-routes.js';
import { FEST_I18N } from './fest-routes-i18n.js';
import { JAN, JAN_I18N } from './jan-routes.js';
import { ES_I18N } from './es-routes.js';
import { NOVEXP_ES } from './novexp-routes-es.js';

// November expansion, English pages (topics of the approved plan, 3 and 4 November 2026): id, route, the approved
// title (H1) and, for tool pages, the calculator kind. Kept apart from the builders so the route registry can import it.
// Held, waiting on the client: P4-080 (distributors), P4-088 (price), P4-090 (who makes VERY AQUAFABA).
// Removed 17 November 2026 (they asked for a price the site does not show): P4-037 cost per cocktail, P4-065 cost per
// egg white; their URLs redirect in next.config.mjs.
const NOV = {
  "P4-042": ["/resources/tools/egg-white-converter/", "Convert egg whites to aquafaba: liquid or powder", "egg-white"],
  "P4-061": ["/resources/tools/whole-egg-converter/", "How much aquafaba equals one egg? Whole egg converter", "whole-egg"],
  "P4-062": ["/resources/tools/powder-calculator/", "Aquafaba powder calculator: powder and water per egg white", "powder"],
  "P4-063": ["/resources/tools/recipe-converter/", "Convert a recipe from eggs to aquafaba", "recipe"],
  "P4-078": ["/resources/aquafaba-powder/dacquoise/", "Aquafaba powder for dacquoise"],
  "P4-079": ["/resources/aquafaba-powder/marshmallows/", "Aquafaba powder for marshmallows"],
  "P4-068": ["/resources/where-to-buy/can-you-buy-aquafaba-on-its-own/", "Can you buy aquafaba on its own?"],
  "P4-069": ["/resources/aquafaba-powder/what-is-aquafaba-powder/", "What is aquafaba powder, and how do you use it?"],
  "P4-073": ["/resources/reference/how-long-does-aquafaba-keep/", "How long does aquafaba keep after opening?", "opened-date"],
  "P4-072": ["/resources/reference/can-you-freeze-aquafaba/", "Can you freeze aquafaba?"],
  "P4-075": ["/resources/reference/is-aquafaba-chickpea-water/", "Is aquafaba just chickpea water?"],
  "P4-071": ["/resources/reference/homemade-or-ready-aquafaba/", "Can you make aquafaba yourself? Homemade vs ready-made"],
  "P4-074": ["/resources/reference/what-can-you-make-with-aquafaba/", "What can you make with aquafaba?"],
  "P4-038": ["/resources/tools/event-cocktail-calculator/", "How much aquafaba for a cocktail event? Event calculator", "event"],
  "P4-040": ["/resources/tools/bar-reorder-planner/", "Bar reorder planner: how much aquafaba to order per week", "reorder"],
  "P4-039": ["/resources/tools/transport-weight-calculator/", "Transport weight calculator: what each format moves per egg white", "transport"],
  "P4-067": ["/resources/tools/pastry-section-planner/", "How much aquafaba for a month of pastry? Pastry section planner", "pastry-month"],
  "P4-059": ["/resources/reference/formulation-water-balance/", "Aquafaba in a formulation: balancing the water"],
  "P4-060": ["/resources/reference/foaming-binding-emulsifying/", "Foaming, binding or emulsifying: which job aquafaba does in your recipe"],
  "P4-056": ["/resources/reference/compare-aquafaba-egg-white/", "How to compare aquafaba with egg white fairly"],
  "P4-025": ["/resources/professional/cocktail-trial-protocol/", "Aquafaba vs egg white in a sour: run the test in your bar"],
  "P4-029": ["/resources/professional/enquiry-to-supply-steps/", "How to test and order VERY AQUAFABA for production"],
  "P4-026": ["/resources/professional/bakery-aeration-trial/", "Aquafaba in bakery: how to test it in your recipes"],
  "P4-027": ["/resources/professional/mayonnaise-emulsion-trial/", "Aquafaba mayonnaise: how to test it in your recipe"],
  "P4-028": ["/resources/professional/beverage-pilot-request/", "Aquafaba in drinks: how to request a trial"],
  "P4-092": ["/resources/professional/technical-documentation/", "TDS and COA: the documentation you get with VERY AQUAFABA"],
  "P4-031": ["/resources/professional/supplier-approval-checklist/", "Approving an aquafaba supplier: the checklist"],
  "P4-035": ["/resources/professional/comparing-aquafaba-suppliers/", "Comparing aquafaba suppliers: what to look at"],
  "P4-036": ["/resources/professional/specification-request-template/", "Aquafaba specification request: the template"],
  "P4-049": ["/resources/professional/multi-country-ordering/", "Ordering aquafaba for venues in several countries"],
  "P4-050": ["/resources/professional/recurring-orders/", "How recurring professional aquafaba orders work"],
  "P4-051": ["/resources/professional/freight-quote-information/", "Getting a delivery quote for bulk aquafaba: what to send"],
  "P4-053": ["/resources/professional/peak-season-stock/", "How much aquafaba to order before peak season"],
  "P4-054": ["/resources/professional/annual-volume-format/", "Planning a year of aquafaba: volumes, formats and delivery"],
  "P4-001": ["/resources/professional/hotel-bars/", "How to standardize aquafaba cocktails across hotel bars"],
  "P4-002": ["/resources/professional/restaurant-group-cocktails/", "How to introduce egg-free cocktails across a restaurant group"],
  "P4-003": ["/resources/professional/busy-bar-service/", "How to use aquafaba during a busy cocktail service"],
  "P4-004": ["/resources/professional/hotel-banquet-cocktails/", "How to prepare aquafaba cocktails for a large banquet"],
  "P4-006": ["/resources/professional/egg-white-cocktail-menu/", "How to replace egg whites with aquafaba on a cocktail menu"],
  "P4-043": ["/resources/professional/lasting-foam-head/", "How to maintain aquafaba foam throughout cocktail service"],
  "P4-044": ["/resources/professional/consistent-foam/", "How to get consistent cocktail foam across your bar team"],
  "P4-045": ["/resources/professional/powder-for-cocktails/", "How to prepare aquafaba powder for cocktails"],
  "P4-046": ["/resources/professional/bar-storage/", "How to store liquid and powdered aquafaba behind the bar"],
  "P4-047": ["/resources/professional/cocktail-station-prep/", "How to prepare a cocktail station for aquafaba sours"],
  "P4-007": ["/resources/professional/bottled-sour-base/", "How to use aquafaba with bottled sour bases"],
  "P4-011": ["/resources/professional/foamed-drink-mixing-order/", "Mixing order for foamed drinks"],
  "P4-008": ["/resources/professional/zero-proof-sours/", "How to build an alcohol-free cocktail menu with aquafaba"],
  "P4-009": ["/resources/professional/co-packer-brief/", "What to include in a co-packer brief for an aquafaba drink"],
  "P4-010": ["/resources/professional/pilot-batch-planning/", "How to scale an aquafaba drink from recipe to pilot batch"],
  "P4-012": ["/resources/professional/foam-evaluation-plan/", "Cocktail foamers compared: how drink developers test aquafaba"],
  "P4-081": ["/resources/applications/cocktails/long-drinks/", "How to make aquafaba long drinks with tonic or ginger beer"],
  "P4-013": ["/resources/professional/meringue-production-trial/", "How to test aquafaba meringue in larger production batches"],
  "P4-014": ["/resources/professional/macaron-line-scaling/", "How to scale aquafaba macarons for professional production"],
  "P4-015": ["/resources/professional/patisserie-changeover/", "How to replace egg whites in a pastry production schedule"],
  "P4-016": ["/resources/professional/bakery-powder-handling/", "How to prepare and use aquafaba powder in a bakery"],
  "P4-017": ["/resources/professional/pastry-batch-scaling/", "Scaling pastry batches: grams, egg whites and pouches"],
  "P4-018": ["/resources/professional/bakery-chain-rollout/", "Egg-free pastries: rolling out aquafaba across a bakery chain"],
  "P4-019": ["/resources/professional/central-kitchen-batch-planning/", "How to plan aquafaba quantities for a central kitchen"],
  "P4-020": ["/resources/professional/contract-catering-menus/", "How to plan egg-free desserts across a catering menu cycle"],
  "P4-021": ["/resources/professional/institutional-kitchen-buying/", "What institutional kitchens should check before buying aquafaba"],
  "P4-022": ["/resources/professional/chocolate-mousse-300-people/", "How to prepare aquafaba chocolate mousse for 300 people"],
  "P4-023": ["/resources/professional/delivery-kitchen-recipes/", "How to standardize aquafaba mousse across delivery kitchens"],
  "P4-032": ["/resources/professional/technical-sheet-guide/", "What the VERY AQUAFABA technical sheet covers"],
  "P4-033": ["/resources/professional/ingredient-change-control/", "Switching from egg to aquafaba: specs, labels and trials"],
  "P4-034": ["/resources/professional/batch-acceptance-record/", "What to check when receiving a professional aquafaba delivery"],
  "P4-082": ["/resources/where-to-buy/australia/", "Where can you buy VERY AQUAFABA in Australia?"],
  "P4-083": ["/resources/where-to-buy/new-zealand/", "Where can you buy VERY AQUAFABA in New Zealand?"],
  "P4-084": ["/resources/where-to-buy/india/", "Where can you buy VERY AQUAFABA in India?"],
  "P4-085": ["/resources/where-to-buy/ireland/", "Where can you buy VERY AQUAFABA in Ireland?"],
  "P4-086": ["/resources/where-to-buy/singapore/", "Where can you buy VERY AQUAFABA in Singapore?"],
  "P4-087": ["/resources/where-to-buy/spain/", "Where can you buy VERY AQUAFABA in Spain?"],
  "P4-077": ["/resources/reference/aquafaba-glossary/", "Aquafaba glossary: ingredients, techniques and professional terms"],
  "P4-089": ["/resources/professional/business-buyer-faq/", "Buying aquafaba for a business: the buyer's questions"],
};
// The December expansion (fest-routes.js) goes through the same builder.
export const NOVEXP = { ...NOV, ...FEST, ...JAN };

export const NOVEXP_I18N = {
  ...Object.fromEntries(
    Object.entries(NOV_I18N).map(([locale, routes]) => [locale, { ...routes, ...FEST_I18N[locale], ...JAN_I18N[locale] }]),
  ),
  // Spanish: the pilot (es-routes.js, built apart by buildSpanish in novexp.js) and, since Spanish became a full language
  // (16 December 2026), the translations of the English pages (novexp-routes-es.js).
  es: { ...NOVEXP_ES, ...ES_I18N },
};
// Route -> topic id, in the four languages: the registry types these routes and pairs them as translations by id.
export const NOVEXP_ROUTE_KEYS = Object.fromEntries([
  ...Object.entries(NOVEXP).map(([id, [route]]) => [route, id]),
  ...Object.values(NOVEXP_I18N).flatMap((pages) => Object.entries(pages).map(([id, [route]]) => [route, id])),
]);
