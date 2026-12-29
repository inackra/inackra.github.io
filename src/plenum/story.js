// Search and routing data for the case. The narrative lives in PlenumStory.jsx and PlenumMethod.jsx.
export const taskIds=['method'];
const tasks={
 ru:[{id:'method',label:'Как измерено',title:'Как измерено и где границы',summary:'Каждая цифра кейса Plenum: на чём получена, как считалась и чего она не доказывает.'}],
 en:[{id:'method',label:'How it was measured',title:'How it was measured, and the limits',summary:'Every number in the Plenum case: what it was measured on, how it was counted and what it does not prove.'}]
};
export const getPlenumTasks=lang=>tasks[lang==='en'?'en':'ru'];
// Pages of the previous version of the case. Their addresses now lead to the new one.
export const retiredTasks=['canvas','relations','trust','runtime','imports','evaluation'];
