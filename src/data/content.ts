/**
 * Site copy that changes occasionally: services, FAQs, audiences,
 * and the step-by-step process. Plain English, no jargon.
 */

export interface Service {
  id: string
  title: string
  short: string
  whoFor: string
  documents: string[]
  expect: string
  keywords?: string
}

export const services: Service[] = [
  {
    id: 'individual',
    title: 'Individual Tax Preparation',
    short:
      'Federal and state returns for W-2 employees, families with children, and anyone filing a personal return.',
    whoFor:
      'W-2 employees, working parents, couples filing together or separately, students, and anyone with a straightforward-to-moderate personal return. If you get a W-2 and maybe a few other forms, this is you.',
    documents: [
      'W-2s from every employer',
      '1099 forms (interest, dividends, unemployment, retirement)',
      'Social Security numbers and dates of birth for you, your spouse, and dependents (submitted through the secure portal only)',
      'Childcare provider name, address, and tax ID, plus amounts paid',
      'Form 1098 for mortgage interest, 1098-T for tuition, or 1098-E for student-loan interest',
      'Health-insurance Form 1095-A if you used the Marketplace',
      'A copy of last year’s return if you are a new client',
    ],
    expect:
      'We review the information you provide, look for the credits and deductions you legally qualify for (like the Child Tax Credit, Earned Income Credit, or education credits), prepare your federal and any required state return, and walk you through it before anything is filed.',
    keywords: 'individual tax preparation Houston',
  },
  {
    id: 'schedule-c',
    title: 'Schedule C Tax Preparation',
    short:
      'For sole proprietors and single-member LLCs who report business income and expenses on their personal return.',
    whoFor:
      'Self-employed people, side-hustlers, freelancers, and single-member LLC owners who have not elected to be taxed as a corporation. If you earned money on your own and did not get a W-2 for it, you likely need a Schedule C.',
    documents: [
      'All 1099-NEC, 1099-K, and 1099-MISC forms you received',
      'A summary of income that was not reported on a 1099 (cash, Zelle, Cash App, etc.)',
      'Business expenses grouped by category (supplies, software, phone, advertising, etc.)',
      'Mileage log or total business miles driven',
      'Home-office square footage, if you use part of your home regularly and exclusively for business',
      'Records of estimated tax payments you made during the year',
      'Health-insurance premiums you paid for yourself',
    ],
    expect:
      'We help you organize your income and expenses, identify legitimate business deductions, calculate self-employment tax, and explain what your numbers mean so you can plan better for next year. We also talk through estimated payments if they apply to you.',
    keywords: 'Schedule C tax preparation Houston',
  },
  {
    id: 'gig-workers',
    title: 'Gig-Worker Tax Preparation',
    short:
      'Uber, Lyft, DoorDash, Instacart, Amazon Flex, and other app-based work. We know which forms you get and what you can deduct.',
    whoFor:
      'Rideshare drivers, delivery drivers, and anyone earning through an app. Many gig workers also have a W-2 job, and we handle both together.',
    documents: [
      '1099-NEC and/or 1099-K from each app (Uber, Lyft, DoorDash, Instacart, etc.)',
      'Annual summary or tax summary from each platform',
      'Total business miles driven (most apps provide this, or use a mileage app)',
      'Phone bill and the percentage used for work',
      'Tolls, parking, car washes, and supplies (phone mounts, insulated bags, etc.)',
      'W-2s from any regular job',
      'Estimated tax payments made, if any',
    ],
    expect:
      'We sort out the income reported by each platform, apply the mileage or actual-expense method (whichever you qualify for and benefits you), calculate self-employment tax, and explain how to set money aside so tax time is less stressful next year.',
    keywords: 'tax preparation for Uber and DoorDash drivers',
  },
  {
    id: 'beauty-barber',
    title: 'Beauty & Barber Professional Tax Preparation',
    short:
      'Hairstylists, braiders, barbers, nail techs, lash artists, and estheticians who rent a booth, work on commission, or run their own suite.',
    whoFor:
      'Licensed beauty and grooming professionals. Whether you rent a chair, run a suite, travel to clients, or get a mix of W-2 pay and tips, we help you sort out what counts as income and what you can deduct.',
    documents: [
      '1099-NEC or 1099-K from the salon, booking app, or payment processor',
      'Records of cash and app payments (Square, Cash App, Zelle, etc.)',
      'Booth or suite rent receipts',
      'Product and supply purchases',
      'License and continuing-education fees',
      'Tools, equipment, and uniform costs',
      'W-2s if you also worked as an employee',
    ],
    expect:
      'We walk you through the deductions common in your industry, help you get organized (even if this is the first year you have kept records), and make sure your return reflects your real business picture. No judgment if your receipts are in a shoebox.',
    keywords: 'tax preparation for beauticians and barbers',
  },
  {
    id: 'seniors',
    title: 'Senior Tax Preparation',
    short:
      'Patient, clear help with Social Security, pension, retirement-account, and investment income.',
    whoFor:
      'Retirees and seniors who receive Social Security, pension payments, IRA or 401(k) distributions, or investment income, and who want a preparer who takes the time to explain things without rushing.',
    documents: [
      'SSA-1099 for Social Security benefits',
      '1099-R for pension, annuity, IRA, or 401(k) distributions',
      '1099-INT, 1099-DIV, and 1099-B for interest, dividends, and investment sales',
      'Form 1095 for health coverage, if applicable',
      'Property-tax and medical-expense records if you might itemize',
      'Records of charitable giving',
    ],
    expect:
      'We explain how much of your Social Security may be taxable, review whether the standard deduction or itemizing works better for you, and go through your return line by line if you want us to. Virtual appointments can be done by phone or video, whichever is easier.',
    keywords: 'tax preparation for seniors Houston',
  },
  {
    id: 'prior-year',
    title: 'Prior-Year Tax Returns',
    short:
      'Missed a year or two? We can help you get caught up when it makes sense for your situation.',
    whoFor:
      'Individuals and Schedule C filers who need to file a return for an earlier tax year. Getting caught up can help you claim a refund you may still be entitled to, stop penalties from growing, or clear up a notice.',
    documents: [
      'All income forms for the year in question (W-2s, 1099s, etc.)',
      'Any IRS or state notices you have received',
      'Records of expenses, credits, or payments for that year',
      'A copy of the last return you did file',
    ],
    expect:
      'We review which years are outstanding, help you gather what is missing (including how to request income records from the IRS), prepare each return accurately, and explain any balance or refund. Some prior-year situations are outside what we currently handle, and we will tell you up front if that is the case.',
    keywords: 'prior year tax return preparation',
  },
]

