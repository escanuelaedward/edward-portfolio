export type ContactType='email'|'linkedin'|'github'|'resume';
export interface ContactMethod{type:ContactType;label:string;value:string;href:string|null;external:boolean;status:'available'|'pending'}
export interface PublicIdentity{name:string;role:string;institution:string;program:string;academicStatus:string;expectedGraduation:string;region:string;introduction:readonly string[];careerDirection:readonly string[];contacts:readonly ContactMethod[]}
