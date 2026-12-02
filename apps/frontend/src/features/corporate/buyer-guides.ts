export interface BuyerGuide {
  heading: string;
  intro: string;
  notes: [string, string][];
}

export const companyQuestions: Record<string, [string, string][]> = {
  about: [
    [
      'Where does Megha manufacture its equipment?',
      'Megha describes its manufacturing base as Jeedimetla in the Hyderabad area. The corporate office is in Secunderabad. Contact the office to agree a visit and the machines you would like to discuss.',
    ],
    [
      'Which documents should a procurement team request?',
      'Specify the purchasing entity, project site and tender requirements. Ask for the current quality certificate and scope, enterprise registration and the technical sheet for the exact model under consideration.',
    ],
  ],
  'why-megha': [
    [
      'How do we compare equipment for an existing room?',
      'Give each supplier the same layout, delivery access, utility details and representative load. Check where staff will stand and trolleys will wait with the machine doors open.',
    ],
    [
      'How should we compare after-sales proposals?',
      'Ask who handles commissioning, who receives a breakdown report and how a replacement part is identified. Compare the written terms for visits, travel, parts and exclusions.',
    ],
  ],
  support: [
    [
      'Where can I find the model number?',
      'Look for the identification plate on an accessible exterior surface or the equipment handover record. Send a clear photo if letters or model suffixes are difficult to distinguish.',
    ],
    [
      'What if the replacement part looks the same?',
      'Keep the original part number and machine details together. Use Find My Spare to request identification before ordering, particularly where voltage, dimensions or connectors may differ.',
    ],
    [
      'Can I follow up on an earlier service request?',
      'Use the reference you received and include the site contact and any new symptoms. Signed-in customers can also review their service requests from their account.',
    ],
  ],
  contact: [
    [
      'Can I enquire before I have a final floor plan?',
      'Yes. Share approximate room dimensions, the daily load you expect and the date you want to start. Identify the measurements or utility details that are still being confirmed.',
    ],
    [
      'How do I arrange a visit?',
      'Contact the office before travelling. Explain whether you want to discuss an installation, see a type of equipment or review documents so the team can confirm the location and appointment.',
    ],
    [
      'How can my colleague follow up?',
      'Keep the reference shown after sending the form. Give your colleague that reference, the site name and a short summary of the original enquiry.',
    ],
  ],
};

