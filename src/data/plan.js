// Everything from the "Pre-KDU Preparation Plan" document lives in this file.
// Edit the text here to update the schedule; no screen needs to change.
// Keep each day's number stable: saved ticks and notes are linked to it.

export const OVERVIEW = {
  period: '3 December – 22 December 2026',
  objective:
    'Build a strong foundation in the technologies and engineering practices required for the Kickdrum programme while completing a practical Hotel Booking Engine project.',
  commitment:
    'Approximately 5 hours in the morning (9:00 AM–2:00 PM) plus up to 2 flexible hours later in the day.',
  stack: 'React.js + Vite | Java 21 + Spring Boot | PostgreSQL | Spring Data JPA / Hibernate | Maven',
  focus: 'Learn the concepts, implement them in a real project, practise independently and revise consistently.',
}

export const TIME_BLOCKS = [
  ['9:00–10:30 AM', 'Kickdrum course', 'Learn new concepts and complete assigned lessons.'],
  ['10:30–10:45 AM', 'Break', 'Rest.'],
  ['10:45 AM–12:00 PM', 'Course practice', 'Practise the concepts through small coding exercises.'],
  ['12:00–12:15 PM', 'Break', 'Rest.'],
  ['12:15–2:00 PM', 'Hotel Booking Engine', 'Implement the concepts learned in the project.'],
  ['45 minutes later in the day', 'Project continuation', 'Continue implementation, integration or testing.'],
  ['30 minutes', "Disha's Engineering Edge: Debugging Lab", 'Read errors, trace execution and practise root-cause analysis.'],
  ['30 minutes', 'Evening revision', "Recall and revise the day's concepts without relying entirely on notes."],
  ['15 minutes', 'Learning diary', 'Record learning, implementation, blockers and next steps.'],
]

export const PHASES = [
  {
    id: 1,
    label: 'Phase 1',
    name: 'Foundation and Project Setup',
    start: '2026-12-03',
    end: '2026-12-06',
    objective:
      'Understand the project requirements, design the database and establish the frontend-backend-database connection.',
    deliverables: [
      'Working frontend and backend setup.',
      'PostgreSQL database connection.',
      'Initial database schema and ER diagram.',
      'Two hotels configured in the database.',
      'Hotel listing displayed using backend data.',
      'Phase 1 learning notes.',
    ],
    achievement: { title: 'Foundation Builder', rule: 'Phase 1 completed' },
  },
  {
    id: 2,
    label: 'Phase 2',
    name: 'Search, Availability and Pricing',
    start: '2026-12-07',
    end: '2026-12-12',
    objective:
      'Implement the core hotel search functionality and accurate room availability and pricing calculations.',
    deliverables: [
      'Functional hotel search form.',
      'Backend search and validation APIs.',
      'Room availability calculated across all nights.',
      'Correct multi-night and multi-room pricing.',
      'Search results with loading, error and empty states.',
      'Basic test coverage for availability and pricing.',
    ],
    achievement: { title: 'Search & Pricing Engineer', rule: 'Phase 2 completed' },
  },
  {
    id: 3,
    label: 'Phase 3',
    name: 'Promotions and Discount Logic',
    start: '2026-12-13',
    end: '2026-12-14',
    objective: 'Implement database-driven promotional rules and ensure consistent pricing.',
    deliverables: [
      'Long Weekend promotion.',
      'Short Weekend promotion.',
      'Consistent promotional pricing.',
      'Tests for valid and invalid promotion scenarios.',
      'Documented discount-stacking decision.',
    ],
    achievement: { title: 'Logic Master', rule: 'Phase 3 completed' },
  },
  {
    id: 4,
    label: 'Phase 4',
    name: 'Booking and Reliability',
    start: '2026-12-15',
    end: '2026-12-19',
    objective:
      'Complete the booking workflow while ensuring availability and pricing remain correct when bookings are submitted.',
    deliverables: [
      'Complete booking flow.',
      'Guest details and booking summary.',
      'Backend price recalculation.',
      'Availability recheck before booking.',
      'Unique booking reference and confirmation.',
      'Transaction-safe inventory updates.',
      'Tests for duplicate and concurrent booking scenarios.',
    ],
    achievement: { title: 'Booking Systems Engineer', rule: 'Phase 4 completed' },
  },
  {
    id: 5,
    label: 'Final Phase',
    name: 'Testing, Documentation and Review',
    start: '2026-12-20',
    end: '2026-12-22',
    objective: null, // The plan gives no separate goal line for the Final Phase.
    deliverables: [
      'Complete Hotel Booking Engine source code.',
      'Database schema and seed data.',
      'Test cases and execution instructions.',
      'README with local setup and run instructions.',
      'Phase-wise learning and implementation notes.',
      'Final project demonstration.',
    ],
    achievement: { title: 'Pre-KDU Ready', rule: 'Final review completed' },
  },
]