export interface Audience {
  title: string
  description: string
  icon: 'family' | 'briefcase' | 'car' | 'scissors' | 'store' | 'leaf'
}

export const audiences: Audience[] = [
  {
    title: 'Working Moms & Families',
    description:
      'Childcare costs, the Child Tax Credit, education expenses, and a process built around a full schedule.',
    icon: 'family',
  },
  {
    title: 'W-2 Employees',
    description:
      'Accurate federal and state returns, plus help understanding your withholding so next year is less of a surprise.',
    icon: 'briefcase',
  },
  {
    title: 'Gig Workers',
    description:
      'Uber, Lyft, DoorDash, Instacart, and more. We sort out your 1099s, mileage, and self-employment tax.',
    icon: 'car',
  },
  {
    title: 'Beauticians & Barbers',
    description:
      'Booth rent, supplies, tips, and cash income handled correctly, with no judgment about how organized your records are.',
    icon: 'scissors',
  },
  {
    title: 'Small Schedule C Businesses',
    description:
      'Sole proprietors and single-member LLCs. We help you claim legitimate business deductions and plan ahead.',
    icon: 'store',
  },
  {
    title: 'Seniors',
    description:
      'Social Security, pensions, and retirement income explained patiently, by phone or video, at your pace.',
    icon: 'leaf',
  },
]

export interface Step {
  title: string
  description: string
}

export const processSteps: Step[] = [
  {
    title: 'Schedule your appointment',
    description:
      'Pick a time that works for you using the online booking link. Appointments are virtual, by phone or video.',
  },
  {
    title: 'Complete the intake form',
    description:
      'A short questionnaire about your year: your work, your family, and anything that changed. It helps us know what to look for.',
  },
  {
    title: 'Upload your documents securely',
    description:
      'Use the secure client portal to upload W-2s, 1099s, and other records. Please never send tax documents by email or text.',
  },
  {
    title: 'We review and follow up',
    description:
      'Tikara reviews everything you provided and reaches out about anything missing or unclear. Submitting documents does not mean your return has been filed yet.',
  },
  {
    title: 'Review your completed return',
    description:
      'We go over your return together, explain the results in plain English, and answer your questions before anything is submitted.',
  },
  {
    title: 'Sign, pay, and get confirmation',
    description:
      'Once you sign the e-file authorization and payment is complete, your return is transmitted. You receive confirmation when it has been accepted.',
  },
]

export interface FAQ {
  question: string
  answer: string
}

