export const LEARNING_PROGRESS_EVENT='omitalienska:read';
export function readLearningProgress(){
 try {return JSON.parse(localStorage.getItem('oi:lessons'))||{completed:[],quizResults:{}}}
 catch{return {completed:[],quizResults:{}}}
}
export const continueLearningWith=p=>p.lastVisited?{href:p.lastVisited}:null;
export function save(p){
 try{localStorage.setItem('oi:lessons',JSON.stringify(p))}catch{}
 window.dispatchEvent(new CustomEvent(LEARNING_PROGRESS_EVENT,{detail:p}));
}
