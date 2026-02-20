export interface PersonalityType {
    title: string;
    description: string;
    strengths: string[];
    color: string;
}

export interface PersonalityData {
    [key: string]: PersonalityType;
}

export const personalityTypes: PersonalityData = {
    Analytical: {
        title: "The Analytical Dev",
        description: "You love clean logic and deep problem solving. You dive into the details and ensure everything is optimized.",
        strengths: ["Debugging", "Optimization", "Critical Thinking"],
        color: "bg-blue-500"
    },
    Architect: {
        title: "The System Architect",
        description: "You think big and design scalable systems. You see the whole picture and how components interact.",
        strengths: ["Architecture", "Planning", "Structure"],
        color: "bg-purple-500"
    },
    Collaborator: {
        title: "The Team Player",
        description: "You thrive in collaborative environments. You believe code is communication and success is shared.",
        strengths: ["Communication", "Mentorship", "Teamwork"],
        color: "bg-green-500"
    },
    Explorer: {
        title: "The Tech Explorer",
        description: "You love discovering new tools and trends. You are always learning and trying out the latest frameworks.",
        strengths: ["Innovation", "Experimentation", "Curiosity"],
        color: "bg-yellow-500"
    }
};
