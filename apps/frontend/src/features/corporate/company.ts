// Customer-facing contact directory. Add further profiles only after confirming their URL.
export const company = {
  name: 'Megha Laundry Equipment',
  phone: '+91 92932 22252',
  telephone: '+919293222252',
  salesPhone: '+91 92932 22250',
  salesTelephone: '+919293222250',
  alternateEmail: 'infomegha4@gmail.com',
  officePhone: '+91 40 3581 1476',
  officeTelephone: '+914035811476',
  email: 'infomegha3@gmail.com',
  street: '7-8-182, Gowtham Nagar, Ferozguda, Bowenpally',
  city: 'Secunderabad',
  state: 'Telangana',
  postalCode: '500011',
  factory:
    'Survey 79, Plot D-17/Part, Phase IV Extension, IDA Jeedimetla, Medchal-Malkajgiri, Telangana 500055',
  video: 'https://www.youtube.com/watch?v=P4QQ7ErFdQI',
  profiles: [
    { name: 'YouTube', url: 'https://www.youtube.com/@meghalaundryequipment' },
    { name: 'LinkedIn', url: 'https://in.linkedin.com/in/megha-laundry' },
  ],
};
export const officeAddress = [company.street, company.city, company.state, company.postalCode].join(
  ', ',
);
