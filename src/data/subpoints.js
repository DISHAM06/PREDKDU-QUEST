// Sub-points shown under each task: the plan's own lines split into tickable pieces.
// Ticks are saved by position, so add new points at the end of a list.
export const SUBPOINTS = {
  1: {
    course: ['DBMS fundamentals', 'Relational databases', 'Tables', 'Data types', 'Primary and foreign keys', 'Basic SQL'],
    project: ['Understand requirements', 'Identify entities', 'Design the database schema', 'Prepare the ER diagram'],
    edge: ['Practise CREATE queries', 'Practise INSERT queries', 'Practise SELECT queries'],
  },
  2: {
    course: ['Java basics', 'Variables', 'Classes', 'Objects', 'Constructors', 'Methods', 'Encapsulation', 'OOP'],
    project: ['Set up Java 21', 'Set up Maven', 'Set up Spring Boot', 'Create the backend project structure'],
    edge: ['Write a small Hotel class', 'Practise constructors', 'Practise methods'],
  },
  3: {
    course: ['HTTP', 'REST APIs', 'Controllers', 'Services', 'Repositories', 'ORM/JPA concepts'],
    project: ['Connect Spring Boot to PostgreSQL', 'Create initial entities', 'Create a hotel retrieval API', 'Insert two hotels and their configurations'],
    edge: ['Test APIs using Postman', 'Understand request-response flow'],
  },
  4: {
    course: ['Components', 'JSX', 'Props', 'State', 'Effects', 'API calls'],
    project: ['Set up React with Vite', 'Fetch hotels from the backend', 'Display hotel names and logos', 'Complete Phase 1 documentation'],
  },
  5: {
    course: ['React forms', 'Controlled inputs', 'State management', 'Component structure'],
    project: ['Build the hotel search form', 'Check-in and check-out fields', 'Rooms and guest fields'],
    edge: ['Practise React state updates', 'Practise form validation'],
  },
  6: {
    course: ['Spring Boot request handling', 'DTOs', 'Bean Validation'],
    project: ['Build the search API', 'Validate incoming search requests on the backend'],
    edge: ['Practise validation errors', 'Practise HTTP status codes'],
  },
  7: {
    course: ['SQL filtering', 'Joins', 'Database relationships'],
    project: ['Implement the availability data model', 'Retrieve room inventory for selected dates'],
    edge: ['Write SQL JOIN queries independently', 'Write filtering queries independently'],
  },
  8: {
    course: ['JPA queries', 'Service-layer logic', 'Business rules'],
    edge: ['Debug date-boundary issues', 'Debug availability issues'],
  },
  9: {
    course: ['Java collections', 'Streams', 'Calculation logic'],
    project: ['Implement nightly pricing', 'Implement multi-room pricing', 'Implement total price calculation'],
    edge: ['Practise Java collections', 'Practise small calculation problems'],
  },
  10: {
    course: ['API integration', 'Error handling', 'Testing'],
    project: ['Integrate search results with React', 'Display available rooms and prices', 'Loading states', 'Empty states'],
    edge: ['Test multi-night searches', 'Test multi-room searches', 'Test unavailable dates'],
  },
  11: {
    course: ['Java conditional logic', 'Service-layer design', 'Database-driven configuration'],
    project: ['Long Weekend promotional rule', 'Short Weekend promotional rule'],
    edge: ['Practise writing conditional business logic', 'Practise testing conditional business logic'],
  },
  12: {
    course: ['Testing', 'Exception handling', 'Code organisation'],
    project: ['Integrate promotions into the pricing flow', 'Test applicable dates', 'Test non-applicable dates'],
    edge: ['Debug discount calculation edge cases', 'Document stacking decisions'],
  },
  13: {
    course: ['React forms', 'DTOs', 'Backend validation'],
    project: ['Build the booking summary', 'Build the guest details form', 'Name and email validation'],
    edge: ['Practise form validation', 'Practise API request handling'],
  },
  14: {
    course: ['Spring services', 'Transactions', 'Business logic'],
    project: ['Implement the booking service', 'Recalculate the price on the backend', 'Recheck availability'],
  },
  15: {
    course: ['Database transactions', 'Locking', 'Consistency'],
    project: ['Implement safe inventory updates', 'Prevent overbooking', 'Prevent negative availability'],
    edge: ['Study transaction failures', 'Study concurrent booking scenarios'],
  },
  16: {
    course: ['Exception handling', 'Unique identifiers', 'API responses'],
    project: ['Generate unique booking references', 'Handle duplicate requests', 'Build confirmation responses'],
    edge: ['Practise exception handling', 'Practise failure analysis'],
  },
  17: {
    course: ['Integration testing', 'Debugging'],
    project: ['Complete end-to-end booking integration', 'Test booking success', 'Test invalid requests', 'Test unavailable inventory'],
    edge: ['Test concurrent last-room bookings', 'Test duplicate submissions'],
  },
  18: {
    project: ['Full application testing', 'Bug fixing', 'Fix integration issues', 'Test the complete guest journey'],
  },
  19: {
    project: ['Documentation', 'Code review', 'Git cleanup', 'README and setup instructions', 'Project notes', 'Test instructions'],
  },
  20: {
    project: ['Prepare the project walkthrough', 'Demonstration', 'Revise architecture and database', 'Revise APIs', 'Revise Java and React concepts'],
  },
}
