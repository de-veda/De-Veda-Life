/**
 * Shown in this order. Photos marked `sample` are the ones from the reviews, not these people, and are labelled so on the site.
 * Put each real photo in public/story, change the name here ("/story/ravi.jpg") and delete its `sample: true`.
 * Use colour photos: the site shows them in black and white, and in colour when they reach the middle. The "Sample photos" line goes once none are left.
 */
export const team: { name: string; role: string; line: string; photo: string; sample?: true }[] = [
  { name: "Dalbir Nehra", role: "Director", line: "Guides where we are going.", photo: "/reviews/2b.jpg", sample: true },
  { name: "Geeta Nehra", role: "Director", line: "Keeps us true to our roots.", photo: "/reviews/1.jpg", sample: true },
  { name: "Dev Nehra", role: "Chairman", line: "Takes the long view.", photo: "/reviews/2b.jpg", sample: true },
  { name: "Ravi Singh Dhankhar", role: "CEO and Marketing Head", line: "Runs it daily and spreads the word.", photo: "/story/ravi.jpg" },
  { name: "Chirag", role: "CTO", line: "Builds everything digital.", photo: "/story/chirag.jpg" },
];
