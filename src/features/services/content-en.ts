import type { ServiceSlug } from '@shared/config/routes';
import type { ServiceContent } from './types';

export const contentEn: Readonly<Record<ServiceSlug, ServiceContent>> = {
  'rozvoj-vedoucich': {
    name: 'Developing managers and talented employees',
    teaser: 'I develop employee potential and strengthen managers, so the company does not have to depend on the owner being involved every day.',
    photoAlt: 'Katka Bíliková sitting in a grey armchair, smiling',
    cardPhotoAlt: 'Hands of colleagues putting together wooden puzzle pieces',
    seo: {
      title: 'Developing managers and talented employees',
      description: 'Coaching and development for managers: delegation, feedback, handing over responsibility and support for new managers. Příbram, Prague, Pilsen and online.',
    },
    hero: {
      title: 'Managers you can rely on',
      lead: 'I help companies develop the potential of their employees and strengthen the skills of their managers.',
    },
    situations: [
      {
        title: 'Your best specialist now leads a team',
        text: 'They know the work, but nobody has taught them how to lead people yet.',
      },
      {
        title: 'Everything ends up with you',
        text: 'Managers come to you even with things they could decide themselves.',
      },
      {
        title: 'A manager is running on empty',
        text: 'They put out fires, do the work for others and have no time left for people.',
      },
      {
        title: 'You have talent in the team',
        text: 'You want to give them room to grow before they start looking for it elsewhere.',
      },
    ],
    intro: {
      title: 'People who grow and move the company forward',
      paragraphs: [
        'I support managers in becoming more confident in their role, leading people effectively, taking on responsibility and handling everyday challenges at work.',
        'I help owners build competent managers to whom they can gradually hand over responsibility, so that the company does not have to depend on their daily involvement.',
      ],
    },
    topics: [
      {
        title: 'Developing new managers',
        text: 'Support in moving from a specialist role to leading people, gaining confidence and learning basic management skills.',
      },
      {
        title: 'Leading people effectively',
        text: 'Developing communication, delegation, feedback, motivation and the ability to hold development conversations.',
      },
      {
        title: 'Handing over responsibility',
        text: 'Support for owners in building independent and competent managers who can take responsibility for their teams.',
      },
      {
        title: 'Developing potential and talent',
        text: 'Identifying the strengths of employees and supporting their further professional growth.',
      },
      {
        title: 'Handling challenges and change at work',
        text: 'Individual support for managers and employees during a change of role, new responsibilities or demanding situations at work.',
      },
      {
        title: 'Preventing overload and sustaining performance',
        text: 'Finding a balance between commitment to work, responsibility and personal capacity.',
      },
    ],
    formats: {
      title: 'How I work',
      lead: 'I adapt the form of our work to the specific situation of the person and the needs of the company.',
      items: [
        { title: 'One-to-one coaching' },
        { title: 'Development sessions' },
        { title: 'Practical consultations' },
      ],
    },
  },
  'rozvoj-tymu': {
    name: 'Team development and facilitation',
    teaser: 'I help teams communicate better, find shared solutions and use the potential of every member.',
    photoAlt: 'Katka Bíliková sitting on a stool, smiling and gesturing',
    cardPhotoAlt: 'Team members joining hands above their heads',
    seo: {
      title: 'Team development and facilitation',
      description: 'Facilitation and development sessions for teams: better communication, clear roles, conflict resolution and specific agreements. Příbram, Prague, Pilsen, online.',
    },
    hero: {
      title: 'Teams that work together',
      lead: 'I help teams communicate better, find shared solutions and use the potential of every member.',
    },
    situations: [
      {
        title: 'There is friction in the team',
        text: 'Everyone feels the tension, but nobody wants to be the first to bring it up.',
      },
      {
        title: 'Meetings lead nowhere',
        text: 'The same people always talk, and afterwards it is not clear who will do what.',
      },
      {
        title: 'The team is newly formed',
        text: 'People are still getting to know each other and have no shared rules.',
      },
      {
        title: 'Departments pull in different directions',
        text: 'Information gets lost and mistakes are always blamed on the others.',
      },
    ],
    intro: {
      title: 'From conversations to specific agreements',
      paragraphs: [
        'I create space for open discussion, sharing different views and new ideas. I support teams through change, in dealing with demanding situations and in finding a shared direction.',
        'Through facilitation and development sessions, I help turn conversations into specific agreements and steps that move the team and the whole company forward.',
      ],
    },
    topics: [
      {
        title: 'Improving communication and cooperation',
        text: 'Opening up important topics, clarifying expectations and setting working rules for cooperation.',
      },
      {
        title: 'Getting ideas flowing and finding new ways',
        text: 'Encouraging creativity, sharing experience and looking for solutions together.',
      },
      {
        title: 'Managing change',
        text: 'Involving employees in change, naming concerns and finding a shared way forward.',
      },
      {
        title: 'Dealing with demanding situations',
        text: 'Safely opening up conflicts, tensions and topics that hold the team back.',
      },
      {
        title: 'Team alignment and shared direction',
        text: 'Clarifying priorities, roles, responsibilities and shared goals.',
      },
      {
        title: 'Team reflection and development',
        text: 'Pausing to look at what works, what needs to change and where the team wants to go.',
      },
    ],
    formats: {
      title: 'How I work',
      lead: 'I prepare facilitated sessions to fit the specific company, its needs and its people.',
      items: [
        { title: 'Open discussion' },
        { title: 'Sharing different views' },
        { title: 'Specific agreements and steps' },
      ],
    },
  },
  workshopy: {
    name: 'Workshops and training',
    teaser: 'Practical workshops based on real work situations and the needs of your company.',
    photoAlt: 'Katka Bíliková in a knitted cardigan with a leaf pattern',
    cardPhotoAlt: 'Colleagues at a shared table with laptops and charts, a pinboard with notes behind them',
    seo: {
      title: 'Company workshops and training',
      description: 'Practical workshops tailored to your company: communication, assertiveness, management skills, demanding situations and change. Příbram, Prague, Pilsen, online.',
    },
    hero: {
      title: 'Training that brings change',
      lead: 'I help companies develop the skills of employees and managers, improve communication and find shared solutions.',
    },
    situations: [
      {
        title: 'The training happened, the change did not',
        text: 'People took home a presentation and carried on as before the next day.',
      },
      {
        title: 'Difficult conversations are put off',
        text: 'Feedback or disagreement stays unspoken.',
      },
      {
        title: 'The company is going through change',
        text: 'People are uncertain and managers do not know how to work with that.',
      },
      {
        title: 'Managers lack the basics',
        text: 'They need a shared language and tools they can use straight away.',
      },
    ],
    intro: {
      title: 'Specific steps for everyday work',
      paragraphs: [
        'I prepare practical workshops and training sessions based on real work situations and the needs of the specific company. Through facilitation, I create space for open discussion, sharing different views and finding a shared direction.',
        'My aim is for people to take away not only new information, but also specific ideas and steps they can use in their everyday work.',
      ],
    },
    topics: [
      {
        title: 'Developing communication and assertiveness',
        text: 'Strengthening the ability to communicate openly and with respect, set boundaries and handle difficult conversations.',
      },
      {
        title: 'Handling demanding situations',
        text: 'Practical techniques for dealing with dissatisfied customers, resolving conflicts and coping with pressure at work.',
      },
      {
        title: 'Developing management skills',
        text: 'Feedback, development conversations, delegation, motivation and encouraging responsibility.',
      },
      {
        title: 'Improving teamwork',
        text: 'Finding ways together to better communication, trust and a team that works more effectively.',
      },
      {
        title: 'Team reflection and finding solutions',
        text: 'Opening up important topics, naming problems and finding specific steps for improvement.',
      },
      {
        title: 'Aligning expectations and managing change',
        text: 'Supporting dialogue between management and employees, clarifying priorities and involving people in a shared way forward.',
      },
    ],
    formats: {
      title: 'How I work',
      lead: 'I prepare workshops and facilitated sessions to fit the specific company, its needs and its people.',
      items: [
        { title: 'Practical exercises' },
        { title: 'Sharing experience' },
        { title: 'Active involvement of participants' },
      ],
    },
  },
  'hr-partnerstvi': {
    name: 'HR partnership and mentoring',
    teaser: 'Professional support, mentoring and consultations for people responsible for HR in companies.',
    photoAlt: 'Katka Bíliková sitting on a grey sofa',
    cardPhotoAlt: 'Two colleagues with coffee mugs walking through a bright office and talking',
    seo: {
      title: 'HR partner for small and medium-sized companies',
      description: 'External HR partner for small and medium-sized companies: consultations, mentoring and HR processes. Příbram, Prague, Pilsen and online.',
    },
    hero: {
      title: 'An HR partner you can rely on',
      lead: 'I provide professional support, mentoring and consultations to people responsible for HR and people management in companies.',
    },
    situations: [
      {
        title: 'HR is on its own',
        text: 'You have no one to discuss decisions about people with.',
      },
      {
        title: 'You are new to HR',
        text: 'You are learning on the go and could use a more experienced colleague.',
      },
      {
        title: 'Nobody in your company is in charge of HR',
        text: 'The owner or the accountant deals with HR matters in between other work.',
      },
      {
        title: 'You are facing a complicated situation',
        text: 'A departure, a conflict or a change you do not want to underestimate.',
      },
    ],
    intro: {
      title: 'From day-to-day operations to strategic work',
      paragraphs: [
        'Whether you are on your own in HR, facing new challenges, need to check your approach or are looking for inspiration, I offer you an experienced partner with whom you can share topics, look for solutions and gain a new perspective.',
        'I help HR move from day-to-day operations to more systematic and strategic work. Together we look for ways to set up processes that work, support managers and respond better to the needs of employees and the company.',
        'I work with small and medium-sized companies in person in Příbram and the surrounding area, in Prague and Pilsen, and online from anywhere else.',
      ],
    },
    topics: [
      {
        title: 'HR consultations and professional support',
        text: 'Finding solutions to current HR situations together, checking your approach and gaining an independent view.',
      },
      {
        title: 'Mentoring for HR professionals',
        text: 'Supporting HR specialists and HR managers in their professional growth, decision-making and handling of demanding situations.',
      },
      {
        title: 'Setting up and developing HR processes',
        text: 'Consultations on recruitment, onboarding, appraisal, remuneration, training and other areas of HR.',
      },
      {
        title: 'Support in working with managers',
        text: 'Finding ways to develop management skills, define responsibilities and strengthen cooperation between HR and management.',
      },
      {
        title: 'HR projects and change',
        text: 'Partnership in introducing new processes, digitalisation, choosing HR systems or organisational change.',
      },
      {
        title: 'A strategic view of HR',
        text: 'Help with setting priorities and finding ways to link the HR agenda more closely with the goals and needs of the company.',
      },
    ],
    formats: {
      title: 'What can working together look like?',
      items: [
        {
          title: 'One-off consultation',
          text: 'When you need to talk through a specific situation, get an opinion or advice on what to do next.',
        },
        {
          title: 'Regular HR mentoring',
          text: 'A longer-term collaboration in which you have an external partner for ongoing consultations, sharing experience and professional development.',
        },
        {
          title: 'External HR partnership',
          text: 'Ongoing support in developing HR, setting up processes and carrying out specific projects.',
        },
      ],
      note: 'I am not here to check your work or take over your responsibilities. I want to be a partner with whom you can openly share what you are dealing with, gain perspective and move things forward.',
    },
  },
};
