/* All site content lives here. Edit text, add projects and certificates in this file only. */
window.DATA = {
ui: {
 en: {
  projects:"Projects", certs:"Certifications", back:"Back to projects", all:"All", data:"Data", ai:"AI & ML", iot:"IoT", web:"Web",
  heroSub:"Data and AI engineer. I started with databases, moved to machine learning, and now build AI agents.",
  tlTitle:"Over twenty years of learning, in order", github:"GitHub", linkedin:"LinkedIn",
  projTitle:"Projects", projIntro:"Coursework and capstones from Udacity and Collège Ahuntsic. Each page explains the problem, the method and the skills behind it.",
  context:"Context", approach:"Approach", learned:"Skills and technologies", code:"Source code", repoBtn:"View on GitHub",
  soon:"Write-up in progress", repoN:"repositories", open:"Open preview", missing:"Certificate file not added yet. Place it at", close:"Close",
  noPrev:"Original document available on request",
  certTitle:"Certifications and education", certIntro:"Select a certificate to see the original.",
  prof:"Professional certifications", acad:"Academic education", foot:"Built with HTML and Tailwind CSS. Hosted on GitHub Pages.", pdf:"PDF"
 },
 fr: {
  projects:"Projets", certs:"Certifications", back:"Retour aux projets", all:"Tous", data:"Données", ai:"IA et ML", iot:"IoT", web:"Web",
  heroSub:"Ingénieur données et IA. J’ai commencé par les bases de données, je suis passé à l’apprentissage automatique, et je construis maintenant des agents IA.",
  tlTitle:"Plus de vingt ans d’apprentissage, dans l’ordre", github:"GitHub", linkedin:"LinkedIn",
  projTitle:"Projets", projIntro:"Travaux de cours et projets finaux réalisés chez Udacity et au Collège Ahuntsic. Chaque page explique le problème, la méthode et les compétences en jeu.",
  context:"Contexte", approach:"Démarche", learned:"Compétences et technologies", code:"Code source", repoBtn:"Voir sur GitHub",
  soon:"Présentation en préparation", repoN:"dépôts", open:"Ouvrir l’aperçu", missing:"Fichier du certificat non ajouté. Placez-le dans", close:"Fermer",
  noPrev:"Document original disponible sur demande",
  certTitle:"Certifications et formation", certIntro:"Sélectionnez un certificat pour voir l’original.",
  prof:"Certifications professionnelles", acad:"Formation universitaire", foot:"Réalisé avec HTML et Tailwind CSS. Hébergé sur GitHub Pages.", pdf:"PDF"
 }
},
/* Certificates. f = file inside assets/certs/ (.jpg, .png or .pdf). Omit f for documents with no preview. */
cert: {
 prof: [
  {g:{en:"Microsoft",fr:"Microsoft"}, items:[
   {n:"Microsoft Certified: SQL AI Developer Associate", y:2026, f:"microsoft-sql-ai-developer.jpg"},
   {n:"Microsoft Certified: Azure AI Apps and Agents Developer Associate", y:2026, f:"microsoft-azure-ai-apps-agents.jpg"},
   {n:"Microsoft Certified: Fabric Data Engineer Associate", y:2025, f:"microsoft-fabric-data-engineer.jpg"},
   {n:"Microsoft Certified: Azure AI Fundamentals", y:2024, f:"microsoft-azure-ai-fundamentals.jpg"}]},
  {g:{en:"Data analytics",fr:"Analytique de données"}, items:[
   {n:"IBM Data Analyst Professional Certificate", y:2024, f:"ibm-data-analyst.jpg"},
   {n:"NPower Canada Data Analyst Jr.", y:2024, f:"npower-data-analyst.jpg"}]},
  {g:{en:"Udacity nanodegrees",fr:"Nanodiplômes Udacity"}, items:[
   {n:"Data Engineering with AWS Nanodegree", y:2024, f:"udacity-data-engineering-aws.jpg"},
   {n:"Machine Learning Engineer Nanodegree", y:2020, f:"udacity-machine-learning-engineer.jpg"},
   {n:"AI Programming with Python Nanodegree", y:2018, f:"udacity-ai-programming-python.jpg"},
   {n:"Deep Learning Nanodegree", y:2018, f:"udacity-deep-learning.jpg"}]},
  {g:{en:"Oracle and Sun",fr:"Oracle et Sun"}, items:[
   {n:"Introduction to Oracle 9i: SQL (09ISQL)", y:2004, f:"oracle-09isql.jpg"},
   {n:"Oracle 9i DBA Fundamentals I (O9IDBAI)", y:2004, f:"oracle-o9idbai.jpg"},
   {n:"Oracle 9i DBA Fundamentals II (O9IDBAII)", y:2004, f:"oracle-o9idbaii.jpg"},
   {n:"Oracle Database Performance Tuning (O9IPT)", y:2004, f:"oracle-o9ipt.jpg"},
   {n:"Sun Certified System Administration for Solaris 8", y:2004, f:"sun-solaris8.jpg"}]}
 ],
 acad: [
  {n:{en:"AEC in Internet of Things and Artificial Intelligence",fr:"AEC en Internet des objets et intelligence artificielle"}, y:2026, o:"Collège Ahuntsic, Montréal, Québec", logo:"ahuntsic-logo"},
  {n:{en:"Bachelor’s degree in Economics",fr:"Baccalauréat en économie"}, y:2000, o:"Kazan National Research Technical University, Kazan, Russia", logo:"university-logo",
   wes:{en:"Bachelor’s degree",fr:"Baccalauréat"}, mifi:{en:"Bachelor’s degree",fr:"Baccalauréat"}},
  {n:{en:"Engineer in Computer Engineering",fr:"Ingénieur en génie informatique"}, y:1999, o:"Kazan National Research Technical University, Kazan, Russia", logo:"university-logo",
   wes:{en:"Master’s degree",fr:"Maîtrise"}, mifi:{en:"Bachelor’s degree",fr:"Baccalauréat"}},
  {n:{en:"Bachelor’s degree in Computer Engineering",fr:"Baccalauréat en génie informatique"}, y:1997, o:"Kazan National Research Technical University, Kazan, Russia", logo:"university-logo",
   wes:{en:"Bachelor’s degree",fr:"Baccalauréat"}, mifi:{en:"Bachelor’s degree",fr:"Baccalauréat"}}
 ]
}};