export const faqs: FAQ[] = [
  {
    question: 'Who does TKS Financial Services serve?',
    answer:
      'We work with individuals, working families, W-2 employees, seniors, gig workers, beauty and barber professionals, and small Schedule C business owners. Most of our clients are hardworking people who want their return done accurately and explained clearly, without feeling judged.',
  },
  {
    question: 'Can you prepare my return virtually?',
    answer:
      'Yes. TKS is primarily a virtual practice. Appointments happen by phone or video, documents are shared through a secure client portal, and you sign electronically. You can be in Houston or anywhere in the U.S.',
  },
  {
    question: 'What documents will I need?',
    answer:
      'It depends on your situation, but common items include W-2s, 1099s, Social Security numbers for everyone on the return, childcare records, tuition statements, and a copy of last year’s return. Each service page lists what is typically needed, and we send you a checklist after you book.',
  },
  {
    question: 'Do you prepare Schedule C returns?',
    answer:
      'Yes. Schedule C returns for sole proprietors, single-member LLCs, gig workers, and self-employed service professionals are a core part of what we do.',
  },
  {
    question: 'Do you prepare S corporation or partnership returns?',
    answer:
      'Not at this time. TKS currently focuses on individual returns (Form 1040) and Schedule C businesses. We do not prepare corporate, S corporation, or partnership returns, or highly complex or high-net-worth returns. If your needs fall outside our focus, we will tell you honestly and point you in the right direction.',
  },
  {
    question: 'How do I upload my documents?',
    answer:
      'Through the secure client portal. Once you book, you receive a link to create your portal account. Please do not send Social Security numbers, tax forms, or bank details by email, text, or through the website contact form.',
  },
  {
    question: 'How much does tax preparation cost?',
    answer:
      'Pricing depends on the forms, schedules, states, and complexity involved. After we understand your situation, you receive a clear quote before any work begins. There are no surprise fees added at the end.',
  },
  {
    question: 'When is payment due?',
    answer:
      'Payment is due when your return is complete and before it is transmitted to the IRS. You will always know the amount ahead of time.',
  },
  {
    question: 'How long will the process take?',
    answer:
      'That depends on how complete your documents are and the time of season. Returns move fastest when everything is uploaded at once. Tikara will give you a realistic timeline for your specific situation when you book.',
  },
  {
    question: 'Can you guarantee that I will receive a refund?',
    answer:
      'No, and you should be cautious of anyone who does. Whether you receive a refund or owe a balance depends on your income, withholding, and the credits and deductions you legally qualify for. What we can promise is accurate preparation and a clear explanation of your results.',
  },
  {
    question: 'Can you prepare a prior-year return?',
    answer:
      'Often, yes. If you missed a year, we can review your situation and help you get caught up when it makes sense. Some prior-year cases are more complex than what we currently handle, and we will let you know up front.',
  },
  {
    question: 'How will I know when my return has been filed?',
    answer:
      'You receive a confirmation once the IRS (and your state, if applicable) has accepted your return. Until you have signed the e-file authorization, paid, and received that confirmation, your return has not been filed, even if all your documents are uploaded.',
  },
]

export const whyChoose = [
  {
    title: 'A relatable, welcoming experience',
    description:
      'You are talking to a working mom who understands busy. Ask any question. Nothing is too basic.',
  },
  {
    title: 'Plain-English explanations',
    description:
      'You will understand what is on your return and why, not just where to sign.',
  },
  {
    title: 'Built for busy schedules',
    description:
      'Virtual appointments, an online portal, and a simple step-by-step process you can do from your phone.',
  },
  {
    title: 'Secure virtual service',
    description:
      'Your documents go through an encrypted client portal, never over email or text.',
  },
  {
    title: 'Support for working families and everyday business owners',
    description:
      'From W-2s and childcare credits to 1099s and mileage logs, we focus on the real situations our clients face.',
  },
  {
    title: 'Accurate filing focused on eligible credits and deductions',
    description:
      'We take the time to review what you provide and identify the tax benefits you legally qualify for.',
  },
]

export const benefits = [
  {
    title: 'Virtual and convenient',
    description: 'Phone or video appointments. No office visit required.',
  },
  {
    title: 'Clear, judgment-free guidance',
    description: 'Every question is a good question. We explain, we do not lecture.',
  },
  {
    title: 'Secure document upload',
    description: 'An encrypted client portal keeps your information protected.',
  },
  {
    title: 'Individual and Schedule C support',
    description: 'Personal returns, side businesses, and gig work handled together.',
  },
  {
    title: 'Easy online scheduling',
    description: 'Pick a time that works for you in a couple of taps.',
  },
  {
    title: 'Clear status updates',
    description: 'You always know where your return stands and what comes next.',
  },
]
