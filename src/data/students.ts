import { Student } from '../types';

export const defaultStudents: Student[] = [
  { id: "INSTRUCTOR", name: "Garcia M, Victor", gradeBasis: "Graded", units: "4.00", plan: "Faculty / Course Coordinator", level: "Instructor" },
  { 
    id: "7998227", 
    name: "Alejandre, Barbara", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-J-03-02",
      chap: "13",
      topic: "Endocrine",
      desc: "Describe mechanisms of action of water-soluble vs lipid-soluble hormones."
    },
    exam2: {
      id: "AP-19-N-02-01",
      chap: "16",
      topic: "Lymphatic",
      desc: "Summarize anatomy and lymphoid roles of lymph nodes, spleen, red bone marrow, and thymus."
    },
    exam3: {
      id: "AP-19-P-02-01",
      chap: "17",
      topic: "Digestive",
      desc: "Contrast the basic histological layers of the canal: mucosa, submucosa, muscularis, and serosa."
    },
    exam4: {
      id: "AP-19-R-05-01",
      chap: "21",
      topic: "Urinary",
      desc: "Contrast structure and local microvascular loops of cortical vs juxtamedullary nephrons."
    },
    exam5: {
      id: "AP-19-T-01-02",
      chap: "22",
      topic: "Reproduction",
      desc: "Describe stages of spermatogenesis, meiosis, blood-testis barrier, and Sertoli/Leydig cell signals."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/556e25d4-23e2-414c-9451-d97038868a02",
      exam2: "https://notebook.google.com/notebook/00c1a100-37d8-44cd-8ccb-db2454096a71",
      exam3: "https://notebook.google.com/notebook/1ec8bdb9-66b2-462a-be0f-c3364ed105d8",
      exam4: "https://notebook.google.com/notebook/99d66b51-b1b8-4311-9e7a-9e6096aa75da"
    }
  },
  { 
    id: "8086296", 
    name: "Arzola Garza, Maria", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-J-05-02",
      chap: "13",
      topic: "Endocrine",
      desc: "List pituitary hormones (anterior/posterior) and summarize their target organs and physiological impact."
    },
    exam2: {
      id: "AP-19-N-03-01",
      chap: "16",
      topic: "Lymphatic",
      desc: "Compare and contrast innate (nonspecific) defenses with adaptive (specific) adaptive immunity."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/58f78b2f-cd1a-4651-802a-525afa4020f8",
      exam2: "https://notebook.google.com/notebook/9ebfef18-2f63-473c-8faa-8d093c7ee692"
    }
  },
  { id: "1065979", name: "Banks, Quiandria", gradeBasis: "Graded", units: "4.00", plan: "Associate Degree - Associate of Science (AS)", level: "Freshman" },
  { 
    id: "7893493", 
    name: "Bell, Charlie", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/ce9bb629-90bf-48e7-bf9d-545e57420ae6",
      exam2: "https://notebook.google.com/notebook/79da7f69-ffa8-4710-b624-87c17f90717e",
      exam3: "https://notebook.google.com/notebook/108b394f-ae66-4175-9b15-a2a014a0c8b7?authuser=1",
      exam4: "https://notebook.google.com/notebook/5b3d83fd-bdef-46c9-a8a6-b64f45e6d3a9?authuser=1",
      exam5: "https://notebook.google.com/notebook/b42e7747-e3ad-48a8-a6b9-f284e6d65100"
    }
  },
  { 
    id: "8082474", 
    name: "Clark, Tiya", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-K-03-01",
      chap: "14",
      topic: "Blood",
      desc: "Describe structure, function, and development (erythropoiesis) of mature red blood cells."
    },
    exam2: {
      id: "AP-19-N-09-02",
      chap: "16",
      topic: "Immunity",
      desc: "Contrast structures, classes (IgG, IgM, IgA, IgE, IgD) and neutralization mechanisms of antibodies."
    },
    exam3: {
      id: "AP-19-P-11-01",
      chap: "17",
      topic: "Digestive",
      desc: "Explain neural (myenteric) and hormonal (gastrin, CCK, secretin) phases of gastric and duodenal control."
    },
    exam5: {
      id: "AP-19-T-03-01",
      chap: "23",
      topic: "Development",
      desc: "Define gastrulation timeline and structural formation of primitive streak, node, and blastopore."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/c39b2e9f-76b4-4c46-a328-3ef1987cb3c9",
      exam2: "https://notebook.google.com/notebook/bc7b3f19-eabe-42ef-a10e-ac9028780fb9",
      exam3: "https://notebook.google.com/notebook/e7e3dd35-2e24-4016-9f23-1267c3ef89ae",
      exam5: "https://notebook.google.com/notebook/460a5c52-f472-4c69-957a-be7a342502ad"
    }
  },
  { id: "0609900", name: "Cooper, Kendra", gradeBasis: "Graded", units: "4.00", plan: "Associate Degree - Associate of Science (AS)", level: "Freshman" },
  { 
    id: "8149636", 
    name: "Dacus, Lynli", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-J-01-01",
      chap: "13",
      topic: "Endocrine",
      desc: "Describe the general functions of the endocrine system and relate it to communication speed."
    },
    exam2: {
      id: "AP-19-N-01-01",
      chap: "16",
      topic: "Lymphatic",
      desc: "Describe the structural outline, drainage, and volume-clearing role of the lymphatic system."
    },
    exam3: {
      id: "AP-19-P-01-01",
      chap: "17",
      topic: "Digestive",
      desc: "List organs of the gastrointestinal tract and define ingestion, propulsion, mechanical digestion."
    },
    exam4: {
      id: "AP-19-R-01-01",
      chap: "21",
      topic: "Urinary",
      desc: "Identify the organs of the urinary system and outline their primary blood-filtering roles."
    },
    exam5: {
      id: "AP-19-T-01-01",
      chap: "22",
      topic: "Reproduction",
      desc: "Describe anatomical relationships of testes, epididymis, vas deferens, and accessory semen glands."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/632a7938-db20-4217-a082-11d9cf7bff0e",
      exam2: "https://notebook.google.com/notebook/ac30b921-cec4-4e6f-b08c-c69ef039cfa6",
      exam3: "https://notebook.google.com/notebook/132fd5cc-3362-4594-b852-d9f319e1815e",
      exam4: "https://notebook.google.com/notebook/55d5a9c1-a687-4529-a8c0-ba4396985f76",
      exam5: "https://notebook.google.com/notebook/f1a4a5d0-1380-4ca1-aa49-c17a8d6d2832"
    }
  },
  { id: "7377841", name: "Boykin, Kalynn", gradeBasis: "Graded", units: "4.00", plan: "Associate Degree - Associate of Science (AS)", level: "Freshman" },
  { 
    id: "7320979", 
    name: "Eguia, Chris", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam2: {
      id: "AP-19-O-07-02",
      chap: "19",
      topic: "Respiratory",
      desc: "Explain physical pressure differentials and muscle activations for quiet vs forced inspiration."
    },
    exam3: {
      id: "AP-19-Q-06-01",
      chap: "18",
      topic: "Metabolism",
      desc: "Contrast systemic hormone distributions during absorptive (insulin) vs post-absorptive (glucagon) states."
    },
    exam4: {
      id: "AP-19-S-03-01",
      chap: "20",
      topic: "Fluid/Acid-Base",
      desc: "Describe cellular impacts and hormonal control of hypernatremia, hyponatremia, and hyperkalemia."
    },
    exam5: {
      id: "AP-19-T-05-02",
      chap: "23",
      topic: "Development",
      desc: "Describe embryogenesis of chorion, amnion, allantois, yolk sac, and functional syncytiotrophoblast roles."
    },
    notebookLinks: {
      exam2: "https://notebook.google.com/notebook/c8705172-f09b-4cd9-9429-03969e76597b",
      exam3: "https://notebook.google.com/notebook/37f0412d-63e8-4bff-8aa8-203beacd0c9e",
      exam4: "https://notebook.google.com/notebook/34dd6969-6dc4-4943-b409-f05d48e07eb1",
      exam5: "https://notebook.google.com/notebook/59fee02d-d9ef-4526-a3c2-afc72ccd9e37"
    }
  },
  { 
    id: "7735358", 
    name: "Escamilla, Desteny", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-J-01-01",
      chap: "13",
      topic: "Endocrine",
      desc: "Describe the general functions of the endocrine system and relate it to communication speed."
    },
    exam2: {
      id: "AP-19-O-10-01",
      chap: "19",
      topic: "Respiratory",
      desc: "Describe carbaminohemoglobin and bicarbonate buffer mechanisms transporting CO2 in plasma."
    },
    exam3: {
      id: "AP-19-Q-07-01",
      chap: "18",
      topic: "Metabolism",
      desc: "Describe hypothalamic set-points, shivering, vasodilation, and core thermal feedback."
    },
    exam4: {
      id: "AP-19-S-04-02",
      chap: "20",
      topic: "Fluid/Acid-Base",
      desc: "Describe molecular behavior of bicarbonate, phosphate, and protein buffer systems."
    },
    exam5: {
      id: "AP-19-T-08-01",
      chap: "23",
      topic: "Development",
      desc: "Describe hormonal shifts (estrogen/progesterone ratio, oxytocin, prostaglandins) initiating three stages of labor."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/93f3d840-015f-43a0-b874-903f109e95d8",
      exam2: "https://notebook.google.com/notebook/45cb6425-2192-4761-9707-1b846e0386d4",
      exam3: "https://notebook.google.com/notebook/1789c188-eb88-4385-b978-a97081a8c86b",
      exam4: "https://notebook.google.com/notebook/12056c8b-5c97-4a3c-877c-eaadae907c28",
      exam5: "https://notebook.google.com/notebook/dcac908a-f23b-4abf-b3ef-fc43a07cd281"
    }
  },
  { 
    id: "7768690", 
    name: "Flores, Jaqueline", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-M-01-01",
      chap: "15",
      topic: "Cardio: Vessels",
      desc: "Contrast histological layers and functions of elastic/muscular arteries, arterioles, and venules."
    },
    exam2: {
      id: "AP-19-O-11-01",
      chap: "19",
      topic: "Respiratory",
      desc: "Examine central/peripheral chemoreceptor controls regulating rate & depth of alveolar ventilation."
    },
    exam3: {
      id: "AP-19-Q-09-01",
      chap: "18",
      topic: "Metabolism",
      desc: "Summarize nutritional requirements, classifications, and systemic functions of essential vitamins & minerals."
    },
    exam4: {
      id: "AP-19-S-04-03",
      chap: "20",
      topic: "Fluid/Acid-Base",
      desc: "Contrast speed and efficiency of respiratory compensation vs renal excretion of acid load."
    },
    exam5: {
      id: "AP-19-T-11-01",
      chap: "24",
      topic: "Genetics",
      desc: "Define homozygous, heterozygous, genotype, phenotype, allele variation, dominant and recessive genes."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/c40e8de9-b74f-498c-9b47-cf17af89ac55",
      exam2: "https://notebook.google.com/notebook/87684efa-7c33-4d56-98e6-d65e9d4c02a7",
      exam3: "https://notebook.google.com/notebook/650852aa-b080-4e33-ae65-e8ff68e5dc3f",
      exam4: "https://notebook.google.com/notebook/e65b02ed-c3e6-44d1-bb5a-ea50f3b91e1c",
      exam5: "https://notebook.google.com/notebook/a49ed9d1-1622-485c-ad5f-109c1d2ce437"
    }
  },
  { 
    id: "7859714", 
    name: "Flores Torres, William", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-M-03-01",
      chap: "15",
      topic: "Cardio: Vessels",
      desc: "Explain fluid mechanics of blood flow, blood pressure gradient, and peripheral vascular resistance."
    },
    exam2: {
      id: "AP-19-N-01-01",
      chap: "16",
      topic: "Lymphatic",
      desc: "Describe the structural outline, drainage, and volume-clearing role of the lymphatic system."
    },
    exam3: {
      id: "AP-19-P-01-01",
      chap: "17",
      topic: "Digestive",
      desc: "List organs of the gastrointestinal tract and define ingestion, propulsion, mechanical digestion."
    },
    exam4: {
      id: "AP-19-S-05-01",
      chap: "20",
      topic: "Fluid/Acid-Base",
      desc: "Diagnose arterial blood gas values to identify respiratory acidosis/alkalosis with metabolic compensation."
    },
    exam5: {
      id: "AP-19-T-11-02",
      chap: "24",
      topic: "Genetics",
      desc: "Solve cross combinations of autosomes, sex-linked traits, incomplete dominance, and codominance via Punnett grids."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/eed4ceb6-759f-4c69-ba2f-84714681db1c",
      exam2: "https://notebook.google.com/notebook/a713e465-42f3-45e7-a18a-40765351a66a",
      exam3: "https://notebook.google.com/notebook/9590c5d0-b2e8-4a5f-a907-11b7da66ca25",
      exam4: "https://notebook.google.com/notebook/85ef5f5d-d96e-4309-bed7-8a9807a1ec4a",
      exam5: "https://notebook.google.com/notebook/3ec6959d-d0bd-41d4-ab0b-ecf156c65e84"
    }
  },
  { 
    id: "7881034", 
    name: "Grant, Kmirrah", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam2: {
      id: "AP-19-N-02-01",
      chap: "16",
      topic: "Lymphatic",
      desc: "Summarize anatomy and lymphoid roles of lymph nodes, spleen, red bone marrow, and thymus."
    },
    exam3: {
      id: "AP-19-P-02-01",
      chap: "17",
      topic: "Digestive",
      desc: "Contrast the basic histological layers of the canal: mucosa, submucosa, muscularis, and serosa."
    },
    exam4: {
      id: "AP-19-R-01-01",
      chap: "21",
      topic: "Urinary",
      desc: "Identify the organs of the urinary system and outline their primary blood-filtering roles."
    },
    exam5: {
      id: "AP-19-T-01-01",
      chap: "22",
      topic: "Reproduction",
      desc: "Describe anatomical relationships of testes, epididymis, vas deferens, and accessory semen glands."
    },
    notebookLinks: {
      exam2: "https://notebook.google.com/notebook/0aa6a93a-b4b7-460e-b3ed-5ef869c738ca",
      exam3: "https://notebook.google.com/notebook/2d6e8f5b-d889-4760-9a2e-384437456f3d",
      exam4: "https://notebook.google.com/notebook/0ee91433-ec56-47d5-8950-3c0906bf447a",
      exam5: "https://notebook.google.com/notebook/558690a1-3429-4ea3-930a-95d11820cfc9"
    }
  },
  { 
    id: "7216988", 
    name: "Harrison, Desmon", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-J-01-01",
      chap: "13",
      topic: "Endocrine",
      desc: "Describe the general functions of the endocrine system and relate it to communication speed."
    },
    exam2: {
      id: "AP-19-N-03-01",
      chap: "16",
      topic: "Lymphatic",
      desc: "Compare and contrast innate (nonspecific) defenses with adaptive (specific) adaptive immunity."
    },
    exam3: {
      id: "AP-19-P-06-01",
      chap: "17",
      topic: "Digestive",
      desc: "Describe anatomy, gastric pits, cells (parietal, chief, G-cells) and chemical actions of stomach juices."
    },
    exam4: {
      id: "AP-19-R-05-01",
      chap: "21",
      topic: "Urinary",
      desc: "Contrast structure and local microvascular loops of cortical vs juxtamedullary nephrons."
    },
    exam5: {
      id: "AP-19-T-01-02",
      chap: "22",
      topic: "Reproduction",
      desc: "Describe stages of spermatogenesis, meiosis, blood-testis barrier, and Sertoli/Leydig cell signals."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/aed4d449-3309-40d0-9a42-41bed2680c06",
      exam2: "https://notebook.google.com/notebook/d7346e2b-00f4-41e2-b804-55d1eed64d07",
      exam3: "https://notebook.google.com/notebook/0b400357-1b94-4a89-a1b0-5704e8386811",
      exam4: "https://notebook.google.com/notebook/b7c3aa5d-7e09-41c6-88bf-30ea303336ab",
      exam5: "https://notebook.google.com/notebook/d66824bf-7059-49a9-a869-3eecf0366fe3"
    },
    extraCredit: {
      title: "Urinary System: Diuresis Stimulants & Fluid Balance",
      url: "https://notebook.google.com/notebook/439078f8-a093-428b-9ef6-f08cd7fb16a4/artifact/14cabce9-1979-4566-aef8-11d628d39632?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_",
      topic: "Urinary & Fluid Balance — Diuresis Stimulants & Fluid Balance",
      examId: "exam4",
      kind: "notebook"
    }
  },
  { 
    id: "8076059", 
    name: "Henegariu, Sarah", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/f0728237-7785-4f8b-9cc1-4c7490e2a0f2",
      exam2: "https://notebook.google.com/notebook/f61f476e-50ae-4ba7-88a0-6d0d588959fc",
      exam3: "https://notebook.google.com/notebook/f0d6337d-8730-4dc7-b69d-75279e228858",
      exam4: "https://notebook.google.com/notebook/abb95f7d-895b-4297-bc86-b4d4711f7c4b",
      exam5: "https://notebook.google.com/notebook/b9c0cbe4-e3c0-4919-9bd9-5bc069981465"
    },
    gameLinks: {
      exam4: {
        title: "Tonicity Challenge: Clinical Fluid Management",
        url: "https://osmosis-rx-iv-fluid-tonicity-game.ai.studio/"
      }
    },
    extraCredit: {
      title: "Tonicity Challenge: Clinical Fluid Management",
      url: "https://osmosis-rx-iv-fluid-tonicity-game.ai.studio/",
      topic: "Fluid/Acid-Base — Osmosis Rx, IV Fluid Tonicity & Clinical Fluid Management",
      examId: "exam4"
    }
  },
  { 
    id: "7363842", 
    name: "Ledesma, Debora", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-J-05-02",
      chap: "13",
      topic: "Endocrine",
      desc: "List pituitary hormones (anterior/posterior) and summarize their target organs and physiological impact."
    },
    exam2: {
      id: "AP-19-N-08-01",
      chap: "16",
      topic: "Immunity",
      desc: "Describe cell-mediated activation pathways involving MHC-I/II proteins, Helper & Cytotoxic T cells."
    },
    exam3: {
      id: "AP-19-P-09-01",
      chap: "17",
      topic: "Digestive",
      desc: "Trace chemical breakdown and standard symport/facilitated absorption of carbohydrates and proteins."
    },
    exam4: {
      id: "AP-19-R-07-01",
      chap: "21",
      topic: "Urinary",
      desc: "Analyze structural layers of the filtration membrane and local pressures establishing net GFR."
    },
    exam5: {
      id: "AP-19-T-02-02",
      chap: "22",
      topic: "Reproduction",
      desc: "Trace follicle development, steps of oogenesis, and contrast meiosis halts in oocytes vs spermatids."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/a27e856b-8195-4430-8273-34820328b2f7",
      exam2: "https://notebook.google.com/notebook/135702db-b081-47a1-9819-2b83b0c8203d",
      exam3: "https://notebook.google.com/notebook/feb4241f-b326-4554-80ae-8a9cf8d52587",
      exam4: "https://notebook.google.com/notebook/25dcd47c-ddb5-4a75-aad1-7404bf56cdc5",
      exam5: "https://notebook.google.com/notebook/acc9b7d4-f7e1-4bcd-ab28-db74c2a55248"
    }
  },
  { 
    id: "0690788", 
    name: "Lerma, Stephanie", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-J-08-01",
      chap: "13",
      topic: "Endocrine",
      desc: "Describe location, histology, zones, and physiological functions of cortical/medullary adrenal hormones."
    },
    exam2: {
      id: "AP-19-N-09-02",
      chap: "16",
      topic: "Immunity",
      desc: "Contrast structures, classes (IgG, IgM, IgA, IgE, IgD) and neutralization mechanisms of antibodies."
    },
    exam3: {
      id: "AP-19-P-11-01",
      chap: "17",
      topic: "Digestive",
      desc: "Explain neural (myenteric) and hormonal (gastrin, CCK, secretin) phases of gastric and duodenal control."
    },
    exam4: {
      id: "AP-19-R-08-01",
      chap: "21",
      topic: "Urinary",
      desc: "Describe active transport and osmolarity changes in PCT, thin/thick limbs of Loop of Henle, and DCT."
    },
    exam5: {
      id: "AP-19-T-02-03",
      chap: "22",
      topic: "Reproduction",
      desc: "Correlate ovarian cycle changes (follicular, luteal) with uterine cycle (menstrual, secretory) under LH/FSH."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/c999ebfa-bc9c-420e-852d-dfde51380367",
      exam2: "https://notebook.google.com/notebook/9d877068-5ab1-41bc-a753-d8d15f631031",
      exam3: "https://notebook.google.com/notebook/ff36846d-afaa-42c5-bfcc-3c66bd3c3b27",
      exam4: "https://notebook.google.com/notebook/d8ae9ef6-bc6f-462f-96f1-04be0a71f933",
      exam5: "https://notebook.google.com/notebook/9257fd9e-d0f6-48e1-8929-91b4e3366888"
    }
  },
  { 
    id: "7830128", 
    name: "Lopez, Jesus", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/7061d188-0d78-49be-89e4-037461603994",
      exam2: "https://notebook.google.com/notebook/ec5980e4-e947-409e-95c6-d023b9908d78",
      exam3: "https://notebook.google.com/notebook/db5e36bb-1628-4d85-bf6c-db2fd8775085",
      exam5: "https://notebook.google.com/notebook/fc604dc6-06b7-4c63-bbfc-dee672b05ede"
    },
    gameLinks: {
      exam3: {
        title: "Proportion Lab",
        url: "https://proportionlab-a-p-nutrition-metabolism.ai.studio/"
      }
    },
    extraCredit: {
      title: "Proportion Lab",
      url: "https://proportionlab-a-p-nutrition-metabolism.ai.studio/",
      topic: "Metabolism & Nutrition — Proportion Lab A&P Nutrition & Metabolism Simulation",
      examId: "exam3"
    }
  },
  { 
    id: "8084556", 
    name: "Mcgruder, Chelsea", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-K-03-01",
      chap: "14",
      topic: "Blood",
      desc: "Describe structure, function, and development (erythropoiesis) of mature red blood cells."
    },
    exam2: {
      id: "AP-19-O-05-01",
      chap: "19",
      topic: "Respiratory",
      desc: "Examine microscopic anatomy, cellular compositions, and properties of the respiratory membrane."
    },
    exam3: {
      id: "AP-19-Q-02-01",
      chap: "18",
      topic: "Metabolism",
      desc: "Detail net yields, cellular locations, and mechanisms of Glycolysis, Citric Acid Cycle, and ETC."
    },
    exam4: {
      id: "AP-19-R-12-01",
      chap: "21",
      topic: "Urinary",
      desc: "Detail mechanical steps and autonomic pathways of the micturition reflex."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/3953916c-8f1f-4bfa-a140-4afbeb9e0b36",
      exam2: "https://notebook.google.com/notebook/5d0d1c2f-4ed6-44a2-a4c9-d9d143387f36",
      exam3: "https://notebook.google.com/notebook/701c2335-36ae-4a80-8dac-d7426931e69f",
      exam4: "https://notebook.google.com/notebook/b4b841b3-95a6-4261-afb7-463044515de1"
    },
    gameLinks: {
      exam1: {
        title: "Rhythm Rescue: Code Crimson",
        url: "https://heart-rhythm-rangers.lovable.app/"
      },
      exam2: {
        title: "Alveoli & Roses: Respiratory Membrane Quest",
        url: "https://alveoli-and-roses.lovable.app/"
      },
      exam3: {
        title: "Metabolism Mystery Quest",
        url: "https://metabolism-mystery-quest.lovable.app/"
      },
      exam4: {
        title: "Bladder Reflex Bloom Quest",
        url: "https://bladder-reflex-bloom-quest.lovable.app/"
      }
    },
    extraCredit: {
      title: "Rhythm Rescue: Code Crimson",
      url: "https://heart-rhythm-rangers.lovable.app/",
      topic: "Cardio: Heart — Cardiac Conduction & Emergency Rhythm Rescue",
      examId: "exam1"
    }
  },
  { id: "7946077", name: "Nguyen, Hoang", gradeBasis: "Graded", units: "4.00", plan: "Associate Degree - Associate of Science (AS)", level: "Freshman" },
  { 
    id: "7857719", 
    name: "Orosco, Jose", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-K-07-01",
      chap: "14",
      topic: "Blood",
      desc: "Predict which blood types are compatible and what happens when the incorrect ABO or Rh blood type is transfused."
    },
    exam2: {
      id: "AP-19-O-07-02",
      chap: "19",
      topic: "Respiratory",
      desc: "Explain physical pressure differentials and muscle activations for quiet vs forced inspiration."
    },
    exam3: {
      id: "AP-19-Q-06-01",
      chap: "18",
      topic: "Metabolism",
      desc: "Contrast systemic hormone distributions during absorptive (insulin) vs post-absorptive (glucagon) states."
    },
    exam4: {
      id: "AP-19-S-02-01",
      chap: "20",
      topic: "Fluid/Acid-Base",
      desc: "Summarize thirst triggers (hypothalamic osmoreceptors, blood pressure drop) and systemic ADH output."
    },
    exam5: {
      id: "AP-19-T-04-01",
      chap: "23",
      topic: "Development",
      desc: "Detail fertilization steps: acrosomal reaction, plasma fusion, fast and slow blocks to polyspermy."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/5d0c22fa-3985-4a8c-8e7c-ac74656ddfab",
      exam2: "https://notebook.google.com/notebook/018357de-acdd-4f99-94e4-62504bb5803f",
      exam3: "https://notebook.google.com/notebook/77107667-6acc-4279-b101-bf3abc6ad3e3",
      exam4: "https://notebook.google.com/notebook/85a7167e-3834-4db5-a1a1-0f242782d743",
      exam5: "https://notebook.google.com/notebook/90cb5d81-f140-4888-9759-d85a562c81c9"
    },
    gameLinks: {
      exam5: {
        title: "Repro Rally",
        url: "https://view.genially.com/6aaea05538f46e380972d6d9"
      }
    }
  },
  { 
    id: "7599201", 
    name: "Randle, Jada", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-L-03-02",
      chap: "15",
      topic: "Cardio: Heart",
      desc: "Trace systemic, pulmonary, and coronary pathways of blood flow through specific chambers & valves."
    },
    exam2: {
      id: "AP-19-O-10-01",
      chap: "19",
      topic: "Respiratory",
      desc: "Describe carbaminohemoglobin and bicarbonate buffer mechanisms transporting CO2 in plasma."
    },
    exam3: {
      id: "AP-19-Q-07-01",
      chap: "18",
      topic: "Metabolism",
      desc: "Describe hypothalamic set-points, shivering, vasodilation, and core thermal feedback."
    },
    exam4: {
      id: "AP-19-S-03-01",
      chap: "20",
      topic: "Fluid/Acid-Base",
      desc: "Describe cellular impacts and hormonal control of hypernatremia, hyponatremia, and hyperkalemia."
    },
    exam5: {
      id: "AP-19-T-05-02",
      chap: "23",
      topic: "Development",
      desc: "Describe embryogenesis of chorion, amnion, allantois, yolk sac, and functional syncytiotrophoblast roles."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/6f962c26-26a8-46df-9eb6-8a686321de71",
      exam2: "https://notebook.google.com/notebook/c412d07e-d67a-4629-9841-53a9a55bb2a3",
      exam3: "https://notebook.google.com/notebook/0bb65e8c-e320-421e-a4a0-688b0a4d013a",
      exam4: "https://notebook.google.com/notebook/266ccfdb-a9e8-48e0-a7d9-8bc5b10cb94d",
      exam5: "https://notebook.google.com/notebook/db13def2-9a53-4d54-8b09-f3941e9bd275"
    }
  },
  { 
    id: "7780873", 
    name: "Regalado, Keila", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-L-05-01",
      chap: "15",
      topic: "Cardio: Heart",
      desc: "Identify components of the intrinsic cardiac conduction system and relate them to pacemaking."
    },
    exam2: {
      id: "AP-19-O-11-01",
      chap: "19",
      topic: "Respiratory",
      desc: "Examine central/peripheral chemoreceptor controls regulating rate & depth of alveolar ventilation."
    },
    exam3: {
      id: "AP-19-Q-09-01",
      chap: "18",
      topic: "Metabolism",
      desc: "Summarize nutritional requirements, classifications, and systemic functions of essential vitamins & minerals."
    },
    exam4: {
      id: "AP-19-S-04-02",
      chap: "20",
      topic: "Fluid/Acid-Base",
      desc: "Describe molecular behavior of bicarbonate, phosphate, and protein buffer systems."
    },
    exam5: {
      id: "AP-19-T-08-01",
      chap: "23",
      topic: "Development",
      desc: "Describe hormonal shifts (estrogen/progesterone ratio, oxytocin, prostaglandins) initiating three stages of labor."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/9df95331-507a-4314-a0c3-a3c7ba62eeca",
      exam2: "https://notebook.google.com/notebook/ad80631f-7314-4927-aeef-400bcf429847",
      exam3: "https://notebook.google.com/notebook/d13817f2-e907-4b63-8a94-b07ff0667075",
      exam4: "https://notebook.google.com/notebook/5a7c1ab2-1cc7-4f62-a66e-6e5542751cf4",
      exam5: "https://notebook.google.com/notebook/3bb6a370-b77f-4771-a28e-e6706bfae3b2"
    }
  },
  { 
    id: "7889050", 
    name: "Sallam, Noor", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-J-01-01",
      chap: "13",
      topic: "Endocrine",
      desc: "Describe the general functions of the endocrine system and relate it to communication speed."
    },
    exam2: {
      id: "AP-19-N-01-01",
      chap: "16",
      topic: "Lymphatic",
      desc: "Describe the structural outline, drainage, and volume-clearing role of the lymphatic system."
    },
    exam3: {
      id: "AP-19-P-01-01",
      chap: "17",
      topic: "Digestive",
      desc: "List organs of the gastrointestinal tract and define ingestion, propulsion, mechanical digestion."
    },
    exam4: {
      id: "AP-19-S-04-03",
      chap: "20",
      topic: "Fluid/Acid-Base",
      desc: "Contrast speed and efficiency of respiratory compensation vs renal excretion of acid load."
    },
    exam5: {
      id: "AP-19-T-11-01",
      chap: "24",
      topic: "Genetics",
      desc: "Define homozygous, heterozygous, genotype, phenotype, allele variation, dominant and recessive genes."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/31d97b16-fb41-48af-91e4-102423fda3d3",
      exam2: "https://notebook.google.com/notebook/957e458b-fde2-4b50-bc2c-f3e0901b12d0?authuser=1",
      exam3: "https://notebook.google.com/notebook/aabcc280-056f-47ac-b1db-c7c9a0d59458?authuser=1",
      exam4: "https://notebook.google.com/notebook/b4b841b3-95a6-4261-afb7-463044515de1",
      exam5: "https://notebook.google.com/notebook/a8490ddd-f1bb-4415-b524-bfcc91bf9fd6?authuser=1"
    }
  },
  { id: "7917578", name: "Seda Sepulveda, Isaias", gradeBasis: "Graded", units: "4.00", plan: "Associate Degree - Associate of Science (AS)", level: "Freshman" },
  { 
    id: "0968016", 
    name: "Turner, Erica", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    exam1: {
      id: "AP-19-M-03-01",
      chap: "15",
      topic: "Cardio: Vessels",
      desc: "Explain fluid mechanics of blood flow, blood pressure gradient, and peripheral vascular resistance."
    },
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/30c695e5-067a-46c9-8692-871a1e9ae9d7"
    }
  },
  { 
    id: "7772381", 
    name: "Vang, Chee", 
    gradeBasis: "Graded", 
    units: "4.00", 
    plan: "Associate Degree - Associate of Science (AS)", 
    level: "Freshman",
    notebookLinks: {
      exam1: "https://notebook.google.com/notebook/7d22f965-4c4e-4e43-a7bc-2bc0bdbb0edd",
      exam2: "https://notebook.google.com/notebook/88ea617b-da55-41e2-867f-6e79adc7b0fe",
      exam3: "https://notebook.google.com/notebook/95548b2f-1949-4a04-bd43-8388b4196925",
      exam4: "https://notebook.google.com/notebook/e62ba352-bfc5-4b82-a600-bd1a9141ce35",
      exam5: "https://notebook.google.com/notebook/539fd813-8504-456c-bdaa-2d3ce4055310"
    }
  },
  { id: "7991244", name: "Wilson, Erin", gradeBasis: "Graded", units: "4.00", plan: "Associate Degree - Associate of Science (AS)", level: "Freshman" }
];