export const serviceBriefs: Record<string, BuyerGuide> = {
  services: {
    heading: 'Choose the right kind of service request',
    intro:
      'Tell us first whether the machine is already in service. A project still on the drawing board needs different information from a dryer that stopped during a shift.',
    notes: [
      [
        'Before delivery',
        'Use consultation for layout and machine selection. Once the model is agreed, choose installation to discuss delivery access, utility readiness and commissioning.',
      ],
      [
        'During operation',
        'For an interruption, request repair and identify the affected machine. For planned upkeep across several machines, use the maintenance pages to compare visit and parts coverage.',
      ],
      [
        'At shift handover',
        'Choose operator guidance when a new team needs help with a known machine. List the tasks the team needs to carry out and the shifts it covers.',
      ],
    ],
  },
  'installation-commissioning': {
    heading: 'What to keep at commissioning',
    intro:
      'Name a site representative who can accompany the installation team, confirm the agreed checks and receive the handover records.',
    notes: [
      [
        'Before the delivery vehicle arrives',
        'Confirm unloading arrangements, door openings and the exact machine position against the approved layout. Share any stairs, lifts or restricted delivery hours in advance.',
      ],
      [
        'At handover',
        'Record the machine identification, documents received, operator demonstration and open actions. Agree who will complete each action before the first production shift.',
      ],
    ],
  },
  'machine-repair-service': {
    heading: 'Give the technician a clear fault history',
    intro:
      'The last successful cycle is a useful starting point. Include what the operator observed next, the displayed message and whether other machines on the same shift were affected.',
    notes: [
      [
        'Report what you observed',
        'Copy the fault text exactly and record the cycle stage. Share a photo of the display or machine plate from an accessible position. Leave internal inspection to the technician.',
      ],
      [
        'Close the service record',
        'Ask for the work performed, parts used, follow-up items and return-to-service instructions. File the report under the machine serial number for the next visit.',
      ],
    ],
  },
  'annual-maintenance-contract-amc': {
    heading: 'Turn an annual plan into a site calendar',
    intro:
      'Prepare an asset register and mark the shifts when each machine can be released. The maintenance discussion can then cover both operating hours and the practical time available for visits.',
    notes: [
      [
        'Match the contract to the register',
        'Identify the serial numbers and locations covered. Record whether labour, travel, consumables and repair callouts are included in the proposed terms.',
      ],
      [
        'Make visit findings usable',
        'Nominate someone to receive reports, arrange approvals and track open repairs before the next planned visit. Carry forward changes when a machine moves or is replaced.',
      ],
    ],
  },
  'comprehensive-maintenance-contract-cmc': {
    heading: 'Read the coverage machine by machine',
    intro:
      'For each asset, compare the written coverage with its age, service history and importance to the shift. The contract defines which parts and work are included.',
    notes: [
      [
        'Check a realistic replacement example',
        'Choose a component your site has replaced before. Ask how diagnosis, supply, labour, transport and approval would be handled under the proposed agreement.',
      ],
      [
        'Record exceptions and changes',
        'Agree how to add equipment, report a relocation or authorise an excluded repair. Keep the approved equipment schedule with the signed agreement.',
      ],
    ],
  },
  'consultation-planning': {
    heading: 'Bring a working brief to the first discussion',
    intro:
      'A hand-drawn layout and a week of linen records can be more useful than a single target capacity. Include the busiest shift and the time clean work must leave.',
    notes: [
      [
        'For a new laundry',
        'Mark entrances, columns, drains, proposed utility connections and clean storage. Show where incoming linen arrives and how completed work will leave the room.',
      ],
      [
        'For an expansion',
        'List the existing machines and record where batches wait. Discuss whether relieving one stage or changing the room layout would meet demand before specifying additional equipment.',
      ],
    ],
  },
  'operator-training': {
    heading: 'Make the handover work across shifts',
    intro:
      'Select the actual garments or linen the operators handle. Build the session around the machine model, approved site procedures and tasks people will perform during a normal shift.',
    notes: [
      [
        'Agree a practical demonstration',
        'Identify who loads, selects the programme, unloads and records a fault. Include the person who will brief relief operators or the next shift.',
      ],
      [
        'Keep a reference at the station',
        'Agree where the model-specific instructions and escalation contact will be kept. Record unresolved questions so the supervisor can obtain the correct guidance.',
      ],
    ],
  },
};

export const companyBriefs: Record<string, BuyerGuide> = {
  about: {
    heading: 'From a machine enquiry to a working laundry',
    intro:
      'A project often starts with one question: what needs to be ready when the shift ends? Our equipment discussions connect that deadline to washing, drying, finishing and the people who move the linen.',
    notes: [
      [
        'For a first installation',
        'Share the room dimensions, proposed opening date and expected load. Discuss the sequence of equipment delivery, utility preparation and operator handover with our project team.',
      ],
      [
        'For an established laundry',
        'Bring a recent batch sheet and identify where work waits. A replacement machine, additional finishing station or better access to a spare can each answer a different operating problem.',
      ],
    ],
  },
  'why-megha': {
    heading: 'Compare two proposals on equal terms',
    intro:
      'Put the proposals beside the same site brief. A lower machine price alone tells you little about the work required to put that machine into service.',
    notes: [
      [
        'Compare a complete working load',
        'Record batch size, expected cycle time and required finish for your representative linen. Ask each supplier how the proposed machine fits the equipment before and after it.',
      ],
      [
        'Write down the handover and support scope',
        'Compare unloading, connections, commissioning, training, warranty terms and parts identification line by line. Mark the owner of each item so your site team can budget and schedule the remaining work.',
      ],
    ],
  },
  support: {
    heading: 'Prepare a support request the team can trace',
    intro:
      'Start with one identifier: a machine serial number, an order number or the reference from a previous enquiry. Add the site and the best person to reach during operating hours.',
    notes: [
      [
        'For a part or manual',
        'Copy the machine plate and any visible part number. Include the model variant and describe where the part sits. Similar housings can be fitted with different electrical or mechanical components.',
      ],
      [
        'For an existing case',
        'Reply with the original reference and what has changed since the last update. If a repair has already been attempted by your service team, include its report and date.',
      ],
    ],
  },
  contact: {
    heading: 'Send the details that move your enquiry forward',
    intro:
      'You can begin with an estimate. State what you already know and what you would like the team to help decide.',
    notes: [
      [
        'Example project enquiry',
        '“We are planning a hotel laundry in Hyderabad. Most loads are sheets and towels, with rooms due by 2 pm. We have floor dimensions and need help choosing washing and finishing equipment.”',
      ],
      [
        'Example service enquiry',
        '“Our tumble dryer stopped during the afternoon shift. We have the serial number, the message shown on the display and the previous service date. The site supervisor can arrange access.”',
      ],
    ],
  },
};

