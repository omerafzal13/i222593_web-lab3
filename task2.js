
const MAX_CAPACITY = 100;
let attendees = [];
function addAttendee(name, email, ticketType) {
  if (!isFull()) {
    attendees.push({
      name: name,
      email: email,
      ticketType: ticketType
    });
  }
}


function isFull() {
  return attendees.length >= MAX_CAPACITY;
}


function listAttendees() {
  attendees.forEach((attendee, index) => {
    console.log(
      (index + 1) + ". " +
      attendee.name + " | " +
      attendee.email + " | " +
      attendee.ticketType
    );
  });
}


function countByTicketType(type) {
  let count = 0;

  for (let i = 0; i < attendees.length; i++) {
    if (attendees[i].ticketType === type) {
      count++;
    }
  }

  return count;
}


addAttendee("Alice", "alice@example.com", "General");
addAttendee("Bob", "bob@example.com", "VIP");
addAttendee("Charlie", "charlie@example.com", "General");

listAttendees();
console.log("General tickets:", countByTicketType("General"));
console.log("VIP tickets:", countByTicketType("VIP"));