export const siteConfig={tools:[
 ['verbdrillen','Verbdrillen','Verb & tempus','Öva på att böja italienska verb.'],
 ['tabellpussel','Tabellpusslet','Former','Fyll i böjningstabeller med de former som saknas.'],
 ['ordkort','Ordkort','Ord','Växla mellan italienska och svenska.'],
 ['konstruktioner','Konstruktionsdrillen','Uttryck','Välj rätt konstruktion i meningen.'],
 ['ordfoljd','Meningsbygget','Satser','Ordna orden till en italiensk mening.'],
 ['skrivdrillen','Skrivdrillen','Skrift','Skriv själv och jämför med svaret.'],
 ['kunskapsprov','Kunskapsprov','Test','Testa vad du har lärt dig.'],
 ['grammatik','Grammatikfrågor','Repetition','Träna på en regel i taget.']
].map(([id,title,tag,description])=>({id,title,tag,description,href:'/ovningar/'+id}))}
