export const education = {
  degree: "B.Sc. Software Engineering",
  institution: "Bayero University Kano",
  period: "Expected December 2026",
};

export type Certification = { title: string; issuer: string; kind: "Certificate" | "Program" | "Hackathon" };

export const certifications: Certification[] = [
  { title: "Meta Front-End Developer Professional Certificate", issuer: "Meta", kind: "Certificate" },
  { title: "3MTT Software Development Certificate", issuer: "3 Million Technical Talent (3MTT)", kind: "Certificate" },
  { title: "Meta AI Academy Nigeria Pitchathon", issuer: "Meta AI Academy Nigeria", kind: "Program" },
  { title: "Africa's Talking Telecommunications Hackathon", issuer: "Africa's Talking · Kano", kind: "Hackathon" },
];
