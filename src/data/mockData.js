export const MOCK_STUDENTS = {
    "12345678": {
      password: "pass123",
      name: "Ameni Kohila",
      email: "amani4637@gmail.com ",
      niveau: "Mastére",
      specialite: "MASTERE PROFESSIONNEL EN INNOVATION ET GESTION DE PROJETS (IGP)",
    },
    "87654321": {
      password: "pass456",
      name: "Folen Folteni",
      email: "folen.felteni@isims.tn",
      niveau: "Ingénierie",
      specialite: "GL",
    },
  };
  
  export const MOCK_APPLICATIONS = [
    {
      id: "STG-2024-001",
      entreprise: "STAC",
      poste: "Développeur Web Full Stack",
      dateDebut: "2024-07-01",
      dateFin: "2024-09-30",
      status: "valide",
      commentaire: "Dossier complet, profil correspondant. Bonne chance!",
      dateDepot: "2024-05-10",
    },
    {
      id: "STG-2024-002",
      entreprise: "Sotetel",
      poste: "Développeur Mobile",
      dateDebut: "2024-08-01",
      dateFin: "2024-10-31",
      status: "en_cours",
      commentaire: "",
      dateDepot: "2024-05-15",
    },
  ];
  

  
  export const EMPTY_FORM = {
    entreprise: "",
    secteur: "",
    adresse: "",
    encadreur: "",
    emailEnc: "",
    poste: "",
    type: "pfe",
    dateDebut: "",
    dateFin: "",
    motivation: "",
    competences: [],
    cv: null,
    lettre: null,
    convention: null,
  };

  export const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "admin123",
  };
  
  export const INITIAL_STUDENTS = [
    { id: "12345678", name: "Ameni Kohila", email: "amani4637@gmail.com ", niveau: "Mastére", specialite: "INNOVATION ET GESTION DE PROJETS (IGP)", status: "actif" },
    { id: "87654321", name: "Folen Feleni", email: "folen.feltani@isims.tn", niveau: "Master 1", specialite: "Multimédia", status: "actif" },
    { id: "11223344", name: "Ali ben ali", email: "ali.benali@isims.tn", niveau: "Licence 2", specialite: "Réseaux", status: "actif" },
    
  ];
  
  export const INITIAL_PROFESSORS = [
    { id: "PR001", name: "Prof. Ameni Kohila", email: "a.kohila@isims.tn", departement: "Informatique", grade: "Maître de conférences", specialite: "Intelligence Artificielle" },
    { id: "PR002", name: "Prof. Leila Azouz", email: "l.azouz@isims.tn", departement: "Multimédia", grade: "Professeur", specialite: "Traitement d'images" },
    { id: "PR003", name: "Prof. Nabil Smida", email: "n.smida@isims.tn", departement: "Réseaux", grade: "Assistant", specialite: "Sécurité Réseau" },
    { id: "PR004", name: "Prof. Olfa Jebali", email: "o.jebali@isims.tn", departement: "Informatique", grade: "Maître assistant", specialite: "Bases de données" },
  ];
  
  export const INITIAL_DEMANDS = [
    { id: "STG-2024-001", studentId: "12345678", studentName: "Ahmed Ben Salem", entreprise: "Telnet Holding", poste: "Développeur Web Full Stack", dateDebut: "2024-07-01", dateFin: "2024-09-30", type: "PFE", status: "valide", commentaire: "Dossier complet, profil correspondant. Bonne chance!", dateDepot: "2024-05-10", encadreur: "Prof. Karim Hamrouni" },
    { id: "STG-2024-002", studentId: "87654321", studentName: "Fatma Trabelsi", entreprise: "Sotetel", poste: "Développeur Mobile", dateDebut: "2024-08-01", dateFin: "2024-10-31", type: "Perfectionnement", status: "en_cours", commentaire: "", dateDepot: "2024-05-15", encadreur: "" },
    { id: "STG-2024-003", studentId: "11223344", studentName: "Youssef Mansouri", entreprise: "Orange Tunisie", poste: "Administrateur Réseau", dateDebut: "2024-06-15", dateFin: "2024-08-15", type: "Initiation", status: "soumis", commentaire: "", dateDepot: "2024-05-20", encadreur: "" },
    { id: "STG-2024-004", studentId: "99001122", studentName: "Sami Bouazizi", entreprise: "Vermeg", poste: "Développeur Java", dateDebut: "2024-07-10", dateFin: "2024-10-10", type: "PFE", status: "refuse", commentaire: "Dossier incomplet — Convention de stage manquante.", dateDepot: "2024-05-18", encadreur: "Prof. Olfa Jebali" },
  ];
  
  export const NIVEAUX = ["Licence 1", "Licence 2", "Licence 3", "Master 1", "Master 2"];
  export const SPECIALITES = ["Génie Logiciel", "Multimédia", "Réseaux", "Systèmes Embarqués", "Sécurité Informatique"];
  export const DEPARTEMENTS = ["Informatique", "Multimédia", "Réseaux", "Mathématiques"];
  export const GRADES = ["Assistant", "Maître assistant", "Maître de conférences", "Professeur"];
  export const STAGE_TYPES = ["PFE", "Perfectionnement", "Initiation"];