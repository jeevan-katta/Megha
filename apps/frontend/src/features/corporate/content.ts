/** Editorial guidance, not model specifications. Model facts come from the existing catalogue. */
export const families = [
  {
    slug: 'washing-extraction',
    name: 'Washing & extraction',
    short: 'The foundation of every laundry.',
    image: '/assets/editorial/washing-extraction.webp',
    categories: ['washer-extractors', 'washing-machines', 'hydro-extractors', 'barrier-washers'],
    types: [
      'Washer extractors',
      'Front-loading washing machines',
      'Horizontal & top-loading machines',
      'Hydro extractors',
      'Barrier washers',
    ],
    description:
      'Start with your linen, daily load and available space. We help you discuss washing and extraction equipment around the way your laundry operates.',
  },
  {
    slug: 'drying',
    name: 'Drying',
    short: 'Keep your operation moving.',
    image: '/assets/editorial/drying.webp',
    categories: ['tumble-dryers', 'stack-washer-dryers'],
    types: ['Tumble dryers', 'Stack washer-dryers'],
    description:
      'Balance drying requirements with the washing stage. Discuss fabric types, batch sizes, heating source and ventilation before selecting equipment.',
  },
  {
    slug: 'dry-cleaning',
    name: 'Dry cleaning',
    short: 'Care for specialist garments.',
    image: '/assets/editorial/dry-cleaning.webp',
    categories: ['dry-cleaning'],
    types: ['PERC dry-cleaning machines', 'MTO dry-cleaning machines'],
    description:
      'Discuss the garments you process, the cleaning system and the site requirements with our team. The proposed system and operating requirements are confirmed in your quotation.',
  },
  {
    slug: 'ironing-finishing',
    name: 'Ironing & finishing',
    short: 'The finishing touch matters.',
    image: '/assets/editorial/ironing-finishing.webp',
    categories: ['ironing', 'finishing'],
    types: [
      'Flatwork ironers',
      'Vacuum ironing tables',
      'Flat-bed presses',
      'Saree rolling machines',
    ],
    description:
      'Plan finishing around the linen and garment mix. Share the required finish, working widths and process flow so the team can discuss suitable options.',
  },
  {
    slug: 'steam-utilities',
    name: 'Steam & utilities',
    short: 'Plan beyond the machine.',
    image: '/assets/editorial/steam-utilities.webp',
    categories: ['boilers', 'steam'],
    types: ['Electric steam boilers', 'Oil-fired boilers'],
    description:
      'Steam, water, power, drainage and ventilation need to work together. Confirm utility requirements against the selected equipment and the proposed site layout.',
  },
  {
    slug: 'automation',
    name: 'Laundry automation',
    short: 'Connect each stage of your workflow.',
    image: '/assets/editorial/automation.webp',
    categories: ['automation', 'folding'],
    types: ['Folding machines'],
    description:
      'Explore folding and handling options around your throughput, linen dimensions and available floor space. Equipment availability and configuration are confirmed by quotation.',
  },
];
export const industries = [
  {
    slug: 'hotels-resorts',
    name: 'Hotels & resorts',
    image: '/assets/editorial/hospitality.webp',
    intro:
      'From guest rooms to restaurant linen, build a laundry around the rhythm of hospitality.',
    needs: [
      'Bed linen, towels and table linen',
      'Peak occupancy and turnaround times',
      'Finishing standards and storage space',
    ],
  },
  {
    slug: 'hospitals-healthcare',
    name: 'Hospitals & healthcare',
    image: '/assets/editorial/healthcare.webp',
    intro:
      'Discuss equipment and process layout around the linen handling requirements of your facility.',
    needs: [
      'Separation of soiled and clean linen',
      'Your facility’s hygiene protocols',
      'Traceable processes and operator training',
    ],
  },
  {
    slug: 'commercial-laundries',
    name: 'Commercial laundries',
    image: '/assets/editorial/laundry-editorial.webp',
    intro:
      'Plan a connected operation from receiving and sorting to washing, finishing and dispatch.',
    needs: [
      'Daily throughput and batch planning',
      'Different customer and fabric requirements',
      'Space, staffing and utility availability',
    ],
  },
  {
    slug: 'dry-cleaners',
    name: 'Dry cleaners',
    image: '/assets/editorial/garments.webp',
    intro: 'Bring garment care, cleaning and finishing together in a practical operating plan.',
    needs: [
      'Garment and fabric mix',
      'Cleaning and finishing processes',
      'Installation and operator requirements',
    ],
  },
  {
    slug: 'institutions-hostels',
    name: 'Institutions & hostels',
    image: '/assets/editorial/campus.webp',
    intro: 'Discuss dependable laundry workflows for shared accommodation and institutional linen.',
    needs: [
      'Resident numbers and collection cycles',
      'Operator access and working hours',
      'Available space and service access',
    ],
  },
  {
    slug: 'garments-textiles',
    name: 'Garments & textiles',
    image: '/assets/editorial/textiles.webp',
    intro:
      'Explore washing, drying and finishing around the fabrics and batches in your production process.',
    needs: [
      'Fabric composition and required finish',
      'Batch sizes and production sequence',
      'Utility requirements and maintenance access',
    ],
  },
];
export const corporateServices = [
  {
    slug: 'installation-commissioning',
    name: 'Installation & commissioning',
    image: '/assets/service-0.webp',
    description:
      'Prepare your site, install the agreed equipment and discuss commissioning and operator handover.',
    steps: [
      'Share the equipment details and site location.',
      'Confirm access, utilities and installation scope.',
      'Agree a visit and commissioning plan with the service team.',
    ],
  },
  {
    slug: 'machine-repair-service',
    name: 'Machine repair & service',
    image: '/assets/service-1.webp',
    description: 'Get support for a machine fault, performance concern or worn component.',
    steps: [
      'Record the model, serial number and symptoms.',
      'Share fault codes and relevant photographs through Find My Spare if needed.',
      'The team reviews the issue and agrees the next service step.',
    ],
  },
  {
    slug: 'annual-maintenance-contract-amc',
    name: 'Annual maintenance contract',
    image: '/assets/service-2.webp',
    description:
      'Discuss planned maintenance around your equipment, operating hours and service needs.',
    steps: [
      'Share your machine list and location.',
      'Review maintenance needs and visit scope.',
      'Confirm coverage, exclusions and charges in the contract.',
    ],
  },
  {
    slug: 'comprehensive-maintenance-contract-cmc',
    name: 'Comprehensive maintenance contract',
    image: '/assets/service-3.webp',
    description:
      'Explore a broader care agreement with coverage defined for your equipment and operation.',
    steps: [
      'Provide the equipment list and service history.',
      'Discuss labour, parts and visit requirements.',
      'Review the written scope and exclusions before approval.',
    ],
  },
  {
    slug: 'consultation-planning',
    name: 'Consultation & planning',
    image: '/assets/editorial/workshop.webp',
    description:
      'Start with your linen loads, site plan and business requirements to discuss a practical laundry setup.',
    steps: [
      'Share daily loads, fabric mix and available space.',
      'Discuss machine selection and utility needs.',
      'Review a proposed equipment scope and quotation.',
    ],
  },
  {
    slug: 'operator-training',
    name: 'Operator guidance & training',
    image: '/assets/editorial/laundry-planning.webp',
    description:
      'Discuss machine operation, routine care and safe working practices for your team.',
    steps: [
      'Identify the machine and training requirements.',
      'Agree the scope and operator group.',
      'Request guidance suited to your equipment.',
    ],
  },
];
export const corporatePaths = [
  '/machines',
  '/industries',
  '/services',
  '/about',
  '/why-megha',
  '/support',
  '/contact',
];
export const isCorporatePath = (path: string) =>
  path === '/' || corporatePaths.some((p) => path === p || path.startsWith(p + '/'));
