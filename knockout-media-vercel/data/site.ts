export type PortfolioProject = { id:string; title:string; category:string[]; type:string; platform:string; description:string; metric?:string; poster:string; video:string; aspect:'vertical'|'horizontal' };
export const clientNames = ['Levels Fight League','Wrestling Camp Tbilisi, Georgia','20+ combat-sports projects','Professional fighters & coaches','Andreas Binder — edited footage','Melvin van Suijdam — edited footage','Yousri Belgaroui — edited footage'];
const baseProjects: Omit<PortfolioProject,'id'>[] = [
  { title:'Levels Fight League', category:['Promotions','Short Form'], type:'Event Content', platform:'Instagram / TikTok', description:'Fast, cinematic event edits built around walkouts, atmosphere and impact.', metric:'Replace with campaign result', poster:'/images/project-1.svg', video:'/media/preview-1.mp4', aspect:'vertical' },
  { title:'Wrestling Camp Tbilisi', category:['Wrestling','Gyms','Short Form'], type:'Camp Campaign', platform:'Instagram', description:'Training, travel and athlete stories packaged into a clear booking campaign.', poster:'/images/project-2.svg', video:'/media/preview-2.mp4', aspect:'vertical' },
  { title:'Fighter Breakdown', category:['Fighters','Short Form'], type:'Technical Edit', platform:'Reels / Shorts', description:'Technique explained with pace, clarity and visual structure.', poster:'/images/project-3.svg', video:'/media/preview-3.mp4', aspect:'vertical' },
  { title:'Training Session', category:['Gyms','Short Form'], type:'Gym Reel', platform:'Instagram', description:'A normal session turned into content that makes the room feel alive.', poster:'/images/project-4.svg', video:'/media/preview-4.mp4', aspect:'vertical' },
  { title:'Fight Week', category:['Promotions','Fighters'], type:'Promotional Content', platform:'Multi-platform', description:'Narrative-led content designed to build anticipation before fight night.', poster:'/images/project-5.svg', video:'/media/preview-5.mp4', aspect:'horizontal' },
  { title:'YouTube Episode', category:['YouTube','Fighters'], type:'Long-Form Edit', platform:'YouTube', description:'A polished episode that keeps the story moving without losing authenticity.', poster:'/images/project-6.svg', video:'/media/preview-6.mp4', aspect:'horizontal' }
];
export const portfolioProjects: PortfolioProject[] = Array.from({length:20},(_,i)=>({ ...baseProjects[i%baseProjects.length], id:`project-${i+1}`, title: i<6?baseProjects[i].title:`${baseProjects[i%6].title} ${Math.floor(i/6)+1}` }));
export const testimonials = [
  { name:'Replace with client name', role:'Gym Owner', company:'Replace with gym', quote:'Knockout Media understood the sport immediately. The content felt authentic to our audience and saved us hours every week.', placeholder:true },
  { name:'Replace with client name', role:'Coach', company:'Replace with academy', quote:'Instead of simply asking for footage, Nicolò gave us a clear plan for what to film and turned it into content we were proud to post.', placeholder:true }
];
export const faqs = [
  ['Do we need professional filming equipment?','No. Modern phones can produce excellent footage. We provide practical instructions so your team knows what to record and how to record it.'],
  ['Do you film the content for us?','The core service is strategy, remote filming direction and post-production. On-location filming may be available as a separate service depending on location.'],
  ['Which martial arts do you work with?','MMA, boxing, wrestling, BJJ, Muay Thai, kickboxing, judo and other combat-sports disciplines.'],
  ['Can you post the content for us?','Posting support can be included depending on the selected package and required platforms.'],
  ['What happens before we begin?','We book a call, understand your gym and build a clear plan before asking you to film anything.'],
  ['What if our needs are different from the package?','Contact Knockout Media through WhatsApp. A tailored scope can be created around the gym’s goals and available footage.'],
  ['How quickly can we start?','Replace this answer with your current onboarding availability and realistic first-delivery timeline.']
] as const;
