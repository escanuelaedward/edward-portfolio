import type { PublicIdentity } from '../lib/identity-types';

export const publicIdentity:PublicIdentity={
  name:'Edward Escanuela',role:'Cybersecurity Student',institution:'University of North Georgia',program:'B.S. Cybersecurity',academicStatus:'In Progress',expectedGraduation:'May 2027',region:'Georgia, USA',
  introduction:[
    'I am a cybersecurity student at the University of North Georgia, building practical experience through controlled labs, source-backed projects, and structured technical coursework.',
    'My work here reflects what I have actually studied, built, and documented while I work toward a career in cybersecurity or information technology.'
  ],
  careerDirection:['Cybersecurity','Information Technology'],
  contacts:[
    {type:'email',label:'Email',value:'escanuelaedward@gmail.com',href:'mailto:escanuelaedward@gmail.com',external:false,status:'available'},
    {type:'linkedin',label:'LinkedIn',value:'linkedin.com/in/edwardescanuela',href:'https://www.linkedin.com/in/edwardescanuela',external:true,status:'available'},
    {type:'github',label:'GitHub',value:'github.com/escanuelaedward',href:'https://github.com/escanuelaedward',external:true,status:'available'},
    {type:'resume',label:'Resume',value:'Sanitized public PDF',href:'/resume/edward-escanuela-resume.pdf',external:true,status:'available'},
  ]
};