export const faqs = [
  [
    'How do I choose a laundry machine?',
    'Share your daily linen load, fabric mix, working hours, space and utility details. The team can discuss an appropriate equipment configuration and quotation.',
  ],
  [
    'Can I buy spare parts online?',
    'Yes. Open Shop Spare Parts to browse the existing online catalogue. Check the part number and verified compatibility before ordering.',
  ],
  [
    'Do you help identify a spare part?',
    'Use Find My Spare to send the machine details and a photograph. The technical team can review your request before you place an order.',
  ],
  [
    'How do I request installation or maintenance?',
    'Choose Request Service and describe the machine, location and support you need. The team will review the scope before confirming availability and charges.',
  ],
];

export const equipmentUses: Record<string, string> = {
  'Washer extractors':
    'Wash, rinse and extract in one drum. Useful when staff need to move linen directly from the washer to a dryer or ironer.',
  'Front-loading washing machines':
    'Load and unload from the front. Check trolley height, door swing and the space an operator needs to handle wet linen.',
  'Horizontal & top-loading machines':
    'For batch washing where loading from above suits the room. Plan the transfer to a separate extractor when the chosen model requires one.',
  'Hydro extractors':
    'Remove retained water by centrifugal extraction after a separate wash. Match the usable batch size to the washer and dryer either side.',
  'Barrier washers':
    'Megha’s MBWE barrier washer is designed to sit in a partition, with loading and unloading on opposite sides. Review the opening, trolley access and clean-side unloading position with the facility team.',
  'Tumble dryers':
    'Tumble linen in heated airflow. Terry towels and heavier garments need different drying times from lightweight fabric.',
  'Stack washer-dryers':
    'Place washing and drying in a smaller floor area. Check ceiling height, access to the upper drum and the exhaust route.',
  'PERC dry-cleaning machines':
    'A solvent-based system for specialist garment processing. Discuss garment care labels, solvent handling and service arrangements before selection.',
  'MTO dry-cleaning machines':
    'An alternative solvent system for garment care. Confirm the intended solvent, site requirements and operator training with the supplier.',
  'Flatwork ironers':
    'Finish flat pieces such as sheets and table linen. Working width, feed speed and incoming moisture affect the flow through the finishing line.',
  'Vacuum ironing tables':
    'Hold a garment during hand pressing and draw moisture through the table. Choose the table shape to suit the pieces your operators finish.',
  'Flat-bed presses':
    'Apply pressure across flat garment sections. Compare bed size, loading position and steam availability with your finishing workload.',
  'Saree rolling machines':
    'Megha describes an automatic starch spray on its MSCMA saree rolling machine. Show the team the fabric width and finish you need so it can help you compare automatic and semi-automatic rolling options.',
  'Electric steam boilers':
    'Supply steam to compatible finishing equipment. Base selection on simultaneous demand and the electrical supply available on site.',
  'Oil-fired boilers':
    'Provide steam for sites considering a fuel-fired utility plant. Plan fuel supply, equipment access and the installation scope with the project team.',
  'Folding machines':
    'Fold repeated runs of flat linen after finishing. Consider the size range, folds required and transfer to sorting and packing.',
};
export const serviceGuides: Record<string, string[]> = {
  'installation-commissioning': [
    'Prepare the room before delivery',
    'Confirm the route from the unloading point to the final machine position. Door widths, floor access and service clearances can affect the installation sequence.',
    'Agree the handover',
    'Review the utilities for the chosen model, agree who supplies each connection and identify the operators who will attend the demonstration.',
  ],
  'machine-repair-service': [
    'Describe the interruption',
    'Tell us which cycle was running, whether the issue repeats and what the display showed. Include the model plate and the last service date if available.',
    'Plan the visit',
    'Share operating hours and access restrictions. The service team can discuss inspection, potential replacement parts and the work to authorise.',
  ],
  'annual-maintenance-contract-amc': [
    'Build a maintenance schedule',
    'List each machine, its age and the hours it runs. This helps prioritise inspection visits around your busiest shifts.',
    'Understand your coverage',
    'Review preventive visits, breakdown calls, labour and consumables individually. Keep the agreed schedule and visit reports with each machine.',
  ],
  'comprehensive-maintenance-contract-cmc': [
    'Compare parts and labour coverage',
    'Group your equipment by model and condition. Review which replacement parts, visits and labour are included for each machine.',
    'Plan for exceptions',
    'Ask how approvals work for excluded parts, out-of-hours requests or equipment added later. Record the contact and escalation process in the agreement.',
  ],
  'consultation-planning': [
    'Size the line around peak demand',
    'Estimate kilograms of linen per shift by fabric type. Include time for sorting, rewash, drying and finishing when planning a new installation or an expansion.',
    'Turn the brief into a layout',
    'Share a floor plan, access points and available utilities. Discuss the sequence from soiled receiving to clean dispatch before settling on an equipment list.',
  ],
  'operator-training': [
    'Prepare the operator group',
    'Identify the models in use, the shifts to cover and the tasks each operator performs. Bring the manuals for those models to the session.',
    'Agree the learning objectives',
    'Discuss loading, programme selection, routine checks and when to escalate a fault. Agree how new operators can access the guidance after handover.',
  ],
};

export const sectorPlanning: Record<string, string> = {
  'hotels-resorts':
    'Plan bed linen and towelling separately. Sheets may move to an ironer while towels occupy the dryers for longer. Compare peak checkout days with the linen stock available for the afternoon room change.',
  'hospitals-healthcare':
    'Map the route from ward collections to clean dispatch with the facility team. Trolleys, doorways and operator movement matter alongside machine capacity when planning separate linen flows.',
  'commercial-laundries':
    'Group incoming work by customer, fabric and promised dispatch time. Several small contracts can need different batch sizes even when the total daily weight looks predictable.',
  'dry-cleaners':
    'Trace a garment from intake and identification through cleaning, inspection, pressing and packing. The time spent at the finishing table can determine how many garments are ready for collection.',
  'institutions-hostels':
    'Collection timetables may put a full week of bedding into a short processing window. Work from the largest collection day and the number of operators available on that shift.',
  'garments-textiles':
    'Take sample pieces through the proposed wash and finish sequence. Use fabric weight, batch changes and the packing schedule to identify where handling or pressing can slow production.',
};