export const machineBriefs: Record<string, BuyerGuide> = {
  'washer-extractor-soft-mount': {
    heading: 'Planning a soft-mount washer extractor',
    intro:
      'Trace one load from the sorting trolley to the next machine. Washing and extraction share the drum, so the time spent unloading one batch also affects when the next can start.',
    notes: [
      [
        'Check access on site',
        'Measure door swing, space for the waiting trolley and the delivery route. Have the project team review the floor and installation drawing for the proposed model.',
      ],
      [
        'Agree the reference load',
        'Use a representative dry weight and fabric mix when discussing programmes and turnaround. Record the condition of the linen required by the dryer or finishing station.',
      ],
    ],
  },
  'washing-machine-vertical-front-loading': {
    heading: 'Lay out the route from washing to extraction',
    intro:
      'The area in front of the loading door is working space. Include the operator and trolley in your layout and clarify how the selected model hands wet linen to the next stage.',
    notes: [
      [
        'Match the receiving stage',
        'Where a separate extractor is used, check whether one wash batch transfers as one load or several. Include the handling time in your shift calculation.',
      ],
      [
        'Review loading height',
        'Share the trolley height and available turning space. A dimensioned sketch helps the team check clearance before you approve the equipment position.',
      ],
    ],
  },
  'hydro-extractor-direct-drive': {
    heading: 'Fit extraction between the washer and dryer',
    intro:
      'A dedicated hydro extractor receives wet linen from the washing stage. Plan each transfer and confirm the permitted loading procedure with the team for the selected model.',
    notes: [
      [
        'Map the batch split',
        'Compare the proposed extractor load with the washer batch. If several extractions are needed, allow a staging position for linen and time for each transfer.',
      ],
      [
        'Prepare the installation brief',
        'Share floor details, drainage position and access around the machine. Request the installation drawing and model-specific operator guidance at handover.',
      ],
    ],
  },
  'tumble-dryer': {
    heading: 'Decide what leaves the dryer and when',
    intro:
      'Towels heading to folding and sheets going to a finishing line can require different results. List the intended destination for each batch when discussing dryer selection.',
    notes: [
      [
        'Check the wash-to-dry queue',
        'Record how often the washers release loads during the busiest hour and how long each fabric type occupies a dryer. Include cool-down and unloading.',
      ],
      [
        'Plan routine access',
        'Ask for the model’s exhaust and make-up air requirements. Show the project team the proposed duct route and where operators will perform approved routine cleaning.',
      ],
    ],
  },
  machines: {
    heading: 'Turn a shift of work into an equipment brief',
    intro:
      'A useful machine shortlist starts with what leaves the laundry. A trolley of folded sheets and a rail of pressed uniforms need different finishing equipment even if the incoming loads weigh the same.',
    notes: [
      [
        'Measure the peak',
        'Record dry weight and dispatch time for each collection on a busy day. Keep small loads that must stay separate on their own lines.',
      ],
      [
        'Follow the batch',
        'Time a load from sorting to packing. Include waits for a dryer, an ironer or an operator. This helps you spot the stage that needs capacity first.',
      ],
      [
        'Mark up the room',
        'Sketch doors, columns, drains and trolley positions. Include the narrowest point between the delivery entrance and the proposed machine position.',
      ],
    ],
  },
  'washing-extraction': {
    heading: 'Choose a wash batch that fits the rest of the line',
    intro:
      'Kilograms per day can hide a difficult hour. List the loads that arrive together and mark which fabrics or customer orders must stay separate.',
    notes: [
      [
        'Combined or separate extraction?',
        'A washer extractor keeps the load in one drum through extraction. With a separate hydro extractor, plan where the wet load waits, who moves it and how many transfers fit into a shift.',
      ],
      [
        'Check the handoff to drying',
        'Record the time a towel batch leaves the washer and when a dryer becomes available. Several washers finishing together can leave wet work waiting even when total dryer capacity looks adequate.',
      ],
    ],
  },
  drying: {
    heading: 'Measure drying time with the linen you handle',
    intro:
      'A light sheet and a thick bath towel can leave the same wash cycle with very different drying needs. Bring a representative batch of each when comparing dryers.',
    notes: [
      [
        'Time the full turnaround',
        'Include loading, the drying programme, cooling and unloading. Record the finish each batch needs before it goes to folding or ironing.',
      ],
      [
        'Check the room as well as the drum',
        'Mark the intended exhaust route and access for routine cleaning. Ask for the selected model’s airflow, heating and clearance requirements before finalising the layout.',
      ],
    ],
  },
  'dry-cleaning': {
    heading: 'Build a garment profile before choosing a system',
    intro:
      'A dry-cleaning counter takes in individual pieces. A useful brief records garment type, care label, embellishments and the finish the customer expects at collection.',
    notes: [
      [
        'Compare compatible processes',
        'Show the supplier typical care labels and discuss the cleaning system, consumables, operator training and site provisions for the proposed machine.',
      ],
      [
        'Include inspection and pressing',
        'Trace a tagged garment from intake to rail. Set aside room to inspect, finish and reunite pieces that belong to the same order.',
      ],
    ],
  },
  'ironing-finishing': {
    heading: 'Size the finishing station around the piece',
    intro:
      'Count pieces as well as kilograms. A shift of sheets and a shift of shirts can require very different feeding, pressing and folding time.',
    notes: [
      [
        'For flat linen',
        'Measure the widest sheet or tablecloth you finish regularly. Discuss usable working width, incoming moisture and how the piece is fed, collected and folded.',
      ],
      [
        'For shaped garments',
        'Bring a sample with the collars, pleats or seams that matter to your customer. Review access to those areas and the handling space around the pressing station.',
      ],
    ],
  },
  'steam-utilities': {
    heading: 'Plan steam demand by time of day',
    intro:
      'Start with the equipment that calls for steam. A single press starting early and several finishing stations warming up together place different demands on a supply.',
    notes: [
      [
        'List simultaneous users',
        'Record each machine, its stated steam requirements and the shifts when it runs. Ask the project team to assess warm-up demand as well as normal running demand.',
      ],
      [
        'Clarify the installation boundary',
        'Agree who is responsible for the supply, connections, site checks and commissioning. Keep the selected equipment drawings with the written quotation.',
      ],
    ],
  },
  automation: {
    heading: 'Test the fold, the stack and the transfer',
    intro:
      'A folding line is useful only if the finished stack suits the next person handling it. Bring the smallest and largest pieces in your regular flat-linen mix.',
    notes: [
      [
        'Define a finished stack',
        'Specify the fold pattern, pieces per bundle and trolley or shelf dimensions. Include the changeover between common linen sizes in your discussion.',
      ],
      [
        'Watch both ends of the machine',
        'Time the feeding and collection stations during the same run. Allow space to take a completed stack away while the operator continues to feed.',
      ],
    ],
  },
};

