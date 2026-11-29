export const templates=['classic','modern','minimal','executive','editorial'];
export const limits={title:80,name:100,role:100,email:120,phone:50,location:100,website:150,summary:1500,skills:1500,experience:5000,education:3000,projects:4000};
export const emptyResume={title:'Untitled resume',name:'',role:'',email:'',phone:'',location:'',website:'',summary:'',skills:'',experience:'',education:'',projects:'',template:'classic'};
export function sanitize(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Invalid resume');
 const result={};
 for(const [key,max] of Object.entries(limits)){const v=input[key]??emptyResume[key];if(typeof v!=='string'||v.length>max)throw Error('Invalid '+key);result[key]=v.trim()}
 result.title=result.title||'Untitled resume';
 result.template=input.template??'classic';if(!templates.includes(result.template))throw Error('Invalid template');
 return result;
}
const stop=new Set('a an and are as at be by can for from has have in is it of on or our that the their this to we will with you your work working job role skills experience required requirements preferred years ability strong using must including about company team'.split(' '));
export function words(s){return [...new Set((String(s).toLowerCase().match(/[a-z0-9][a-z0-9+#.-]*/g)||[]).map(w=>w.replace(/[.-]+$/,'')).filter(w=>w.length>1&&!stop.has(w)))]}
export function matchKeywords(resume,job){const target=words(job).slice(0,100),actual=new Set(words([resume.role,resume.summary,resume.skills,resume.experience,resume.education,resume.projects].join(' ')));const matched=target.filter(w=>actual.has(w));return {matched,missing:target.filter(w=>!actual.has(w)),score:target.length?Math.round(matched.length/target.length*100):null}}
export function summaryDraft(r){const role=r.role.trim(),skills=r.skills.split(/[,\n;]/).map(s=>s.trim()).filter(Boolean).slice(0,6);if(!role&&!skills.length)return '';return [role?role+' candidate.':'',skills.length?'Skills include '+skills.join(', ')+'.':''].filter(Boolean).join(' ')}
