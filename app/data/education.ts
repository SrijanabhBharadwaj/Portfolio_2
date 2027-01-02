// data/education.ts
// Academic background shown in the portfolio

export type EducationItem = {
  readonly id: string;
  readonly institution: string;
  readonly period: string;
  readonly credential: string;
  readonly location: string;
};

export const education: readonly EducationItem[] = [
  {
    id: "astu",
    institution: "Assam Science and Technology University (ASTU)",
    period: "Aug 2024 – May 2028 (Expected)",
    credential: "B.Tech in CSE (AI & ML)",
    location: "Guwahati, Assam, India",
  },
  {
    id: "assam-rifles",
    institution: "Assam Rifles Public School",
    period: "2023",
    credential: "Higher Secondary Certificate, Science Stream (Class XII)",
    location: "Assam, India",
  },
  {
    id: "assam-fine-arts",
    institution: "Assam Fine Arts Society",
    period: "2019",
    credential: "Diploma in Fine Arts",
    location: "Assam, India",
  },
  {
    id: "bhatkhande",
    institution: "Bhatkhande Music Institute",
    period: "2018",
    credential: "Visharad I in Hindustani Classical Music",
    location: "India",
  },
];