export const sectorBriefs: Record<string, BuyerGuide> = {
  industries: {
    heading: 'Which workflow looks like yours?',
    intro:
      'Two laundries with the same daily weight can need different layouts. Compare the deadline, handling rules and finish that define a successful delivery.',
    notes: [
      [
        'Linen returned to a room or ward',
        'Work back from bed-making rounds and room release times. Identify where clean stock waits and which routes your site uses for collections.',
      ],
      [
        'Work returned to a named customer',
        'Keep track of individual garments or customer batches through sorting, finishing and packing. Allow time to check counts before handover.',
      ],
      [
        'Linen released in scheduled batches',
        'Use the collection calendar for hostels, institutions and production units. The largest release of the week often matters more than the daily average.',
      ],
    ],
  },
  'hotels-resorts': {
    heading: 'Work back from the first rooms due for check-in',
    intro:
      'Start with the housekeeping deadline. Estimate sheets, pillowcases and towels from the rooms released together, then add restaurant linen and banquet peaks.',
    notes: [
      [
        'Separate towels from flatwork',
        'Put terry loads on the drying schedule and sheets on the finishing schedule. Check whether either queue leaves housekeeping waiting for a complete room set.',
      ],
      [
        'Plan the linen store',
        'Agree how completed sets move to each floor and where reserve stock sits while housekeeping turns rooms. Include weekends and event days in the brief.',
      ],
    ],
  },
  'hospitals-healthcare': {
    heading: 'Map ward collection and clean dispatch',
    intro:
      'Ask the facility’s infection-prevention and linen teams to identify the routes, categories and handling procedures they require. Use their approved workflow as the equipment brief.',
    notes: [
      [
        'Walk the routes',
        'Mark collection points, trolley parking, loading and unloading sides, and clean storage. Identify shared doorways or narrow passages for the facility team to review.',
      ],
      [
        'Plan replenishment by ward',
        'Record when each ward needs stock and who confirms receipt. Discuss contingency stock for collection delays and equipment downtime with the facility manager.',
      ],
    ],
  },
  'commercial-laundries': {
    heading: 'Plan by contract and dispatch run',
    intro:
      'A consolidated weight is useful for purchasing, but customer separation and delivery windows govern the shift. Build one sample day from real collection notes.',
    notes: [
      [
        'Preserve batch identity',
        'Record incoming count or weight, processing instructions and promised return time. Allow room for marked trolleys and work awaiting inspection.',
      ],
      [
        'Check the dispatch queue',
        'Schedule backward from each vehicle departure. Count time for counting, packing and loading alongside the time spent washing and drying.',
      ],
    ],
  },
  'dry-cleaners': {
    heading: 'Follow one order from counter to collection',
    intro:
      'A jacket and trousers may travel through separate finishing stations before returning as a suit. Track the ticket and each piece through the whole route.',
    notes: [
      [
        'Record the receiving condition',
        'Note care labels, trims, visible marks and collection instructions at intake. Keep those observations with the garment during inspection and finishing.',
      ],
      [
        'Allow space after pressing',
        'Plan hanging and inspection space near the finishing area. Reserve a separate rail to assemble completed orders for the counter.',
      ],
    ],
  },
  'institutions-hostels': {
    heading: 'Model the busiest collection day',
    intro:
      'Hall-by-hall collections tend to arrive in bursts. Use the term calendar and residence timetable to estimate the biggest bedding change and the shortest return window.',
    notes: [
      [
        'Separate bulk and personal items',
        'Bedding can often move in larger batches. Labelled personal loads may need smaller batches and a different checking process at return.',
      ],
      [
        'Schedule the return route',
        'Record which blocks need linen first and where folded sets wait. Include holiday shutdowns and the first full week of a new term in the capacity discussion.',
      ],
    ],
  },
  'garments-textiles': {
    heading: 'Approve the finish against a sample',
    intro:
      'Keep one approved sample with the production brief. It gives the operator and the person inspecting the garment a common reference for the final appearance.',
    notes: [
      [
        'Group work by construction',
        'List common fabric weights, trims, colours and batch lengths. Include time between batches to change the finishing setup and check the first pieces.',
      ],
      [
        'Connect finishing to packing',
        'Record the pieces per hour packing expects and count pieces accepted after inspection. Discuss how rework returns to the line without mixing lots.',
      ],
    ],
  },
};
