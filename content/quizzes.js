// One entry per quiz. subject: accounts | law | it | gst
// {id, subject, chapter, title, questions:[
//   {q, options:[..], answer:0, explain},   // multiple choice (answer = position, from 0)
//   {q, a, explain}                         // descriptive: tap to reveal
// ]}
window.QUIZZES = [];
