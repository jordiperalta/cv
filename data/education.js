import { localized } from '../utils/i18n.js';

const educationRecords = [
  {
    title: 'Training Capsules: Redis, TypeScript, AWS, Go',
    entity: 'BarcelonActiva Cibernarium',
    location: 'Barcelona, ES',
    periods: [
      { startDate: '2025-02-06', endDate: '2025-02-07', hours: 6, description: 'Typescript' },
      { startDate: '2025-01-13', endDate: '2025-01-17', hours: 15, description: 'AWS' },
      { startDate: '2024-06-03', endDate: '2024-06-11', hours: 8, description: 'Redis' },
      { startDate: '2023-11-16', endDate: '2023-11-18', hours: 24, description: 'Go' },
    ],
  },
  {
    title: 'Solid Principles and Clean Code',
    entity: 'Udemy',
    location: 'online',
    periods: [
      { startDate: '2023-02-01', endDate: '2023-04-30', hours: 6.5 },
    ],
  },
  {
    title: 'Training Capsules: Docker, MariaDB, DNS config, Redis',
    entity: 'BarcelonActiva Cibernarium',
    location: 'Barcelona, ES',
    periods: [
      { startDate: '2020-09-21', endDate: '2020-10-15', hours: 8, description: 'Docker' },
      { startDate: '2020-07-27', endDate: '2020-07-28', hours: 4, description: 'MariaDB' },
      { startDate: '2020-07-23', endDate: '2020-07-24', hours: 4, description: 'DNS' },
      { startDate: '2020-06-20', endDate: '2020-06-30', hours: 8, description: 'Redis' },
    ],
  },
  {
    title: 'Development with JAVA: Struts, Spring, Hibernate',
    entity: 'UGT - FeSMC',
    location: 'online',
    periods: [
      { startDate: '2020-03-31', endDate: '2020-05-28', hours: 120 },
    ],
  },
    {
    title: 'Quality Assurance + Training capsules: Java, TDD, MongoDB, Ionic, AngularJS, JQuery, MySQL, JavaScript, PHP, CSS, HTML',
    entity: 'BarcelonActiva Cibernarium',
    location: 'Barcelona, ES',
    periods: [
      { startDate: '2020-03-01', endDate: '2020-03-31', hours: 3.5, description: 'Iniciació a Python' },
      { startDate: '2019-07-22', endDate: '2019-07-25', hours: 16, description: 'Clean Code and TDD' },
      { startDate: '2018-10-22', endDate: '2018-10-24', hours: 8, description: 'Introducció a la creació d\'apps amb IONIC3'},
      { startDate: '2017-10-02', endDate: '2017-12-17', hours: 193.5, description: 'Quality Assurance: testeig d\'aplicacions i automatització de proves' },
      { startDate: '2017-01-23', endDate: '2017-01-27', hours: 12, description: 'Introducció a MongoDB per a desenvolupadors' },
      { startDate: '2016-09-16', endDate: '2016-10-07', hours: 12, description: 'Java, JSF 2, PrimeFaces' },
      { startDate: '2016-07-18', endDate: '2016-07-22', hours: 12, description: 'Introducció al desenvolupament amb AngularJS' },
      { startDate: '2016-05-30', endDate: '2016-06-01', hours: 8, description: 'Introducció a JQuery per a dissenyadors' },
      { startDate: '2015-10-02', endDate: '2015-10-16', hours: 12, description: 'Introducció a OOP amb Java' },
      { startDate: '2015-06-29', endDate: '2015-06-30', hours: 8, description: 'Disseny web o mòbil amb Bootstrap 3' },
      { startDate: '2015-03-17', endDate: '2015-03-17', hours: 8, description: 'Disseny web responsive' },
      { startDate: '2015-03-12', endDate: '2015-03-12', hours: 3, description: 'Introducció a CSS3' },
      { startDate: '2015-03-02', endDate: '2015-05-09', hours: 12, description: 'Introducció a JavaScript' },
      { startDate: '2015-02-23', endDate: '2015-02-27', hours: 16, description: 'Introducció a bases de dades relacionals amb MySQL' },
      { startDate: '2015-02-16', endDate: '2015-02-20', hours: 12, description: 'Introducció a PHP' },
      { startDate: '2015-01-07', endDate: '2015-01-13', hours: 8, description: 'Introducció a HTML5, CSS' },
    ],
  },
  {
    title: 'Airport Operations Technician',
    entity: 'Centro de Estudios Aeronáuticos',
    location: 'Barcelona, ES',
    periods: [
      { startDate: '2012-08-15', endDate: '2013-01-30', hours: 540 },
    ],
  },
  {
    title: 'Higher Technician in Automatic Systems Regulation and Control',
    entity: 'IES-SEP Escola del Treball',
    location: 'Barcelona, ES',
    periods: [
      { startDate: '2009-09-10', endDate: '2011-06-20', hours: 2000 },
    ],
  },
];

export const educationData = educationRecords.map((record, recordIndex) => ({
  ...record,
  title: localized(`education.${recordIndex}.title`, { en: record.title }),
  entity: localized(`education.${recordIndex}.entity`, { en: record.entity }),
  location: localized(`education.${recordIndex}.location`, { en: record.location }),
  periods: record.periods.map((period, periodIndex) => ({
    ...period,
    ...(period.description
      ? {
          description: localized(
            `education.${recordIndex}.period.${periodIndex}.description`,
            { en: period.description },
          ),
        }
      : {}),
  })),
}));
