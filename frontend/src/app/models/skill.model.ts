export enum SkillType {
    OFFER = 'OFFER',
    REQUEST = 'REQUEST'
}

export interface Skill {
    id?: number;
    title: string;
    description: string;
    category: string;
    location?: string;
    type: SkillType;
    user?: any; // We'll refine this with a User interface later
    createdAt?: string;
}
