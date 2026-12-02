const base = '/documents/megha';
export const libraryPath = '/about/documents';

export interface CompanyDocument {
  slug: string;
  title: string;
  description: string;
  cover: string;
  file: string;
  facts: [string, string][];
  pages: { title: string; image: string; summary: string }[];
}

const cataloguePages = [
  [
    'Equipment and services',
    'The cover introduces the manufacturing range, industrial laundry consultancy, garment finishing, spare parts and maintenance services.',
  ],
  [
    'Washing and extraction',
    'Compare washer extractors with vertical front-loading and horizontal top-loading washing machines.',
  ],
  [
    'Hydro extraction and drying',
    'Read about direct-drive hydro extraction after washing and tumble drying before finishing or folding.',
  ],
  [
    'Finishing tables and steam boilers',
    'This page brings together vacuum finishing tables, electric steam boilers and oil-fired mini boilers.',
  ],
  [
    'Dry-cleaning machines',
    'Two equipment descriptions cover PERC and MTO dry-cleaning systems for garment processing.',
  ],
  [
    'Ironing, rolling and pressing',
    'Compare flatwork ironing for sheets, saree rolling for long fabrics and flat-bed pressing for individual pieces.',
  ],
  [
    'Stacked, barrier and folding equipment',
    'Explore stacked washer-dryers, hygienic barrier washer extractors and automatic folding machines.',
  ],
  [
    'Laundry machine spares',
    'Illustrated components help operators recognise switches, heating elements and other laundry machine parts.',
  ],
  [
    'Laundry machine spares, continued',
    'Additional component photographs support a parts enquiry. Include the machine model and part number when requesting a match.',
  ],
  [
    'Industrial steam irons',
    'Product photographs show the shapes and configurations of the industrial steam irons in the catalogue.',
  ],
  [
    'Steam iron accessories',
    'Use the component illustrations alongside the iron model to describe the accessory or replacement part you need.',
  ],
  [
    'Company profile and locations',
    'The final page describes Megha’s engineering background, manufacturing infrastructure and corporate office.',
  ],
];

export const companyDocuments: CompanyDocument[] = [
  {
    slug: 'iso-9001',
    title: 'ISO 9001:2015 quality management certificate',
    description:
      'Historical certificate for Megha Laundry Equipment. The published certificate expired on 29 May 2025.',
    cover: base + '/iso-9001-cover.webp',
    file: base + '/iso-9001.jpg',
    facts: [
      ['Issued by', 'AQC Middle East LLC'],
      ['Certificate number', '22IQKG05'],
      ['Registration and issue', '30 May 2022'],
      ['Expiry on the certificate', '29 May 2025'],
      [
        'Scope',
        'Manufacturing, trading and export of industrial laundry, dry-cleaning and garment-finishing equipment, plus spare parts, annual maintenance services and housekeeping products.',
      ],
    ],
    pages: [
      {
        title: 'Certificate of registration',
        image: base + '/iso-9001.jpg',
        summary:
          'The scan identifies Megha Laundry Equipment in Secunderabad, the assessed activities, the issuing body and the period covered.',
      },
    ],
  },
  {
    slug: 'udyam',
    title: 'Udyam enterprise registration',
    description:
      'Megha Laundry Equipment’s registration with India’s Ministry of Micro, Small and Medium Enterprises, recorded on 5 May 2021.',
    cover: base + '/udyam-cover.webp',
    file: base + '/udyam.jpg',
    facts: [
      ['Enterprise', 'Megha Laundry Equipment, Secunderabad, Telangana'],
      ['Registration number', 'UDYAM-TS-20-0013630'],
      ['Enterprise commencement recorded', '8 June 2020'],
      ['Udyam registration', '5 May 2021'],
      [
        'Classification on this copy',
        'Micro enterprise for the financial year 2020–21. The copy was printed on 8 August 2022.',
      ],
    ],
    pages: [
      {
        title: 'Udyam registration certificate',
        image: base + '/udyam.jpg',
        summary:
          'The registration lists the enterprise, its unit and address, its activity classification and the date of registration.',
      },
    ],
  },
  {
    slug: 'equipment-catalogue',
    title: 'Industrial laundry equipment brochure',
    description:
      'Read all 12 pages of the Megha catalogue, including washing, drying, garment finishing, steam equipment and illustrated spare parts.',
    cover: base + '/catalogue-cover.webp',
    file: base + '/equipment-catalogue.pdf',
    facts: [],
    pages: cataloguePages.map(([title, summary], index) => ({
      title,
      summary,
      image: base + '/catalogue-' + String(index + 1).padStart(2, '0') + '.webp',
    })),
  },
];