// [day, date, course learning, project implementation, engineering edge]
const ROWS = [
  [1, '2026-12-03',
    'DBMS fundamentals, relational databases, tables, data types, primary and foreign keys, basic SQL.',
    'Understand requirements, identify entities, design the database schema and prepare the ER diagram.',
    'Practise CREATE, INSERT and SELECT queries.'],
  [2, '2026-12-04',
    'Java basics, variables, classes, objects, constructors, methods, encapsulation and OOP.',
    'Set up Java 21, Maven and Spring Boot; create the backend project structure.',
    'Write a small Hotel class and practise constructors and methods.'],
  [3, '2026-12-05',
    'HTTP, REST APIs, controllers, services, repositories and ORM/JPA concepts.',
    'Connect Spring Boot to PostgreSQL; create initial entities and a hotel retrieval API; insert two hotels and their configurations.',
    'Test APIs using Postman and understand request-response flow.'],
  [4, '2026-12-06',
    'React fundamentals: components, JSX, props, state, effects and API calls.',
    'Set up React with Vite; fetch hotels from the backend and display hotel names and logos; complete Phase 1 documentation.',
    'Explain the complete React → Spring Boot → PostgreSQL flow independently.'],
  [5, '2026-12-07',
    'React forms, controlled inputs, state management and component structure.',
    'Build the hotel search form with check-in, check-out, rooms and guest fields.',
    'Practise React state updates and form validation.'],
  [6, '2026-12-08',
    'Spring Boot request handling, DTOs and Bean Validation.',
    'Build the search API and validate incoming search requests on the backend.',
    'Practise validation errors and HTTP status codes.'],
  [7, '2026-12-09',
    'SQL filtering, joins and database relationships.',
    'Implement the availability data model and retrieve room inventory for selected dates.',
    'Write SQL JOIN and filtering queries independently.'],
  [8, '2026-12-10',
    'JPA queries, service-layer logic and business rules.',
    "Implement room availability checks across every night of a guest's stay.",
    'Debug date-boundary and availability issues.'],
  [9, '2026-12-11',
    'Java collections, streams and calculation logic.',
    'Implement nightly pricing, multi-room pricing and total price calculation.',
    'Practise Java collections and small calculation problems.'],
  [10, '2026-12-12',
    'API integration, error handling and testing.',
    'Integrate search results with React; display available rooms, prices, loading states and empty states.',
    'Test multi-night and multi-room searches, including unavailable dates.'],
  [11, '2026-12-13',
    'Java conditional logic, service-layer design and database-driven configuration.',
    'Implement Long Weekend and Short Weekend promotional rules.',
    'Practise writing and testing conditional business logic.'],
  [12, '2026-12-14',
    'Testing, exception handling and code organisation.',
    'Integrate promotions into the pricing flow and test applicable and non-applicable dates.',
    'Debug discount calculation edge cases and document stacking decisions.'],
  [13, '2026-12-15',
    'React forms, DTOs and backend validation.',
    'Build the booking summary and guest details form with name and email validation.',
    'Practise form validation and API request handling.'],
  [14, '2026-12-16',
    'Spring services, transactions and business logic.',
    'Implement the booking service; recalculate the price on the backend and recheck availability.',
    'Understand why backend validation is necessary.'],
  [15, '2026-12-17',
    'Database transactions, locking and consistency.',
    'Implement safe inventory updates to prevent overbooking and negative availability.',
    'Study transaction failures and concurrent booking scenarios.'],
  [16, '2026-12-18',
    'Exception handling, unique identifiers and API responses.',
    'Generate unique booking references, handle duplicate requests and build confirmation responses.',
    'Practise exception handling and failure analysis.'],
  [17, '2026-12-19',
    'Integration testing and debugging.',
    'Complete end-to-end booking integration and test booking success, invalid requests and unavailable inventory.',
    'Test concurrent last-room bookings and duplicate submissions.'],
  // Final Phase: the plan lists a Focus and an Expected Outcome only.
  [18, '2026-12-20', null, 'Full application testing and bug fixing', null,
    'Fix integration issues and test the complete guest journey.'],
  [19, '2026-12-21', null, 'Documentation, code review and Git cleanup', null,
    'Complete README, setup instructions, project notes and test instructions.'],
  [20, '2026-12-22', null, 'Final review, demonstration and technical revision', null,
    'Prepare the project walkthrough and revise architecture, database, APIs, Java and React concepts.'],
]

export const DAYS = ROWS.map(([day, date, course, project, edge, outcome]) => ({
  day,
  date,
  phaseId: PHASES.find((p) => date >= p.start && date <= p.end).id,
  course,
  project,
  edge,
  outcome: outcome ?? null,
}))

// Task kinds, their XP, and their column order in the tracker sheet.
export const TRACKS = [
  { key: 'course', label: 'Course Learning', short: 'Course', xp: 10 },
  { key: 'project', label: 'Project Implementation', short: 'Project', xp: 20 },
  { key: 'edge', label: "Disha's Engineering Edge", short: 'Eng. Edge', xp: 15 },
  { key: 'revision', label: 'Evening Revision', short: 'Revision', xp: 10 },
  { key: 'diary', label: 'Learning Diary', short: 'Diary', xp: 5 },
]
export const DAY_BONUS_XP = 10

// Evening revision and the diary are daily activities in the time distribution table.
export const ROUTINE_TEXT = {
  revision: "Recall and revise the day's concepts without relying entirely on notes.",
  diary: 'Record learning, implementation, blockers and next steps.',
}
