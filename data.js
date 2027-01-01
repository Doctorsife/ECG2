window.ECG_DATA = {
 "knowledge": {
  "fund.paper.scale": {
   "id": "fund.paper.scale",
   "topic": "ECG fundamentals",
   "subtopic": "Paper and calibration",
   "body": "The ECG is recorded on paper ruled at 1 mm intervals in both directions. Horizontally each millimetre is 40 ms (0.04 s); vertically each millimetre is 0.1 mV. Every fifth line is heavier, so one large box is 200 ms (0.20 s) wide and 0.5 mV tall. Every interval measurement and every amplitude criterion in the rest of the subject rests on this scale, so confirm the calibration marker before measuring anything.",
   "criteria": [
    {
     "name": "Small box, horizontal",
     "value": "40 ms (0.04 s)"
    },
    {
     "name": "Small box, vertical",
     "value": "0.1 mV (1 mm)"
    },
    {
     "name": "Large box, horizontal",
     "value": "200 ms (0.20 s)"
    },
    {
     "name": "Large box, vertical",
     "value": "0.5 mV (5 mm)"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 6,
     "printed_page": 1,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.intervals.pr",
    "fund.intervals.qt",
    "fund.qrs.duration"
   ],
   "conflict": null
  },
  "fund.sequence.excitation": {
   "id": "fund.sequence.excitation",
   "topic": "Cardiac electrophysiology",
   "subtopic": "Excitation and recovery sequence",
   "body": "Only part of the cardiac activation sequence is visible on the surface ECG. Sinus node discharge, conduction through the AV node, and conduction through the His bundle and bundle branches are all electrocardiographically silent. Right atrial activation writes the first half of the P wave and left atrial activation the second half, though normally these overlap into a single deflection; ventricular activation writes the QRS. Recovery divides into the absolute refractory period (ST segment), the supernormal period (peak of the T wave) and the relative refractory period (T wave). Refractory periods shorten as rate rises and lengthen as it falls, so their exact duration varies with heart rate and with the health of the conduction system.",
   "criteria": [
    {
     "name": "Silent on surface ECG",
     "value": "sinus node discharge, AV nodal conduction, His and bundle branches"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 6,
     "printed_page": 1,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 7,
     "printed_page": 2,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.supernormal"
   ],
   "conflict": null
  },
  "fund.supernormal": {
   "id": "fund.supernormal",
   "topic": "Cardiac electrophysiology",
   "subtopic": "Supernormal conduction",
   "body": "Abedin calls the term supernormal conduction one of medicine's great misnomers. The phenomenon is almost always seen where conduction is severely impaired, so conduction is subnormal rather than supernormal. It is a function of timing: impulses landing on the peak of the T wave conduct, while impulses arriving earlier or later do not. It is therefore characterised by conduction that is better than expected, and better earlier than later.",
   "criteria": [
    {
     "name": "Timing window",
     "value": "impulse falling on the peak of the T wave"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 6,
     "printed_page": 1,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 7,
     "printed_page": 2,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "fund.qrs.amplitude": {
   "id": "fund.qrs.amplitude",
   "topic": "QRS complex and morphology",
   "subtopic": "QRS amplitude",
   "body": "Normal QRS amplitude covers a wide range, but Abedin gives explicit upper limits above which amplitude is abnormally high. These are lead-specific, so apply the limit for the lead being measured rather than a single global figure.",
   "criteria": [
    {
     "name": "Abnormally high in aVL",
     "value": "> 1.1 mV (11 mm)"
    },
    {
     "name": "Abnormally high in aVF",
     "value": "> 2.0 mV (20 mm)"
    },
    {
     "name": "Abnormally high, precordial leads",
     "value": "> 3.0 mV (30 mm)"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 7,
     "printed_page": 2,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "chamber.lvh"
   ],
   "conflict": null
  },
  "fund.qrs.nomenclature": {
   "id": "fund.qrs.nomenclature",
   "topic": "QRS complex and morphology",
   "subtopic": "Waveform naming",
   "body": "QRS deflections are named by convention and by order, not by shape. A first deflection that is negative is a Q wave. The first positive deflection, whether or not a Q wave precedes it, is the R wave; later positive deflections are R prime. A negative deflection following an R wave is an S wave, and a further negative deflection after the first S wave is S prime. Case marks relative size: a small deflection takes a lower case letter, a large one upper case. A completely negative complex, or one in which no positive deflection rises more than 1 mm above baseline, is a QS complex. Amplitudes are measured from the baseline to the peak or trough of the written waveform.",
   "criteria": [
    {
     "name": "QS complex",
     "value": "entirely negative, or no positive deflection > 1 mm above baseline"
    },
    {
     "name": "Normal Q wave duration",
     "value": "does not exceed 30 ms (0.03 s) in any lead"
    },
    {
     "name": "Leads where small narrow Q waves are expected",
     "value": "I, III, aVL, aVF, V5, V6"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 7,
     "printed_page": 2,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 8,
     "printed_page": 3,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.q.waves"
   ],
   "conflict": null
  },
  "fund.qrs.duration": {
   "id": "fund.qrs.duration",
   "topic": "QRS complex and morphology",
   "subtopic": "QRS duration",
   "body": "Normal QRS duration is 50 to 100 ms. A QRS of 120 ms or more means intraventricular conduction delay is present, and sends the reader to the bundle branch and fascicular block criteria rather than to any conclusion about the ventricles themselves.",
   "criteria": [
    {
     "name": "Normal QRS duration",
     "value": "50-100 ms (0.05-0.10 s)"
    },
    {
     "name": "Intraventricular conduction delay",
     "value": ">= 120 ms (0.12 s)"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 7,
     "printed_page": 2,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 9,
     "printed_page": 4,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.nsivcd"
   ],
   "conflict": null
  },
  "fund.t.wave": {
   "id": "fund.t.wave",
   "topic": "T-wave abnormalities",
   "subtopic": "The normal T wave",
   "body": "The T wave represents ventricular repolarisation. A normal T wave is asymmetrical: the proximal limb rises gently and the distal limb descends more steeply back to baseline. Normal T waves are therefore neither sharply pointed, or tented, nor symmetrical, and either feature should prompt a look for ischaemia or an electrolyte disturbance. Polarity is lead-dependent rather than uniformly upright.",
   "criteria": [
    {
     "name": "Amplitude limit, frontal plane leads",
     "value": "<= 0.5 mV (5 mm)"
    },
    {
     "name": "Amplitude limit, precordial leads",
     "value": "<= 1.0 mV (10 mm)"
    },
    {
     "name": "Normally upright",
     "value": "leads I, II, V3-V6 in adults"
    },
    {
     "name": "Normally inverted",
     "value": "lead aVR"
    },
    {
     "name": "Variable polarity",
     "value": "leads III, aVL, aVF, V1-V2"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 8,
     "printed_page": 3,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "fund.u.wave": {
   "id": "fund.u.wave",
   "topic": "U waves",
   "subtopic": "Recognition and causes",
   "body": "The U wave is a low-voltage deflection following the T wave, probably representing repolarisation of the Purkinje fibres. Its polarity usually matches the preceding T wave, and it begins only after the T wave has returned to the isoelectric baseline, which is the point that distinguishes it from the second component of a bifid T wave. Causes include electrolyte imbalance, particularly hypokalaemia, drug effects and myocardial ischaemia. Bradycardia accentuates it.",
   "criteria": [
    {
     "name": "Distinguishing a U wave from a bifid T wave",
     "value": "the U wave begins only after the T wave has reached the isoelectric baseline"
    },
    {
     "name": "Associations",
     "value": "hypokalaemia, drug effect, ischaemia; accentuated by bradycardia"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 8,
     "printed_page": 3,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "electrolyte.hypokalaemia"
   ],
   "conflict": null
  },
  "fund.intervals.pr": {
   "id": "fund.intervals.pr",
   "topic": "PR interval",
   "subtopic": "Measurement and normal range",
   "body": "The PR interval runs from the beginning of the P wave to the first deflection of the QRS, and comprises the P wave plus the PR segment. Normal adult duration is 120 to 200 ms. Abedin sets a lower threshold for first-degree AV block in children than in adults, so the patient's age changes the cut-off.",
   "criteria": [
    {
     "name": "Normal PR interval, adults",
     "value": "120-200 ms (0.12-0.20 s)"
    },
    {
     "name": "First-degree AV block, adults",
     "value": "> 200 ms (0.20 s)"
    },
    {
     "name": "First-degree AV block, children",
     "value": "> 180 ms (0.18 s)"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 9,
     "printed_page": 4,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.first.degree"
   ],
   "conflict": null
  },
  "fund.intervals.st": {
   "id": "fund.intervals.st",
   "topic": "ST-segment interpretation",
   "subtopic": "The normal ST segment",
   "body": "The ST segment runs from the end of the QRS to the beginning of the T wave, and its junction with the QRS is the J point. It is normally isoelectric at the J point, but a degree of elevation is normal and the allowance differs between the frontal and horizontal planes. The threshold for abnormal depression is far lower than that for abnormal elevation, which is a common source of error.",
   "criteria": [
    {
     "name": "Normal elevation, frontal plane leads",
     "value": "up to 1 mm"
    },
    {
     "name": "Normal elevation, precordial leads",
     "value": "up to 2 mm"
    },
    {
     "name": "Abnormal depression",
     "value": "> 0.5 mm"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 9,
     "printed_page": 4,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.st.t.markers",
    "pericarditis.pattern"
   ],
   "conflict": null
  },
  "fund.intervals.qt": {
   "id": "fund.intervals.qt",
   "topic": "QT and QTc intervals",
   "subtopic": "Measurement and limits",
   "body": "The QT interval runs from the beginning of the QRS to the end of the T wave and varies with heart rate, and to a lesser extent with sex and age. Corrected for rate it is the QTc. Abedin tabulates the upper limit of normal against rate rather than giving a single figure. Prolongation is seen in the congenital long QT syndromes (Romano-Ward, Jervell and Lange-Nielsen), myocarditis, myocardial ischaemia, acute cerebrovascular disease, electrolyte imbalance and with a long list of drugs. Torsade de pointes is often associated with QT prolongation, and because women normally have longer QT intervals they are more susceptible to it than men.",
   "criteria": [
    {
     "name": "Upper limit of QTc at rate 40",
     "value": "0.49-0.50 s"
    },
    {
     "name": "Upper limit of QTc at rate 50",
     "value": "0.45-0.46 s"
    },
    {
     "name": "Upper limit of QTc at rate 60",
     "value": "0.42-0.43 s"
    },
    {
     "name": "Upper limit of QTc at rate 70",
     "value": "0.39-0.40 s"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 9,
     "printed_page": 4,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "channelopathy.lqts",
    "vent.torsade"
   ],
   "conflict": null
  },
  "fund.measurement.caution": {
   "id": "fund.measurement.caution",
   "topic": "ECG fundamentals",
   "subtopic": "Limits of measurement",
   "body": "Abedin warns explicitly that wave onset and offset are often not crisply demarcated, so exact measurement can be unreliable. Low-voltage complexes, and slurred ascent from or return to the baseline, make this worse, and the end of the T wave is singled out as particularly difficult. The remedy is to seek clear delineation of the complex in another lead. A tracing in which baseline wander or artefact obscures the complexes is stated to be of little or no diagnostic value.",
   "criteria": [
    {
     "name": "When a measurement is doubtful",
     "value": "examine the same complex in other leads"
    },
    {
     "name": "Tracing quality",
     "value": "baseline wander or artefact obscuring complexes = little or no diagnostic value"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 9,
     "printed_page": 4,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "fund.intervals.rr.pp": {
   "id": "fund.intervals.rr.pp",
   "topic": "Rhythm interpretation",
   "subtopic": "P-P and R-R intervals",
   "body": "Two further intervals are used in rhythm analysis. The P-P interval, from one P wave to the next, indicates atrial rate and regularity. The R-R interval, from one QRS to the next, indicates ventricular rate and regularity. Comparing the two is the basis of AV block analysis, where atrial and ventricular rates diverge.",
   "criteria": [
    {
     "name": "P-P interval",
     "value": "atrial rate and regularity"
    },
    {
     "name": "R-R interval",
     "value": "ventricular rate and regularity"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 9,
     "printed_page": 4,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.complete"
   ],
   "conflict": null
  },
  "fund.qrs.deformities": {
   "id": "fund.qrs.deformities",
   "topic": "QRS complex and morphology",
   "subtopic": "Slurring, notching, splintering",
   "body": "A normal QRS is narrow with crisply inscribed deflections. With intraventricular conduction delay the QRS widens and the initial deflection drifts, which is slurring. Notching is a localised deformity on the initial deflection, positive or negative, that does not extend all the way to the baseline, so notches are deformities rather than discrete waves. Splintering is encountered only occasionally and is associated with advanced, severe myocardial disease. Two further deformities are named for specific conditions: delta waves, from ventricular fusion due to pre-excitation and a hallmark of Wolff-Parkinson-White, and Osborne or J waves, hump-shaped deformities at the J point most often seen in extreme hypothermia.",
   "criteria": [
    {
     "name": "Slurring",
     "value": "drift of the initial deflection with a widened QRS"
    },
    {
     "name": "Notching",
     "value": "localised deformity not extending to the baseline"
    },
    {
     "name": "Splintering",
     "value": "advanced, severe myocardial disease"
    },
    {
     "name": "Delta wave",
     "value": "ventricular fusion from pre-excitation (WPW)"
    },
    {
     "name": "Osborne (J) wave",
     "value": "hump-shaped deformity at the J point; extreme hypothermia"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 9,
     "printed_page": 4,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 10,
     "printed_page": 5,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.osborne",
    "wpw.delta"
   ],
   "conflict": null
  },
  "axis.leads.frontal": {
   "id": "axis.leads.frontal",
   "topic": "Cardiac axis",
   "subtopic": "The frontal plane leads",
   "body": "The six frontal plane leads are three bipolar leads (I, II, III) and three unipolar leads (aVR, aVL, aVF). A bipolar lead records the difference in potential between two limbs: lead I connects the arms with its positive pole to the left, lead II connects right arm to left leg with its positive pole downward and leftward, and lead III connects left arm to right leg with its positive pole downward and rightward. The triangle they form is Einthoven's triangle, and Einthoven's law states that the net voltage in lead II equals the algebraic sum of leads I and III. Unipolar leads take the electrically silent central terminal as their negative reference, which is why their small deflections must be augmented; R, L and F denote right arm, left arm and foot.",
   "criteria": [
    {
     "name": "Einthoven's law",
     "value": "lead II = lead I + lead III"
    },
    {
     "name": "Unipolar lead naming",
     "value": "a = augmented, V = unipolar, R/L/F = right arm/left arm/foot"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 11,
     "printed_page": 7,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "axis.hexaxial": {
   "id": "axis.hexaxial",
   "topic": "Cardiac axis",
   "subtopic": "The hexaxial reference system",
   "body": "Sliding the bipolar leads together until they intersect divides the precordium into six 60-degree segments; adding the unipolar leads through the same central point divides it into twelve 30-degree segments. Leads I and aVF split the circle into four quadrants: normal axis between their positive poles, abnormal right axis deviation to the right of it, abnormal left axis deviation above it, and the remaining quadrant of indeterminate axis. The positive pole of lead I is designated zero, the hemisphere above lead I is negative and below it positive.",
   "criteria": [
    {
     "name": "Normal axis quadrant",
     "value": "between the positive poles of I and aVF"
    },
    {
     "name": "Lead I positive pole",
     "value": "0 degrees"
    },
    {
     "name": "aVR positive pole",
     "value": "+210 degrees by the extended convention"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 12,
     "printed_page": 8,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 13,
     "printed_page": 9,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": {
    "issue": "Naming of the fourth quadrant",
    "abedin": "Called the quadrant of indeterminate axis or 'no man's land', but Abedin notes most authors treat it as extreme right axis deviation, and in practice numbers it as such (northwest axis = extreme right axis deviation).",
    "note": "Both names appear in the same chapter; the platform teaches both and prefers 'extreme right axis deviation' as the working label."
   },
   "links": []
  },
  "axis.three.rules": {
   "id": "axis.three.rules",
   "topic": "Cardiac axis",
   "subtopic": "The three rules",
   "body": "Axis determination rests on three rules about how a lead records a moving vector. Forces moving toward a lead's positive pole write a positive complex; forces moving away write a negative complex; forces moving perpendicular to the lead write a biphasic or flat complex. That flat or biphasic complex is the transition complex and marks the null plane where the positive-to-negative transition occurs. Because net movement is normally downward and leftward, the P-QRS-T sequence is normally positive in lead II and negative in aVR.",
   "criteria": [
    {
     "name": "Toward the positive pole",
     "value": "positive complex"
    },
    {
     "name": "Away from the positive pole",
     "value": "negative complex"
    },
    {
     "name": "Perpendicular to the lead",
     "value": "biphasic or flat (transition) complex"
    },
    {
     "name": "Normal net direction",
     "value": "downward and leftward; positive in II, negative in aVR"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 13,
     "printed_page": 9,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "axis.three.questions": {
   "id": "axis.three.questions",
   "topic": "Cardiac axis",
   "subtopic": "Determining the axis at the bedside",
   "body": "Abedin turns the three rules into three questions. Which lead records the tallest R wave? That is the lead the forces travel most directly toward. Which lead records the deepest S wave? That is the lead they move most directly away from. Which lead records the smallest or flattest QRS? That lead is most nearly perpendicular to the net vector. Where the deepest S exceeds the tallest R in height, the axis lies beyond the positive pole of the lead with the tallest R, which is how an axis is placed between two lead axes rather than on one.",
   "criteria": [
    {
     "name": "Tallest R wave",
     "value": "lead the forces travel toward"
    },
    {
     "name": "Deepest S wave",
     "value": "lead the forces travel away from"
    },
    {
     "name": "Smallest or flattest QRS",
     "value": "lead perpendicular to the net vector"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 13,
     "printed_page": 9,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 14,
     "printed_page": 10,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "axis.hexaxial"
   ],
   "conflict": null
  },
  "axis.memory.aid": {
   "id": "axis.memory.aid",
   "topic": "Cardiac axis",
   "subtopic": "Remembering the hexaxial system",
   "body": "Abedin offers a memory aid: treat the axis of lead I as the equator and lead aVF as marking the poles, with the positive pole of aVF as the South Pole, since F stands for foot. The inferior leads then form a family: lead II sits in the quadrant of normal axis, lead III in the quadrant of right axis deviation, and aVF forms the boundary between the two.",
   "criteria": [
    {
     "name": "Lead II",
     "value": "lies in the normal axis quadrant"
    },
    {
     "name": "Lead III",
     "value": "lies in the right axis deviation quadrant"
    },
    {
     "name": "Lead aVF",
     "value": "forms the boundary between them"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 13,
     "printed_page": 9,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 14,
     "printed_page": 10,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "fund.leads.precordial": {
   "id": "fund.leads.precordial",
   "topic": "ECG paper, calibration and leads",
   "subtopic": "Precordial lead placement",
   "body": "The horizontal plane or precordial leads are unipolar V leads: the positive electrode is moved across the anterior chest and the indifferent electrode is the Wilson central terminal. Placement is always made from skeletal landmarks, because misplacement creates spurious abnormalities - a point worth remembering before calling an anteroseptal change on a tracing with odd R wave progression.",
   "criteria": [
    {
     "name": "V1",
     "value": "4th intercostal space, right of the sternum"
    },
    {
     "name": "V2",
     "value": "4th intercostal space, left of the sternum"
    },
    {
     "name": "V3",
     "value": "midway between V2 and V4"
    },
    {
     "name": "V4",
     "value": "5th intercostal space, left midclavicular line"
    },
    {
     "name": "V5",
     "value": "5th intercostal space, left anterior axillary line"
    },
    {
     "name": "V6",
     "value": "5th intercostal space, left midaxillary line"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 16,
     "printed_page": null,
     "page_basis": "unknown"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "normal.features": {
   "id": "normal.features",
   "topic": "The normal electrocardiogram",
   "subtopic": "Salient features",
   "body": "On a normal tracing the whole P-QRS-T sequence is positive in lead II and correspondingly negative in aVR, and the tallest frontal plane R wave is in lead II. V1 shows a small initial r wave with a deeper S wave, and its T wave may be positive, biphasic or negative. T waves in V2 to V6 are normally positive in adults, each rising gently and returning more abruptly to baseline. V6 typically begins with a narrow q wave followed by a large R wave. The rS of V1 is sometimes called a right ventricular pattern and the qR of V6 a left ventricular pattern, but Abedin cautions that any QRS is the sum of all cardiac electrical events, not only those near one lead's positive pole.",
   "criteria": [
    {
     "name": "Lead II",
     "value": "P, QRS and T all positive"
    },
    {
     "name": "Lead aVR",
     "value": "P, QRS and T all negative"
    },
    {
     "name": "T wave V1",
     "value": "may be positive, biphasic or negative"
    },
    {
     "name": "T waves V2-V6",
     "value": "normally positive in adults"
    },
    {
     "name": "Sharp angles in the proximal limb of the ST segment",
     "value": "abnormal, regard with suspicion"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 16,
     "printed_page": null,
     "page_basis": "unknown"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "normal.transition": {
   "id": "normal.transition",
   "topic": "The normal electrocardiogram",
   "subtopic": "The transition zone",
   "body": "R wave amplitude normally increases from V1 to V3 until an equiphasic RS complex appears. That transition complex marks the transition zone, normally in V3, V4 or between them. A transition complex in V1 or V2 is early transition, reflecting anterior axis deviation in the horizontal plane; it may be a normal variant or reflect right ventricular hypertrophy. An equiphasic complex in V5 or V6 is late transition, reflecting posterior axis deviation; again a normal variant, or a shift of forces from left ventricular hypertrophy.",
   "criteria": [
    {
     "name": "Normal transition zone",
     "value": "V3, V4, or between them"
    },
    {
     "name": "Early transition",
     "value": "RS in V1 or V2; normal variant or RVH"
    },
    {
     "name": "Late transition",
     "value": "RS in V5 or V6; normal variant or LVH"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 16,
     "printed_page": null,
     "page_basis": "unknown"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 19,
     "printed_page": 16,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "chamber.lvh",
    "chamber.rvh"
   ],
   "conflict": null
  },
  "normal.low.voltage": {
   "id": "normal.low.voltage",
   "topic": "The normal electrocardiogram",
   "subtopic": "Low voltage",
   "body": "Low voltage is diagnosed when the total of all positive and negative deflections in leads I, II and III is less than 15 mm. The causes divide into poorly conductive material between myocardium and skin, loss of myocardium, and replacement of myocardium.",
   "criteria": [
    {
     "name": "Low voltage",
     "value": "sum of all positive and negative deflections in I, II and III < 15 mm"
    },
    {
     "name": "Insulating causes",
     "value": "emphysema, obesity, pericardial effusion"
    },
    {
     "name": "Myocardial loss",
     "value": "infarction"
    },
    {
     "name": "Myocardial replacement",
     "value": "amyloidosis"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 17,
     "printed_page": 14,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "normal.poor.r.progression": {
   "id": "normal.poor.r.progression",
   "topic": "The normal electrocardiogram",
   "subtopic": "Poor R wave progression",
   "body": "Poor R wave progression is diagnosed when the initial R wave in lead V3 is less than 2 mm tall. It is often seen with left ventricular hypertrophy, anterior wall infarction, emphysema and left bundle branch block. An rSr configuration in V1 is a separate matter and is a normal variant found in around 5 per cent of the population.",
   "criteria": [
    {
     "name": "Poor R wave progression",
     "value": "initial R wave in V3 < 2 mm"
    },
    {
     "name": "Associations",
     "value": "LVH, anterior wall MI, emphysema, LBBB"
    },
    {
     "name": "rSr' in V1",
     "value": "normal variant in about 5% of the population"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 17,
     "printed_page": 14,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "normal.activation.vectors": {
   "id": "normal.activation.vectors",
   "topic": "Cardiac electrophysiology",
   "subtopic": "The four vectors of ventricular activation",
   "body": "Abedin models ventricular activation as four instantaneous vectors, and reuses the same four to explain bundle branch block, so they are worth learning as a unit. Vector 1 is septal: depolarisation begins on the left septal surface and moves anteriorly and rightward, writing the small initial r wave in V1 and the septal q waves in I, aVL and V6. Vector 2 runs along the long axis of the septum, anteriorly and leftward toward lead II; being roughly perpendicular to V1 it returns that lead to baseline. Vector 3 is the large left ventricular free wall vector, leftward, posteriorly and inferiorly, writing deep S waves in aVR and V1, tall R waves in leads facing it, and the RS transition complex in the perpendicular precordial lead. Vector 4 is basal, directed posteriorly, leftward and superiorly, completing the S wave or writing a small terminal s wave. Right ventricular forces appear in vectors 1 and 2 but are quickly overshadowed by the thicker left ventricle in vector 3.",
   "criteria": [
    {
     "name": "Vector 1 (septal)",
     "value": "anterior and rightward; r in V1, septal q in I, aVL, V6"
    },
    {
     "name": "Vector 2",
     "value": "anterior and leftward toward lead II; perpendicular to V1"
    },
    {
     "name": "Vector 3 (LV free wall)",
     "value": "leftward, posterior, inferior; deep S in V1 and aVR"
    },
    {
     "name": "Vector 4 (basal)",
     "value": "posterior, leftward, superior; terminal s wave"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 17,
     "printed_page": 14,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 19,
     "printed_page": 16,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.lbbb.activation",
    "conduction.rbbb.activation"
   ],
   "conflict": null
  },
  "conduction.anatomy": {
   "id": "conduction.anatomy",
   "topic": "Conduction abnormalities",
   "subtopic": "Distal conduction system and its blood supply",
   "body": "The distal conduction system runs through the fibrous skeleton, which is why valve and septal disease produces conduction disease. The AV node sits in the lower atrial septum by the mitral annulus, above the septal leaflet of the tricuspid valve and anterior to the coronary sinus ostium. The His bundle penetrates the central fibrous body, descends the posterior margin of the membranous septum, and bifurcates at the summit of the muscular septum. The left bundle fans into three fascicles, so the distal system is quadrifascicular; block of the middle or centroseptal fascicle produces no generally recognised ECG pattern. The left anterior fascicle and the right bundle branch are bilateral complements: structurally similar, sharing a blood supply, and the two most subject to block, which is why RBBB with LAFB is the common bifascicular block.",
   "criteria": [
    {
     "name": "AV node blood supply",
     "value": "RCA nodal branch in 90%, circumflex in 10%"
    },
    {
     "name": "His bundle blood supply",
     "value": "dual (RCA nodal branch + first septal perforator) in about 50%; PDA alone in the rest"
    },
    {
     "name": "Right bundle branch blood supply",
     "value": "dual in 50%; first septal perforator alone in the rest"
    },
    {
     "name": "Left anterior fascicle blood supply",
     "value": "septal perforators of the LAD"
    },
    {
     "name": "Left posterior fascicle blood supply",
     "value": "dual in 50%; RCA nodal branch alone in the rest"
    },
    {
     "name": "Middle (centroseptal) fascicle block",
     "value": "no generally recognised ECG pattern"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 26,
     "printed_page": 23,
     "page_basis": "interpolated"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 27,
     "printed_page": 24,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "conduction.lafb": {
   "id": "conduction.lafb",
   "topic": "Fascicular blocks",
   "subtopic": "Left anterior fascicular block",
   "body": "Left anterior fascicular block is the most common intraventricular conduction defect. The block reorients the mean vector superiorly and leftward, giving left axis deviation and a characteristic QRS pattern that is essentially the mirror image between lateral and inferior leads. The older term hemiblock is still occasionally met; Abedin notes it implies half a block, which is only apt if the left bundle is thought of as two equal halves.",
   "criteria": [
    {
     "name": "Axis",
     "value": "left axis deviation, -30 to -90 degrees"
    },
    {
     "name": "Lateral leads (I, aVL)",
     "value": "small initial q waves and tall R waves"
    },
    {
     "name": "Inferior leads (II, III, aVF)",
     "value": "small initial r waves and deep S waves"
    },
    {
     "name": "aVR",
     "value": "notching sometimes seen in the terminal QRS"
    },
    {
     "name": "Precordial",
     "value": "late transition common; septal r waves of V5-V6 often replaced by terminal S waves"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 27,
     "printed_page": 24,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "axis.hexaxial",
    "conduction.bifascicular"
   ],
   "conflict": null
  },
  "conduction.lpfb": {
   "id": "conduction.lpfb",
   "topic": "Fascicular blocks",
   "subtopic": "Left posterior fascicular block",
   "body": "Left posterior fascicular block is the least common intraventricular conduction defect. It reorients the mean vector inferiorly and to the right, producing right axis deviation, and its QRS pattern is the reverse of left anterior fascicular block. It nearly always appears with right bundle branch block rather than in isolation, so an isolated case is a rarity.",
   "criteria": [
    {
     "name": "Axis",
     "value": "right axis deviation, +100 to +180 degrees"
    },
    {
     "name": "Lateral leads (I, aVL)",
     "value": "small initial r waves and deep S waves"
    },
    {
     "name": "Inferior leads (II, III, aVF)",
     "value": "small initial q waves and tall R waves"
    },
    {
     "name": "Usual company",
     "value": "nearly always with right bundle branch block"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 28,
     "printed_page": 25,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.bifascicular",
    "conduction.lafb"
   ],
   "conflict": null
  },
  "conduction.rbbb": {
   "id": "conduction.rbbb",
   "topic": "Bundle branch blocks",
   "subtopic": "Right bundle branch block",
   "body": "Right bundle branch block produces five characteristic features. V1 can show a fairly wide range of morphologies in RBBB but is always predominantly positive, which is the safest single recognition point. The QRS axis may be normal or deviated either way, particularly where fascicular block accompanies it.",
   "criteria": [
    {
     "name": "QRS duration",
     "value": ">= 120 ms (0.12 s)"
    },
    {
     "name": "Lead V1",
     "value": "rSR' pattern; always predominantly positive"
    },
    {
     "name": "Lateral leads (I, aVL, V6)",
     "value": "wide S wave"
    },
    {
     "name": "Ventricular activation time",
     "value": "increased in the right precordial leads"
    },
    {
     "name": "Repolarisation",
     "value": "T wave inversion in V1"
    },
    {
     "name": "Caveat",
     "value": "the initial r in V1 is lost if RBBB is associated with septal infarction"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 28,
     "printed_page": 25,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 29,
     "printed_page": 26,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 30,
     "printed_page": 27,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.rbbb.activation",
    "conduction.vat"
   ],
   "conflict": null
  },
  "conduction.lbbb": {
   "id": "conduction.lbbb",
   "topic": "Bundle branch blocks",
   "subtopic": "Left bundle branch block",
   "body": "Left bundle branch block produces five characteristic features. The ST and T wave displacement is directed opposite to the QRS polarity, which is the appropriate or expected discordance and must not be read as ischaemia on its own. Preserved right ventricular septal activation gives a small initial r wave in V1 and V2, and this may be lost with septal infarction.",
   "criteria": [
    {
     "name": "QRS duration",
     "value": ">= 120 ms (0.12 s)"
    },
    {
     "name": "Right precordial leads (V1, V2)",
     "value": "wide, slurred S wave; small initial r wave if septal activation is preserved"
    },
    {
     "name": "Left lateral leads (I, aVL, V5, V6)",
     "value": "wide R wave, often notched or slurred"
    },
    {
     "name": "Ventricular activation time",
     "value": "prolonged in V5-V6; QR interval > 45 ms (0.045 s)"
    },
    {
     "name": "Repolarisation",
     "value": "ST segment and T wave displaced opposite to QRS polarity"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 31,
     "printed_page": 28,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.lbbb.activation",
    "conduction.vat"
   ],
   "conflict": null
  },
  "conduction.vat": {
   "id": "conduction.vat",
   "topic": "Conduction abnormalities",
   "subtopic": "Ventricular activation time",
   "body": "Ventricular activation time is reflected by the QR interval. In normal intraventricular conduction it is measured from the beginning of the QRS to the lowest point of the S wave in V1; in right bundle branch block it is measured from the beginning of the QRS to the peak of the R prime wave. Prolongation in the right precordial leads reflects delayed or absent right bundle conduction, and in V5-V6 delayed or absent left bundle conduction.",
   "criteria": [
    {
     "name": "Normal VAT in V1",
     "value": "does not exceed 35 ms (0.035 s)"
    },
    {
     "name": "Prolonged VAT in V6 (LBBB)",
     "value": "QR interval > 45 ms (0.045 s)"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 29,
     "printed_page": 26,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 30,
     "printed_page": 27,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 31,
     "printed_page": 28,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "conduction.rbbb.activation": {
   "id": "conduction.rbbb.activation",
   "topic": "Bundle branch blocks",
   "subtopic": "Ventricular activation in RBBB",
   "body": "In right bundle branch block the left bundle is intact, so activation begins normally at the left septal surface: vector 1 is anterior and rightward, writing the small initial r in V1 and the septal q in I and V6. Left ventricular depolarisation follows, vector 2 leftward and posteriorly, writing the S wave in V1 and tall R waves in I, II and V6. Slow conduction through the septum then produces right septal activation, vector 3, rightward and anteriorly, writing the upstroke of R prime in V1 and the start of the widened terminal S wave laterally. Vector 4, from the right ventricular free wall and outflow tract, writes the peak of R prime and the terminal S wave. An electrode over the transition zone may record a polyphasic transition complex.",
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 30,
     "printed_page": 27,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 31,
     "printed_page": 28,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.rbbb",
    "normal.activation.vectors"
   ],
   "criteria": [],
   "conflict": null
  },
  "conduction.lbbb.activation": {
   "id": "conduction.lbbb.activation",
   "topic": "Bundle branch blocks",
   "subtopic": "Ventricular activation in LBBB",
   "body": "In left bundle branch block depolarisation begins on the right ventricular septal surface. Vector 1 is anterior and leftward, giving the small initial r in V1-V2 and the upstroke of the lateral R wave. Vector 2, from the lower septum, is leftward and posterior, writing the downstroke of the s wave in the right precordial leads and the ascending limb of the lateral R wave. Vector 3 is reflected in the notching or slurring at the peak of the lateral R wave. Vector 4, from the left ventricular free wall and base, is leftward and posterior, writing the descending limb of the lateral R wave and the ascending limb of the right precordial S wave. Occasionally vector 4 points so far posteriorly that I and aVL show the typical upright R while V5-V6 record a biphasic RS or a deep S wave.",
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 31,
     "printed_page": 28,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.lbbb",
    "normal.activation.vectors"
   ],
   "criteria": [],
   "conflict": null
  },
  "conduction.bifascicular": {
   "id": "conduction.bifascicular",
   "topic": "Conduction abnormalities",
   "subtopic": "Multifascicular block",
   "body": "The commonest multifascicular block is right bundle branch block with left anterior fascicular block; the least common bifascicular block is right bundle branch block with left posterior fascicular block. Multifascicular block may also present as bilateral bundle branch block, where RBBB alternates with LBBB on different tracings or even within one tracing. Two patterns are worth reading as warnings: Mobitz II block with widened QRS complexes usually represents intermittent bilateral bundle branch block, and bundle branch block with first-degree AV block can represent conduction loss in one bundle with slow conduction through the other.",
   "criteria": [
    {
     "name": "Most common bifascicular block",
     "value": "RBBB + LAFB"
    },
    {
     "name": "Least common bifascicular block",
     "value": "RBBB + LPFB"
    },
    {
     "name": "Mobitz II with wide QRS",
     "value": "usually intermittent bilateral bundle branch block"
    },
    {
     "name": "Three main causes of distal conduction disease",
     "value": "ischaemic heart disease; diffuse sclerodegenerative disease (Lenegre); calcification of the fibrous skeleton (Lev)"
    },
    {
     "name": "Consider in patients from Central and South America",
     "value": "Chagas disease"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 33,
     "printed_page": 30,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 34,
     "printed_page": 31,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.mobitz2"
   ],
   "conflict": null
  },
  "conduction.aberrancy": {
   "id": "conduction.aberrancy",
   "topic": "Conduction abnormalities",
   "subtopic": "Aberrant ventricular conduction",
   "body": "An abrupt change in cycle length often precipitates functional bundle branch block, known as aberrant ventricular conduction. The commonest form is acceleration-dependent: an impulse enters the distal conduction system prematurely, before bundle branch repolarisation is complete. Because repolarisation time shortens only incrementally as cycle length shortens, an abrupt shortening, as with a premature atrial extrasystole, can produce aberrancy. Aberrant conduction following a long-short cycle sequence is Ashman's phenomenon. Deceleration-dependent bundle branch block is much less common and occurs when cycle length increases, the likely substrate being spontaneous depolarisation of fibres within a bundle branch creating a zone of defective conduction.",
   "criteria": [
    {
     "name": "Acceleration-dependent aberrancy",
     "value": "premature impulse arrives before bundle branch repolarisation is complete"
    },
    {
     "name": "Ashman's phenomenon",
     "value": "aberrant conduction after a long-short cycle sequence"
    },
    {
     "name": "Deceleration-dependent block",
     "value": "occurs as cycle length increases; much less common"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 34,
     "printed_page": 31,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 35,
     "printed_page": 32,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.vt.svt"
   ],
   "conflict": null
  },
  "conduction.nsivcd": {
   "id": "conduction.nsivcd",
   "topic": "Conduction abnormalities",
   "subtopic": "Nonspecific intraventricular conduction delay",
   "body": "Nonspecific intraventricular conduction delay is reserved for defects with a QRS greater than 120 ms that do not meet the morphologic criteria for either bundle branch block. The QRS is often polyphasic and bizarre, and occasionally shows splintering.",
   "criteria": [
    {
     "name": "NSIVCD",
     "value": "QRS > 120 ms without bundle branch block morphology"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 35,
     "printed_page": 32,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.qrs.deformities"
   ],
   "conflict": null
  },
  "coronary.anatomy": {
   "id": "coronary.anatomy",
   "topic": "Myocardial ischaemia and infarction",
   "subtopic": "Coronary anatomy and territories",
   "body": "Both coronary arteries arise from the sinuses of Valsalva as the first branches of the aorta. The left main passes behind the pulmonary trunk and divides at the anterior interventricular sulcus into the left anterior descending and the circumflex; where it trifurcates instead, the intermediate vessel is the ramus intermedius. The LAD supplies the anterior segment through its diagonal and septal perforating branches, and so supplies the right bundle branch and the anterior radiations of the left bundle - which is why anterior infarction and conduction block travel together. The circumflex supplies the lateral wall. The right coronary runs in the AV sulcus toward the inferior surface, giving the AV nodal artery at the crux. Dominance is defined by which vessel supplies the posterior descending artery.",
   "criteria": [
    {
     "name": "Diagonal branches",
     "value": "1-3; anterolateral LV free wall"
    },
    {
     "name": "Septal perforators of the LAD",
     "value": "3-5; anterior two-thirds of the septum, RBB and anterior left bundle radiations"
    },
    {
     "name": "Obtuse marginals",
     "value": "up to 3, from the circumflex"
    },
    {
     "name": "Sinoatrial node supply",
     "value": "RCA branch in 55% of the population"
    },
    {
     "name": "Right dominance",
     "value": "PDA from the RCA; the majority"
    },
    {
     "name": "Left dominance",
     "value": "PDA from the circumflex; 10%"
    },
    {
     "name": "PDA septal perforators",
     "value": "posterior one-third of the septum, posterior and septal left bundle radiations"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 36,
     "printed_page": 33,
     "page_basis": "interpolated"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 37,
     "printed_page": 34,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.anatomy",
    "ischaemia.localisation"
   ],
   "conflict": null
  },
  "ischaemia.history": {
   "id": "ischaemia.history",
   "topic": "Myocardial ischaemia and infarction",
   "subtopic": "Why the ECG is a secondary tool",
   "body": "Abedin is blunt that the patient interview and history remain the primary diagnostic tool and the ECG an essential secondary one. He warns that presentation is often atypical: diabetics may infarct without symptoms, and discomfort may be referred and described as numbness, tingling, aching or burning, or so poorly characterised that the patient offers no term for it. Denial is common, partly because popular depictions present heart attack as instantly dramatic. Nausea, clammy skin or increased salivation may be what the patient volunteers instead.",
   "criteria": [
    {
     "name": "Primary diagnostic tool",
     "value": "the interview and history"
    },
    {
     "name": "Asymptomatic infarction",
     "value": "particularly in diabetics"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 36,
     "printed_page": 33,
     "page_basis": "interpolated"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "ischaemia.resting.ecg": {
   "id": "ischaemia.resting.ecg",
   "topic": "Myocardial ischaemia and infarction",
   "subtopic": "The normal resting ECG proves nothing",
   "body": "The findings of myocardial ischaemia may be, and often are, entirely absent from a tracing taken with the patient comfortable and at rest. Abedin states flatly that a normal ECG obtained under those conditions is meaningless as far as detecting ischaemia is concerned. This is the single most important safety point in the chapter: a normal resting tracing never excludes ischaemia.",
   "criteria": [
    {
     "name": "Normal resting ECG",
     "value": "meaningless for excluding ischaemia"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 38,
     "printed_page": 35,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "ischaemia.st.t.markers": {
   "id": "ischaemia.st.t.markers",
   "topic": "ST-segment interpretation",
   "subtopic": "ST and T changes of ischaemia",
   "body": "The normal ST segment upslopes gradually and merges imperceptibly with the proximal limb of the T wave, without abrupt angles or changes of polarity; it is not flat and not elevated or depressed. Ischaemia often causes ST depression with a sharp angle at the ST-T junction. Flattening of the ST segment is not specific but is suspicious and often reflects ischaemia. T wave inversion from ischaemia is typically narrow and relatively symmetrical, the arrowhead T wave. Bundle branch block, fully evolved pericarditis and ventricular hypertrophy are also common causes of T wave inversion, so inversion alone does not establish ischaemia.",
   "criteria": [
    {
     "name": "Ischaemic ST depression",
     "value": "sharp angle at the ST-T junction"
    },
    {
     "name": "Ischaemic T wave inversion",
     "value": "narrow and relatively symmetrical (arrowhead)"
    },
    {
     "name": "ST flattening",
     "value": "non-specific but suspicious"
    },
    {
     "name": "Other causes of T wave inversion",
     "value": "bundle branch block, evolved pericarditis, ventricular hypertrophy"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 38,
     "printed_page": 35,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 39,
     "printed_page": 36,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.intervals.st",
    "pericarditis.pattern"
   ],
   "conflict": null
  },
  "ischaemia.prinzmetal": {
   "id": "ischaemia.prinzmetal",
   "topic": "Myocardial ischaemia and infarction",
   "subtopic": "Variant (Prinzmetal) angina",
   "body": "Variant or Prinzmetal angina stands in sharp contrast to the usual ischaemic pattern. The attacks are provoked by transient coronary vasospasm and produce ST segment elevation rather than depression; once the vasospasm subsides the ST segment returns to baseline.",
   "criteria": [
    {
     "name": "ECG during an attack",
     "value": "ST segment elevation"
    },
    {
     "name": "Mechanism",
     "value": "transient coronary vasospasm"
    },
    {
     "name": "After the attack",
     "value": "ST segment returns to baseline"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 38,
     "printed_page": 35,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "ischaemia.wellens": {
   "id": "ischaemia.wellens",
   "topic": "Myocardial ischaemia and infarction",
   "subtopic": "Wellens syndrome",
   "body": "Wellens syndrome is T wave inversion or biphasic T waves, usually in V1 to V3. Patients may be in pain or entirely asymptomatic when the tracing is taken, and cardiac enzymes are usually normal, so the pattern is easy to under-rate. It often correlates with critical proximal LAD stenosis and impending anterior wall infarction. Abedin is explicit about the management consequence: exercise testing is contraindicated and angiography should be performed at the earliest opportunity.",
   "criteria": [
    {
     "name": "Pattern",
     "value": "T wave inversion or biphasic T waves, usually V1-V3"
    },
    {
     "name": "Enzymes",
     "value": "usually within normal limits"
    },
    {
     "name": "Correlate",
     "value": "critical proximal LAD stenosis, impending anterior infarction"
    },
    {
     "name": "Management",
     "value": "exercise testing contraindicated; angiography at the earliest opportunity"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 39,
     "printed_page": 36,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "ischaemia.three.markers": {
   "id": "ischaemia.three.markers",
   "topic": "Myocardial ischaemia and infarction",
   "subtopic": "The classic triad and why it under-diagnoses",
   "body": "Classic ECG theory uses three markers for acute myocardial infarction: T wave inversion for ischaemia, ST segment elevation for injury, and abnormal Q waves for necrosis. Changes in leads facing the ischaemic segment are indicative changes; those in leads facing away are reciprocal changes. Abedin warns that relying on these criteria would grossly underestimate the incidence of infarction, because the majority of infarctions presenting to emergency departments produce only T wave inversion and ST depression. These were formerly called subendocardial and are better called non-Q wave infarctions. A more subtle but equally important sign is loss of R wave amplitude, confirmed on serial tracings.",
   "criteria": [
    {
     "name": "Infarction Q wave",
     "value": ">= 40 ms (0.04 s) in duration"
    },
    {
     "name": "Indicative changes",
     "value": "leads facing the ischaemic segment"
    },
    {
     "name": "Reciprocal changes",
     "value": "leads facing away from it"
    },
    {
     "name": "Commonest ED presentation",
     "value": "T wave inversion and ST depression only (non-Q wave infarction)"
    },
    {
     "name": "Subtle sign",
     "value": "loss of R wave amplitude on serial tracings"
    },
    {
     "name": "Spurious infarct patterns",
     "value": "cardiomyopathies, LVH, Wolff-Parkinson-White"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 39,
     "printed_page": 36,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.nonq",
    "wpw.diagnosis"
   ],
   "conflict": null
  },
  "ischaemia.stages": {
   "id": "ischaemia.stages",
   "topic": "Myocardial ischaemia and infarction",
   "subtopic": "Evolution of the infarct pattern",
   "body": "The infarct pattern evolves in stages with defined time windows. The hyperacute stage is the earliest ECG manifestation, characterised by abnormally tall, symmetrical T waves with or without ST elevation; recognising it is what allows timely intervention. In the acute phase ST elevation appears in the leads facing the ischaemic area and persists through later stages, T waves begin to invert, and finally Q waves appear in the indicative leads. ST elevation with T inversion produces a gracefully arched ST-T complex, called coving, while the distal limb of the T wave straightens, or planes, giving the cove-plane T wave. An infarction Q wave may give two successive negative waves below baseline, producing a QS complex.",
   "criteria": [
    {
     "name": "Hyperacute",
     "value": "earliest stage; tall symmetrical T waves, with or without ST elevation"
    },
    {
     "name": "Acute",
     "value": "first day to week"
    },
    {
     "name": "Recent",
     "value": "less than a month old"
    },
    {
     "name": "Old",
     "value": "healing infarcts generally over three months old"
    },
    {
     "name": "Cove-plane T wave",
     "value": "arched ST-T (coving) with a straightened distal T limb (planing)"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 39,
     "printed_page": 36,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 40,
     "printed_page": 37,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "ischaemia.localisation": {
   "id": "ischaemia.localisation",
   "topic": "STEMI localisation",
   "subtopic": "Segments and their leads",
   "body": "Abedin gives an explicit lead-to-segment map. Note that the posterior segment has no conventional lead facing it, so it is diagnosed from reciprocal change rather than direct change - the single most commonly missed territory.",
   "criteria": [
    {
     "name": "Anterior",
     "value": "V3 and V4"
    },
    {
     "name": "Septal",
     "value": "V1 and V2"
    },
    {
     "name": "Anteroseptal",
     "value": "V1-V4"
    },
    {
     "name": "Lateral",
     "value": "I, aVL, V5 and V6"
    },
    {
     "name": "Anterolateral",
     "value": "I, aVL and V3-V6"
    },
    {
     "name": "Inferior",
     "value": "II, III and aVF"
    },
    {
     "name": "Posterior",
     "value": "reciprocal changes in V1-V3"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 40,
     "printed_page": 37,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "coronary.anatomy"
   ],
   "conflict": null
  },
  "ischaemia.anterior": {
   "id": "ischaemia.anterior",
   "topic": "STEMI localisation",
   "subtopic": "Anterior wall infarction",
   "body": "Anterior wall infarction is diagnosed from ST elevation, T wave inversion and Q waves in the precordial leads, and results from occlusion of the left coronary artery or its anterior descending branch. It may remain septal or involve part or all of the left ventricular free wall. Loss of R wave amplitude in V5 and V6 reflects loss of voltage from necrosis under those leads. Anterior infarcts carry the worst company of any territory: serious AV and intraventricular conduction defects preceded by fascicular or bundle branch block, a higher incidence of cardiogenic shock, and higher overall mortality than infarctions of other segments.",
   "criteria": [
    {
     "name": "Culprit vessel",
     "value": "left coronary artery or its anterior descending branch"
    },
    {
     "name": "Complications",
     "value": "AV and intraventricular conduction defects, cardiogenic shock, highest mortality"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 40,
     "printed_page": 37,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "ischaemia.lateral": {
   "id": "ischaemia.lateral",
   "topic": "STEMI localisation",
   "subtopic": "Lateral wall infarction",
   "body": "Lateral wall infarction is diagnosed from ST elevation, T wave inversion and Q waves in the lateral leads, and generally results from occlusion of the circumflex branch. ST displacement and T wave inversion resolve over time as the infarct heals. Conduction deficits rarely accompany lateral wall infarcts, which distinguishes them from anterior and inferior territories.",
   "criteria": [
    {
     "name": "Culprit vessel",
     "value": "circumflex branch of the left coronary artery"
    },
    {
     "name": "Conduction deficits",
     "value": "rare"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 40,
     "printed_page": 37,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 41,
     "printed_page": 38,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "ischaemia.inferior": {
   "id": "ischaemia.inferior",
   "topic": "STEMI localisation",
   "subtopic": "Inferior wall infarction",
   "body": "Inferior wall infarction is diagnosed from ST elevation, T wave inversion and Q waves in the inferior leads, and is due to right coronary occlusion. In the acute stage the indicative leads show marked J point elevation and pointed, symmetrical T waves, while leads facing away record a mirror image as reciprocal change. Inferior infarcts are often accompanied by bradyarrhythmias, particularly sinus bradycardia and accelerated idioventricular rhythm, and by all degrees of AV block. Right ventricular infarction commonly complicates right coronary occlusion.",
   "criteria": [
    {
     "name": "Culprit vessel",
     "value": "right coronary artery"
    },
    {
     "name": "Associated rhythms",
     "value": "sinus bradycardia, accelerated idioventricular rhythm, all degrees of AV block"
    },
    {
     "name": "Associated infarct",
     "value": "right ventricular infarction commonly complicates RCA occlusion"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 41,
     "printed_page": 38,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 42,
     "printed_page": 39,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.first.degree",
    "vent.aivr"
   ],
   "conflict": null
  },
  "ischaemia.posterior": {
   "id": "ischaemia.posterior",
   "topic": "STEMI localisation",
   "subtopic": "Posterior wall infarction",
   "body": "No conventional lead faces the posterior wall, so posterior infarction is diagnosed from reciprocal changes in the anterior leads V1 to V3. Abedin gives a characteristic triad in V2 and V3. Coexisting inferior or lateral infarction is common, with many posterior infarcts representing territorial extension of an inferior infarct, and voltage drop-off - marked loss of R wave amplitude in the left precordial leads - is common.",
   "criteria": [
    {
     "name": "Triad in V2-V3",
     "value": "tall R waves, depressed ST segments, tall symmetrical T waves"
    },
    {
     "name": "Leads used",
     "value": "V1-V3, reciprocal"
    },
    {
     "name": "Common association",
     "value": "extension of an inferior wall infarct"
    },
    {
     "name": "Voltage drop-off",
     "value": "marked loss of R wave amplitude in the left precordial leads"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 42,
     "printed_page": 39,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.inferior"
   ],
   "conflict": null
  },
  "ischaemia.nonq": {
   "id": "ischaemia.nonq",
   "topic": "NSTEMI and ischaemic patterns",
   "subtopic": "Non-Q wave infarction",
   "body": "Traditional teaching held the abnormal Q wave to be the marker of a transmural, full-thickness infarct, with less than full-thickness infarcts called subendocardial. Later study showed that distinction to be untenable, and current terminology favours non-Q wave infarction for this common subset. Infarctions that show Q waves initially appear to carry a higher initial mortality, but non-Q wave infarcts are prone to extension and were frequently noted to complete to Q wave infarcts, with high risk to the patient.",
   "criteria": [
    {
     "name": "Preferred term",
     "value": "non-Q wave infarction, not subendocardial"
    },
    {
     "name": "Initial mortality",
     "value": "higher where Q waves are present initially"
    },
    {
     "name": "Risk of non-Q wave infarcts",
     "value": "prone to extension and to completing to Q wave infarcts"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 42,
     "printed_page": 39,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.three.markers"
   ],
   "conflict": null
  },
  "ischaemia.sah": {
   "id": "ischaemia.sah",
   "topic": "Special ECG patterns",
   "subtopic": "Subarachnoid haemorrhage",
   "body": "Subarachnoid haemorrhage produces acute ECG changes that closely mimic myocardial ischaemia, and ventricular wall motion abnormalities and acute pulmonary oedema have also been documented. Marked T wave inversion occurs in which the T wave depth may occasionally equal or surpass the QRS amplitude; these cerebral or giant T waves are probably the largest T waves seen in clinical practice. More commonly there is widespread T wave inversion with QT prolongation, particularly in the lateral and precordial leads. The distinguishing feature is distribution: unlike ischaemic change, which is usually limited to affected segments, the inversion of subarachnoid haemorrhage crosses the usual segmental boundaries, giving the appearance of global ischaemia. Atrial and ventricular arrhythmias including torsade de pointes are documented; increased sympathetic tone appears to be the trigger, and beta-blockers may suppress arrhythmias in this setting.",
   "criteria": [
    {
     "name": "Giant T waves",
     "value": "depth may equal or exceed QRS amplitude"
    },
    {
     "name": "More common pattern",
     "value": "widespread T wave inversion with QT prolongation, lateral and precordial"
    },
    {
     "name": "Distinguishing feature",
     "value": "inversion crosses segmental boundaries (global rather than territorial)"
    },
    {
     "name": "Arrhythmia risk",
     "value": "torsade de pointes; beta-blockers may suppress"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 42,
     "printed_page": 39,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 43,
     "printed_page": 40,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 44,
     "printed_page": 41,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.intervals.qt",
    "vent.torsade"
   ],
   "conflict": null
  },
  "pwave.normal": {
   "id": "pwave.normal",
   "topic": "P-wave analysis",
   "subtopic": "The normal P wave",
   "body": "The normal sinus P wave represents sequential depolarisation of the atria and has the shape of a truncated pyramid with rounded contours. Because the right atrium depolarises first, its potentials form the first half of the P wave and the left atrium the second half; this is why right atrial abnormality increases height while left atrial abnormality increases duration.",
   "criteria": [
    {
     "name": "Normal P wave height",
     "value": "does not exceed 2.5 mm"
    },
    {
     "name": "Normal P wave duration",
     "value": "does not exceed 110 ms (0.11 s)"
    },
    {
     "name": "Normal P wave axis",
     "value": "+15 to +75 degrees, tallest in lead II"
    },
    {
     "name": "Normally positive",
     "value": "leads I, II, aVF and V4-V6"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 54,
     "printed_page": null,
     "page_basis": "unknown"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "chamber.laa": {
   "id": "chamber.laa",
   "topic": "Chamber enlargement and hypertrophy",
   "subtopic": "Left atrial abnormality",
   "body": "Conduction delay through the left atrium, usually from dilatation, prolongs and notches the second half of the P wave. The term P mitrale describes P waves that are both notched and abnormally wide, named because they were frequently seen in mitral stenosis, but Abedin notes an equally important correlation with left ventricular dysfunction from hypertension or coronary disease - so P mitrale should not be read as a mitral valve sign.",
   "criteria": [
    {
     "name": "P wave duration",
     "value": "> 120 ms"
    },
    {
     "name": "Notching",
     "value": "peak-to-peak interval of 40 ms or more"
    },
    {
     "name": "P terminal force",
     "value": "terminal negative deflection in V1 greater than 40 ms"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 54,
     "printed_page": null,
     "page_basis": "unknown"
    }
   ],
   "confidence": "high",
   "links": [
    "pwave.normal"
   ],
   "conflict": null
  },
  "chamber.raa": {
   "id": "chamber.raa",
   "topic": "Chamber enlargement and hypertrophy",
   "subtopic": "Right atrial abnormality",
   "body": "Right atrial potentials form the first half of the P wave, so right atrial abnormality increases the height of the P wave but not its duration. Because such P waves are seen most often in severe lung disease they are called P pulmonale. Abedin adds that in practice P pulmonale likely represents an extreme of increasing P wave amplitude, and that right atrial abnormality with right ventricular hypertrophy is a poor prognostic sign in patients with lung disease or pulmonary hypertension.",
   "criteria": [
    {
     "name": "P wave in II, III or aVF",
     "value": ">= 2.5 mm in height"
    },
    {
     "name": "Initial positive portion of P in V1",
     "value": ">= 1.5 mm in height"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 54,
     "printed_page": null,
     "page_basis": "unknown"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 55,
     "printed_page": 54,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "chamber.rvh"
   ],
   "conflict": null
  },
  "chamber.voltage.factors": {
   "id": "chamber.voltage.factors",
   "topic": "Chamber enlargement and hypertrophy",
   "subtopic": "What influences QRS amplitude besides muscle mass",
   "body": "QRS amplitude is not a pure measure of muscle mass. Tissue conductivity, the distance of surface electrodes from the heart, and intraventricular pressure and volume all affect it. Air and fat conduct poorly, so emphysema and obesity tend to produce low voltage, while young asthenic subjects with thin chest walls commonly produce high-amplitude tracings that carry no diagnostic significance. A further practical trap: computerised machines routinely scale the precordial leads to half size when high-amplitude complexes are encountered, and this is marked on the tracing and must be taken into account before any amplitude criterion is applied.",
   "criteria": [
    {
     "name": "Low voltage causes",
     "value": "emphysema, obesity (poor conduction through air and fat)"
    },
    {
     "name": "High voltage without significance",
     "value": "young, asthenic, thin-chested subjects"
    },
    {
     "name": "Half-standard scaling",
     "value": "machines halve precordial scale for large complexes; marked on the tracing"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 54,
     "printed_page": null,
     "page_basis": "unknown"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 55,
     "printed_page": 54,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "chamber.lvh",
    "normal.low.voltage"
   ],
   "conflict": null
  },
  "chamber.lvh": {
   "id": "chamber.lvh",
   "topic": "Chamber enlargement and hypertrophy",
   "subtopic": "Left ventricular hypertrophy",
   "body": "Left ventricular hypertrophy is diagnosed mainly on increased QRS amplitude, supported by secondary ST and T changes and prolonged ventricular activation time. Abedin is candid that no individual criterion is very sensitive, and that LVH alone produces neither marked axis deviation nor distinctive QRS deformities. High voltage is far more commonly seen in the precordial leads, but high voltage in the limb leads is more specific. Secondary ST-T change gives upward concavity in the right precordial leads and upward convexity in the left, with T waves usually opposite in polarity to the QRS; together this is the strain pattern, a term Abedin notes is firmly embedded despite strain being a physical rather than electrical event. In many subjects the LVH pattern eventually progresses to, or alternates with, left bundle branch block. Despite its shortcomings against echocardiography, LVH on ECG is a reliable indicator of cardiovascular pathology, carrying higher rates of left ventricular dysfunction and increased risk of sudden death, congestive failure, infarction and stroke.",
   "criteria": [
    {
     "name": "R in I + S in III",
     "value": ">= 25 mm"
    },
    {
     "name": "R in aVL",
     "value": ">= 11 mm"
    },
    {
     "name": "R in aVF",
     "value": ">= 20 mm"
    },
    {
     "name": "S in V1 + R in V5 or V6",
     "value": ">= 26 mm"
    },
    {
     "name": "R in V5 or V6",
     "value": ">= 26 mm"
    },
    {
     "name": "Largest S + largest R",
     "value": ">= 45 mm"
    },
    {
     "name": "Supporting features",
     "value": "secondary ST-T abnormalities; prolonged QR interval in V6"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 55,
     "printed_page": 54,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 56,
     "printed_page": 55,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "chamber.vat",
    "conduction.lbbb"
   ],
   "conflict": null,
   "aside": "The book’s page prints “=” in this list of thresholds. It is read here as “at least”."
  },
  "chamber.vat": {
   "id": "chamber.vat",
   "topic": "Chamber enlargement and hypertrophy",
   "subtopic": "VAT and the intrinsicoid deflection",
   "body": "Ventricular activation time relates to the speed of conduction through the bundle branches or the ventricular muscle itself, so it is prolonged both by bundle branch block and by increased wall thickness. It is measured as the QR interval from the beginning of the QRS to the peak of the R wave, and its end is marked by the intrinsicoid deflection, the descending limb of the R wave.",
   "criteria": [
    {
     "name": "Normal QR duration in V1",
     "value": "35 ms (0.035 s)"
    },
    {
     "name": "Normal QR duration in V6",
     "value": "45 ms (0.045 s)"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 56,
     "printed_page": 55,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.vat"
   ],
   "conflict": null
  },
  "chamber.rvh": {
   "id": "chamber.rvh",
   "topic": "Chamber enlargement and hypertrophy",
   "subtopic": "Right ventricular hypertrophy",
   "body": "Abedin states that if the LVH criteria are suspect, the individual criteria for right ventricular hypertrophy are worse, because the normally predominant left ventricular forces must be overshadowed before RVH appears at all. Such a shift can happen suddenly, as in massive pulmonary embolism, but more commonly represents long-standing severe pulmonary or cardiac disease. Because V1 most directly faces the right ventricle, the changes show there most clearly, and some authorities distinguish three types by V1 morphology: type A a single large R wave, probably pressure overload as in pulmonic stenosis; type B an equiphasic RS; and type C an rSr' or rSR pattern essentially identical to right bundle branch block, possibly volume overload as in atrial septal defect. In severe cases, as in children and young adults with congenital anomalies, a strain pattern appears with peaked P waves christened P congenitale.",
   "criteria": [
    {
     "name": "Axis",
     "value": "right axis deviation of at least +110 degrees"
    },
    {
     "name": "R:S ratio in V1",
     "value": "> 1.0"
    },
    {
     "name": "R wave in V1",
     "value": ">= 7 mm"
    },
    {
     "name": "S wave in V1",
     "value": "< 2 mm"
    },
    {
     "name": "V1 morphology",
     "value": "qR or qRS pattern"
    },
    {
     "name": "S wave in V5 or V6",
     "value": ">= 7 mm"
    },
    {
     "name": "rSR' in V1",
     "value": "R' greater than 10 mm"
    },
    {
     "name": "R in V1 + S in V5 or V6",
     "value": "> 10.5 mm"
    },
    {
     "name": "Three likely causes",
     "value": "severe mitral stenosis with pulmonary hypertension, chronic cor pulmonale, congenital heart disease"
    },
    {
     "name": "S1 S2 S3 sign",
     "value": "S waves in all three standard leads; poor prognosis in cor pulmonale"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 56,
     "printed_page": 55,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 57,
     "printed_page": 56,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "axis.hexaxial",
    "conduction.lpfb"
   ],
   "conflict": null,
   "aside": "The book’s page prints “=” in this list of thresholds. It is read here as “at least”."
  },
  "chamber.rad.causes": {
   "id": "chamber.rad.causes",
   "topic": "Cardiac axis",
   "subtopic": "Causes of right axis deviation",
   "body": "Right axis deviation is expected in right ventricular hypertrophy, but it is also a normal feature in infants and young children, and in adults some people with a tall, slender habitus have a rightward axis. Extensive lateral wall infarction can shift the axis right through loss of countervailing left ventricular muscle. Abedin calls right axis deviation the sine qua non of left posterior fascicular block.",
   "criteria": [
    {
     "name": "Normal variants",
     "value": "infants and young children; tall slender adults"
    },
    {
     "name": "Pathological causes",
     "value": "RVH; extensive lateral wall infarction; left posterior fascicular block"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 57,
     "printed_page": 56,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "chamber.rvh",
    "conduction.lpfb"
   ],
   "conflict": null
  },
  "pericarditis.pattern": {
   "id": "pericarditis.pattern",
   "topic": "Pericarditis and myocarditis patterns",
   "subtopic": "Acute pericarditis",
   "body": "Pericarditis matters as a differential in both new and recurrent chest pain, and is a frequent complication of open heart surgery and of myocardial infarction. It causes intense discomfort and predisposes to atrial tachyarrhythmias, particularly fibrillation and flutter. The pain can mimic angina and radiate, particularly to the interscapular area and the base of the neck, but is characteristically aggravated by deep inspiration and trunk rotation and relieved by sitting up or leaning forward. PR segment depression is a common but subtle sign, quickly found by laying a straight edge along the isoelectric line, and in some cases it is the only ECG sign.",
   "criteria": [
    {
     "name": "ST elevation",
     "value": "widespread, not confined to discrete segments"
    },
    {
     "name": "ST morphology",
     "value": "upward concavity (contrast the upward convexity or coving of ischaemia)"
    },
    {
     "name": "J point",
     "value": "notching"
    },
    {
     "name": "Reciprocal change",
     "value": "ST segment depression"
    },
    {
     "name": "PR segment",
     "value": "depression, most often in lead II and the precordial leads"
    },
    {
     "name": "T wave inversion",
     "value": "late, only after ST elevation has returned to baseline"
    },
    {
     "name": "Q waves",
     "value": "never appear in pericarditis uncomplicated by infarction"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 58,
     "printed_page": 57,
     "page_basis": "interpolated"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.stemi.pericarditis",
    "ischaemia.st.t.markers"
   ],
   "conflict": null
  },
  "compare.stemi.pericarditis": {
   "id": "compare.stemi.pericarditis",
   "topic": "Differential diagnosis",
   "subtopic": "Pericarditis against ischaemia",
   "body": "Abedin gives three discriminators between the ST elevation of pericarditis and that of ischaemia, and the timing of T wave inversion is the most reliable of them. In pericarditis T waves invert only after the acute phase has passed and the ST segment has returned to baseline; in ischaemia inversion occurs early, while the ST segment is still elevated.",
   "criteria": [
    {
     "name": "Distribution",
     "value": "pericarditis widespread; ischaemia confined to discrete segments"
    },
    {
     "name": "ST shape",
     "value": "pericarditis upward concave; ischaemia upward convex (coving)"
    },
    {
     "name": "Timing of T inversion",
     "value": "pericarditis late, after ST returns to baseline; ischaemia early, while ST still elevated"
    },
    {
     "name": "Q waves",
     "value": "absent in uncomplicated pericarditis"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 58,
     "printed_page": 57,
     "page_basis": "interpolated"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.stages",
    "pericarditis.pattern"
   ],
   "conflict": null
  },
  "special.early.repolarisation": {
   "id": "special.early.repolarisation",
   "topic": "Special ECG patterns",
   "subtopic": "Early repolarisation",
   "body": "Early repolarisation is a normal variant of striking appearance that closely resembles both acute pericarditis and the hyperacute phase of infarction. It is seen most often in young, thin-chested adults, particularly black men, and there is almost never clinical or laboratory evidence of heart disease. The single feature that separates it from both mimics is stability: unlike the evolving patterns of pericarditis and infarction, the findings of early repolarisation are stable over long periods.",
   "criteria": [
    {
     "name": "ST elevation",
     "value": "particularly in the lateral precordial leads"
    },
    {
     "name": "ST morphology",
     "value": "concave upward, identical to acute pericarditis"
    },
    {
     "name": "J point",
     "value": "notching, also reminiscent of pericarditis"
    },
    {
     "name": "T waves",
     "value": "tall and symmetrical, mimicking the hyperacute phase of infarction"
    },
    {
     "name": "Decisive feature",
     "value": "stable over long periods of time"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 59,
     "printed_page": 58,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.stages",
    "pericarditis.pattern"
   ],
   "conflict": null
  },
  "ischaemia.osborne": {
   "id": "ischaemia.osborne",
   "topic": "Special ECG patterns",
   "subtopic": "The Osborne (J) wave",
   "body": "The Osborne or J wave is a hump-like deflection inscribed at the J point, seen in severe hypothermia and in hypercalcaemia. Its prominence varies inversely with body core temperature and it is most clearly seen in the inferior and lateral precordial leads. As rewarming occurs the Osborne waves shrink and disappear.",
   "criteria": [
    {
     "name": "Causes",
     "value": "severe hypothermia; hypercalcaemia"
    },
    {
     "name": "Size",
     "value": "varies inversely with core temperature"
    },
    {
     "name": "Best seen",
     "value": "inferior and lateral precordial leads"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 59,
     "printed_page": 58,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.qrs.deformities"
   ],
   "conflict": null
  },
  "electrolyte.hyperkalaemia": {
   "id": "electrolyte.hyperkalaemia",
   "topic": "Electrolyte abnormalities",
   "subtopic": "Hyperkalaemia",
   "body": "Tall, symmetrical T waves, particularly noticeable in the precordial leads, are a relatively early sign of hyperkalaemia; they are sometimes described as pinched at the base. As hyperkalaemia progresses the P waves flatten and then disappear and the QRS widens, eventually assuming a wide sine wave shape at lethal levels. Abedin's illustration contrasts a complex at normal potassium with one at 7.1 mmol/l, both from V2.",
   "criteria": [
    {
     "name": "Early",
     "value": "tall, narrow, symmetrical T waves, pinched at the base"
    },
    {
     "name": "Progressive",
     "value": "P wave flattening then disappearance; QRS widening"
    },
    {
     "name": "Terminal",
     "value": "wide sine wave pattern"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 59,
     "printed_page": 58,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.t.wave"
   ],
   "conflict": null
  },
  "sinus.anatomy": {
   "id": "sinus.anatomy",
   "topic": "Rhythm interpretation",
   "subtopic": "The sinus node and preferential pathways",
   "body": "The driving impulse arises in the P cells of the sinoatrial node, a spindle-shaped cluster of about 5000 specialised cells at the junction of the superior vena cava and the lateral right atrial wall. Other pacemaking foci, the line of fire or atrial pacemaking complex, extend along the crista terminalis; the most superior sites are the fastest and inherent rates fall as one moves caudally toward the inferior vena cava. Much of the right atrial surface is electrically silent holes - the caval openings, the fossa ovalis and the coronary sinus ostium - so excitation is channelled through preferential pathways: anterior, middle and posterior, with Bachmann's bundle connecting the atria. These are myocardial strands determined by fibre arrangement, not specialised conduction tissue.",
   "criteria": [
    {
     "name": "Sinus node",
     "value": "about 5000 P cells at the SVC-right atrial junction"
    },
    {
     "name": "Subsidiary pacemaker gradient",
     "value": "fastest superiorly, slower toward the IVC"
    },
    {
     "name": "Preferential pathways",
     "value": "anterior, middle, posterior; Bachmann's bundle between atria"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 60,
     "printed_page": 59,
     "page_basis": "interpolated"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "sinus.rhythm": {
   "id": "sinus.rhythm",
   "topic": "Rhythm interpretation",
   "subtopic": "Defining sinus rhythm",
   "body": "Sinus rhythm is determined by P wave morphology and P wave axis, not by rate. Sinus P waves are frequently biphasic in V1 and V2, but the initial deflection should be positive there; initial P wave negativity in V1 or V2 indicates ectopic origin. Abedin notes the conventional rate range of 60 to 100 is probably better given as 50 to 90 in the majority of subjects. The intrinsic sinus rate, measured after atropine and propranolol disconnect the node from autonomic modulation, is usually above 100, implying parasympathetic predominance in most people. Elderly subjects frequently show chronotropic incompetence and may not mount an appropriate sinus tachycardia in response to fever or low cardiac output.",
   "criteria": [
    {
     "name": "P wave duration",
     "value": "80-110 ms (0.08-0.11 s)"
    },
    {
     "name": "P wave axis",
     "value": "+15 to +75 degrees"
    },
    {
     "name": "Polarity",
     "value": "positive in I and II, negative in aVR, variable in III, aVL and aVF"
    },
    {
     "name": "V1 and V2",
     "value": "may be biphasic but the initial deflection must be positive"
    },
    {
     "name": "Ectopic origin",
     "value": "initial P wave negativity in V1 or V2"
    },
    {
     "name": "Conventional rate",
     "value": "60-100/min; 50-90 probably normal in most subjects"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 60,
     "printed_page": 59,
     "page_basis": "interpolated"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 61,
     "printed_page": 60,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "sinus.variants": {
   "id": "sinus.variants",
   "topic": "Rhythm interpretation",
   "subtopic": "Sinus arrhythmia, tachycardia, bradycardia, wandering pacemaker",
   "body": "Sinus arrhythmia is present when P-P variability exceeds 160 ms with all other sinus criteria met; the cyclical waxing and waning is typically entrained to respiration, is common in younger subjects, and is usually seen at slower rates because P-P intervals regularise as rate rises. Sinus tachycardia above 100 in an adult always raises the question of cause - fever, anxiety, pain, hypoxia, low cardiac output, thyrotoxicosis - and rarely exceeds 140, though it can rise above 200 in healthy young subjects; where P waves are obscured by rate it can mimic other supraventricular tachycardias. Sinus bradycardia below 60 is widely recognised as an unrealistic threshold: it is not usually significant unless the rate falls below 50, and young athletic individuals tolerate 40 or less at rest. Inappropriate sinus bradycardia, particularly in the elderly, suggests sinoatrial nodal disease, especially alongside other conduction system disease. Wandering atrial pacemaker shows changing P wave morphology, often with changes in axis, PR interval and rate, with atrial fusion beats; it is harmless. A short PR interval under 120 ms with sinus P waves is in most cases a benign normal variant unless accompanied by supraventricular tachyarrhythmias or other signs of abnormal connections.",
   "criteria": [
    {
     "name": "Sinus arrhythmia",
     "value": "P-P variability > 160 ms (0.16 s)"
    },
    {
     "name": "Sinus tachycardia",
     "value": "> 100/min; rarely exceeds 140"
    },
    {
     "name": "Sinus bradycardia",
     "value": "< 60/min; usually insignificant above 50"
    },
    {
     "name": "Short PR variant",
     "value": "PR < 120 ms; benign unless accompanied by tachyarrhythmia"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 61,
     "printed_page": 60,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 62,
     "printed_page": 61,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.af.flutter"
   ],
   "conflict": null
  },
  "sinus.sa.block": {
   "id": "sinus.sa.block",
   "topic": "Rhythm interpretation",
   "subtopic": "Sinoatrial exit block",
   "body": "Sinoatrial exit block occurs when the node forms impulses that are blocked in the transitional zone between the node and atrial myocardium. It is classified like AV block into first, second and third degree, but with two important limits: first-degree SA block cannot be diagnosed from the surface ECG because sinus node firing leaves no deflection, and for the same reason third-degree SA block cannot be distinguished from sinus arrest. In type I (Wenckebach) SA block the P-P intervals shorten progressively and the pause is less than the sum of any two preceding P-P intervals. In type II the P-P intervals are unchanged and an expected P wave suddenly fails, so the pause equals two sinus cycles; in high-grade block the pause is a multiple of the basic cycle length. Sinus arrest, by contrast, is a pause that is not a multiple of the basic sinus cycle.",
   "criteria": [
    {
     "name": "Type I SA block",
     "value": "progressively shortening P-P intervals; pause less than the sum of two preceding P-P intervals"
    },
    {
     "name": "Type II SA block",
     "value": "unchanged P-P intervals; pause equals two sinus cycles"
    },
    {
     "name": "High-grade SA block",
     "value": "three or more consecutive impulses blocked; pause a multiple of the cycle length"
    },
    {
     "name": "Sinus arrest",
     "value": "pause that is NOT a multiple of the basic sinus cycle"
    },
    {
     "name": "Not diagnosable from surface ECG",
     "value": "first-degree SA block; third-degree indistinguishable from sinus arrest"
    },
    {
     "name": "Practical clue",
     "value": "suspect type I SA block whenever clusters of P waves separated by pauses are seen"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 62,
     "printed_page": 61,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 63,
     "printed_page": 62,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.mobitz1",
    "compare.mobitz"
   ],
   "conflict": null
  },
  "sinus.sick.sinus": {
   "id": "sinus.sick.sinus",
   "topic": "Rhythm interpretation",
   "subtopic": "Sick sinus syndrome",
   "body": "Sick sinus syndrome is a constellation rather than a single rhythm, and its manifestations can follow one another within moments to hours. The tachycardia-bradycardia form is frequent and dramatic: atrial fibrillation or flutter is abruptly replaced by asystole or extreme sinus bradycardia, often with concomitant AV or intraventricular block. Sinoatrial block with AV block has been called dual or double nodal disease. Suppression of sinus impulse formation after an ectopic beat reflects prolonged sinus node recovery time; transient depression after early or repetitive depolarisation, known as overdrive suppression, is a normal response at any pacemaking site.",
   "criteria": [
    {
     "name": "Components",
     "value": "inappropriate sinus bradycardia; sinoatrial block; sinus arrest; tachy-brady syndrome; suppression of sinus rhythm by ectopic beats; sinoatrial re-entry"
    },
    {
     "name": "Normal sinus node recovery time",
     "value": "basic sinus cycle length plus 600 ms"
    },
    {
     "name": "Impaired sinus node function",
     "value": "recovery time in excess of 125% of the baseline sinus cycle length"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 63,
     "printed_page": 62,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 64,
     "printed_page": 63,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "sinus.ventriculophasic": {
   "id": "sinus.ventriculophasic",
   "topic": "Rhythm interpretation",
   "subtopic": "Ventriculophasic sinus arrhythmia",
   "body": "In some cases of third-degree AV block, P-P intervals that contain a QRS complex are shorter than those in which no QRS falls. This is ventriculophasic sinus arrhythmia, and it may rarely be seen with paced beats or premature ventricular complexes. Three explanations have been advanced: the sinus node accelerates from the mechanical pull of ventricular contraction, the ventricular beat transiently improves sinus node perfusion, or ventricular contraction causes vagal inhibition through atrial distension.",
   "criteria": [
    {
     "name": "Finding",
     "value": "P-P intervals containing a QRS are shorter than those without"
    },
    {
     "name": "Setting",
     "value": "third-degree AV block; rarely with paced beats or PVCs"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 64,
     "printed_page": 63,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.complete"
   ],
   "conflict": null
  },
  "avblock.first.degree": {
   "id": "avblock.first.degree",
   "topic": "AV blocks",
   "subtopic": "First-degree AV block",
   "body": "Any PR interval longer than 200 ms in an adult is called first-degree AV block. Abedin points out the term is a complete misnomer if block is understood as the opposite of conduction, since the atrioventricular conduction ratio remains 1:1, but notes it is firmly entrenched. Harmless prolongation is occasionally seen in children, aerobically trained athletes and the elderly. In young subjects, changes in vagal tone may make the PR interval lengthen intermittently and return to baseline, a finding called the floating PR interval.",
   "criteria": [
    {
     "name": "First-degree AV block",
     "value": "PR > 200 ms (0.20 s) in adults"
    },
    {
     "name": "Conduction ratio",
     "value": "remains 1:1"
    },
    {
     "name": "Benign in",
     "value": "children, aerobically trained athletes, the elderly"
    },
    {
     "name": "Floating PR interval",
     "value": "intermittent vagally mediated PR lengthening in young subjects"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 79,
     "printed_page": 79,
     "page_basis": "interpolated"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.intervals.pr"
   ],
   "conflict": null
  },
  "avblock.mobitz1": {
   "id": "avblock.mobitz1",
   "topic": "AV blocks",
   "subtopic": "Mobitz type I (Wenckebach)",
   "body": "Mobitz type I second-degree AV block is characterised by decremental conduction: cycles of progressive conduction delay ending in failure of transmission. The typical ECG appearance is clusters of QRS complexes separated by pauses. The interval from the first conducted beat of one group to the first conducted beat of the next is the Wenckebach cycle or period, and its conduction ratio is the number of P waves to QRS complexes. In the majority of cases the block is in the AV node.",
   "criteria": [
    {
     "name": "Mechanism",
     "value": "decremental conduction - progressive delay ending in a dropped beat"
    },
    {
     "name": "Appearance",
     "value": "clusters of QRS complexes separated by pauses"
    },
    {
     "name": "Conduction ratio",
     "value": "P waves to QRS complexes across one Wenckebach cycle"
    },
    {
     "name": "Usual site",
     "value": "the AV node in the majority of cases"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 79,
     "printed_page": 79,
     "page_basis": "interpolated"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 81,
     "printed_page": 81,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.mobitz",
    "sinus.sa.block"
   ],
   "conflict": null
  },
  "avblock.mobitz2": {
   "id": "avblock.mobitz2",
   "topic": "AV blocks",
   "subtopic": "Mobitz type II",
   "body": "In Mobitz type II second-degree AV block there is no progressive lengthening of the PR interval. Consecutively conducted P waves are followed by constant PR intervals, which may be normal or prolonged but do not lengthen before a P wave fails to conduct; conduction is often described as all-or-none. In most cases the defect is in the His bundle or bundle branches. Abedin corrects a common teaching point: it is widely taught that the presence of bundle branch block confirms type II block, but this is not the case, since either type can be observed in the bundle of His with or without concomitant fascicular or bundle branch block.",
   "criteria": [
    {
     "name": "PR intervals",
     "value": "constant before the dropped beat; no progressive lengthening"
    },
    {
     "name": "Conduction",
     "value": "all-or-none"
    },
    {
     "name": "Usual site",
     "value": "His bundle or bundle branches"
    },
    {
     "name": "Common error",
     "value": "bundle branch block does NOT confirm type II block"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 79,
     "printed_page": 79,
     "page_basis": "interpolated"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 81,
     "printed_page": 81,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.mobitz",
    "conduction.bifascicular"
   ],
   "conflict": null
  },
  "compare.mobitz": {
   "id": "compare.mobitz",
   "topic": "Differential diagnosis",
   "subtopic": "Separating Mobitz I from Mobitz II",
   "body": "Abedin is emphatic that separating type I from type II rests on examining consecutive PR intervals, and that many textbooks erroneously classify 2:1 conduction as type II, a practice he says has produced widespread misinformation and confusion. AV block with persistent 2:1 conduction may be a variant of either type, and the type cannot be specified without consecutive PR intervals to inspect. The practical consequence is firm: where the ratio is a constant 2:1 or 3:1, no attempt should be made to classify the block by type.",
   "criteria": [
    {
     "name": "Rule 1",
     "value": "if any two consecutive PR intervals in a cycle are unequal, the block is type I"
    },
    {
     "name": "Rule 2",
     "value": "if the PR interval of a conducted sinus beat after the pause is shorter than any PR before the pause, the block is type I"
    },
    {
     "name": "Constant 2:1 or 3:1",
     "value": "unclassifiable - do not assign a type"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 79,
     "printed_page": 79,
     "page_basis": "interpolated"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 80,
     "printed_page": 80,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.mobitz1",
    "avblock.mobitz2"
   ],
   "conflict": null
  },
  "avblock.highgrade": {
   "id": "avblock.highgrade",
   "topic": "AV blocks",
   "subtopic": "High-grade and paroxysmal AV block",
   "body": "High-grade or advanced second-degree AV block occurs when three or more consecutive P waves fail to conduct; in anterior wall infarction this usually represents progression of type II block, that is bilateral bundle branch block. Paroxysmal AV block is sudden loss of conduction following a premature atrial or ventricular beat or an increase in sinus rate. Other signs of conduction system disease are generally present, it often results in prolonged ventricular asystole, and conduction usually resumes only after an escape beat emerges. Abedin states it should be regarded as an equivalent of complete heart block.",
   "criteria": [
    {
     "name": "High-grade block",
     "value": "three or more consecutive P waves fail to conduct"
    },
    {
     "name": "Paroxysmal AV block triggers",
     "value": "a premature atrial or ventricular beat, or an increase in sinus rate"
    },
    {
     "name": "Significance of PAVB",
     "value": "regard as an equivalent of complete heart block"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 81,
     "printed_page": 81,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "avblock.complete": {
   "id": "avblock.complete",
   "topic": "AV blocks",
   "subtopic": "Third-degree (complete) AV block",
   "body": "Third-degree AV block is prolonged, complete loss of conduction producing AV dissociation, with independent asynchronous atrial and ventricular activity and no fixed relationship between P waves and QRS complexes. The ventricles are typically controlled by a slow, regular escape rhythm; without one, asystole occurs. The infarct setting changes both site and prognosis: complete block complicating inferior infarction sits in the AV node, is usually transient, nearly always has an escape rhythm, and is generally fast enough to prevent haemodynamic collapse, whereas in anterior infarction it represents bilateral bundle branch block, may be permanent, and escape rhythms are typically absent or slow. Outside infarction it usually represents Lenegre's sclerodegenerative disease or Lev's calcification of the valve rings; it is occasionally congenital, and acquired block should prompt a search for Lyme disease, Chagas disease, valve ring abscess, rheumatic fever or viral myocarditis, with cardiac or pericardial neoplasia a very rare cause.",
   "criteria": [
    {
     "name": "Diagnostic threshold",
     "value": "a confident diagnosis usually cannot be made unless the ventricular rate is less than 45/min"
    },
    {
     "name": "Inferior infarction",
     "value": "block in the AV node; usually transient; escape nearly always present"
    },
    {
     "name": "Anterior infarction",
     "value": "bilateral bundle branch block; may be permanent; escape absent or slow"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 81,
     "printed_page": 81,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 82,
     "printed_page": 82,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.anterior",
    "ischaemia.inferior",
    "sinus.ventriculophasic"
   ],
   "conflict": null
  },
  "avblock.dissociation": {
   "id": "avblock.dissociation",
   "topic": "AV blocks",
   "subtopic": "AV dissociation is not complete heart block",
   "body": "AV dissociation means independent asynchronous atrial and ventricular rhythms and may be transient or sustained. Complete heart block is an important cause, but Abedin stresses the terms are not synonymous. Isorhythmic AV dissociation occurs when atrial and ventricular rates are similar and conduction is impeded because impulses from the sinus node and an escape pacemaker enter the AV node simultaneously and cancel; it is most often seen when a relatively slow sinus rate coexists with an accelerated junctional rhythm, and is generally transitory. Where AV block of some degree combines with an accelerated junctional rhythm, Marriott's descriptive term block-acceleration dissociation applies.",
   "criteria": [
    {
     "name": "Key distinction",
     "value": "AV dissociation is a finding; complete heart block is one of its causes"
    },
    {
     "name": "Isorhythmic dissociation",
     "value": "similar atrial and ventricular rates; slow sinus with accelerated junctional rhythm"
    },
    {
     "name": "Block-acceleration dissociation",
     "value": "AV block plus an accelerated junctional rhythm"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 82,
     "printed_page": 82,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "avblock.wenckebach.point": {
   "id": "avblock.wenckebach.point",
   "topic": "AV blocks",
   "subtopic": "The Wenckebach point and even conduction ratios",
   "body": "As cycle length progressively shortens, continued 1:1 conduction eventually becomes physiologically impossible and a type I pattern ensues. The rate at which this occurs is the Wenckebach point. The shift from 1:1 conduction to a Wenckebach pattern as cycle length shortens is an example of decremental conduction, a property of the AV node and of certain accessory pathways. Study of atrial flutter shows that even conduction ratios predominate and sustained odd ratios are unusual; this is explained by a two-level model of the AV node in which odd-numbered impulses are blocked at the upper level and the remainder conducted 2:1 below, with concealed conduction into the second level blocking the next impulse at the first.",
   "criteria": [
    {
     "name": "Wenckebach point",
     "value": "reached in most subjects at an atrial rate between 130 and 190/min"
    },
    {
     "name": "Kosowsky type A",
     "value": "2:1 proximal, Wenckebach distal; x = (n - 2) / 2"
    },
    {
     "name": "Kosowsky type B",
     "value": "Wenckebach proximal, 2:1 distal; x = (n - 1) / 2"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 83,
     "printed_page": 83,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 84,
     "printed_page": 84,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 85,
     "printed_page": 85,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "atrial.flutter"
   ],
   "conflict": null
  },
  "avblock.skipped.p": {
   "id": "avblock.skipped.p",
   "topic": "AV blocks",
   "subtopic": "Skipped P waves",
   "body": "Very occasionally conduction during Wenckebach cycles becomes so prolonged that a blocked P wave falls within the PR interval of a previously conducted sinus beat; this is called a skipped P wave. Very long conduction times during type I block may also cause some P waves to coincide with and be masked by QRS complexes, so a cycle can contain both a partially obscured P wave and a skipped one.",
   "criteria": [
    {
     "name": "Skipped P wave",
     "value": "a blocked P wave falling within the PR interval of its conducted predecessor"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 86,
     "printed_page": 86,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "avblock.concealed": {
   "id": "avblock.concealed",
   "topic": "Conduction abnormalities",
   "subtopic": "Concealed conduction",
   "body": "An impulse that only partially traverses the conduction pathway, stopping before depolarising atria or ventricles, leaves no deflection and is therefore concealed. Its presence is inferred from its effect on subsequent beats: it alters the refractory period of the portion of the pathway it traversed, disturbing conduction of later impulses, and it passively discharges and resets pacemaking sites in its wake, suppressing later impulse formation. The classic visualisable example is an interpolated ventricular extrasystole that penetrates AV nodal tissue retrogradely and blocks there without reaching the atria, prolonging nodal refractoriness and delaying conduction of the next sinus impulse. Repetitive concealed conduction of interpolated extrasystoles can create a sequence resembling Wenckebach block. Repetitive concealed trans-septal conduction into the right bundle explains maintained aberrancy in atrial fibrillation after a short cycle.",
   "criteria": [
    {
     "name": "Why it is invisible",
     "value": "the impulse depolarises neither atria nor ventricles"
    },
    {
     "name": "How it is inferred",
     "value": "altered refractoriness of later beats; resetting of pacemaking foci"
    },
    {
     "name": "Can mimic",
     "value": "type I (Wenckebach) AV block"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 86,
     "printed_page": 86,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 87,
     "printed_page": 87,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 89,
     "printed_page": 89,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "atrial.fibrillation",
    "conduction.aberrancy"
   ],
   "conflict": null
  },
  "atrial.pac": {
   "id": "atrial.pac",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "Premature atrial complexes",
   "body": "A premature atrial complex represents firing of an ectopic atrial focus, producing a P wave that is both earlier than the next expected sinus P wave and of different morphology; these are sometimes called P prime waves. PACs usually passively discharge and reset the sinus node, giving a pause less than twice the sinus cycle length; if the ectopic impulse fails to reset the node the extrasystole is interpolated, sandwiched between two sinus beats. Because the ectopic impulse is by definition early it usually finds the distal conduction system partly or wholly refractory, so PACs are typically conducted with delay or not at all. Abedin insists that ectopic atrial beats failing to conduct are better called nonconducted PACs than blocked PACs, because block implies pathology whereas these fail for physiological reasons. The P waves of nonconducted PACs are frequently superimposed on the preceding T wave, creating subtle deformities easily overlooked, and nonconducted PACs are the most common cause of pauses in sinus rhythm.",
   "criteria": [
    {
     "name": "Definition",
     "value": "premature P wave of different morphology from the sinus P wave"
    },
    {
     "name": "Usual pause",
     "value": "less than twice the sinus cycle length (node reset)"
    },
    {
     "name": "Interpolated PAC",
     "value": "sinus node not reset; beat sandwiched between two sinus beats"
    },
    {
     "name": "Terminology",
     "value": "nonconducted PAC, not blocked PAC"
    },
    {
     "name": "Clinical point",
     "value": "the most common cause of pauses in sinus rhythm"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 90,
     "printed_page": null,
     "page_basis": "unknown"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.aberrancy"
   ],
   "conflict": null
  },
  "atrial.fibrillation": {
   "id": "atrial.fibrillation",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "Atrial fibrillation",
   "body": "Atrial fibrillation is the most common chronic rhythm disorder and the most frequently treated arrhythmia in hospital. The ECG shows a rapidly undulating baseline without discretely visible P waves; fine to coarse f waves above 300 per minute are sometimes visible, but in many chronic cases atrial activity is not visible at all, giving flatline atrial fibrillation. The consensus substrate is multiple re-entrant circuits in the left atrium. The ventricular response is invariably irregularly irregular, from repetitive concealed conduction into the distal conduction structures; multifocal atrial tachycardia is the only other atrial tachycardia that invariably does the same. Apparent regularisation of the ventricular response occurs when atrial fibrillation coexists with complete AV block and a junctional pacemaker drives the ventricles - an important trap. Lone atrial fibrillation occurs without demonstrable cardiac disease, but in the majority of cases AF is a reliable sign of heart disease, and patients with left atrial abnormality in sinus rhythm are particularly prone to develop it.",
   "criteria": [
    {
     "name": "Ventricular response",
     "value": "invariably irregularly irregular"
    },
    {
     "name": "f wave rate",
     "value": "greater than 300/min when visible"
    },
    {
     "name": "Regularised response",
     "value": "suspect coexisting complete AV block with a junctional escape rhythm"
    },
    {
     "name": "Associations",
     "value": "mitral valve disease, cardiomyopathy, pericarditis (especially after open heart surgery), acute MI, thyrotoxicosis, acute alcohol intoxication (holiday heart)"
    },
    {
     "name": "Major risks",
     "value": "cerebral embolism; may provoke ventricular fibrillation in Wolff-Parkinson-White"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 91,
     "printed_page": 92,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 92,
     "printed_page": 93,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "chamber.laa",
    "compare.af.flutter",
    "wpw.af"
   ],
   "conflict": null
  },
  "atrial.flutter": {
   "id": "atrial.flutter",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "Atrial flutter",
   "body": "Atrial flutter produces sawtooth or picket fence F waves, most clearly visible in the inferior leads and V1. Even conduction ratios are the rule, with odd ratios typically skipped, so 2:1 jumps to 4:1 and occasionally 6:1 or higher. Flutter waves often swamp T waves and may be hard to see when superimposed on the QRS, so flutter waves coinciding with QRS complexes must still be counted. Abedin gives the single most useful bedside rule: because 2:1 conduction is commonest in new untreated flutter and the atrial rate is nearly always around 300, always suspect flutter when faced with a regular supraventricular tachycardia at about 150 per minute. Flutter originates in right atrial re-entrant circuits. In counterclockwise flutter, the common form, the wavefront moves up the septum and down the lateral wall, writing inverted flutter waves inferiorly and positive ones in V1; clockwise flutter reverses this. In both, an isthmus between the tricuspid valve and the inferior vena cava is essential to the circuit and is the usual ablation target.",
   "criteria": [
    {
     "name": "Flutter rate",
     "value": "usually 240-340/min, most often 300/min"
    },
    {
     "name": "Conduction ratios",
     "value": "even ratios are the rule; odd ratios typically skipped"
    },
    {
     "name": "Bedside rule",
     "value": "regular SVT at about 150/min - suspect flutter with 2:1 conduction"
    },
    {
     "name": "Counterclockwise flutter",
     "value": "inverted F waves inferiorly, positive in V1"
    },
    {
     "name": "Ablation",
     "value": "cavotricuspid isthmus; permanently interrupts the arrhythmia in about 90% of cases"
    },
    {
     "name": "Type I vs type II",
     "value": "type I is slower and can be entrained by rapid atrial pacing; type II is 340-430/min and does not respond"
    },
    {
     "name": "Predisposing conditions",
     "value": "congestive cardiomyopathy, pericarditis after open-heart surgery, repaired right atrial congenital defects, COPD, muscular dystrophy"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 92,
     "printed_page": 93,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.wenckebach.point",
    "compare.af.flutter"
   ],
   "conflict": null
  },
  "atrial.tachycardia": {
   "id": "atrial.tachycardia",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "Atrial tachycardia",
   "body": "Tachycardia means impulse formation above 100 per minute regardless of site. Sustained atrial tachycardia is more common in children and relatively uncommon in adults, though brief asymptomatic runs are commonly seen in adults on critical care monitors. It is characterised by P waves of uniform morphology, sometimes similar to sinus P waves, and rate acceleration or warm-up at the onset is frequently noted. Atrioventricular conduction ratios of less than 1:1 are common.",
   "criteria": [
    {
     "name": "P waves",
     "value": "uniform morphology, sometimes similar to sinus"
    },
    {
     "name": "Onset",
     "value": "warm-up - rate acceleration at the beginning"
    },
    {
     "name": "Conduction",
     "value": "ratios less than 1:1 are common"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 92,
     "printed_page": 93,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 93,
     "printed_page": 94,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "compare.af.flutter": {
   "id": "compare.af.flutter",
   "topic": "Differential diagnosis",
   "subtopic": "Atrial fibrillation against atrial flutter",
   "body": "The two are separated by the baseline and by the ventricular response. Fibrillation gives a rapidly undulating baseline with no discrete atrial waves and an invariably irregularly irregular ventricular response. Flutter gives discrete sawtooth F waves at a near-constant rate around 300 per minute with even conduction ratios, so the ventricular response is usually regular. Two cautions follow from Abedin's text: a regular ventricular response in known atrial fibrillation suggests complete AV block with a junctional escape rhythm rather than conversion, and a regular narrow-complex tachycardia at about 150 per minute should be treated as flutter with 2:1 conduction until proven otherwise.",
   "criteria": [
    {
     "name": "Baseline",
     "value": "AF undulating without discrete waves; flutter discrete sawtooth F waves"
    },
    {
     "name": "Atrial rate",
     "value": "AF f waves > 300/min and irregular; flutter usually 240-340/min and regular"
    },
    {
     "name": "Ventricular response",
     "value": "AF invariably irregularly irregular; flutter usually regular with even ratios"
    },
    {
     "name": "Trap 1",
     "value": "regularised AF means complete AV block with junctional escape"
    },
    {
     "name": "Trap 2",
     "value": "regular SVT at about 150/min is flutter with 2:1 block until proven otherwise"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 91,
     "printed_page": 92,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 92,
     "printed_page": 93,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "atrial.fibrillation",
    "atrial.flutter"
   ],
   "conflict": null
  },
  "svt.avnrt": {
   "id": "svt.avnrt",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "AV nodal re-entrant tachycardia",
   "body": "AVNRT uses dual pathways connecting to the AV node. In the common slow-fast variant a premature atrial systole is initially blocked in the fast anterior pathway because of its longer refractory period, and prolonged conduction down the slow posterior pathway allows the anterior pathway to recover and conduct the impulse back. Because the rapid pathway carries retrograde conduction, P waves when visible are inverted in II, III and aVF and positive in V1 - but in most cases atrial and ventricular depolarisation are nearly simultaneous and P waves are buried in the QRS. Where atrial depolarisation lags slightly, an inverted P wave appears in the terminal QRS as a pseudo S wave; rarely atrial activation slightly precedes, giving a pseudo Q wave. AVNRT occurs almost twice as often in women, and patients with re-entrant tachycardia of any mechanism usually have their first episode in their teens or early twenties.",
   "criteria": [
    {
     "name": "Slow-fast variant",
     "value": "about 80% of AVNRT"
    },
    {
     "name": "Fast-slow variant",
     "value": "about 5%; retrograde inverted P waves follow each QRS"
    },
    {
     "name": "Slow-slow variant",
     "value": "up to 15%; P waves fall behind the QRS, hard to separate from fast-slow"
    },
    {
     "name": "Retrograde P wave polarity",
     "value": "inverted in II, III, aVF; positive in V1"
    },
    {
     "name": "Pseudo S wave",
     "value": "inverted P in the terminal QRS in II, III, aVF"
    },
    {
     "name": "Pseudo R prime",
     "value": "in lead V1"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 117,
     "printed_page": 120,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 118,
     "printed_page": 121,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.avnrt.avrt"
   ],
   "conflict": null
  },
  "svt.avrt": {
   "id": "svt.avrt",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "AV re-entrant tachycardia and concealed bypass tracts",
   "body": "In a significant fraction of the population, electrical isolation of atria and ventricles is incomplete because myocardial strands bridge the AV sulcus. Where such an accessory connection conducts antegradely in sinus rhythm it produces the fusion complex of Wolff-Parkinson-White. Many bypass tracts, however, conduct only retrogradely, so there is no pre-excitation in sinus rhythm; these are concealed bypass tracts. In AVRT the bypass tract is the retrograde limb and the AV node and His bundle the antegrade limb, giving P waves that typically fall in the ST segment of the preceding QRS, so RP is less than PR. Where the accessory connection conducts slowly - a sick bypass tract - the inverted P waves are displaced further from the QRS and RP exceeds PR.",
   "criteria": [
    {
     "name": "Typical AVRT",
     "value": "inverted P in the ST segment; RP < PR"
    },
    {
     "name": "Sick (slowly conducting) bypass tract",
     "value": "inverted P far behind the QRS; RP > PR"
    },
    {
     "name": "Concealed pathway",
     "value": "retrograde conduction only; no pre-excitation in sinus rhythm"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 117,
     "printed_page": 120,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 118,
     "printed_page": 121,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.avnrt.avrt",
    "wpw.diagnosis"
   ],
   "conflict": null
  },
  "compare.avnrt.avrt": {
   "id": "compare.avnrt.avrt",
   "topic": "Differential diagnosis",
   "subtopic": "AVNRT against AVRT",
   "body": "Abedin gives several discriminators, of which two are close to decisive. Because both atria and ventricles are indispensable to the AVRT circuit, any conduction ratio less than 1:1 rules out AVRT; AVNRT very rarely shows transient 2:1 conduction, particularly at onset, which unmasks P waves spaced equidistantly between QRS complexes. Second, because the ventricle is part of the AVRT circuit, bundle branch block on the same side as the bypass tract lengthens the circuit and measurably slows the tachycardia - so an increase in cycle length developing together with bundle branch block is diagnostic of AVRT. The mode of initiation also helps: slow-fast AVNRT is mostly initiated by atrial premature complexes and rarely by ventricular ones, while premature ventricular beats may trigger AVRT or fast-slow AVNRT, and termination by a premature ventricular beat indicates the retrograde limb is probably an accessory pathway. Response to vagal manoeuvres or adenosine localises the block: if the run ends with a P wave the block was in the AV node, if it ends with a QRS the block was in the accessory pathway.",
   "criteria": [
    {
     "name": "Conduction ratio < 1:1",
     "value": "rules out AVRT"
    },
    {
     "name": "Cycle length increase with new BBB",
     "value": "diagnostic of AVRT"
    },
    {
     "name": "SVT with LBBB aberrancy",
     "value": "AVRT in 90% of cases"
    },
    {
     "name": "Aberrancy in AVNRT",
     "value": "rare; when it occurs it does not alter rate and is nearly always RBBB"
    },
    {
     "name": "Tachycardia ends with a P wave",
     "value": "block in the AV node"
    },
    {
     "name": "Tachycardia ends with a QRS",
     "value": "block in the accessory pathway"
    },
    {
     "name": "ST depression during AVRT",
     "value": "rate-related; usually no prognostic significance"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 118,
     "printed_page": 121,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 119,
     "printed_page": 122,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 120,
     "printed_page": 123,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "svt.avnrt",
    "svt.avrt"
   ],
   "conflict": null
  },
  "svt.pjrt": {
   "id": "svt.pjrt",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "Permanent junctional reciprocating tachycardia",
   "body": "PJRT, described by Coumel in 1967, was first thought to be a form of fast-slow AVNRT but is bypass tract-mediated, generally using a slowly conducting pathway in the posterior interatrial septum with AV node-like physiology including responsiveness to autonomic tone. It is most often recognised in children and young adults, where its incessant nature makes it an important cause of tachycardia-induced cardiomyopathy that may progress to severe, irreversible congestive failure. In young patients it must be distinguished from ectopic atrial tachycardia.",
   "criteria": [
    {
     "name": "Pattern",
     "value": "incessant tachycardia interrupted by short periods of sinus rhythm"
    },
    {
     "name": "Initiation",
     "value": "by changes in sinus rate"
    },
    {
     "name": "Exercise",
     "value": "rate increases"
    },
    {
     "name": "Vagal tone",
     "value": "rate slows"
    },
    {
     "name": "P waves",
     "value": "inverted in II, III and aVF; RP > PR"
    },
    {
     "name": "Sinus rhythm",
     "value": "no pre-excitation - the pathway stays concealed"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 121,
     "printed_page": 124,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 122,
     "printed_page": 125,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "svt.sart": {
   "id": "svt.sart",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "Sinoatrial re-entrant tachycardia",
   "body": "In sinoatrial re-entrant tachycardia the sinus node and adjacent atrial myocardium form the limbs of the circuit. It tends to occur in an older age group than other re-entrant tachyarrhythmias and, unless sustained or unusually rapid, is usually asymptomatic. Prolongation of the PR interval may occur during the tachycardia.",
   "criteria": [
    {
     "name": "P waves",
     "value": "identical or very similar to sinus P waves"
    },
    {
     "name": "Onset",
     "value": "paroxysmal"
    },
    {
     "name": "Usually symptomatic only if",
     "value": "sustained or faster than 120/min"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 122,
     "printed_page": 125,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "svt.dual.pathways": {
   "id": "svt.dual.pathways",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "Multiple pathways and echo beats",
   "body": "Two anatomically separate pathways with differing conduction physiology can produce AV re-entry, echo beats, two different PR or RP intervals, or a dual ventricular response. In the common echo beat mechanism a ventricular premature beat conducts retrogradely to the atria, and the retrograde impulse then enters a second pathway and returns to the ventricles to produce a ventricular echo beat. In many cases a second pathway becomes evident only after a critical degree of conduction delay occurs in the first. Coexisting multiple pathways are fairly common: up to 30 per cent of patients with Wolff-Parkinson-White are thought to have more than one anomalous connection. Sudden cycle length changes without simultaneous bundle branch block during re-entrant tachycardia indicate more than one accessory pathway is in use.",
   "criteria": [
    {
     "name": "Alternating R-R intervals",
     "value": "alternating antegrade conduction over dual AV nodal pathways; dual accessory pathways; or retrograde conduction alternating between left bundle fascicles"
    },
    {
     "name": "Alternating R-P intervals",
     "value": "alternating retrograde conduction over two accessory pathways, or between left bundle fascicles"
    },
    {
     "name": "Multiple pathways in WPW",
     "value": "up to 30% of patients"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 120,
     "printed_page": 123,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 122,
     "printed_page": 125,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 123,
     "printed_page": 126,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "wpw.diagnosis": {
   "id": "wpw.diagnosis",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Wolff-Parkinson-White: the diagnostic triad",
   "body": "In about three per 1000 individuals the annulus fibrosus forms incompletely and unobliterated myocardial strands persist as accessory pathways, bypass tracts or Kent bundles. They may lie anywhere around the AV sulcus or septum but are most commonly along the left lateral ventricular free wall or posteroseptal, and in about 10 per cent of subjects more than one functioning connection exists. Most are found in otherwise structurally normal hearts, but right-sided congenital defects, Ebstein's anomaly in particular, are especially prone to coexist with functional accessory pathways. Abedin warns that many cases do not conform precisely to the classic criteria, presenting with normal or near-normal PR and QRS durations and very subtle delta waves, and remaining undiagnosed until arrhythmia, syncope or palpitations prompt scrutiny. ST and T wave abnormalities are also common.",
   "criteria": [
    {
     "name": "PR interval",
     "value": "< 120 ms"
    },
    {
     "name": "QRS duration",
     "value": ">= 120 ms"
    },
    {
     "name": "Delta wave",
     "value": "initial slurring of the QRS (pre-excitation component)"
    },
    {
     "name": "Fourth element",
     "value": "tachycardia"
    },
    {
     "name": "Prevalence",
     "value": "about 3 per 1000 individuals"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 125,
     "printed_page": null,
     "page_basis": "unknown"
    }
   ],
   "confidence": "high",
   "links": [
    "svt.avrt",
    "wpw.delta"
   ],
   "conflict": null
  },
  "wpw.delta": {
   "id": "wpw.delta",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Pre-excitation and the fusion complex",
   "body": "WPW is the classic example of pre-excitation: the sinus impulse bypasses the slowly conducting AV node and reaches the ventricle through the rapidly conducting anomalous connection, so ventricular depolarisation begins at the ventricular insertion of the accessory pathway and inscribes the delta wave. Delta wave polarity therefore localises the pathway. The accessory path may contribute little, giving minimal pre-excitation with a small delta wave, or carry most of ventricular activation, giving a maximally pre-excited wide QRS. Either way the QRS is a fusion beat, a hybrid of activation from two origins. The degree of pre-excitation may vary beat to beat or fluctuate cyclically, the concertina effect, and pre-excitation may be intermittent. In subjects with slowly conducting tracts, conduction may be lost altogether with age.",
   "criteria": [
    {
     "name": "Concertina effect",
     "value": "cyclical variation in the degree of pre-excitation"
    },
    {
     "name": "Concealed pathway",
     "value": "retrograde conduction only; capable of AVRT but technically not WPW, since pre-excitation is the distinguishing feature"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 125,
     "printed_page": null,
     "page_basis": "unknown"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 126,
     "printed_page": 130,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.qrs.deformities",
    "wpw.diagnosis"
   ],
   "conflict": null
  },
  "wpw.tachyarrhythmias": {
   "id": "wpw.tachyarrhythmias",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Orthodromic and antidromic tachycardia",
   "body": "As many as 80 per cent of subjects with WPW are estimated to have re-entrant tachyarrhythmias, the accessory path and the His bundle forming the two limbs of a circuit. In the majority, antegrade conduction runs through the His bundle and retrograde conduction back to the atria over the accessory path, giving a narrow-complex orthodromic tachycardia with no pre-excitation and inverted P waves usually visible in the ST segment after each QRS. Antidromic tachycardia takes the reverse route - antegrade over the accessory path, retrograde through the His bundle - so ventricular activation starts at the pathway insertion and the QRS complexes are wide.",
   "criteria": [
    {
     "name": "Orthodromic",
     "value": "antegrade via His bundle; narrow QRS; inverted P in the ST segment"
    },
    {
     "name": "Antidromic",
     "value": "antegrade via accessory pathway; wide QRS"
    },
    {
     "name": "Frequency of tachyarrhythmia in WPW",
     "value": "up to 80%"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 126,
     "printed_page": 130,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 127,
     "printed_page": 131,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "wpw.af"
   ],
   "conflict": null
  },
  "wpw.af": {
   "id": "wpw.af",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Atrial fibrillation in WPW",
   "body": "Atrial fibrillation accounts for a significant percentage of supraventricular tachycardias in WPW and does not involve a re-entrant circuit. Because the accessory pathway typically lacks the slow conduction inherent in AV nodal tissue, fibrillation impulses are preferentially conducted over the accessory path. Ventricular rates of 300 per minute or more can result, and at such rates ventricular fibrillation may supervene. Conduction exclusively over the accessory pathway produces an irregularly irregular wide-QRS tachycardia.",
   "criteria": [
    {
     "name": "ECG appearance",
     "value": "irregularly irregular wide-QRS tachycardia"
    },
    {
     "name": "Rate",
     "value": "may reach 300/min or more"
    },
    {
     "name": "Risk",
     "value": "ventricular fibrillation may supervene"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 127,
     "printed_page": 131,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 128,
     "printed_page": 132,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "atrial.fibrillation",
    "wpw.risk"
   ],
   "conflict": null,
   "aside": "AV nodal blocking drugs are dangerous in this presentation."
  },
  "wpw.localisation": {
   "id": "wpw.localisation",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Locating the accessory pathway",
   "body": "Because ablation has a significant advantage over medical management, localising the ventricular insertion before an invasive procedure is useful. Abedin gives a decision tree based on delta wave polarity across the leads and the R:S ratio in V1 and III. Lead V1 alone gives an approximate location.",
   "criteria": [
    {
     "name": "Positive delta wave in V1",
     "value": "right-sided pathway"
    },
    {
     "name": "Negative delta wave in V1",
     "value": "septal location"
    },
    {
     "name": "R > S in V1",
     "value": "left-sided pathway"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 128,
     "printed_page": 132,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "wpw.diagnosis"
   ],
   "conflict": null
  },
  "wpw.risk": {
   "id": "wpw.risk",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Risk stratification in WPW",
   "body": "Because the short refractory period of an accessory pathway can produce very high ventricular rates during atrial fibrillation, identifying those at risk matters. A positive response to any of three observations implies - but, Abedin stresses, by no means guarantees - that the accessory connection has a relatively long refractory period and that the risk of a dangerously fast ventricular response is low. Patients in whom pre-excitation is a permanent feature are at greater risk and require more precise risk stratification.",
   "criteria": [
    {
     "name": "Reassuring sign 1",
     "value": "pre-excitation is intermittent"
    },
    {
     "name": "Reassuring sign 2",
     "value": "pre-excitation disappears during exercise"
    },
    {
     "name": "Reassuring sign 3",
     "value": "the QRS normalises after intravenous ajmaline or procainamide"
    },
    {
     "name": "Caveat",
     "value": "these imply but do not guarantee low risk"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 128,
     "printed_page": 132,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 129,
     "printed_page": 133,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "wpw.af"
   ],
   "conflict": null
  },
  "wpw.mahaim": {
   "id": "wpw.mahaim",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Mahaim (atriofascicular) tachycardia",
   "body": "Mahaim tachycardia is a group of re-entrant tachycardias caused by an accessory pathway arising in the right atrium and terminating in the right ventricular free wall in or near the right bundle branch. Because ventricular activation begins in the right ventricle, the tachycardia has left bundle branch block morphology. These atriofascicular pathways account for about 3 per cent of accessory pathway-mediated tachycardias, conduct antegradely only, and have properties similar to AV nodal tissue. The baseline ECG shows at best subtle pre-excitation, such as absence of the septal q wave in I and V6 with an rS complex in III. Antidromic tachycardia with the His bundle as retrograde limb is typical, and the rapid, smooth descent of the S wave in V1 tends to distinguish it from ventricular tachycardia with LBBB morphology.",
   "criteria": [
    {
     "name": "Proportion",
     "value": "about 3% of accessory pathway-mediated tachycardias"
    },
    {
     "name": "Tachycardia morphology",
     "value": "left bundle branch block pattern"
    },
    {
     "name": "Discriminator from VT",
     "value": "rapid, smooth descent of the S wave in V1"
    },
    {
     "name": "Baseline clue",
     "value": "absent septal q in I and V6 with an rS in III"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 129,
     "printed_page": 133,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 130,
     "printed_page": 134,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.vt.svt"
   ],
   "conflict": null
  },
  "junctional.basics": {
   "id": "junctional.basics",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "Junctional complexes and rhythms",
   "body": "The AV junction includes the atrial floor adjacent to the AV valve annuli, the AV node and the penetrating portion of the His bundle. Impulses from here generally depolarise the atria retrogradely, giving P waves inverted in the inferior leads; Abedin notes P wave polarity is not a particularly accurate indicator of origin, but inverted P waves are typically described as junctional. Junctional P waves may precede, coincide with or follow the QRS, and because conduction to the ventricles is usually normal the QRS complexes are typically narrow. Abedin states a firm rule: no wide-QRS tachycardia should be labelled junctional without clear evidence of aberrant conduction or pre-existing bundle branch block. The pacemaker hierarchy explains the rates - sinus fastest, then atrial, then junctional, then ventricular - so rate of impulse formation slows as the pacing site moves distally.",
   "criteria": [
    {
     "name": "Usual junctional rate",
     "value": "around 40/min"
    },
    {
     "name": "Accelerated junctional rhythm",
     "value": "faster than the expected junctional rate but below 100/min"
    },
    {
     "name": "Junctional tachycardia",
     "value": "> 100/min; the exception in adults"
    },
    {
     "name": "Rule",
     "value": "never label a wide-QRS tachycardia junctional without evidence of aberrancy or pre-existing BBB"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 157,
     "printed_page": 161,
     "page_basis": "interpolated"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.dissociation"
   ],
   "conflict": null
  },
  "junctional.escape": {
   "id": "junctional.escape",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "Escape beats and hysteresis",
   "body": "If sinus impulse generation fails or sinus impulses are blocked, latent pacemaking sites can rescue the rhythm, the more proximal having faster rates. Escape beats emerge in response to slowing or block, so they are always late relative to sinus beats: although ectopic, an escape beat is never premature. The interval from the last conducted beat to the escape beat is the escape interval, and where it is longer than the basic sinus cycle the phenomenon is called hysteresis. Sequential escape beats form an escape rhythm, and escape beats may arise from atria, junction or ventricles. Where conducted sinus capture beats alternate with usually junctional escape beats, the result is escape-capture bigeminy.",
   "criteria": [
    {
     "name": "Defining feature of an escape beat",
     "value": "ectopic but never premature"
    },
    {
     "name": "Hysteresis",
     "value": "escape interval longer than the basic sinus cycle"
    },
    {
     "name": "Escape-capture bigeminy",
     "value": "conducted sinus capture beats alternating with junctional escape beats"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 157,
     "printed_page": 161,
     "page_basis": "interpolated"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 159,
     "printed_page": 163,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "junctional.concealed": {
   "id": "junctional.concealed",
   "topic": "Supraventricular arrhythmias",
   "subtopic": "Concealed junctional extrasystoles",
   "body": "A junctional extrasystole that fails to conduct to either atria or ventricles depolarises a segment of the conduction path without producing any deflection, but delays or blocks the subsequent sinus impulse, creating a picture superficially consistent with AV block. This is an important mimic to know, because it explains tracings that otherwise appear to break the rules of AV block classification.",
   "criteria": [
    {
     "name": "Suspect it when",
     "value": "unexpected prolongation or variability of PR intervals"
    },
    {
     "name": "Suspect it when",
     "value": "apparent type I and type II second-degree AV block on the same tracing"
    },
    {
     "name": "Suspect it when",
     "value": "apparent type II second-degree AV block with QRS complexes of normal duration"
    },
    {
     "name": "Suspect it when",
     "value": "manifest junctional extrasystoles elsewhere on the tracing"
    },
    {
     "name": "Suspect it when",
     "value": "reciprocal beats are present"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 160,
     "printed_page": 164,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.concealed",
    "compare.mobitz"
   ],
   "conflict": null
  },
  "vent.mechanisms": {
   "id": "vent.mechanisms",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Three mechanisms",
   "body": "Ventricular arrhythmias arise from sites distal to the bundle of His, and three mechanisms account for them: enhanced automaticity, where single or multiple excitable foci spontaneously form and discharge impulses; re-entry, where the impulse enters a circuit, which may be anatomically separate pathways or functionally created by disparate conduction in contiguous fibre strands (anisotropy); and triggered activity. A very small circuit is micro re-entry, one involving larger structures such as the fascicles is macro re-entry. Early after-depolarisation, a spontaneous depolarisation during phase II of the action potential, is now widely believed to be a substrate of polymorphic ventricular tachycardia.",
   "criteria": [
    {
     "name": "Mechanisms",
     "value": "enhanced automaticity; re-entry; triggered activity"
    },
    {
     "name": "Micro vs macro re-entry",
     "value": "very small circuit vs circuits involving fascicles or larger structures"
    },
    {
     "name": "Early after-depolarisation",
     "value": "phase II; substrate of polymorphic VT"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 161,
     "printed_page": 165,
     "page_basis": "interpolated"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "vent.pvc": {
   "id": "vent.pvc",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Premature ventricular complexes",
   "body": "Premature ventricular complexes are early relative to sinus beats, abnormally wide, and of different morphology and axis. Bigeminy is every other beat a ventricular extrasystole, trigeminy every third. Extrasystoles falling between two conducted sinus beats are interpolated, those with two or more morphologies are multiform and are generally assumed to arise from different sites, those in pairs are couplets and those in runs of several beats salvos. Ventricular extrasystoles usually prevent conduction of the following sinus impulse through concealed penetration of distal AV nodal tissue, so the interval containing the PVC equals two sinus cycles - the compensatory pause. Any sudden change in R-R interval tends to precipitate ventricular ectopy, and ectopic ventricular beats tend to be self-perpetuating, a tendency named the rule of bigeminy.",
   "criteria": [
    {
     "name": "QRS duration",
     "value": ">= 120 ms"
    },
    {
     "name": "Compensatory pause",
     "value": "interval containing the PVC equals two sinus cycles"
    },
    {
     "name": "Rule of bigeminy",
     "value": "ventricular ectopy tends to be self-perpetuating after a sudden cycle length change"
    },
    {
     "name": "Ventricular tachycardia",
     "value": "more than three ventricular beats in a row at a rate above 100/min"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 161,
     "printed_page": 165,
     "page_basis": "interpolated"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 162,
     "printed_page": 166,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.concealed"
   ],
   "conflict": null
  },
  "vent.vt.definitions": {
   "id": "vent.vt.definitions",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Defining and classifying VT",
   "body": "Ventricular tachycardia is three or more ventricular beats in succession at a rate above 100 per minute; short bursts are sometimes called salvos. It is classified as sustained or nonsustained and as monomorphic or polymorphic. Wide-QRS tachycardias divide into four groups, and keeping this list in mind is what stops a reflex diagnosis of VT: ventricular tachycardia; supraventricular tachycardia with pre-existing bundle branch block; supraventricular tachycardia with acceleration-dependent aberrant conduction; and pre-excitation syndromes with antegrade conduction over an accessory pathway.",
   "criteria": [
    {
     "name": "VT definition",
     "value": "three or more ventricular beats at > 100/min"
    },
    {
     "name": "Nonsustained, induced in the EP lab",
     "value": "lasting less than 30 seconds without haemodynamic collapse"
    },
    {
     "name": "Nonsustained, spontaneous",
     "value": "lasting less than 15 seconds"
    },
    {
     "name": "Four causes of wide-QRS tachycardia",
     "value": "VT; SVT with pre-existing BBB; SVT with acceleration-dependent aberrancy; pre-excitation with antegrade accessory conduction"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 162,
     "printed_page": 166,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.vt.svt"
   ],
   "conflict": null
  },
  "compare.vt.svt": {
   "id": "compare.vt.svt",
   "topic": "Differential diagnosis",
   "subtopic": "Wide-QRS tachycardia: VT against SVT",
   "body": "Abedin opens with the safety point: whatever the mechanism, any tachycardia provoking haemodynamic collapse should be cardioverted immediately. He then dismantles the most dangerous myth in the field, calling the notion that VT can be distinguished from other wide-QRS tachycardias by the patient's haemodynamic response one of the most pernicious of electrocardiography's old wives' tales: some patients tolerate VT, particularly below 170 per minute, while SVT can cause sudden collapse in otherwise healthy people. QRS width helps but is not specific. The underlying principle is that cell-to-cell transmission in VT is slower than conduction over the His-Purkinje network, so VT complexes are typically wide and slurred while normally conducted complexes are narrower and crisply inscribed. Width also depends on where depolarisation begins: a septal or fascicular origin gives a narrower complex because the ventricles depolarise more nearly simultaneously, a free wall origin a wider one. It follows that if the QRS is wider in sinus rhythm than during the tachycardia, the tachycardia likely originates from the ventricular septum. Concordance, dissociation, fusion and capture beats are the strongest positive signs, but Abedin notes their limits honestly.",
   "criteria": [
    {
     "name": "QRS > 140 ms",
     "value": "highly suggestive of VT, but not specific"
    },
    {
     "name": "QRS < 120 ms",
     "value": "favours supraventricular origin"
    },
    {
     "name": "RBBB morphology",
     "value": "more likely ventricular if QRS >= 140 ms"
    },
    {
     "name": "LBBB morphology",
     "value": "more likely ventricular if QRS >= 160 ms"
    },
    {
     "name": "Axis",
     "value": "deviation favours VT, particularly if more than 40 degrees from the sinus rhythm axis"
    },
    {
     "name": "Positive precordial concordance",
     "value": "strongly suggests VT, but can occur in antidromic tachycardia over a left posterior accessory pathway"
    },
    {
     "name": "Negative precordial concordance",
     "value": "highly suggestive of VT from the apical left ventricle"
    },
    {
     "name": "AV dissociation",
     "value": "argues strongly for VT, but strictly only excludes an atrial origin; present in about 20% of proven VT"
    },
    {
     "name": "Fusion beats",
     "value": "highly suggestive of VT but not commonly seen; a contralateral extrasystole can mimic one"
    },
    {
     "name": "Capture beats",
     "value": "uncommon, since sinus rhythm must persist and dissociation cannot be complete"
    },
    {
     "name": "Q waves during VT",
     "value": "point to re-entry in or around a previous infarct scar"
    },
    {
     "name": "History",
     "value": "wide-complex tachycardia with previous myocardial infarction is likely to be VT"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 163,
     "printed_page": 167,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 165,
     "printed_page": 169,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 166,
     "printed_page": 170,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 168,
     "printed_page": 172,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.aberrancy",
    "vent.brugada",
    "vent.kindwall"
   ],
   "conflict": null
  },
  "vent.kindwall": {
   "id": "vent.kindwall",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Kindwall criteria (LBBB morphology)",
   "body": "Where a wide-QRS tachycardia has left bundle branch block morphology, the Kindwall criteria have been demonstrated to have high predictive accuracy for a ventricular origin. The underlying observation is that the r wave in V1 is wider than expected in a true left bundle branch block pattern.",
   "criteria": [
    {
     "name": "Criterion 1",
     "value": "initial R wave greater than 30 ms (0.03 s) in V1 or V2"
    },
    {
     "name": "Criterion 2",
     "value": "a Q wave in lead V6"
    },
    {
     "name": "Criterion 3",
     "value": "more than 60 ms (0.06 s) from QRS onset to the nadir of the S wave in V1 or V2"
    },
    {
     "name": "Criterion 4",
     "value": "notching of the downstroke of the S wave in V1 or V2"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 167,
     "printed_page": 171,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.vt.svt"
   ],
   "conflict": null
  },
  "vent.brugada": {
   "id": "vent.brugada",
   "topic": "Ventricular arrhythmias",
   "subtopic": "The Brugada algorithm",
   "body": "The Brugada algorithm is a four-step approach to diagnosing VT, based partly on QRS morphology in the precordial leads. Each step that answers yes stops the algorithm with a diagnosis of VT; only passing through all four without a yes gives SVT. The RS duration is measured from the beginning of the QRS to the nadir of the S wave.",
   "criteria": [
    {
     "name": "Step 1",
     "value": "no RS complex in any precordial lead - VT"
    },
    {
     "name": "Step 2",
     "value": "RS interval > 100 ms (0.10 s) in any precordial lead - VT"
    },
    {
     "name": "Step 3",
     "value": "AV dissociation present - VT"
    },
    {
     "name": "Step 4",
     "value": "VT morphology in V1, V2 and V6 - VT; otherwise SVT"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 167,
     "printed_page": 171,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 168,
     "printed_page": 172,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.vt.svt",
    "vent.kindwall"
   ],
   "conflict": null
  },
  "vent.vt.localisation": {
   "id": "vent.vt.localisation",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Localising the VT focus",
   "body": "Ventricular tachycardia has traditionally been divided by QRS morphology in V1, and later investigation has lent qualified support. Predominantly positive complexes in V1 represent right bundle branch block morphology and VT with that morphology nearly always arises in the left ventricle; predominantly negative complexes represent left bundle branch block morphology and indicate a right ventricular or septal origin. Axis adds the second dimension: an origin at or near the base of the ventricle directs the mean axis inferiorly, giving positive complexes in the inferior leads (inferior axis), while an origin at or near the apex directs it superiorly, giving negative inferior complexes. An origin in the left posterior ventricular wall directs depolarisation anteriorly, giving positive precordial concordance.",
   "criteria": [
    {
     "name": "RBBB morphology in V1",
     "value": "left ventricular origin"
    },
    {
     "name": "LBBB morphology in V1",
     "value": "right ventricular or septal origin"
    },
    {
     "name": "Inferior axis",
     "value": "origin at or near the base of the ventricle"
    },
    {
     "name": "Superior axis",
     "value": "origin at or near the apex"
    },
    {
     "name": "Monophasic or biphasic RBBB-morphology complexes in V1",
     "value": "suggestive of VT"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 163,
     "printed_page": 167,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 164,
     "printed_page": 168,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 165,
     "printed_page": 169,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 166,
     "printed_page": 170,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "vent.arvd": {
   "id": "vent.arvd",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Arrhythmogenic right ventricular dysplasia",
   "body": "ARVD is a cardiomyopathy characterised by extensive replacement of right ventricular free wall myocardium by adipose tissue, sometimes with complete absence of the muscular layer (Uhl's anomaly). It is almost three times more common in men, and the typical presentation is a young to middle-aged man with palpitations, syncope, heart failure and ventricular tachycardia of left bundle branch block morphology. It may cause sudden cardiac death.",
   "criteria": [
    {
     "name": "Tachycardia axis",
     "value": "usually +60 to +140 degrees, may vary between episodes"
    },
    {
     "name": "Baseline ECG",
     "value": "QRS prolongation > 110 ms in V1-V3 with T wave inversion"
    },
    {
     "name": "Epsilon waves",
     "value": "small postexcitation waves after the QRS in V1-V3; visible in about 30% of subjects"
    },
    {
     "name": "Signal-averaged ECG",
     "value": "right precordial QRS duration 180-290 ms; postexcitation waves to 360 ms"
    },
    {
     "name": "Sex ratio",
     "value": "almost three times more common in men"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 168,
     "printed_page": 172,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "vent.rvot": {
   "id": "vent.rvot",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Right ventricular outflow tract tachycardia",
   "body": "RVOT tachycardia is more common in women, usually nonsustained, and rarely associated with sudden cardiac death - a benign profile that contrasts sharply with ARVD, which shares the left bundle branch block morphology. It is often triggered by exercise and generally responds well to calcium channel blockers or beta-blockers, with ablation considered if medical management fails.",
   "criteria": [
    {
     "name": "Morphology",
     "value": "left bundle branch block with inferior (normal to rightward) axis"
    },
    {
     "name": "Sex",
     "value": "more common in females"
    },
    {
     "name": "Course",
     "value": "usually nonsustained; rarely associated with sudden cardiac death"
    },
    {
     "name": "Trigger",
     "value": "often exercise"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 168,
     "printed_page": 172,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "vent.arvd"
   ],
   "conflict": null
  },
  "vent.fascicular": {
   "id": "vent.fascicular",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Bundle branch re-entry and fascicular VT",
   "body": "The bundle branches themselves can be the substrate for re-entry. Antegrade conduction usually occurs over the right bundle, so depolarisation begins in the right ventricle and the ECG shows left bundle branch block morphology; reversing the circuit gives right bundle branch block morphology. The fascicles of the left bundle can also form the circuit: in more than 90 per cent of cases antegrade conduction is over the left posterior fascicle, so the VT shows right bundle branch block morphology with superior axis, because the left anterior fascicle carries retrograde conduction. A useful distinguishing feature is that VT using the conduction structures produces narrower and more sharply inscribed complexes than VT originating from scar. VT in patients without structural heart disease is commonly classified as idiopathic.",
   "criteria": [
    {
     "name": "Common fascicular VT",
     "value": "antegrade over the left posterior fascicle in > 90%; RBBB morphology with superior axis"
    },
    {
     "name": "Reversed circuit",
     "value": "RBBB with left posterior fascicular block morphology (inferior axis)"
    },
    {
     "name": "QRS character",
     "value": "narrower and more sharply inscribed than scar-related VT"
    },
    {
     "name": "Demographics",
     "value": "more common in men; baseline ECG usually normal"
    },
    {
     "name": "Presentation",
     "value": "palpitations, dizziness, syncope induced by exercise or emotional distress"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 169,
     "printed_page": 173,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "vent.bidirectional": {
   "id": "vent.bidirectional",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Bidirectional ventricular tachycardia",
   "body": "Bidirectional VT typically shows right bundle branch block morphology in the precordial leads with alternating right and left axis deviation in the limb leads. It is particularly associated with digitalis toxicity, but also documented in Andersen-Tawil syndrome, a rare condition of QT prolongation with periodic paralysis, and in catecholaminergic polymorphic ventricular tachycardia. CPVT causes syncope induced by emotional stress or exercise, is a suspected factor in drowning deaths among competent swimmers, begins in infancy or childhood with a typically normal resting ECG, shows a slight male preponderance, and responds to beta-blockers.",
   "criteria": [
    {
     "name": "Morphology",
     "value": "RBBB pattern precordially with alternating right and left axis deviation in the limb leads"
    },
    {
     "name": "Classic association",
     "value": "digitalis toxicity"
    },
    {
     "name": "Other associations",
     "value": "Andersen-Tawil syndrome; catecholaminergic polymorphic VT"
    },
    {
     "name": "CPVT treatment",
     "value": "responds to beta-blockers"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 170,
     "printed_page": 174,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "channelopathy.lqts"
   ],
   "conflict": null
  },
  "vent.torsade": {
   "id": "vent.torsade",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Polymorphic VT and torsade de pointes",
   "body": "Polymorphic ventricular tachycardia, universally known as torsade de pointes, is characterised by changing morphology and QRS vector giving the distinctive twisting appearance. Abedin is precise about terminology: strictly, torsade de pointes should be reserved for polymorphic VT in which QT prolongation is a feature. Polymorphic VT may also occur with ischaemia or infarction, hypokalaemia and hypomagnesaemia, where bradycardia or sudden changes in R-R interval are often the triggers. At least fifty drugs, including antiarrhythmics and antibiotics, have been implicated.",
   "criteria": [
    {
     "name": "Subsets",
     "value": "normal vs prolonged QT; pause-dependent vs non pause-dependent initiation; stress-related vs non stress-related initiation"
    },
    {
     "name": "Strict definition of torsade",
     "value": "polymorphic VT with QT prolongation"
    },
    {
     "name": "Non-QT causes",
     "value": "ischaemia or infarction, hypokalaemia, hypomagnesaemia"
    },
    {
     "name": "Drugs implicated",
     "value": "at least fifty, including antiarrhythmics and antibiotics"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 170,
     "printed_page": 174,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "channelopathy.lqts",
    "fund.intervals.qt"
   ],
   "conflict": null
  },
  "vent.aivr": {
   "id": "vent.aivr",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Accelerated idioventricular rhythm",
   "body": "AIVR arises from an automatic focus and almost invariably occurs because the sinus pacemaker has slowed. AV dissociation is common but generally brief, and occasionally ventricular impulses conduct retrogradely and entrain the atria. Because the rate is slow, fusion between ventricular and sinus impulses is usually seen. The rhythm is almost always transient, typically alternating with sinus rhythm. Aside from loss of atrial kick during dissociation it rarely has haemodynamic consequences meriting intervention, so attempts to suppress it are generally not required.",
   "criteria": [
    {
     "name": "Rate",
     "value": "usually 45-100/min"
    },
    {
     "name": "Mechanism",
     "value": "automatic focus emerging as the sinus pacemaker slows"
    },
    {
     "name": "Management",
     "value": "suppression generally not required"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 170,
     "printed_page": 174,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 172,
     "printed_page": 176,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.inferior"
   ],
   "conflict": null
  },
  "vent.vf": {
   "id": "vent.vf",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Ventricular fibrillation",
   "body": "Ventricular fibrillation shows a low-amplitude undulating baseline without discrete P-QRS-T waves. Defibrillation is the only effective treatment and takes priority over other interventions, because the probability of successful defibrillation falls dramatically over time even with properly performed cardiopulmonary resuscitation. Uncorrected VF leads rapidly to ventricular asystole, a total absence of ventricular activity.",
   "criteria": [
    {
     "name": "Appearance",
     "value": "low-amplitude undulating baseline, no discrete P-QRS-T"
    },
    {
     "name": "Treatment",
     "value": "defibrillation, taking priority over other interventions"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 172,
     "printed_page": 176,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "vent.pitfalls": {
   "id": "vent.pitfalls",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Diagnostic pitfalls",
   "body": "Abedin gives two traps where the simplest clues are overlooked. A rhythm read as PVCs may on closer examination be sinus rhythm with aberrantly conducted PACs, with a pause from a nonconducted PAC to confirm it. Artifact from regular repetitive movement, sometimes called toothbrush tachycardia, can produce wide regular deflections mistaken for VT or even ventricular fibrillation; the giveaway is that the patient's native R waves march through the artifact.",
   "criteria": [
    {
     "name": "Pseudo-PVCs",
     "value": "aberrantly conducted PACs; look for a pause from a nonconducted PAC"
    },
    {
     "name": "Pseudo-VF or VT",
     "value": "movement artifact; look for native R waves marching through the tracing"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 172,
     "printed_page": 176,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "atrial.pac",
    "conduction.aberrancy"
   ],
   "conflict": null
  },
  "vent.va.conduction": {
   "id": "vent.va.conduction",
   "topic": "Ventricular arrhythmias",
   "subtopic": "Ventriculoatrial conduction and parasystole",
   "body": "Retrograde conduction from ventricles to atria is common during ventricular tachycardia and may be 1:1, with deeply inverted P waves following each QRS indicating atrial entrainment, 2:1, or even show type I Wenckebach ventriculoatrial block. The principle is that the faster pacemaker, whatever its origin, tends to usurp control, so complex forms of ventriculoatrial conduction are often met during junctional and ventricular tachycardia. Parasystole is the separate phenomenon of a protected ectopic pacemaker: normally no pacemaker is protected from another, and the sinus node keeps control by passively discharging slower sites, but a diseased segment can retain spontaneous impulse formation while acquiring protection from passive discharge, known as entrance block. Parasystolic pacemakers may be atrial, junctional or ventricular.",
   "criteria": [
    {
     "name": "Entrance block",
     "value": "the sinus impulse cannot enter the ectopic focus to discharge and reset it"
    },
    {
     "name": "Parasystole",
     "value": "a protected ectopic pacemaker competing with the sinus node"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 173,
     "printed_page": 177,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 174,
     "printed_page": 178,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "channelopathy.overview": {
   "id": "channelopathy.overview",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "The channelopathies",
   "body": "The channelopathies are caused by mutations in genes encoding ion channel proteins, and are now understood to include myotonic diseases and cystic fibrosis as well as the cardiac syndromes causing arrhythmia and sudden death. Although they represent defects in a number of different genes, they create the substrate for polymorphic ventricular tachycardia through one basic mechanism: transmural dispersion of repolarisation from electrical heterogeneity in the ventricular myocardium.",
   "criteria": [
    {
     "name": "Common mechanism",
     "value": "transmural dispersion of repolarisation from electrical heterogeneity"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 178,
     "printed_page": null,
     "page_basis": "unknown"
    }
   ],
   "confidence": "high",
   "links": [
    "vent.torsade"
   ],
   "conflict": null
  },
  "channelopathy.brugada": {
   "id": "channelopathy.brugada",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Brugada syndrome",
   "body": "Brugada syndrome, first identified in the Western literature in 1992, is due to a defect in the SCN5A gene on the short arm of chromosome 3 causing a sodium channel defect, inherited autosomal dominantly. The typical patient presents after syncope caused by polymorphic VT, with a structurally normal heart, and around 60 per cent give a family history of sudden cardiac death - so a diagnosis in one family member should prompt screening of the others. Previously known as sudden unexpected nocturnal death syndrome, it occurs worldwide but is particularly common in Southeast Asians, with a strong male preponderance; among Thais it occurs almost exclusively in males. Abedin stresses that Brugada's sign is not constant - the syndrome may be concealed, intermittent or permanent - and that even in concealed or intermittent cases the likelihood of sudden cardiac death is high, so the treatment of choice is an implantable cardioverter-defibrillator. The sodium channel dysfunction is temperature dependent in some subjects, making polymorphic VT more likely during fever, and in many it occurs at night during sleep as the heart rate slows.",
   "criteria": [
    {
     "name": "Brugada's sign (type 1)",
     "value": "J point elevation > 2 mm with ST segment coving in V1-V3, giving the QRS an RBBB morphology"
    },
    {
     "name": "Variant morphology",
     "value": "ST elevation with a saddleback deformity in V1-V3; can exist without J point or ST elevation"
    },
    {
     "name": "Associated findings",
     "value": "paroxysmal atrial fibrillation in about 10%; PR prolongation in about half"
    },
    {
     "name": "QT interval",
     "value": "prolongation is NOT a notable feature"
    },
    {
     "name": "Exercise",
     "value": "VT is not induced by exercise"
    },
    {
     "name": "Provocation",
     "value": "procainamide, flecainide or ajmaline can unmask the ST changes"
    },
    {
     "name": "Aggravating factors",
     "value": "numerous drugs, high or low serum potassium, hypercalcaemia"
    },
    {
     "name": "Treatment",
     "value": "implantable cardioverter-defibrillator"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 178,
     "printed_page": null,
     "page_basis": "unknown"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 179,
     "printed_page": 184,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "channelopathy.lqt3"
   ],
   "conflict": null
  },
  "channelopathy.sqts": {
   "id": "channelopathy.sqts",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Short QT syndrome",
   "body": "First described in 2000, short QT syndrome has been linked to defects in three genes: KCNH2, KCNQ1 and KCNJ2. Severity of symptoms is quite variable, and atrial fibrillation with a family history of sudden death, often at an early age, is common. At present an implantable cardioverter-defibrillator is the only definitive treatment.",
   "criteria": [
    {
     "name": "QTc",
     "value": "less than 300 ms"
    },
    {
     "name": "T waves",
     "value": "tend to be tall and compressed"
    },
    {
     "name": "Genes",
     "value": "KCNH2, KCNQ1, KCNJ2"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 179,
     "printed_page": 184,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "channelopathy.lqts": {
   "id": "channelopathy.lqts",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "Congenital long QT syndromes",
   "body": "Eight genetically caused long QT syndromes have been described, thought to affect about 1 in 7000 people and now recognised as an important cause of sudden cardiac death in the young. Recurrent syncope and resuscitation from sudden cardiac death mark the high-risk patient, but many with frequent self-terminating polymorphic VT are asymptomatic and unaware of their arrhythmias, and even patients without marked QT prolongation may have syncope and cardiac arrest. Two cautions Abedin states plainly: up to 15 per cent of subjects with symptomatic long QT syndrome show normal QT intervals, at least intermittently, and QT prolongation may occur as a normal variant, in myocardial ischaemia, or with electrolyte imbalance, particularly hypokalaemia. Beyond T wave morphology, T wave alternans - a beat-to-beat change in T wave polarity - is regarded as a clear signal of electrical instability. Any abrupt change in R-R interval can trigger polymorphic VT, with premature beats followed by pauses, bradycardia and AV block the best-known offenders, because sudden cycle length change accentuates inhomogeneous repolarisation.",
   "criteria": [
    {
     "name": "LQT1",
     "value": "about 50% of cases; KCNQ1 on chromosome 11; broad-based T waves; QT > 440 ms"
    },
    {
     "name": "LQT1 phenotypes",
     "value": "Romano-Ward (no deafness); Jervell and Lange-Nielsen (with deafness)"
    },
    {
     "name": "LQT1 triggers",
     "value": "sympathetic stimulation - exercise such as running or swimming, fright, anger; beta-blockers may suppress VT"
    },
    {
     "name": "LQT2",
     "value": "about 40% of cases; KCNH2 on chromosome 7; bifid or notched T waves; torsade on sympathetic stimuli"
    },
    {
     "name": "LQT4",
     "value": "ANK2 on chromosome 4; no particular T wave abnormality"
    },
    {
     "name": "LQT5",
     "value": "KCNE1 on chromosome 21; broad-based T wave"
    },
    {
     "name": "LQT6",
     "value": "KCNE2 on chromosome 21; bifid T wave"
    },
    {
     "name": "LQT7",
     "value": "KCNJ2; Andersen-Tawil syndrome - notched or bifid T waves, QT prolongation, dysmorphic features, periodic paralysis, bidirectional VT and torsade"
    },
    {
     "name": "LQT8",
     "value": "CACNA1C; Timothy syndrome - malignant ventricular arrhythmias, AV block, immune deficiency, cardiac, facial and hand abnormalities (syndactyly), autism"
    },
    {
     "name": "Important caveat",
     "value": "up to 15% of symptomatic patients have normal QT intervals at least intermittently"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 179,
     "printed_page": 184,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 180,
     "printed_page": 185,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.intervals.qt",
    "vent.bidirectional",
    "vent.torsade"
   ],
   "conflict": null
  },
  "channelopathy.lqt3": {
   "id": "channelopathy.lqt3",
   "topic": "Inherited and structural cardiac conditions",
   "subtopic": "LQT3 and its contrast with Brugada",
   "body": "LQT3 is a rare variant due to mutation of SCN5A on chromosome 3, characterised by late-appearing T waves and QT prolongation. It represents a mutation of the same sodium channel that causes Brugada syndrome, but LQT3 is a gain of function defect while Brugada is a loss of function defect. Bradycardia accentuates the effect of the defective gene, which is why polymorphic VT tends to occur during sleep in these subjects - and why beta-blockers are contraindicated here, in direct contrast to LQT1.",
   "criteria": [
    {
     "name": "Gene",
     "value": "SCN5A on chromosome 3; gain of function (Brugada is loss of function)"
    },
    {
     "name": "T waves",
     "value": "late-appearing, with QT prolongation"
    },
    {
     "name": "Timing of VT",
     "value": "during sleep, because bradycardia accentuates the defect"
    },
    {
     "name": "Beta-blockers",
     "value": "contraindicated"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 179,
     "printed_page": 184,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 180,
     "printed_page": 185,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "channelopathy.brugada",
    "channelopathy.lqts"
   ],
   "conflict": null
  },
  "drug.acquired.lqt": {
   "id": "drug.acquired.lqt",
   "topic": "Drug-related ECG changes",
   "subtopic": "Acquired long QT syndrome",
   "body": "Drug-related QT prolongation accounts for the majority of acquired long QT syndrome. Over sixty medications, as well as illicit substances such as cocaine, are known or suspected to cause torsade de pointes, and drugs that do not themselves prolong the QT interval may contribute indirectly by raising serum levels of others. Abedin offers three broad classes as a general guide while stressing they are by no means inclusive: agents affecting gastrointestinal motility, bronchodilators, muscle relaxants and other drugs acting on cell membranes may also prolong the QT. Electrolyte imbalance, particularly hypokalaemia and hypomagnesaemia, is a second important cause, and female sex, renal failure and diuretic use may contribute. Magnesium sulfate infusion is the treatment of choice for polymorphic VT, and offending medications must be identified and stopped.",
   "criteria": [
    {
     "name": "Antiarrhythmics",
     "value": "amiodarone, disopyramide, dofetilide, ibutilide, procainamide, quinidine, sotalol"
    },
    {
     "name": "Psychotropics",
     "value": "amitriptyline, chlorpromazine, haloperidol, mesoridazine, thioridazine, pimozide"
    },
    {
     "name": "Antibiotics",
     "value": "chloroquine, clarithromycin, erythromycin, halofantrine, pentamidine, sparfloxacin"
    },
    {
     "name": "Electrolytes",
     "value": "hypokalaemia and hypomagnesaemia"
    },
    {
     "name": "Other contributors",
     "value": "female sex, renal failure, diuretic use"
    },
    {
     "name": "Treatment of polymorphic VT",
     "value": "magnesium sulfate infusion; stop the offending drug"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 180,
     "printed_page": 185,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 181,
     "printed_page": 186,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.intervals.qt",
    "vent.torsade"
   ],
   "conflict": null
  },
  "pacing.hardware": {
   "id": "pacing.hardware",
   "topic": "Pacemaker ECGs",
   "subtopic": "Leads and the pacing artifact",
   "body": "A pacemaker has three basic elements: a power source, circuitry setting its functional parameters, and leads connecting it to cardiac tissue. The lead type determines what the ECG looks like, which is the practical point for interpretation. A unipolar lead has a single tip electrode, with the metallic case of the pacemaker completing the circuit, and produces a typically large pacing spike. A bipolar lead has a tip electrode for sensing and pacing plus a neighbouring ring electrode to complete the circuit, and its artifact is typically small and may be hard to see at normal gain - so absence of an obvious spike does not mean absence of pacing. Endocardial leads are placed transvenously, generally in the right ventricular apex with the atrial lead in the right atrial appendage, and correct placement is confirmed by chest radiography and by the characteristic left bundle branch block morphology on the ECG.",
   "criteria": [
    {
     "name": "Unipolar lead",
     "value": "single tip electrode, case completes the circuit; large spike"
    },
    {
     "name": "Bipolar lead",
     "value": "tip plus ring electrode; small spike, may be hard to see"
    },
    {
     "name": "Expected morphology from an RV apical lead",
     "value": "left bundle branch block pattern"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 182,
     "printed_page": 187,
     "page_basis": "interpolated"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "pacing.sensing": {
   "id": "pacing.sensing",
   "topic": "Pacemaker ECGs",
   "subtopic": "Sensing, output and thresholds",
   "body": "All pacemakers have two basic functional parameters, sensing and pacing. Sensing is the ability to detect the patient's own impulses; detection suppresses the pacemaker's impulse formation, a response called inhibition, which stops the device competing with intrinsic beats. The sensitivity scale is counter-intuitive and is the usual source of confusion: sensitivity is measured in millivolts, and increasing sensitivity means decreasing the millivolt setting. At 3 mV the pacemaker detects a smaller complex than at 4 mV, so it is more sensitive; at 20 mV most patients' intrinsic activity falls well short of the threshold, so the device will not sense native beats and will fire asynchronously. Output is the energy per impulse, measured in milliamperes, and is raised until the stimulus produces depolarisation, which is capture; the smallest current that achieves and sustains capture is the pacing threshold, and lower thresholds prolong battery life. A pacemaker that supplies a stimulus only when no intrinsic complex is sensed is in demand mode.",
   "criteria": [
    {
     "name": "Nominal sensitivity for P waves",
     "value": "1 mV"
    },
    {
     "name": "Nominal sensitivity for R waves",
     "value": "2-4 mV"
    },
    {
     "name": "Increasing sensitivity",
     "value": "decrease the millivolt setting"
    },
    {
     "name": "Impulse-to-impulse interval",
     "value": "60,000 divided by the base rate in ms; a base rate of 80/min gives 750 ms"
    },
    {
     "name": "Pitfall",
     "value": "if the electrogram vector changes, the complex may fall in that lead's null plane and be too small to detect"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 182,
     "printed_page": 187,
     "page_basis": "interpolated"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 183,
     "printed_page": 188,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "pacing.code": {
   "id": "pacing.code",
   "topic": "Pacemaker ECGs",
   "subtopic": "The generic pacemaker code",
   "body": "A five-letter code describes pacemaker function: position I the chamber paced, II the chamber sensed, III the response to sensed impulses, IV programmable functions, and V anti-arrhythmic functions. A stands for atrium, V for ventricle, D for dual (both chambers, or both triggers and inhibits), T for triggers pacing, I for inhibits pacing and O for none; in position IV, P is programmable rate and output, M multiprogrammable, C communicating; in position V, P is pacing and S shock as anti-arrhythmic functions. In DDD terminology P denotes an intrinsic atrial event, R an intrinsic ventricular event, A a paced atrial event and V a paced ventricular event, giving four states: PR, AR, PV and AV. An AR state means a paced atrial beat conducted to a native QRS; an AV state means a paced atrial beat followed by a paced ventricular beat, implying the atrial impulse could not be conducted.",
   "criteria": [
    {
     "name": "AAI",
     "value": "paces the atria, senses the atria, inhibited by a native P wave"
    },
    {
     "name": "VAT",
     "value": "senses atrial activity, which triggers a ventricular paced beat"
    },
    {
     "name": "VVI",
     "value": "paces and senses the ventricle, inhibited by a native QRS"
    },
    {
     "name": "DDD",
     "value": "paces and senses both chambers; inhibited by native events and triggered in their absence"
    },
    {
     "name": "Four DDD states",
     "value": "PR, AR, PV, AV"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 183,
     "printed_page": 188,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "pacing.intervals": {
   "id": "pacing.intervals",
   "topic": "Pacemaker ECGs",
   "subtopic": "Pacemaker intervals, cross-talk and blanking",
   "body": "The organising principle is that pacemakers are designed to mimic the behaviour of the cardiac conduction system: like the conduction system a pacemaker has refractory periods, intervals during which its sensing mechanism is unresponsive, and like the normal pathway it is reset by intrinsic activity, the response called inhibition. A pacemaker may sense its own output, an abnormal sensing called cross-talk. In dual chamber devices this is prevented by a blanking period, a brief ventricular refractory period initiated by a paced atrial event, which blinds the ventricular channel so the atrial stimulus cannot reset the ventricular pacing interval.",
   "criteria": [
    {
     "name": "Cross-talk",
     "value": "the pacemaker senses its own output"
    },
    {
     "name": "Blanking period",
     "value": "brief ventricular refractory period after a paced atrial event, preventing cross-talk"
    }
   ],
   "sources": [
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 183,
     "printed_page": 188,
     "page_basis": "running head"
    },
    {
     "book": "abedin",
     "edition": "2nd",
     "pdf_page": 184,
     "printed_page": 189,
     "page_basis": "running head"
    }
   ],
   "confidence": "high",
   "conflict": null,
   "links": []
  },
  "rate.calculation": {
   "id": "rate.calculation",
   "topic": "Heart rate calculation",
   "subtopic": "Counting the rate from the paper",
   "body": "Thaler gives the practical methods for reading rate off the paper, which Abedin does not set out. Because one large square is 0.2 seconds, successive R waves one large square apart give 300 beats per minute, two squares 150, and so on; the shortcut is to divide 300 by the number of large squares between R waves. Greater accuracy comes from counting small squares and dividing 1500 by the total. Where the second R wave falls between heavy lines the rate can be estimated between the two neighbouring values, or the division done with a fraction - R waves 4 and a quarter squares apart give 300 divided by 4.25, or about 70 per minute. For slow rates an alternative many prefer uses the 3-second interval markers along the strip: count the cycles within two such intervals, which is 6 seconds, and multiply by 10.",
   "criteria": [
    {
     "name": "Large-square method",
     "value": "300 / number of large squares between R waves"
    },
    {
     "name": "Sequence to memorise",
     "value": "1 square 300, 2 squares 150, 3 squares 100, 4 squares 75, 5 squares 60, 6 squares 50"
    },
    {
     "name": "Small-square method",
     "value": "1500 / number of small squares between R waves"
    },
    {
     "name": "6-second method",
     "value": "count cycles in two 3-second intervals and multiply by 10"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 86,
     "printed_page": 104,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 87,
     "printed_page": 105,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.paper.scale"
   ],
   "conflict": null
  },
  "thaler.pr.interval": {
   "id": "thaler.pr.interval",
   "topic": "PR interval",
   "subtopic": "Thaler on the PR interval and segment",
   "body": "Thaler defines the PR interval as the time from the start of atrial depolarisation to the start of ventricular depolarisation, including the delay at the AV node, and gives the same normal range as Abedin, adding the useful translation into paper: 3 to 5 mm. He separates the PR segment, from the end of atrial depolarisation to the beginning of ventricular depolarisation, which is usually horizontal and runs along the same baseline as the start of the P wave - the reference line that makes PR depression in pericarditis detectable.",
   "criteria": [
    {
     "name": "Normal PR interval",
     "value": "0.12 to 0.2 seconds (3 to 5 mm on the paper)"
    },
    {
     "name": "PR segment",
     "value": "usually horizontal, on the same baseline as the start of the P wave"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 44,
     "printed_page": 50,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 45,
     "printed_page": 51,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.intervals.pr",
    "pericarditis.pattern"
   ],
   "conflict": null
  },
  "thaler.lvh.criteria": {
   "id": "thaler.lvh.criteria",
   "topic": "Chamber enlargement and hypertrophy",
   "subtopic": "Thaler's LVH criteria, and where they differ from Abedin",
   "body": "Thaler notes there are about as many sets of LVH criteria as there are books about ECGs, but all reflect one theme: increased R wave amplitude in leads overlying the left ventricle and increased S wave amplitude in leads overlying the right. He states the precordial leads are generally more sensitive than the limb leads, and that the more criteria met, the greater the likelihood of hypertrophy. If only one criterion is to be learned in each group, he picks the first of each. He adds an age caveat Abedin does not give: these criteria are of little value in people under 35, who frequently have increased voltage, often from a relatively thin chest wall. Secondary repolarisation abnormalities - asymmetric T wave inversion and down-sloping ST depression - may appear later, and their development can reflect the onset of left ventricular failure.",
   "criteria": [
    {
     "name": "Precordial 1",
     "value": "R in V5 or V6 plus S in V1 or V2 exceeds 35 mm (best predictive value)"
    },
    {
     "name": "Precordial 2",
     "value": "R in V5 exceeds 26 mm"
    },
    {
     "name": "Precordial 3",
     "value": "R in V6 exceeds 18 mm"
    },
    {
     "name": "Precordial 4",
     "value": "R in V6 exceeds R in V5"
    },
    {
     "name": "Limb 1",
     "value": "R in aVL exceeds 13 mm (best of the limb criteria)"
    },
    {
     "name": "Limb 2",
     "value": "R in aVF exceeds 21 mm"
    },
    {
     "name": "Limb 3",
     "value": "R in lead I exceeds 14 mm"
    },
    {
     "name": "Limb 4",
     "value": "R in lead I plus S in lead III exceeds 25 mm"
    },
    {
     "name": "Age caveat",
     "value": "of little value under 35 years of age"
    },
    {
     "name": "Associated axis",
     "value": "left axis deviation exceeding -15 degrees is also present"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 73,
     "printed_page": 85,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 74,
     "printed_page": 86,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 77,
     "printed_page": 90,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "conflict": {
    "issue": "The two books give different numeric thresholds for the same LVH criteria",
    "abedin": "R in aVL >= 11 mm; R in aVF >= 20 mm; S in V1 + R in V5 or V6 >= 26 mm; R in I + S in III >= 25 mm; largest S + largest R >= 45 mm",
    "thaler": "R in aVL > 13 mm; R in aVF > 21 mm; R in V5 or V6 + S in V1 or V2 > 35 mm; R in I + S in III > 25 mm",
    "note": "The two agree on R in I + S in III (25 mm). They differ materially on the precordial sum (Abedin 26 mm, Thaler 35 mm) and on aVL (Abedin 11 mm, Thaler 13 mm). Neither figure is adopted in preference: both are taught, attributed, and any question built on these thresholds must name its source."
   },
   "links": [
    "chamber.lvh"
   ]
  },
  "thaler.rvh.criteria": {
   "id": "thaler.rvh.criteria",
   "topic": "Chamber enlargement and hypertrophy",
   "subtopic": "Thaler's RVH criteria",
   "body": "Thaler reduces right ventricular hypertrophy to two features, a far shorter list than Abedin's eight. The axis threshold differs between the two books.",
   "criteria": [
    {
     "name": "Axis",
     "value": "right axis deviation with the QRS axis exceeding +100 degrees"
    },
    {
     "name": "Precordial",
     "value": "R larger than S in V1, with S larger than R in V6"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 77,
     "printed_page": 90,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "conflict": {
    "issue": "Axis threshold for right ventricular hypertrophy",
    "abedin": "right axis deviation of at least +110 degrees",
    "thaler": "QRS axis exceeding +100 degrees",
    "note": "A 10 degree difference; both are recorded and neither is preferred."
   },
   "links": [
    "chamber.rvh"
   ]
  },
  "electrolyte.hyperkalaemia.thaler": {
   "id": "electrolyte.hyperkalaemia.thaler",
   "topic": "Electrolyte abnormalities",
   "subtopic": "Hyperkalaemia: the progression and its dangers",
   "body": "Thaler sets out hyperkalaemia as a progressive evolution that can culminate in ventricular fibrillation and death, and makes a point worth carrying to the bedside: the presence of ECG changes is probably a better measure of clinically significant potassium toxicity than the serum potassium level. As potassium rises the T waves peak across the whole 12-lead tracing, which can be confused with the peaked T waves of acute infarction - the distinguishing feature being distribution, since infarction changes are confined to leads over the infarct while hyperkalaemia is diffuse. With further rise the PR interval lengthens and the P wave flattens and then disappears; ultimately the QRS widens until it merges with the T wave in a sine wave pattern. Thaler adds the crucial caveat that although the changes frequently occur in this order, they do not always do so, and progression to ventricular fibrillation can occur with devastating suddenness - so any ECG change due to hyperkalaemia mandates immediate clinical attention.",
   "criteria": [
    {
     "name": "Stage 1",
     "value": "peaked T waves across the entire 12-lead tracing"
    },
    {
     "name": "Stage 2",
     "value": "PR prolongation; P wave flattens then disappears"
    },
    {
     "name": "Stage 3",
     "value": "QRS widens and merges with the T wave - sine wave pattern"
    },
    {
     "name": "Distinguishing from infarction",
     "value": "hyperkalaemia is diffuse; infarction is confined to leads over the infarct"
    },
    {
     "name": "Safety point",
     "value": "ECG change may exceed the serum level as a measure of toxicity; progression to VF can be sudden"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 204,
     "printed_page": 251,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 205,
     "printed_page": 252,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 206,
     "printed_page": 252,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 207,
     "printed_page": 253,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "electrolyte.hyperkalaemia",
    "fund.t.wave"
   ],
   "conflict": null
  },
  "electrolyte.hypokalaemia": {
   "id": "electrolyte.hypokalaemia",
   "topic": "Electrolyte abnormalities",
   "subtopic": "Hypokalaemia",
   "body": "Thaler covers hypokalaemia, which Abedin mentions only in passing as a cause of U waves. As with hyperkalaemia, the ECG may be a better measure of serious toxicity than the serum level. Three changes occur, and Thaler is explicit that they appear in no particular order. He is equally explicit that although U waves are the most characteristic feature, they are not in themselves diagnostic: other conditions produce prominent U waves, and they can be seen in patients with normal hearts and normal potassium levels.",
   "criteria": [
    {
     "name": "Change 1",
     "value": "ST segment depression"
    },
    {
     "name": "Change 2",
     "value": "flattening of the T wave"
    },
    {
     "name": "Change 3",
     "value": "appearance of a U wave"
    },
    {
     "name": "Order",
     "value": "no particular order"
    },
    {
     "name": "Caveat",
     "value": "U waves are characteristic but not diagnostic on their own"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 207,
     "printed_page": 253,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 208,
     "printed_page": 254,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.u.wave"
   ],
   "conflict": null
  },
  "electrolyte.calcium": {
   "id": "electrolyte.calcium",
   "topic": "Electrolyte abnormalities",
   "subtopic": "Calcium disorders",
   "body": "Alterations in serum calcium primarily affect the QT interval: hypocalcaemia prolongs it and hypercalcaemia shortens it. The clinical consequence follows directly from the QT material - a prolonged QT interval carries the risk of torsade de pointes.",
   "criteria": [
    {
     "name": "Hypocalcaemia",
     "value": "prolongs the QT interval"
    },
    {
     "name": "Hypercalcaemia",
     "value": "shortens the QT interval"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 208,
     "printed_page": 254,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "fund.intervals.qt",
    "ischaemia.osborne",
    "vent.torsade"
   ],
   "conflict": null
  },
  "thaler.qtc": {
   "id": "thaler.qtc",
   "topic": "QT and QTc intervals",
   "subtopic": "QTc correction and the drug safety rule",
   "body": "Thaler gives the correction method and a drug safety threshold that Abedin's rate table does not provide. Because the QT varies normally with heart rate, the corrected QT is used to assess absolute prolongation, obtained by dividing the QT interval by the square root of the R-R interval. He also sets out the management of inherited long QT: all family members need screening with resting and stress ECGs, and where the abnormality is found, beta-blockers and sometimes implantable defibrillators are recommended because the risk of sudden death is greatly increased, especially in childhood and early adulthood. Such patients must be restricted from competitive sports - though modest exercise without adrenaline bursts can be encouraged and guided by stress testing - and must never take any drug that can prolong the QT interval.",
   "criteria": [
    {
     "name": "QTc formula",
     "value": "QT divided by the square root of the R-R interval"
    },
    {
     "name": "Drug safety threshold",
     "value": "QTc should not exceed 500 ms during therapy with any QT-prolonging drug"
    },
    {
     "name": "With underlying bundle branch block",
     "value": "550 ms"
    },
    {
     "name": "Inherited long QT management",
     "value": "family screening with resting and stress ECGs; beta-blockers, sometimes ICD; no competitive sports; never a QT-prolonging drug"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 213,
     "printed_page": 260,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "conflict": {
    "issue": "How the upper limit of the QT interval is expressed",
    "abedin": "a table of upper limits of QTc against heart rate (0.42-0.43 s at rate 60, 0.39-0.40 s at rate 70, and so on)",
    "thaler": "a single QTc ceiling of 500 ms during QT-prolonging drug therapy, 550 ms with bundle branch block",
    "note": "These are not contradictory but answer different questions: Abedin defines the normal range at a given rate, Thaler a drug-safety action threshold. Both are kept, and questions must state which is being asked."
   },
   "links": [
    "channelopathy.lqts",
    "drug.acquired.lqt",
    "fund.intervals.qt"
   ]
  },
  "ischaemia.q.waves": {
   "id": "ischaemia.q.waves",
   "topic": "Myocardial ischaemia and infarction",
   "subtopic": "Normal against pathologic Q waves",
   "body": "Small Q waves occur in the left lateral leads (I, aVL, V5, V6) and occasionally in the inferior leads, especially II and III, in perfectly normal hearts; they are caused by early left-to-right depolarisation of the interventricular septum. Pathologic Q waves signifying infarction tend to be wider and deeper, and are often called significant Q waves. Thaler gives two criteria where Abedin gives only duration, so the depth ratio is the addition worth carrying. He also gives an exclusion that is easy to forget: because aVR occupies a unique position on the frontal plane it normally has a very deep Q wave, and should not be considered when assessing possible infarction.",
   "criteria": [
    {
     "name": "Significant Q wave, duration",
     "value": "greater than 0.04 seconds"
    },
    {
     "name": "Significant Q wave, depth",
     "value": "at least one third the height of the R wave in the same complex"
    },
    {
     "name": "Lead to exclude",
     "value": "aVR - normally has a very deep Q wave"
    },
    {
     "name": "Normal small Q waves",
     "value": "left lateral leads I, aVL, V5, V6; occasionally inferior II and III"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 179,
     "printed_page": 219,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 180,
     "printed_page": 220,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "conflict": {
    "issue": "How a pathologic Q wave is defined",
    "abedin": "infarction Q waves are by definition 40 ms (0.04 s) or more in duration; no depth criterion given",
    "thaler": "duration greater than 0.04 s AND depth at least one third the R wave height in the same complex",
    "note": "Not a contradiction but a difference in completeness: Thaler adds a depth requirement that Abedin omits. Applying Thaler's pair is the stricter test."
   },
   "links": [
    "fund.qrs.nomenclature",
    "ischaemia.three.markers"
   ]
  },
  "ischaemia.15.lead": {
   "id": "ischaemia.15.lead",
   "topic": "STEMI localisation",
   "subtopic": "The 15-lead ECG",
   "body": "Because no conventional lead overlies the posterior wall, Thaler notes it is a simple matter to place electrodes on the back, though it is done only rarely. The 15-lead ECG adds two V leads on the back, V8 and V9, and one on the right anterior chest wall, V4R. These have been found to detect ST elevation in many patients with suspected infarction in whom the 12-lead ECG is normal. He adds a caution that applies to every culprit-vessel statement in both books: coronary anatomy varies markedly between individuals and the vessel involved may not be what the ECG would predict.",
   "criteria": [
    {
     "name": "Additional leads",
     "value": "V8 and V9 on the back; V4R on the right anterior chest"
    },
    {
     "name": "Value",
     "value": "detects ST elevation in patients whose 12-lead ECG is normal"
    },
    {
     "name": "Caution",
     "value": "coronary anatomy varies; the culprit vessel may not match the ECG prediction"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 185,
     "printed_page": 225,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "coronary.anatomy",
    "ischaemia.posterior"
   ],
   "conflict": null
  },
  "ischaemia.inferior.q.loss": {
   "id": "ischaemia.inferior.q.loss",
   "topic": "STEMI localisation",
   "subtopic": "Inferior Q waves fade",
   "body": "Although significant Q waves persist for life after most infarctions, Thaler notes this is not necessarily true of inferior infarcts: within half a year as many as 50 per cent of these patients lose their criteria for significant Q waves. Small inferior Q waves may therefore suggest an old inferior infarct - but since small inferior Q waves are also seen in normal hearts, the clinical history must be the guide.",
   "criteria": [
    {
     "name": "Loss of criteria",
     "value": "up to 50% of inferior infarcts within half a year"
    },
    {
     "name": "Interpretation",
     "value": "small inferior Q waves may be an old inferior infarct or entirely normal; history decides"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 185,
     "printed_page": 225,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.inferior",
    "ischaemia.q.waves"
   ],
   "conflict": null
  },
  "ischaemia.poor.r.thaler": {
   "id": "ischaemia.poor.r.thaler",
   "topic": "STEMI localisation",
   "subtopic": "Poor R wave progression as an infarct sign",
   "body": "Thaler frames poor R wave progression as a positive sign of anterior infarction rather than a standalone finding: in normal hearts R wave amplitude should increase at least 1 mV per lead from V1 to V4, and often V5, and this pattern may vanish with anterior infarction. Even without significant Q waves, poor R wave progression may signify an anterior infarct. He is equally clear that it is not specific, also occurring with right ventricular hypertrophy, chronic lung disease, and - perhaps most often - improper lead placement.",
   "criteria": [
    {
     "name": "Normal progression",
     "value": "R amplitude increases at least 1 mV per lead from V1 to V4 (often V5)"
    },
    {
     "name": "Significance",
     "value": "may indicate anterior infarction even without significant Q waves"
    },
    {
     "name": "Other causes",
     "value": "right ventricular hypertrophy, chronic lung disease, improper lead placement (perhaps most often)"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 188,
     "printed_page": 228,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "conflict": {
    "issue": "How poor R wave progression is defined",
    "abedin": "diagnosed if the initial R wave in V3 is less than 2 mm tall",
    "thaler": "failure of the normal increase of at least 1 mV per lead from V1 to V4",
    "note": "Two different operational definitions of the same phenomenon - one a single lead threshold, the other a progression rate. Both are taught; a question using either must name its source."
   },
   "links": [
    "ischaemia.anterior",
    "normal.poor.r.progression"
   ]
  },
  "ischaemia.posterior.thaler": {
   "id": "ischaemia.posterior.thaler",
   "topic": "STEMI localisation",
   "subtopic": "Posterior infarction and its mimic",
   "body": "Thaler describes posterior infarcts as the mirror images of anterior infarcts: since ST elevation and Q waves cannot be sought in leads that do not exist, the diagnosis rests on ST depression and tall R waves in the anterior leads, notably V1. Because the normal V1 complex is a small R with a deep S, a tall R - particularly with ST depression - is easy to spot, and in the appropriate clinical setting an R wave of greater amplitude than the accompanying S wave is highly suggestive. A helpful corroborating clue is that the inferior wall usually shares the blood supply of the posterior wall, so evidence of inferior infarction often accompanies it. Thaler then gives the mimic that matters: R greater than S in V1 is also a criterion for right ventricular hypertrophy - but RVH also requires right axis deviation, which is not present in posterior infarction.",
   "criteria": [
    {
     "name": "Key sign",
     "value": "R wave amplitude greater than S wave amplitude in V1, with ST depression"
    },
    {
     "name": "Corroborating sign",
     "value": "accompanying inferior infarction (shared blood supply)"
    },
    {
     "name": "Separating it from RVH",
     "value": "RVH also requires right axis deviation; posterior infarction does not have it"
    },
    {
     "name": "Usual culprit vessel",
     "value": "right coronary artery"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 185,
     "printed_page": 225,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 188,
     "printed_page": 228,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 189,
     "printed_page": 229,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 191,
     "printed_page": 231,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "chamber.rvh",
    "ischaemia.inferior",
    "ischaemia.posterior"
   ],
   "conflict": null
  },
  "ischaemia.nonq.thaler": {
   "id": "ischaemia.nonq.thaler",
   "topic": "NSTEMI and ischaemic patterns",
   "subtopic": "Non-Q wave infarction and its prognosis",
   "body": "Thaler gives the same history as Abedin: it was thought Q waves required full-thickness infarction while their absence meant subendocardial infarction, but pathological studies found little consistent correlation - some transmural infarcts fail to produce Q waves and some subendocardial ones do - so the old terminology was dropped for Q wave and non-Q wave infarction. He states the ECG changes plainly and gives a prognosis that matches Abedin's: non-Q wave infarctions have a lower initial mortality but a higher risk of later infarction and death, behaving like small incomplete infarctions, which is why cardiologists take an aggressive stance with these patients.",
   "criteria": [
    {
     "name": "The only ECG changes in non-Q wave infarction",
     "value": "T wave inversion and ST segment depression"
    },
    {
     "name": "Initial mortality",
     "value": "lower than Q wave infarction"
    },
    {
     "name": "Later risk",
     "value": "higher risk of subsequent infarction and mortality"
    },
    {
     "name": "Why the old terms were dropped",
     "value": "some transmural infarcts produce no Q waves; some subendocardial ones do"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 191,
     "printed_page": 231,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 192,
     "printed_page": 232,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "ischaemia.nonq",
    "ischaemia.three.markers"
   ],
   "conflict": null
  },
  "conduction.rbbb.thaler": {
   "id": "conduction.rbbb.thaler",
   "topic": "Bundle branch blocks",
   "subtopic": "Thaler's mechanism-first account of RBBB",
   "body": "Thaler teaches bundle branch block from the depolarisation sequence rather than from a criteria list, which makes the morphology memorable. In right bundle branch block right ventricular depolarisation is delayed and does not begin until the left ventricle is almost fully depolarised. Two things follow. The total depolarisation time lengthens, so the QRS widens beyond 0.12 seconds. And in V1 and V2 the initial R and S waves are still written as the left ventricle depolarises, but when the right ventricle then depolarises unopposed by the now electrically silent left ventricle, the axis swings sharply rightward and inscribes a second R wave, R prime - the RSR prime complex whose appearance is likened to rabbit ears. Meanwhile late right ventricular depolarisation writes reciprocal late deep S waves in the left lateral leads I, aVL, V5 and V6.",
   "criteria": [
    {
     "name": "QRS duration",
     "value": "wider than 0.12 seconds"
    },
    {
     "name": "V1 and V2",
     "value": "RSR prime - rabbit ears"
    },
    {
     "name": "Left lateral leads",
     "value": "late deep S waves"
    },
    {
     "name": "Normal QRS for reference",
     "value": "less than 0.10 seconds, axis between 0 and +90 degrees"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 139,
     "printed_page": 169,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 140,
     "printed_page": 170,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 141,
     "printed_page": 171,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 150,
     "printed_page": 182,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.rbbb",
    "conduction.rbbb.activation"
   ],
   "conflict": null
  },
  "conduction.lbbb.thaler": {
   "id": "conduction.lbbb.thaler",
   "topic": "Bundle branch blocks",
   "subtopic": "Thaler's account of LBBB",
   "body": "In left bundle branch block it is left ventricular depolarisation that is delayed, so the QRS widens beyond 0.12 seconds. The leads overlying the left ventricle - I, aVL, V5 and V6 - already have tall R waves, and delayed depolarisation markedly prolongs their rise, so they become broad on top or notched; Thaler notes true rabbit ears are less common here than in right bundle branch block. Leads overlying the right ventricle show reciprocal broad deep S waves. The left ventricle is so dominant in this setting that left axis deviation may also appear.",
   "criteria": [
    {
     "name": "QRS duration",
     "value": "wider than 0.12 seconds"
    },
    {
     "name": "Left lateral leads",
     "value": "broad-topped or notched R waves; true rabbit ears less common than in RBBB"
    },
    {
     "name": "Right precordial leads",
     "value": "broad, deep S waves"
    },
    {
     "name": "Axis",
     "value": "left axis deviation may be present"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 141,
     "printed_page": 171,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "conduction.lbbb",
    "conduction.lbbb.activation"
   ],
   "conflict": null
  },
  "conduction.underachieving.blocks": {
   "id": "conduction.underachieving.blocks",
   "topic": "Conduction abnormalities",
   "subtopic": "Incomplete block and nonspecific delay",
   "body": "Thaler names the common category Abedin passes over quickly: conduction blocks that do not meet all the criteria for bundle branch or bifascicular block. He calls them blocks that underachieve, says they are extremely common, and splits them in two. A nonspecific intraventricular conduction delay is QRS widening without any other criteria for bundle branch or bifascicular block. An incomplete bundle branch block shows the morphology - rabbit ears in V1 for the right side, for example - but with a QRS duration between 0.10 and 0.12 seconds. Both are caused by the same disease processes as the complete blocks.",
   "criteria": [
    {
     "name": "Incomplete bundle branch block",
     "value": "typical morphology with QRS duration between 0.10 and 0.12 seconds"
    },
    {
     "name": "Nonspecific intraventricular conduction delay (Thaler)",
     "value": "QRS widening greater than 0.10 seconds without other criteria"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 152,
     "printed_page": 184,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "conflict": {
    "issue": "QRS threshold for nonspecific intraventricular conduction delay",
    "abedin": "QRS > 120 ms (0.12 s) without bundle branch block morphology",
    "thaler": "QRS widening greater than 0.10 seconds without other criteria",
    "note": "A real 20 ms difference. Under Thaler's definition a QRS of 0.11 s is NSIVCD; under Abedin's the same tracing is incomplete bundle branch block territory. Both definitions are recorded; no question may assume one without naming its source."
   },
   "links": [
    "conduction.nsivcd"
   ]
  },
  "conduction.bifascicular.thaler": {
   "id": "conduction.bifascicular.thaler",
   "topic": "Conduction abnormalities",
   "subtopic": "Thaler on bifascicular block",
   "body": "Thaler presents bifascicular block as the combination of right bundle branch block with one of the hemiblocks, recognised by seeing both patterns on the same tracing: the widened QRS with rabbit ears in V1 and V2, plus the axis shift in the limb leads. For left anterior hemiblock the QRS is predominantly positive in lead I and negative in aVF. Note that Thaler uses hemiblock where Abedin prefers fascicular block, and Abedin comments that hemiblock is apt only if the left bundle is thought of as two equal halves.",
   "criteria": [
    {
     "name": "RBBB component",
     "value": "QRS wider than 0.12 seconds with RSR prime in V1 and V2"
    },
    {
     "name": "Left posterior hemiblock component",
     "value": "right axis deviation"
    },
    {
     "name": "Recognising LAH on the limb leads",
     "value": "QRS predominantly positive in lead I, negative in aVF"
    },
    {
     "name": "Terminology",
     "value": "Thaler uses hemiblock; Abedin uses fascicular block"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 150,
     "printed_page": 182,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 151,
     "printed_page": 183,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 152,
     "printed_page": 184,
     "page_basis": "page marker"
    }
   ],
   "confidence": "needs-review",
   "conflict": {
    "issue": "Thaler's stated axis range for left anterior hemiblock is corrupted in this digital edition",
    "abedin": "left axis deviation, -30 to -90 degrees",
    "thaler": "the file renders the same criterion two different ways: 'between -30 and +190' on PDF p149 and 'between -30 and +90 degrees' on PDF p150",
    "note": "FILE CORRUPTION, NOT AN AUTHOR ERROR, AND NOT CORRECTED HERE. Two mutually inconsistent renderings of one criterion in the same book point to the digital conversion, not the text. A systematic scan of the file confirms the pattern: it also renders RSR-prime as 'RSR9', substituting a digit for a symbol, so the minus sign of -90 has most likely become '+90' and '+190'. Neither printed value is left axis deviation at all. Consequence for the build: Thaler's LAH axis figure is quarantined, no question may be generated from it, and Abedin's -30 to -90 is used wherever a working value is needed, with the source named."
   },
   "links": [
    "conduction.bifascicular",
    "conduction.lafb"
   ]
  },
  "pathway.eleven.steps": {
   "id": "pathway.eleven.steps",
   "topic": "Clinical ECG interpretation",
   "subtopic": "Thaler's 11-step method",
   "body": "Thaler sets out an explicit 11-step method for reading an ECG, divided into data gathering (steps 1 to 4) and diagnoses (steps 5 to 11). This is the textbook's own pathway and is the spine of the platform's interpretation lab. Two features are worth noting. Steps 6 to 8 all look for disturbances of conduction, so they form a block. And step 11 is 'Utter confusion' - Thaler ends the method by asking whether there is anything on the tracing you do not understand, and telling the reader never to hesitate to ask for assistance. A textbook that builds not-knowing into its own method is worth following on that point.",
   "criteria": [
    {
     "name": "Step 1 - Standardization",
     "value": "check the standardization mark is 10 mm high (10 mm = 1 mV) and the paper speed is correct"
    },
    {
     "name": "Step 2 - Heart rate",
     "value": "determine the rate"
    },
    {
     "name": "Step 3 - Intervals",
     "value": "measure the PR and QT intervals and the QRS width"
    },
    {
     "name": "Step 4 - QRS axis",
     "value": "normal, or is there axis deviation"
    },
    {
     "name": "Step 5 - Rhythm",
     "value": "always ask the Four Questions"
    },
    {
     "name": "Step 6 - AV block",
     "value": "apply the AV block criteria"
    },
    {
     "name": "Step 7 - Bundle branch block or hemiblock",
     "value": "apply those criteria"
    },
    {
     "name": "Step 8 - Preexcitation",
     "value": "apply the preexcitation criteria"
    },
    {
     "name": "Step 9 - Enlargement and hypertrophy",
     "value": "apply the criteria for both atrial enlargement and ventricular hypertrophy"
    },
    {
     "name": "Step 10 - Coronary artery disease",
     "value": "look for Q waves and ST and T changes; not all such changes reflect coronary disease, so know the differential"
    },
    {
     "name": "Step 11 - Utter confusion",
     "value": "is there anything you do not understand? never hesitate to ask for assistance"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 226,
     "printed_page": 276,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 227,
     "printed_page": 277,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "pathway.four.questions"
   ],
   "conflict": null
  },
  "pathway.four.questions": {
   "id": "pathway.four.questions",
   "topic": "Rhythm interpretation",
   "subtopic": "Thaler's Four Questions",
   "body": "Thaler reduces the assessment of any rhythm disturbance to four questions, and says they should become an intrinsic part of your thinking. Questions 1 and 2 together make the important distinction of whether an arrhythmia is ventricular or supraventricular. The emphasis in question 1 is on the word normal: normal-appearing P waves with a normal axis put the origin almost certainly within the atria, absent P waves put it below the atria, and P waves with an abnormal axis may reflect retrograde activation from below. Thaler adds his own caveat that the wide-narrow distinction, although very useful, cannot be fully relied on to assess the origin of an arrhythmia. He is also unusually candid about the limits of the whole subject: difficult arrhythmias are difficult for everyone, including expert electrocardiographers, and sometimes it is impossible to identify what a particular rhythm is.",
   "criteria": [
    {
     "name": "Question 1",
     "value": "are normal P waves present?"
    },
    {
     "name": "Question 2",
     "value": "are the QRS complexes narrow (< 0.12 s) or wide (> 0.12 s)?"
    },
    {
     "name": "Question 3",
     "value": "what is the relationship between the P waves and the QRS complexes?"
    },
    {
     "name": "Question 4",
     "value": "is the rhythm regular or irregular?"
    },
    {
     "name": "Normal sinus rhythm answers",
     "value": "yes; narrow; one P per QRS; essentially regular"
    },
    {
     "name": "What Q1 and Q2 settle",
     "value": "whether the arrhythmia is ventricular or supraventricular"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 97,
     "printed_page": 118,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 98,
     "printed_page": 119,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 88,
     "printed_page": 107,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "compare.vt.svt",
    "pathway.eleven.steps"
   ],
   "conflict": null
  },
  "arrhythmia.five.types": {
   "id": "arrhythmia.five.types",
   "topic": "Rhythm interpretation",
   "subtopic": "The basic types of rhythm disturbance",
   "body": "Thaler organises the whole subject of arrhythmia around a short list of mechanisms. In the chapter text he gives five: arrhythmias of sinus origin, where activity follows the usual pathways but is too fast, too slow or irregular; ectopic rhythms, originating from a focus other than the sinus node; re-entrant arrhythmias, where activity is trapped in an electrical racetrack whose shape and boundaries are set by anatomic or electrical features, and which can occur anywhere in the heart; conduction blocks, where sinus activity follows the usual pathways but meets unexpected blocks and delays; and preexcitation syndromes, where activity follows accessory pathways that bypass the normal ones. He notes that all the clinically important nonsinus arrhythmias are either ectopic or re-entrant in origin.",
   "criteria": [
    {
     "name": "Type 1",
     "value": "arrhythmias of sinus origin"
    },
    {
     "name": "Type 2",
     "value": "ectopic rhythms"
    },
    {
     "name": "Type 3",
     "value": "re-entrant arrhythmias"
    },
    {
     "name": "Type 4",
     "value": "conduction blocks"
    },
    {
     "name": "Type 5",
     "value": "preexcitation syndromes"
    },
    {
     "name": "Re-entry model",
     "value": "two adjacent pathways normally conduct equally; conduction through one is slowed; current down the other turns back and conducts retrogradely, establishing the loop"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 88,
     "printed_page": 107,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 96,
     "printed_page": 117,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "conflict": {
    "issue": "Thaler's own count of the basic arrhythmia types differs between the chapter and the summary",
    "abedin": "does not use this classification",
    "thaler": "the chapter text gives five types including re-entrant arrhythmias; the end-of-book summary lists only four, omitting re-entrant arrhythmias",
    "note": "An internal inconsistency within one book, not a disagreement between books. The chapter's list of five is the fuller one and the summary appears to be an abridgement, but the discrepancy is recorded rather than resolved. No question may ask how many basic types there are."
   },
   "links": [
    "pathway.four.questions"
   ]
  },
  "escape.rates": {
   "id": "escape.rates",
   "topic": "Rhythm interpretation",
   "subtopic": "Intrinsic escape rates",
   "body": "Thaler gives the intrinsic rates that make an escape rhythm recognisable. Virtually all myocardial cells can act as pacemakers; ordinarily the fastest drives the heart, and the sinus node overdrives its competitors by delivering depolarisation throughout the myocardium before they complete their own more leisurely spontaneous depolarisation. When the sinus node fails, these other pacemakers spring into action as escape beats. In complete heart block the ventricles generate an escape rhythm Thaler calls an inadequate 30 to 45 per minute, and the two chambers then beat at their own intrinsic rates. On the strip, P waves march across at their usual rate bearing no relationship to QRS complexes appearing at a much slower escape rate, and those complexes look wide and bizarre because they arise from a ventricular source.",
   "criteria": [
    {
     "name": "Atrial intrinsic rate",
     "value": "about 60 to 100/min"
    },
    {
     "name": "Idioventricular escape rate",
     "value": "30 to 45/min"
    },
    {
     "name": "Appearance in complete heart block",
     "value": "P waves marching through at their own rate; wide, bizarre QRS complexes at a much slower rate"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 90,
     "printed_page": 109,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 136,
     "printed_page": 164,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "links": [
    "avblock.complete",
    "junctional.basics",
    "junctional.escape"
   ],
   "conflict": null
  },
  "sinus.rate.causes.thaler": {
   "id": "sinus.rate.causes.thaler",
   "topic": "Rhythm interpretation",
   "subtopic": "Causes of sinus tachycardia and bradycardia",
   "body": "Thaler takes the conventional rate range of 60 to 100 and stresses that both tachycardia and bradycardia can be normal or pathological. Strenuous exercise speeds the rate past 100, and resting rates below 60 are typical in well-conditioned athletes. On the other hand, sinus tachycardia occurs in congestive heart failure and severe lung disease, and can be the only presenting sign of hyperthyroidism. He makes a point worth remembering in acute care: sinus bradycardia is the most common rhythm disturbance seen in the early stages of acute myocardial infarction, and in otherwise healthy people it can result from enhanced vagal tone and cause fainting. Sinus arrhythmia is most often a normal phenomenon reflecting variation with respiration - inspiration accelerates the rate and expiration slows it.",
   "criteria": [
    {
     "name": "Normal sinus range (Thaler)",
     "value": "60 to 100/min"
    },
    {
     "name": "Sinus tachycardia causes",
     "value": "exercise; congestive heart failure; severe lung disease; may be the only sign of hyperthyroidism"
    },
    {
     "name": "Sinus bradycardia",
     "value": "most common rhythm disturbance in early acute myocardial infarction; also enhanced vagal tone in healthy people"
    },
    {
     "name": "Sinus arrhythmia",
     "value": "inspiration accelerates, expiration slows"
    }
   ],
   "sources": [
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 88,
     "printed_page": 107,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 89,
     "printed_page": 108,
     "page_basis": "page marker"
    },
    {
     "book": "thaler",
     "edition": "5th",
     "pdf_page": 90,
     "printed_page": 109,
     "page_basis": "page marker"
    }
   ],
   "confidence": "high",
   "conflict": {
    "issue": "The normal sinus rate range",
    "abedin": "conventionally 60-100/min, but adds that 50-90 is probably normal in the majority of subjects",
    "thaler": "60 to 100/min, without qualification",
    "note": "A difference of emphasis rather than contradiction: Abedin questions the conventional range, Thaler states it. Both are kept."
   },
   "links": [
    "ischaemia.inferior",
    "sinus.variants"
   ]
  }
 },
 "lessons": [
  {
   "lesson_id": "L01",
   "topic": "ECG fundamentals",
   "item_ids": [
    "fund.measurement.caution",
    "fund.paper.scale"
   ],
   "n_items": 2,
   "n_criteria": 6,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L02",
   "topic": "ECG paper, calibration and leads",
   "item_ids": [
    "fund.leads.precordial"
   ],
   "n_items": 1,
   "n_criteria": 6,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L03",
   "topic": "Cardiac electrophysiology",
   "item_ids": [
    "fund.sequence.excitation",
    "fund.supernormal",
    "normal.activation.vectors"
   ],
   "n_items": 3,
   "n_criteria": 6,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L04",
   "topic": "The normal electrocardiogram",
   "item_ids": [
    "normal.low.voltage",
    "normal.poor.r.progression",
    "normal.features",
    "normal.transition"
   ],
   "n_items": 4,
   "n_criteria": 15,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L05",
   "topic": "Heart rate calculation",
   "item_ids": [
    "rate.calculation"
   ],
   "n_items": 1,
   "n_criteria": 4,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L06",
   "topic": "Rhythm interpretation",
   "item_ids": [
    "sinus.rate.causes.thaler",
    "sinus.rhythm",
    "escape.rates",
    "fund.intervals.rr.pp",
    "sinus.sick.sinus",
    "sinus.sa.block",
    "sinus.variants",
    "pathway.four.questions",
    "arrhythmia.five.types",
    "sinus.anatomy",
    "sinus.ventriculophasic"
   ],
   "n_items": 11,
   "n_criteria": 45,
   "n_conflicts": 2
  },
  {
   "lesson_id": "L07",
   "topic": "P-wave analysis",
   "item_ids": [
    "pwave.normal"
   ],
   "n_items": 1,
   "n_criteria": 4,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L08",
   "topic": "PR interval",
   "item_ids": [
    "fund.intervals.pr",
    "thaler.pr.interval"
   ],
   "n_items": 2,
   "n_criteria": 5,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L09",
   "topic": "QRS complex and morphology",
   "item_ids": [
    "fund.qrs.amplitude",
    "fund.qrs.duration",
    "fund.qrs.deformities",
    "fund.qrs.nomenclature"
   ],
   "n_items": 4,
   "n_criteria": 13,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L10",
   "topic": "Cardiac axis",
   "item_ids": [
    "chamber.rad.causes",
    "axis.three.questions",
    "axis.memory.aid",
    "axis.leads.frontal",
    "axis.hexaxial",
    "axis.three.rules"
   ],
   "n_items": 6,
   "n_criteria": 17,
   "n_conflicts": 1
  },
  {
   "lesson_id": "L11",
   "topic": "QT and QTc intervals",
   "item_ids": [
    "fund.intervals.qt",
    "thaler.qtc"
   ],
   "n_items": 2,
   "n_criteria": 8,
   "n_conflicts": 1
  },
  {
   "lesson_id": "L12",
   "topic": "ST-segment interpretation",
   "item_ids": [
    "ischaemia.st.t.markers",
    "fund.intervals.st"
   ],
   "n_items": 2,
   "n_criteria": 7,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L13",
   "topic": "T-wave abnormalities",
   "item_ids": [
    "fund.t.wave"
   ],
   "n_items": 1,
   "n_criteria": 5,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L14",
   "topic": "U waves",
   "item_ids": [
    "fund.u.wave"
   ],
   "n_items": 1,
   "n_criteria": 2,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L15",
   "topic": "Chamber enlargement and hypertrophy",
   "item_ids": [
    "chamber.laa",
    "chamber.lvh",
    "chamber.raa",
    "chamber.rvh",
    "thaler.lvh.criteria",
    "thaler.rvh.criteria",
    "chamber.vat",
    "chamber.voltage.factors"
   ],
   "n_items": 8,
   "n_criteria": 39,
   "n_conflicts": 2
  },
  {
   "lesson_id": "L16",
   "topic": "Conduction abnormalities",
   "item_ids": [
    "conduction.aberrancy",
    "avblock.concealed",
    "conduction.anatomy",
    "conduction.underachieving.blocks",
    "conduction.bifascicular",
    "conduction.nsivcd",
    "conduction.bifascicular.thaler",
    "conduction.vat"
   ],
   "n_items": 8,
   "n_criteria": 26,
   "n_conflicts": 2
  },
  {
   "lesson_id": "L17",
   "topic": "Bundle branch blocks",
   "item_ids": [
    "conduction.lbbb",
    "conduction.rbbb",
    "conduction.lbbb.thaler",
    "conduction.rbbb.thaler",
    "conduction.lbbb.activation",
    "conduction.rbbb.activation"
   ],
   "n_items": 6,
   "n_criteria": 19,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L18",
   "topic": "Fascicular blocks",
   "item_ids": [
    "conduction.lafb",
    "conduction.lpfb"
   ],
   "n_items": 2,
   "n_criteria": 9,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L19",
   "topic": "AV blocks",
   "item_ids": [
    "avblock.dissociation",
    "avblock.first.degree",
    "avblock.highgrade",
    "avblock.mobitz1",
    "avblock.mobitz2",
    "avblock.skipped.p",
    "avblock.wenckebach.point",
    "avblock.complete"
   ],
   "n_items": 8,
   "n_criteria": 25,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L20",
   "topic": "Supraventricular arrhythmias",
   "item_ids": [
    "svt.avnrt",
    "svt.avrt",
    "atrial.fibrillation",
    "atrial.flutter",
    "atrial.tachycardia",
    "junctional.concealed",
    "junctional.escape",
    "junctional.basics",
    "svt.dual.pathways",
    "svt.pjrt",
    "atrial.pac",
    "svt.sart"
   ],
   "n_items": 12,
   "n_criteria": 53,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L21",
   "topic": "Ventricular arrhythmias",
   "item_ids": [
    "vent.aivr",
    "vent.bidirectional",
    "vent.fascicular",
    "vent.vt.definitions",
    "vent.pitfalls",
    "vent.kindwall",
    "vent.vt.localisation",
    "vent.torsade",
    "vent.pvc",
    "vent.rvot",
    "vent.brugada",
    "vent.mechanisms",
    "vent.vf",
    "vent.va.conduction"
   ],
   "n_items": 14,
   "n_criteria": 50,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L22",
   "topic": "Myocardial ischaemia and infarction",
   "item_ids": [
    "coronary.anatomy",
    "ischaemia.stages",
    "ischaemia.q.waves",
    "ischaemia.three.markers",
    "ischaemia.resting.ecg",
    "ischaemia.prinzmetal",
    "ischaemia.wellens",
    "ischaemia.history"
   ],
   "n_items": 8,
   "n_criteria": 32,
   "n_conflicts": 1
  },
  {
   "lesson_id": "L23",
   "topic": "STEMI localisation",
   "item_ids": [
    "ischaemia.anterior",
    "ischaemia.inferior.q.loss",
    "ischaemia.inferior",
    "ischaemia.lateral",
    "ischaemia.poor.r.thaler",
    "ischaemia.posterior.thaler",
    "ischaemia.posterior",
    "ischaemia.localisation",
    "ischaemia.15.lead"
   ],
   "n_items": 9,
   "n_criteria": 30,
   "n_conflicts": 1
  },
  {
   "lesson_id": "L24",
   "topic": "NSTEMI and ischaemic patterns",
   "item_ids": [
    "ischaemia.nonq",
    "ischaemia.nonq.thaler"
   ],
   "n_items": 2,
   "n_criteria": 7,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L25",
   "topic": "Pericarditis and myocarditis patterns",
   "item_ids": [
    "pericarditis.pattern"
   ],
   "n_items": 1,
   "n_criteria": 7,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L26",
   "topic": "Electrolyte abnormalities",
   "item_ids": [
    "electrolyte.calcium",
    "electrolyte.hyperkalaemia",
    "electrolyte.hyperkalaemia.thaler",
    "electrolyte.hypokalaemia"
   ],
   "n_items": 4,
   "n_criteria": 15,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L27",
   "topic": "Drug-related ECG changes",
   "item_ids": [
    "drug.acquired.lqt"
   ],
   "n_items": 1,
   "n_criteria": 6,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L28",
   "topic": "Pacemaker ECGs",
   "item_ids": [
    "pacing.hardware",
    "pacing.intervals",
    "pacing.sensing",
    "pacing.code"
   ],
   "n_items": 4,
   "n_criteria": 15,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L29",
   "topic": "Inherited and structural cardiac conditions",
   "item_ids": [
    "vent.arvd",
    "wpw.af",
    "channelopathy.brugada",
    "channelopathy.lqts",
    "channelopathy.lqt3",
    "wpw.localisation",
    "wpw.mahaim",
    "wpw.tachyarrhythmias",
    "wpw.delta",
    "wpw.risk",
    "channelopathy.sqts",
    "channelopathy.overview",
    "wpw.diagnosis"
   ],
   "n_items": 13,
   "n_criteria": 55,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L30",
   "topic": "Special ECG patterns",
   "item_ids": [
    "special.early.repolarisation",
    "ischaemia.sah",
    "ischaemia.osborne"
   ],
   "n_items": 3,
   "n_criteria": 12,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L31",
   "topic": "Differential diagnosis",
   "item_ids": [
    "compare.avnrt.avrt",
    "compare.af.flutter",
    "compare.stemi.pericarditis",
    "compare.mobitz",
    "compare.vt.svt"
   ],
   "n_items": 5,
   "n_criteria": 31,
   "n_conflicts": 0
  },
  {
   "lesson_id": "L32",
   "topic": "Clinical ECG interpretation",
   "item_ids": [
    "pathway.eleven.steps"
   ],
   "n_items": 1,
   "n_criteria": 11,
   "n_conflicts": 0
  }
 ],
 "questions": [
  {
   "qid": "AB-Q-1.1",
   "test": "Self-Assessment Test 1",
   "stem": "An equiphasic (RS) complex seen in lead V2 is an indication of",
   "options": [
    {
     "letter": "a",
     "text": "early transition"
    },
    {
     "letter": "b",
     "text": "normal transition"
    },
    {
     "letter": "c",
     "text": "late transition"
    }
   ],
   "correct": "a",
   "answer": "early transition",
   "src": "book",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.2",
   "test": "Self-Assessment Test 1",
   "stem": "Depolarization of the left ventricular septum writes . . . in lead V1 and . . . in leads I and aVL",
   "options": [
    {
     "letter": "a",
     "text": "a small initial r wave . . . a small initial q wave"
    },
    {
     "letter": "b",
     "text": "a transition (RS) complex . . . a small initial q wave"
    },
    {
     "letter": "c",
     "text": "a small initial r wave . . . a transition (RS) complex"
    },
    {
     "letter": "d",
     "text": "a small initial q wave . . . a small initial r wave"
    }
   ],
   "correct": "a",
   "answer": "b, a: a small initial r wave in V1, and a small initial q wave in I and aVL",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.3",
   "test": "Self-Assessment Test 1",
   "stem": "Is this electrocardiogram normal? If not, why not?",
   "options": [
    {
     "letter": "a",
     "text": "AV block, type I (Wenckebach)"
    },
    {
     "letter": "b",
     "text": "First-degree AV block"
    },
    {
     "letter": "c",
     "text": "Normal electrocardiogram"
    },
    {
     "letter": "d",
     "text": "Third-degree AV block"
    }
   ],
   "correct": "b",
   "answer": "The PR interval is prolonged (260 msec). Otherwise normal. Normal axis, +25 to +35°",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-1.3",
   "image": "abedin/abedin_1_3.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.4",
   "test": "Self-Assessment Test 1",
   "stem": "The sides of Einthoven’s triangle are formed by which leads?",
   "options": [
    {
     "letter": "a",
     "text": "II, III, aVF"
    },
    {
     "letter": "b",
     "text": "I, II, III"
    },
    {
     "letter": "c",
     "text": "aVR, aVL, aVF"
    }
   ],
   "correct": "b",
   "answer": "I, II, III",
   "src": "book",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.5",
   "test": "Self-Assessment Test 1",
   "stem": "What is the frontal plane axis?",
   "options": [
    {
     "letter": "a",
     "text": "Borderline left axis, 0 to −10°"
    },
    {
     "letter": "b",
     "text": "Right axis deviation, +115 to +125°"
    },
    {
     "letter": "c",
     "text": "Normal axis, +70 to +80°"
    },
    {
     "letter": "d",
     "text": "Left axis deviation, −35 to −45°"
    }
   ],
   "correct": "d",
   "answer": "Left axis deviation, −35 to −45°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": "AB-1.5",
   "image": "abedin/abedin_1_5.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.6",
   "test": "Self-Assessment Test 1",
   "stem": "The positive pole of lead III is in the quadrant of",
   "options": [
    {
     "letter": "a",
     "text": "normal axis"
    },
    {
     "letter": "b",
     "text": "right axis deviation"
    },
    {
     "letter": "c",
     "text": "left axis deviation"
    }
   ],
   "correct": "b",
   "answer": "right axis deviation",
   "src": "book",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.7",
   "test": "Self-Assessment Test 1",
   "stem": "What is the frontal plane axis?",
   "options": [
    {
     "letter": "a",
     "text": "Right axis deviation, +105 to +115°"
    },
    {
     "letter": "b",
     "text": "Left axis deviation, −35 to −45°"
    },
    {
     "letter": "c",
     "text": "Borderline left axis, 0 to −10°"
    },
    {
     "letter": "d",
     "text": "Normal axis, +70 to +80°"
    }
   ],
   "correct": "a",
   "answer": "Right axis deviation, +105 to +115°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": "AB-1.7",
   "image": "abedin/abedin_1_7.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.8",
   "test": "Self-Assessment Test 1",
   "stem": "The T wave in lead V1 in adults may normally be",
   "options": [
    {
     "letter": "a",
     "text": "positive only"
    },
    {
     "letter": "b",
     "text": "positive or biphasic"
    },
    {
     "letter": "c",
     "text": "positive, biphasic, or negative"
    }
   ],
   "correct": "c",
   "answer": "positive, biphasic, or negative",
   "src": "book",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.9",
   "test": "Self-Assessment Test 1",
   "stem": "The normal left ventricular pattern consists of",
   "options": [
    {
     "letter": "a",
     "text": "a qR complex"
    },
    {
     "letter": "b",
     "text": "an RS complex"
    },
    {
     "letter": "c",
     "text": "an rS complex"
    }
   ],
   "correct": "a",
   "answer": "a qR complex",
   "src": "book",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.10",
   "test": "Self-Assessment Test 1",
   "stem": "Is this electrocardiogram normal? If not, why not?",
   "options": [
    {
     "letter": "a",
     "text": "Early precordial transition"
    },
    {
     "letter": "b",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "c",
     "text": "First-degree AV block"
    },
    {
     "letter": "d",
     "text": "Normal electrocardiogram"
    }
   ],
   "correct": "a",
   "answer": "Early transition (V2). Otherwise normal. Normal axis, +55 to +65°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": true,
   "ecg_id": "AB-1.10",
   "image": "abedin/abedin_1_10.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.11",
   "test": "Self-Assessment Test 1",
   "stem": "What is the frontal plane axis?",
   "options": [
    {
     "letter": "a",
     "text": "Right axis deviation, +115 to +125°"
    },
    {
     "letter": "b",
     "text": "Normal axis, +60 to +70°"
    },
    {
     "letter": "c",
     "text": "Borderline left axis, 0 to −10°"
    },
    {
     "letter": "d",
     "text": "Left axis deviation, −55 to −65°"
    }
   ],
   "correct": "b",
   "answer": "Normal axis, +60 to +70°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": "AB-1.11",
   "image": "abedin/abedin_1_11.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.12",
   "test": "Self-Assessment Test 1",
   "stem": "What is the frontal plane axis?",
   "options": [
    {
     "letter": "a",
     "text": "Left axis deviation, −35 to −45°"
    },
    {
     "letter": "b",
     "text": "Right axis deviation, +105 to +115°"
    },
    {
     "letter": "c",
     "text": "Normal axis, +25 to +35°"
    },
    {
     "letter": "d",
     "text": "Borderline left axis, 0 to −10°"
    }
   ],
   "correct": "d",
   "answer": "Borderline left axis, 0 to −10°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": "AB-1.12",
   "image": "abedin/abedin_1_12.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.13",
   "test": "Self-Assessment Test 1",
   "stem": "What is the frontal plane axis?",
   "options": [
    {
     "letter": "a",
     "text": "Right axis deviation, +105 to +115°"
    },
    {
     "letter": "b",
     "text": "Normal axis, +60 to +70°"
    },
    {
     "letter": "c",
     "text": "Borderline left axis, 0 to −10°"
    },
    {
     "letter": "d",
     "text": "Left axis deviation, −55 to −65°"
    }
   ],
   "correct": "d",
   "answer": "Left axis deviation, −55 to −65°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": "AB-1.13",
   "image": "abedin/abedin_1_13.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.14",
   "test": "Self-Assessment Test 1",
   "stem": "What is the frontal plane axis?",
   "options": [
    {
     "letter": "a",
     "text": "Borderline left axis, 0 to −10°"
    },
    {
     "letter": "b",
     "text": "Left axis deviation, −55 to −65°"
    },
    {
     "letter": "c",
     "text": "Normal axis, +70 to +80°"
    },
    {
     "letter": "d",
     "text": "Right axis deviation, +160 to +170°"
    }
   ],
   "correct": "c",
   "answer": "Normal axis, +70 to +80°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": "AB-1.14",
   "image": "abedin/abedin_1_14.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.15",
   "test": "Self-Assessment Test 1",
   "stem": "What is the frontal plane axis?",
   "options": [
    {
     "letter": "a",
     "text": "Right axis deviation, +115 to +125°"
    },
    {
     "letter": "b",
     "text": "Left axis deviation, −55 to −65°"
    },
    {
     "letter": "c",
     "text": "Normal axis, +60 to +70°"
    },
    {
     "letter": "d",
     "text": "Borderline left axis, 0 to −10°"
    }
   ],
   "correct": "a",
   "answer": "Right axis deviation, +115 to +125°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": "AB-1.15",
   "image": "abedin/abedin_1_15.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.16",
   "test": "Self-Assessment Test 1",
   "stem": "What is the frontal plane axis?",
   "options": [
    {
     "letter": "a",
     "text": "Left axis deviation, −35 to −45°"
    },
    {
     "letter": "b",
     "text": "Right axis deviation, +160 to +170°"
    },
    {
     "letter": "c",
     "text": "Normal axis, +55 to +65°"
    },
    {
     "letter": "d",
     "text": "Borderline left axis, 0 to −10°"
    }
   ],
   "correct": "c",
   "answer": "Normal axis, +55 to +65°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": "AB-1.16",
   "image": "abedin/abedin_1_16.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.17",
   "test": "Self-Assessment Test 1",
   "stem": "Is this electrocardiogram normal? If not, why not?",
   "options": [
    {
     "letter": "a",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "b",
     "text": "Normal electrocardiogram"
    },
    {
     "letter": "c",
     "text": "Early precordial transition"
    },
    {
     "letter": "d",
     "text": "First-degree AV block"
    }
   ],
   "correct": "c",
   "answer": "Early transition (V2). Otherwise normal. Borderline left axis, 0 to −10°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": true,
   "ecg_id": "AB-1.17",
   "image": "abedin/abedin_1_17.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.18",
   "test": "Self-Assessment Test 1",
   "stem": "What is the frontal plane axis?",
   "options": [
    {
     "letter": "a",
     "text": "Borderline left axis, 0 to −10°"
    },
    {
     "letter": "b",
     "text": "Left axis deviation, −35 to −45°"
    },
    {
     "letter": "c",
     "text": "Right axis deviation, +160 to +170°"
    },
    {
     "letter": "d",
     "text": "Normal axis, +60 to +70°"
    }
   ],
   "correct": "c",
   "answer": "Right axis deviation, +160 to +170°. The S1S2S3 sign is present (see Chapter 6)",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": false,
   "ecg_id": "AB-1.18",
   "image": "abedin/abedin_1_18.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.19",
   "test": "Self-Assessment Test 1",
   "stem": "Is this electrocardiogram normal? If not, why not?",
   "options": [
    {
     "letter": "a",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "b",
     "text": "Normal electrocardiogram"
    },
    {
     "letter": "c",
     "text": "Early precordial transition"
    },
    {
     "letter": "d",
     "text": "First-degree AV block"
    }
   ],
   "correct": "b",
   "answer": "Normal. Normal axis, +55 to +65°",
   "src": "site",
   "topics": [
    "Axis and basics"
   ],
   "claim": true,
   "ecg_id": "AB-1.19",
   "image": "abedin/abedin_1_19.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-1.20",
   "test": "Self-Assessment Test 1",
   "stem": "Is this QRS complex normal? If not, why not?",
   "options": [
    {
     "letter": "a",
     "text": "Normal QRS complex"
    },
    {
     "letter": "b",
     "text": "Abnormal: it has a positive delta wave"
    },
    {
     "letter": "c",
     "text": "Abnormal: it has an Osborne wave"
    },
    {
     "letter": "d",
     "text": "Abnormal: it has a pathological Q wave"
    }
   ],
   "correct": "b",
   "answer": "The QRS complex is abnormal. It exhibits a positive delta wave",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": false,
   "ecg_id": "AB-1.20",
   "image": "abedin/abedin_1_20.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.1",
   "test": "Self-Assessment Test 2",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "b",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Left bundle branch block"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block"
    }
   ],
   "correct": "c",
   "answer": "Left bundle branch block. Axis: −5 to −15°",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-2.1",
   "image": "abedin/abedin_2_1.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.2",
   "test": "Self-Assessment Test 2",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block with left posterior fascicular block"
    },
    {
     "letter": "b",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block with left anterior fascicular block"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block"
    }
   ],
   "correct": "a",
   "answer": "Right bundle branch block and left posterior fascicular block. Axis: +205 to +215°",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-2.2",
   "image": "abedin/abedin_2_2.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.3",
   "test": "Self-Assessment Test 2",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "c",
     "text": "Acute pericarditis"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block"
    }
   ],
   "correct": "b",
   "answer": "Hyperacute phase of anteroseptal wall myocardial infarction (V1–V5). Reciprocal ST segment depression noted in the inferior leads",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-2.3",
   "image": "abedin/abedin_2_3.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.4",
   "test": "Self-Assessment Test 2",
   "stem": "The acute phase of myocardial infarction is diagnosed primarily by the observation of",
   "options": [
    {
     "letter": "a",
     "text": "diagnostic Q waves in leads facing the infarcted area"
    },
    {
     "letter": "b",
     "text": "marked T wave inversion in the leads facing the infarcted area"
    },
    {
     "letter": "c",
     "text": "tall, symmetrical T waves with or without ST segment elevation"
    }
   ],
   "correct": "c",
   "answer": "tall, symmetrical T waves with or without ST segment elevation",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.5",
   "test": "Self-Assessment Test 2",
   "stem": "Variant or Prinzmetal’s angina is associated with",
   "options": [
    {
     "letter": "a",
     "text": "widespread ST segment depression and T wave inversion"
    },
    {
     "letter": "b",
     "text": "transient ST segment elevation that persists during the bout of angina"
    },
    {
     "letter": "c",
     "text": "no diagnostically significant ST segment or T wave changes"
    }
   ],
   "correct": "b",
   "answer": "transient ST segment elevation that persists during the bout of angina",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.6",
   "test": "Self-Assessment Test 2",
   "stem": "Inferior wall myocardial infarction is diagnosed from ST–T wave changes and/or Q waves in",
   "options": [
    {
     "letter": "a",
     "text": "leads II, III and aVF"
    },
    {
     "letter": "b",
     "text": "leads V1–V6"
    },
    {
     "letter": "c",
     "text": "leads I and aVL"
    }
   ],
   "correct": "a",
   "answer": "leads II, III and aVF",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.7",
   "test": "Self-Assessment Test 2",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Acute pericarditis"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "c",
     "text": "Left bundle branch block"
    },
    {
     "letter": "d",
     "text": "Infero-lateral wall infarction"
    }
   ],
   "correct": "d",
   "answer": "Acute infero-lateral wall infarction (II, III, aVF, V#–V6). The first chest lead is misprinted as “V#” in the book itself",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-2.7",
   "image": "abedin/abedin_2_7.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.8",
   "test": "Self-Assessment Test 2",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Anteroseptal infarction + left posterior fascicular block"
    },
    {
     "letter": "b",
     "text": "Inferior wall infarction + left anterior fascicular block"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction + right bundle branch block"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction + left anterior fascicular block"
    }
   ],
   "correct": "d",
   "answer": "Left anterior fascicular block, acute anteroseptal infarction (V1–V6). Axis: −55 to −65°",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-2.8",
   "image": "abedin/abedin_2_8.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.9",
   "test": "Self-Assessment Test 2",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Acute pericarditis + right bundle branch block"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction + right bundle branch block"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction + left bundle branch block"
    },
    {
     "letter": "d",
     "text": "Inferior wall infarction + right bundle branch block"
    }
   ],
   "correct": "d",
   "answer": "Acute inferior wall infarction (II, III, aVF) with reciprocal changes (I, aVL). Right bundle branch block, prolonged PR interval (240 msec). Axis: +145 to +155°",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-2.9",
   "image": "abedin/abedin_2_9.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.10",
   "test": "Self-Assessment Test 2",
   "stem": "Ventricular activation time is reflected by the . . . interval, which normally does not exceed . . . second in lead V6",
   "options": [
    {
     "letter": "a",
     "text": "QT, 0.12"
    },
    {
     "letter": "b",
     "text": "QR, 0.035"
    },
    {
     "letter": "c",
     "text": "QR, 0.45"
    }
   ],
   "correct": "b",
   "answer": "QR, 0.035",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 214,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.11",
   "test": "Self-Assessment Test 2",
   "stem": "T wave inversion across segmental boundaries tends to occur in connection with",
   "options": [
    {
     "letter": "a",
     "text": "Wellen’s syndrome"
    },
    {
     "letter": "b",
     "text": "subarachnoid hemorrhage"
    },
    {
     "letter": "c",
     "text": "vasospastic (Prinzmetal’s) angina"
    }
   ],
   "correct": "b",
   "answer": "subarachnoid hemorrhage",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.12",
   "test": "Self-Assessment Test 2",
   "stem": "Two tracings from the same patient. What appears on the second one?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "b",
     "text": "Early repolarization"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "d",
     "text": "Acute pericarditis"
    }
   ],
   "correct": "c",
   "answer": "ECG of 6/6: the tracing is within normal limits. Axis: +40 to +50°. ECG of 6/7: anteroseptal hyperacute changes are now present (V2–V5)",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-2.12",
   "image": "abedin/abedin_2_12.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.13",
   "test": "Self-Assessment Test 2",
   "stem": "Left anterior fascicular block results in left axis deviation, . . . complexes in the lateral leads and . . . complexes in leads III and aVF",
   "options": [
    {
     "letter": "a",
     "text": "qR, RS"
    },
    {
     "letter": "b",
     "text": "rS, qR"
    },
    {
     "letter": "c",
     "text": "qR, rS"
    }
   ],
   "correct": "c",
   "answer": "qR, rS",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.14",
   "test": "Self-Assessment Test 2",
   "stem": "Two tracings from the same patient. What is evolving?",
   "options": [
    {
     "letter": "a",
     "text": "Acute pericarditis"
    },
    {
     "letter": "b",
     "text": "Early repolarization"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction"
    }
   ],
   "correct": "d",
   "answer": "ECG of 8/19: hyperacute changes in V1–V5. Axis: +50 to +60°. ECG of 8/21: acute non-Q wave anteroseptal infarction (V2–V5). Axis: +55 to +65°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-2.14",
   "image": "abedin/abedin_2_14.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.15",
   "test": "Self-Assessment Test 2",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Acute pericarditis + left anterior fascicular block"
    },
    {
     "letter": "b",
     "text": "Inferior wall infarction + left anterior fascicular block"
    },
    {
     "letter": "c",
     "text": "Old lateral and anterior wall infarction + left anterior fascicular block"
    },
    {
     "letter": "d",
     "text": "Old lateral and anterior wall infarction + left posterior fascicular block"
    }
   ],
   "correct": "c",
   "answer": "Left anterior fascicular block. Axis: −55 to −65°. Remote lateral wall infarction (I, aVL), anterior wall infarction (V2–V6)",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-2.15",
   "image": "abedin/abedin_2_15.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.16",
   "test": "Self-Assessment Test 2",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Acute pericarditis"
    },
    {
     "letter": "b",
     "text": "Posterior wall infarction"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction"
    }
   ],
   "correct": "b",
   "answer": "Recent posterior infarction: reciprocal changes V1–V3 with voltage drop-off in V5–V6. Axis: +40 to +50°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-2.16",
   "image": "abedin/abedin_2_16.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.17",
   "test": "Self-Assessment Test 2",
   "stem": "Two tracings from the same patient. Which pair of findings runs through both?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction + left anterior fascicular block"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction + right bundle branch block"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction + left anterior fascicular block"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction + left posterior fascicular block"
    }
   ],
   "correct": "c",
   "answer": "ECG of 11/29: probable left anterior fascicular block. Axis: −30 to −40°. Hyperacute anteroseptal infarction (V2–V5). ECG of 11/30: left anterior fascicular block. Axis: −55 to −65°. Acute anterior wall infarction (V2–V5)",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-2.17",
   "image": "abedin/abedin_2_17.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.18",
   "test": "Self-Assessment Test 2",
   "stem": "Two tracings from the same patient. Which conduction defect is new on the second one?",
   "options": [
    {
     "letter": "a",
     "text": "Left posterior fascicular block"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block"
    },
    {
     "letter": "c",
     "text": "Third-degree AV block"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block"
    }
   ],
   "correct": "d",
   "answer": "ECG of 1/25: left anterior fascicular block. Axis: −50 to −60°. Hyperacute anteroseptal infarction. ECG of 1/26: bifascicular block: left anterior fascicular block and right bundle branch block. Axis: −70 to −80°. Acute anteroseptal infarction (V1–V5). Loss of R wave amplitude is noted in the lateral precordial leads",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-2.18",
   "image": "abedin/abedin_2_18.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.19",
   "test": "Self-Assessment Test 2",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Acute pericarditis"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "c",
     "text": "Inferior and posterior wall infarction"
    },
    {
     "letter": "d",
     "text": "Right ventricular hypertrophy"
    }
   ],
   "correct": "c",
   "answer": "Recent inferior wall infarction (II, III, aVF). Recent posterior wall infarction (reciprocal changes in V1–V3 with voltage drop-off in V5–V6)",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-2.19",
   "image": "abedin/abedin_2_19.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.20",
   "test": "Self-Assessment Test 2",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Precordial ST elevation during angina"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "d",
     "text": "Posterior wall infarction"
    }
   ],
   "correct": "a",
   "answer": "Acute ST segment elevation in the precordial leads (V1–V4) consistent with angina. Axis: +35 to +45°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-2.20",
   "image": "abedin/abedin_2_20.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.21",
   "test": "Self-Assessment Test 2",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Acute pericarditis"
    },
    {
     "letter": "b",
     "text": "Inferior and posterior wall infarction"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction"
    }
   ],
   "correct": "b",
   "answer": "Acute evolving inferior wall infarction (II, III, aVF). Posterior wall infarction (reciprocal changes V1–V3 with voltage drop-off V5–V6). Axis: 0 to −10°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-2.21",
   "image": "abedin/abedin_2_21.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.22",
   "test": "Self-Assessment Test 2",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left anterior fascicular block + third-degree AV block"
    },
    {
     "letter": "b",
     "text": "Left anterior fascicular block + first-degree AV block"
    },
    {
     "letter": "c",
     "text": "Left posterior fascicular block + first-degree AV block"
    },
    {
     "letter": "d",
     "text": "Left anterior fascicular block + AV block, type I (Wenckebach)"
    }
   ],
   "correct": "b",
   "answer": "Left anterior fascicular block. Axis: −35 to −45°. The PR interval is prolonged (240 msec)",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-2.22",
   "image": "abedin/abedin_2_22.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.23",
   "test": "Self-Assessment Test 2",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Infero-lateral wall infarction"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "d",
     "text": "Acute pericarditis"
    }
   ],
   "correct": "a",
   "answer": "Remote inferolateral wall infarction (II, III, aVF, V5, V6). Probable remote posterior wall infarction (tall R waves V1–V3). Axis: +210 to +220°. The low voltage and extreme right axis probably reflect loss of left ventricular myocardium",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-2.23",
   "image": "abedin/abedin_2_23.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.24",
   "test": "Self-Assessment Test 2",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Acute pericarditis"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "d",
     "text": "Wolff–Parkinson–White pre-excitation"
    }
   ],
   "correct": "c",
   "answer": "Remote inferior wall infarction (III, aVF). Anterior myocardial ischemia (ST depression in V2–V5). Axis: −10 to −20°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-2.24",
   "image": "abedin/abedin_2_24.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-2.25",
   "test": "Self-Assessment Test 2",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Anteroseptal infarction + left anterior fascicular block"
    },
    {
     "letter": "b",
     "text": "Inferior wall infarction + left anterior fascicular block"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction + right bundle branch block"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction + left posterior fascicular block"
    }
   ],
   "correct": "a",
   "answer": "Left anterior fascicular block. Axis: −55 to −65°. Recent anteroseptal infarction (V1–V3)",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-2.25",
   "image": "abedin/abedin_2_25.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.1",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial flutter"
    },
    {
     "letter": "b",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "c",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "d",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    }
   ],
   "correct": "c",
   "answer": "Sinus tachycardia, 136/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-3.1",
   "image": "abedin/abedin_3_1.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.2",
   "test": "Self-Assessment Test 3",
   "stem": "The Osborne wave is associated with",
   "options": [
    {
     "letter": "a",
     "text": "early repolarization"
    },
    {
     "letter": "b",
     "text": "hypothermia and hypercalcemia"
    },
    {
     "letter": "c",
     "text": "acute pericarditis"
    }
   ],
   "correct": "b",
   "answer": "hypothermia and hypercalcemia",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.3",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Nonconducted premature atrial beats"
    },
    {
     "letter": "b",
     "text": "Sinus arrest"
    },
    {
     "letter": "c",
     "text": "Sinoatrial block, type II (Mobitz II)"
    },
    {
     "letter": "d",
     "text": "AV block, type II (Mobitz II)"
    }
   ],
   "correct": "b",
   "answer": "Sinus bradycardia, 48/minute. Sinus arrest (3.06 sec)",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-3.3",
   "image": "abedin/abedin_3_3.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.4",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Sinus arrhythmia"
    },
    {
     "letter": "b",
     "text": "Atrial bigeminy"
    },
    {
     "letter": "c",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "Sinoatrial block, type II (Mobitz II)"
    }
   ],
   "correct": "a",
   "answer": "Sinus arrhythmia, 60–90/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-3.4",
   "image": "abedin/abedin_3_4.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.5",
   "test": "Self-Assessment Test 3",
   "stem": "Two sets of leads. What does each one show?",
   "options": [
    {
     "letter": "a",
     "text": "Set A: right bundle branch block with left posterior fascicular block. Set B: left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Set A: right bundle branch block with left posterior fascicular block. Set B: pre-excitation"
    },
    {
     "letter": "c",
     "text": "Set A: left bundle branch block. Set B: right bundle branch block with left posterior fascicular block"
    },
    {
     "letter": "d",
     "text": "Set A: right bundle branch block with left anterior fascicular block. Set B: left bundle branch block"
    }
   ],
   "correct": "a",
   "answer": "SET A: Right bundle branch block. Left posterior fascicular block. Axis: +205 to +215°. SET B: Left bundle branch block. Axis: +55 to +65°",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-3.5",
   "image": "abedin/abedin_3_5.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.6",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Second-degree sinoatrial block"
    },
    {
     "letter": "b",
     "text": "Third-degree AV block"
    },
    {
     "letter": "c",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "d",
     "text": "Nonconducted premature atrial beats"
    }
   ],
   "correct": "a",
   "answer": "Sinus rhythm, 81/minute. Second-degree sinoatrial block, 4:1 conduction ratio. The pause is a multiple of the sinus cycle length. The third QRS complex is a junctional escape beat",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-3.6",
   "image": "abedin/abedin_3_6.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.7",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Sinoatrial block, type I (Wenckebach)"
    },
    {
     "letter": "b",
     "text": "Sinoatrial block, type II (Mobitz II)"
    },
    {
     "letter": "c",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach)"
    }
   ],
   "correct": "a",
   "answer": "Sinus rhythm, ±70/minute. Second-degree, type I (Wenckebach) sinoatrial block, 3:2 sinoatrial conduction ratio",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-3.7",
   "image": "abedin/abedin_3_7.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.8",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block"
    },
    {
     "letter": "b",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Wolff–Parkinson–White pre-excitation"
    }
   ],
   "correct": "b",
   "answer": "Left ventricular hypertrophy. Axis: +15 to +25°",
   "src": "site",
   "topics": [
    "Hypertrophy"
   ],
   "claim": true,
   "ecg_id": "AB-3.8",
   "image": "abedin/abedin_3_8.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.9",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Posterior wall infarction"
    }
   ],
   "correct": "b",
   "answer": "Right ventricular hypertrophy. Probable right atrial abnormality. Axis: +150 to +160°",
   "src": "site",
   "topics": [
    "Hypertrophy"
   ],
   "claim": true,
   "ecg_id": "AB-3.9",
   "image": "abedin/abedin_3_9.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.10",
   "test": "Self-Assessment Test 3",
   "stem": "In early repolarization syndrome the ST segment . . . and",
   "options": [
    {
     "letter": "a",
     "text": "is upwardly concave . . . stable over time"
    },
    {
     "letter": "b",
     "text": "is upwardly convex . . . descends to the base-line over time"
    },
    {
     "letter": "c",
     "text": "begins at the baseline . . . elevates during ischemia"
    }
   ],
   "correct": "a",
   "answer": "is upwardly concave . . . stable over time",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.11",
   "test": "Self-Assessment Test 3",
   "stem": "Type I (Wenckebach) sinoatrial block is characterized by",
   "options": [
    {
     "letter": "a",
     "text": "P–P intervals that shorten and a pause less than twice the P–P interval"
    },
    {
     "letter": "b",
     "text": "constant P–P intervals and a pause twice the P–P interval"
    },
    {
     "letter": "c",
     "text": "pauses that are multiples of the P–P interval"
    }
   ],
   "correct": "a",
   "answer": "P–P intervals that shorten and a pause less than twice the P–P interval",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.12",
   "test": "Self-Assessment Test 3",
   "stem": "Two tracings from the same patient. What changed?",
   "options": [
    {
     "letter": "a",
     "text": "Left ventricular hypertrophy, then left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Left ventricular hypertrophy, then pre-excitation"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy, then left bundle branch block"
    },
    {
     "letter": "d",
     "text": "Left ventricular hypertrophy, then right bundle branch block"
    }
   ],
   "correct": "a",
   "answer": "ECG of 11/15: left ventricular hypertrophy. Axis: +45 to +55°. ECG of 11/16: left bundle branch block. Axis: −10 to −20°",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Hypertrophy"
   ],
   "claim": false,
   "ecg_id": "AB-3.12",
   "image": "abedin/abedin_3_12.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.13",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "b",
     "text": "Early repolarization"
    },
    {
     "letter": "c",
     "text": "Acute pericarditis"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction"
    }
   ],
   "correct": "c",
   "answer": "Acute pericarditis. Axis: +55 to +65°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-3.13",
   "image": "abedin/abedin_3_13.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 215,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.14",
   "test": "Self-Assessment Test 3",
   "stem": "Sinoatrial block accompanied by atrioventricular block is called",
   "options": [
    {
     "letter": "a",
     "text": "Mobitz II sinoatrial block"
    },
    {
     "letter": "b",
     "text": "Ashman’s phenomenon"
    },
    {
     "letter": "c",
     "text": "double nodal disease"
    }
   ],
   "correct": "c",
   "answer": "double nodal disease",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.15",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "c",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Acute pericarditis"
    }
   ],
   "correct": "d",
   "answer": "Acute pericarditis. Or early repolarization. Axis: +55 to +65°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-3.15",
   "image": "abedin/abedin_3_15.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.16",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Early repolarization"
    },
    {
     "letter": "b",
     "text": "Hyperkalemia"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "d",
     "text": "Acute pericarditis"
    }
   ],
   "correct": "a",
   "answer": "Early repolarization syndrome. Axis: +55 to +65°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-3.16",
   "image": "abedin/abedin_3_16.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.17",
   "test": "Self-Assessment Test 3",
   "stem": "Right atrial abnormality is diagnosed when P waves are greater than . . . in the . . . leads",
   "options": [
    {
     "letter": "a",
     "text": "2.5 mm . . . inferior"
    },
    {
     "letter": "b",
     "text": "2.5 mm . . . lateral"
    },
    {
     "letter": "c",
     "text": "2.0 mm . . . precordial"
    }
   ],
   "correct": "a",
   "answer": "2.5 mm . . . inferior",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.18",
   "test": "Self-Assessment Test 3",
   "stem": "Two tracings from the same patient. Which pair is on both?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction + left anterior fascicular block"
    },
    {
     "letter": "b",
     "text": "Acute anterolateral infarction + left anterior fascicular block"
    },
    {
     "letter": "c",
     "text": "Acute pericarditis + left anterior fascicular block"
    },
    {
     "letter": "d",
     "text": "Acute anterolateral infarction + left posterior fascicular block"
    }
   ],
   "correct": "b",
   "answer": "ECG of 12/19: acute anterolateral wall myocardial infarction. Left anterior fascicular block. Axis: −70 to −80°. ECG of 12/21: acute anterolateral wall myocardial infarction. Right bundle branch block. Left anterior fascicular block. Axis: −55 to −65°. Rhythm strip #1: normal interventricular conduction alternates with right bundle branch block. #2: normal conduction alternates with left anterior fascicular block. #3: normal conduction alternates with both left anterior fascicular block and right bundle branch block",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-3.18",
   "image": "abedin/abedin_3_18.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.19",
   "test": "Self-Assessment Test 3",
   "stem": "The two fascicles most likely to block are",
   "options": [
    {
     "letter": "a",
     "text": "the right bundle branch and left posterior fascicle"
    },
    {
     "letter": "b",
     "text": "the right bundle branch and left anterior fascicle"
    },
    {
     "letter": "c",
     "text": "the bundle of His and left anterior fascicle"
    }
   ],
   "correct": "b",
   "answer": "the right bundle branch and left anterior fascicle",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.20",
   "test": "Self-Assessment Test 3",
   "stem": "Which is a feature of acute pericarditis?",
   "options": [
    {
     "letter": "a",
     "text": "Depression of the ST segment"
    },
    {
     "letter": "b",
     "text": "Inversion of the T wave"
    },
    {
     "letter": "c",
     "text": "Depression of the PR interval"
    }
   ],
   "correct": "c",
   "answer": "Depression of the PR interval",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.21",
   "test": "Self-Assessment Test 3",
   "stem": "Wellen’s syndrome is characterized by",
   "options": [
    {
     "letter": "a",
     "text": "negative or biphasic T waves in leads V1–V3"
    },
    {
     "letter": "b",
     "text": "a hump-like deformity at the J point with ST segment elevation"
    },
    {
     "letter": "c",
     "text": "tall, symmetrical T waves"
    }
   ],
   "correct": "a",
   "answer": "negative or biphasic T waves in leads V1–V3",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.22",
   "test": "Self-Assessment Test 3",
   "stem": "Hyperkalemia is characterized by",
   "options": [
    {
     "letter": "a",
     "text": "flattened T waves in the precordial leads"
    },
    {
     "letter": "b",
     "text": "tall, symmetrical T waves in the precordial leads"
    },
    {
     "letter": "c",
     "text": "biphasic T waves in the inferior leads"
    }
   ],
   "correct": "b",
   "answer": "tall, symmetrical T waves in the precordial leads",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.23",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "b",
     "text": "Posterior wall infarction"
    },
    {
     "letter": "c",
     "text": "Left bundle branch block"
    },
    {
     "letter": "d",
     "text": "Left ventricular hypertrophy"
    }
   ],
   "correct": "a",
   "answer": "Right ventricular hypertrophy. Right atrial abnormality. Axis: +115 to +125°",
   "src": "site",
   "topics": [
    "Hypertrophy"
   ],
   "claim": true,
   "ecg_id": "AB-3.23",
   "image": "abedin/abedin_3_23.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.24",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Sinoatrial block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "Third-degree AV block"
    },
    {
     "letter": "c",
     "text": "Sinus arrest"
    },
    {
     "letter": "d",
     "text": "AV block, type II (Mobitz II)"
    }
   ],
   "correct": "c",
   "answer": "Sinus tachycardia, 107/minute. Sinus arrest",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-3.24",
   "image": "abedin/abedin_3_24.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.25",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "Sinus arrest"
    },
    {
     "letter": "c",
     "text": "Sinoatrial block, type II (Mobitz II)"
    },
    {
     "letter": "d",
     "text": "Nonconducted premature atrial beats"
    }
   ],
   "correct": "c",
   "answer": "Sinus rhythm, 65/minute. Second-degree, type II (Mobitz II) sinoatrial block",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-3.25",
   "image": "abedin/abedin_3_25.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.26",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Sinoatrial block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "c",
     "text": "AV block, type I (Wenckebach)"
    },
    {
     "letter": "d",
     "text": "Sinoatrial block, type I (Wenckebach)"
    }
   ],
   "correct": "d",
   "answer": "Sinus rhythm. Second-degree, type I (Wenckebach) sinoatrial block with 4:3 sinoatrial conduction ratio",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-3.26",
   "image": "abedin/abedin_3_26.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.27",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block with left anterior fascicular block"
    },
    {
     "letter": "c",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block with left posterior fascicular block"
    }
   ],
   "correct": "d",
   "answer": "Right bundle branch block. Left posterior fascicular block. Axis: +130 to +140°",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-3.27",
   "image": "abedin/abedin_3_27.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.28",
   "test": "Self-Assessment Test 3",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Anteroseptal infarction + left posterior fascicular block"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction + right bundle branch block"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction + left anterior fascicular block"
    },
    {
     "letter": "d",
     "text": "Inferior wall infarction + left anterior fascicular block"
    }
   ],
   "correct": "c",
   "answer": "Acute anteroseptal myocardial infarction. Left anterior fascicular block. Axis: −40 to −50°. Rhythm strip: sinus rhythm, 99/minute, with premature atrial extrasystoles triggering atrial fibrillation",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-3.28",
   "image": "abedin/abedin_3_28.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.29",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Posterior wall infarction"
    }
   ],
   "correct": "c",
   "answer": "Right ventricular hypertrophy. Axis: +115 to +125°. The S1S2S3 sign is present",
   "src": "site",
   "topics": [
    "Hypertrophy"
   ],
   "claim": true,
   "ecg_id": "AB-3.29",
   "image": "abedin/abedin_3_29.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.30",
   "test": "Self-Assessment Test 3",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Anteroseptal infarction + left ventricular hypertrophy"
    },
    {
     "letter": "b",
     "text": "Inferior wall infarction + right bundle branch block"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction + right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Inferior wall infarction + left ventricular hypertrophy"
    }
   ],
   "correct": "d",
   "answer": "Probably early repolarization syndrome vs. acute pericarditis. Recent inferior wall myocardial infarction. Left ventricular hypertrophy",
   "src": "site",
   "topics": [
    "Infarction and ST changes",
    "Hypertrophy"
   ],
   "claim": false,
   "ecg_id": "AB-3.30",
   "image": "abedin/abedin_3_30.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.31",
   "test": "Self-Assessment Test 3",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction + early repolarization"
    },
    {
     "letter": "b",
     "text": "Inferior wall infarction + left ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction + acute pericarditis"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction + acute pericarditis"
    }
   ],
   "correct": "c",
   "answer": "Recent inferior wall myocardial infarction. Probable posterior wall infarction. Acute pericarditis",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-3.31",
   "image": "abedin/abedin_3_31.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.32",
   "test": "Self-Assessment Test 3",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right ventricular hypertrophy + atrial fibrillation"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block + atrial fibrillation"
    },
    {
     "letter": "c",
     "text": "Left ventricular hypertrophy + atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "Right ventricular hypertrophy + atrial flutter"
    }
   ],
   "correct": "a",
   "answer": "Right ventricular hypertrophy. Axis: +115 to +125°. Rhythm strip: atrial fibrillation",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Hypertrophy"
   ],
   "claim": false,
   "ecg_id": "AB-3.32",
   "image": "abedin/abedin_3_32.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.33",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Early repolarization"
    },
    {
     "letter": "b",
     "text": "Acute pericarditis"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "d",
     "text": "Inferior wall infarction"
    }
   ],
   "correct": "b",
   "answer": "Acute pericarditis. Axis: +55 to +65°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-3.33",
   "image": "abedin/abedin_3_33.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.34",
   "test": "Self-Assessment Test 3",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left ventricular hypertrophy + anteroseptal infarction"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block + inferior wall infarction"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy + inferior wall infarction"
    },
    {
     "letter": "d",
     "text": "Left ventricular hypertrophy + inferior wall infarction"
    }
   ],
   "correct": "d",
   "answer": "Left ventricular hypertrophy. Recent inferior wall myocardial infarction. Axis: +5 to −5°",
   "src": "site",
   "topics": [
    "Infarction and ST changes",
    "Hypertrophy"
   ],
   "claim": false,
   "ecg_id": "AB-3.34",
   "image": "abedin/abedin_3_34.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.35",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "b",
     "text": "Neurogenic T waves of subarachnoid hemorrhage"
    },
    {
     "letter": "c",
     "text": "Hyperkalemia"
    },
    {
     "letter": "d",
     "text": "Acute pericarditis"
    }
   ],
   "correct": "b",
   "answer": "Probable subarachnoid hemorrhage with ‘neurogenic’ T waves. Axis: +25 to +35°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-3.35",
   "image": "abedin/abedin_3_35.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.36",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Posterior wall infarction"
    },
    {
     "letter": "b",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block"
    }
   ],
   "correct": "c",
   "answer": "Right ventricular hypertrophy. Axis: +115 to +125°",
   "src": "site",
   "topics": [
    "Hypertrophy"
   ],
   "claim": true,
   "ecg_id": "AB-3.36",
   "image": "abedin/abedin_3_36.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.37",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block"
    },
    {
     "letter": "d",
     "text": "Accelerated ventricular rhythm"
    }
   ],
   "correct": "b",
   "answer": "Left bundle branch block. Axis: −10 to −20°. Rhythm strip: sinus rhythm, 100/minute. Interventricular conduction intermittently normalizes (narrow QRS complexes)",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-3.37",
   "image": "abedin/abedin_3_37.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.38",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "b",
     "text": "Hyperkalemia"
    },
    {
     "letter": "c",
     "text": "Early repolarization"
    },
    {
     "letter": "d",
     "text": "Acute pericarditis"
    }
   ],
   "correct": "c",
   "answer": "Early repolarization syndrome. Axis: +55 to +65°",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-3.38",
   "image": "abedin/abedin_3_38.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.39",
   "test": "Self-Assessment Test 3",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Wolff–Parkinson–White pre-excitation"
    }
   ],
   "correct": "a",
   "answer": "Left ventricular hypertrophy. Axis: +55 to +65°",
   "src": "site",
   "topics": [
    "Hypertrophy"
   ],
   "claim": true,
   "ecg_id": "AB-3.39",
   "image": "abedin/abedin_3_39.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-3.40",
   "test": "Self-Assessment Test 3",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block with left posterior fascicular block + third-degree AV block"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block with left anterior fascicular block + AV block, type II (Mobitz II)"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block with left posterior fascicular block + AV block, type I (Wenckebach)"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block with left posterior fascicular block + AV block, type II (Mobitz II)"
    }
   ],
   "correct": "d",
   "answer": "Right bundle branch block. Left posterior fascicular block. Axis: +150 to +160°. Rhythm strip: second-degree atrioventricular block, type II (Mobitz II)",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-3.40",
   "image": "abedin/abedin_3_40.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.1",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block with left posterior fascicular block + atrial fibrillation"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block with left posterior fascicular block + atrial bigeminy"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block with left anterior fascicular block + atrial bigeminy"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block + atrial bigeminy"
    }
   ],
   "correct": "b",
   "answer": "Right bundle branch block. Left posterior fascicular block. Axis: +150 to +160°. Rhythm strip: atrial bigeminy",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-4.1",
   "image": "abedin/abedin_4_1.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.2",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block with left posterior fascicular block + paroxysmal AV block"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block with left posterior fascicular block + sinus arrest"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block with left anterior fascicular block + paroxysmal AV block"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block + paroxysmal AV block"
    }
   ],
   "correct": "a",
   "answer": "Acute anterior wall infarction. Right bundle branch block. Left posterior fascicular block. Axis: +120 degrees. Rhythm strip: paroxysmal atrioventricular block",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-4.2",
   "image": "abedin/abedin_4_2.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.3",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Nonconducted premature atrial beats"
    },
    {
     "letter": "b",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "c",
     "text": "Third-degree AV block"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach)"
    }
   ],
   "correct": "d",
   "answer": "Sinus rhythm, 94/minute. Second-degree, type I (Wenckebach) atrioventricular block (6:5)",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.3",
   "image": "abedin/abedin_4_3.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.4",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "b",
     "text": "Atrial flutter"
    },
    {
     "letter": "c",
     "text": "Multifocal atrial tachycardia"
    },
    {
     "letter": "d",
     "text": "Atrial fibrillation"
    }
   ],
   "correct": "c",
   "answer": "Multifocal atrial tachycardia, ±125/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-4.4",
   "image": "abedin/abedin_4_4.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.5",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial flutter"
    },
    {
     "letter": "b",
     "text": "Multifocal atrial tachycardia"
    },
    {
     "letter": "c",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    }
   ],
   "correct": "a",
   "answer": "Atrial flutter, 4:1 conduction ratio. Ventricular rate: 71/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-4.5",
   "image": "abedin/abedin_4_5.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.6",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Anteroseptal infarction + atrial fibrillation"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction + atrial flutter"
    },
    {
     "letter": "c",
     "text": "Acute pericarditis + atrial flutter"
    },
    {
     "letter": "d",
     "text": "Inferior wall infarction + atrial flutter"
    }
   ],
   "correct": "b",
   "answer": "Hyperacute phase, anteroseptal myocardial infarction. Rhythm strip: atrial flutter, 6:1 conduction ratio",
   "src": "site",
   "topics": [
    "Infarction and ST changes",
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-4.6",
   "image": "abedin/abedin_4_6.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 216,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.7",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block with left anterior fascicular block + AV block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block with left anterior fascicular block + third-degree AV block"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block with left anterior fascicular block + AV block, type I (Wenckebach)"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block with left posterior fascicular block + AV block, type II (Mobitz II)"
    }
   ],
   "correct": "a",
   "answer": "Right bundle branch block. Left anterior fascicular block. Axis: −70 to −80°. Rhythm strip: sinus rhythm, 94/minute. Second-degree atrioventricular block, type II (Mobitz II)",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-4.7",
   "image": "abedin/abedin_4_7.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.8",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior and posterior wall infarction + AV block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction + AV block, type I (Wenckebach)"
    },
    {
     "letter": "c",
     "text": "Inferior and posterior wall infarction + AV block, type I (Wenckebach)"
    },
    {
     "letter": "d",
     "text": "Acute pericarditis + AV block, type I (Wenckebach)"
    }
   ],
   "correct": "c",
   "answer": "Recent inferior wall myocardial infarction. Posterior wall myocardial infarction. Rhythm strip: sinus tachycardia, 105/minute. Second-degree atrioventricular block, type I (Wenckebach), 4:3 conduction ratio",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-4.8",
   "image": "abedin/abedin_4_8.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.9",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial flutter"
    },
    {
     "letter": "b",
     "text": "Multifocal atrial tachycardia"
    },
    {
     "letter": "c",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "d",
     "text": "Atrial fibrillation"
    }
   ],
   "correct": "b",
   "answer": "Multifocal atrial tachycardia, ±150/minute. Probable right ventricular hypertrophy. Axis: indeterminate",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-4.9",
   "image": "abedin/abedin_4_9.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.10",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block + sinus arrest"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block + sinus arrest"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block + sinoatrial block, type II (Mobitz II)"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block + AV block, type II (Mobitz II)"
    }
   ],
   "correct": "b",
   "answer": "Sinus rhythm, 78/minute. Right bundle branch block. Sinus arrest",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-4.10",
   "image": "abedin/abedin_4_10.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.11",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "Third-degree AV block"
    },
    {
     "letter": "c",
     "text": "Second-degree AV block with 2:1 conduction"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach)"
    }
   ],
   "correct": "b",
   "answer": "Sinus tachycardia, 106/minute. Third-degree atrioventricular block. Escape rhythm, 37/minute",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.11",
   "image": "abedin/abedin_4_11.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.12",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block + atrial tachycardia"
    },
    {
     "letter": "b",
     "text": "Right ventricular hypertrophy + atrial flutter"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy + atrial tachycardia"
    },
    {
     "letter": "d",
     "text": "Left ventricular hypertrophy + atrial tachycardia"
    }
   ],
   "correct": "c",
   "answer": "Right ventricular hypertrophy. Axis: indeterminate. Rhythm strip: atrial tachycardia with variable Wenckebach conduction changing to 2:1 conduction",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Hypertrophy"
   ],
   "claim": false,
   "ecg_id": "AB-4.12",
   "image": "abedin/abedin_4_12.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.13",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Acute pericarditis + atrial fibrillation"
    },
    {
     "letter": "b",
     "text": "Inferior wall infarction + atrial fibrillation"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction + atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction + atrial flutter"
    }
   ],
   "correct": "c",
   "answer": "Acute anteroseptal myocardial infarction. Low atrial (junctional) rhythm. Rhythm strip: sinus rhythm, 83/minute. An atrial extrasystole triggers atrial fibrillation",
   "src": "site",
   "topics": [
    "Infarction and ST changes",
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-4.13",
   "image": "abedin/abedin_4_13.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.14",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Nonconducted premature atrial beats"
    },
    {
     "letter": "b",
     "text": "Sinus arrest"
    },
    {
     "letter": "c",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach)"
    }
   ],
   "correct": "a",
   "answer": "Sinus tachycardia, 105/minute. The first pause is due to a nonconducted premature atrial beat. A second premature atrial beat is conducted with aberrancy (QRS 7)",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-4.14",
   "image": "abedin/abedin_4_14.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.15",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block + multifocal atrial tachycardia"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block + atrial fibrillation"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block + atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block + atrial flutter"
    }
   ],
   "correct": "c",
   "answer": "Right bundle branch block. Probable right ventricular hypertrophy. Axis: +115 to +125°. Atrial fibrillation",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-4.15",
   "image": "abedin/abedin_4_15.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.16",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Nonconducted premature atrial beats"
    },
    {
     "letter": "b",
     "text": "Third-degree AV block"
    },
    {
     "letter": "c",
     "text": "Second-degree AV block with 2:1 conduction"
    },
    {
     "letter": "d",
     "text": "First-degree AV block"
    }
   ],
   "correct": "c",
   "answer": "Sinus rhythm, 81/minute. Second-degree atrioventricular block with 2:1 conduction",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.16",
   "image": "abedin/abedin_4_16.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.17",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Double nodal disease (SA block and AV block together)"
    },
    {
     "letter": "b",
     "text": "Third-degree AV block"
    },
    {
     "letter": "c",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "d",
     "text": "Sinus arrest"
    }
   ],
   "correct": "a",
   "answer": "Sinus rhythm, 94/minute. Second-degree, type I (Wenckebach) atrioventricular block. Second-degree, type II (Mobitz II) sinoatrial block. An example of double nodal disease",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.17",
   "image": "abedin/abedin_4_17.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.18",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block with left posterior fascicular block + first-degree AV block"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block with left anterior fascicular block + second-degree AV block with 2:1 conduction"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block with left posterior fascicular block + third-degree AV block"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block with left posterior fascicular block + second-degree AV block with 2:1 conduction"
    }
   ],
   "correct": "d",
   "answer": "Sinus tachycardia, 102/minute. Right bundle branch block. Left posterior fascicular block. Axis: +150 to +160°. 2:1 AV block. Rhythm strip: second-degree atrioventricular block with 2:1 conduction. Lengthening of the R–R interval allows interventricular conduction to momentarily normalize",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-4.18",
   "image": "abedin/abedin_4_18.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.19",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Anteroseptal infarction + sinoatrial block, type I (Wenckebach)"
    },
    {
     "letter": "b",
     "text": "Inferior wall infarction + sinoatrial block, type I (Wenckebach)"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction + AV block, type I (Wenckebach)"
    },
    {
     "letter": "d",
     "text": "Inferior wall infarction + sinoatrial block, type II (Mobitz II)"
    }
   ],
   "correct": "b",
   "answer": "Acute inferior wall myocardial infarction. Sinoatrial block, type I (Wenckebach), with 3:2 to 4:3 conduction ratios",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-4.19",
   "image": "abedin/abedin_4_19.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.20",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "First-degree AV block"
    },
    {
     "letter": "b",
     "text": "Second-degree AV block with 2:1 conduction"
    },
    {
     "letter": "c",
     "text": "Third-degree AV block"
    },
    {
     "letter": "d",
     "text": "Second-degree sinoatrial block"
    }
   ],
   "correct": "b",
   "answer": "Sinus rhythm, 86/minute. Second-degree atrioventricular block, 2:1 conduction ratio",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.20",
   "image": "abedin/abedin_4_20.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.21",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "First-degree AV block"
    },
    {
     "letter": "b",
     "text": "AV block, type I (Wenckebach)"
    },
    {
     "letter": "c",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "d",
     "text": "Third-degree AV block"
    }
   ],
   "correct": "d",
   "answer": "Sinus rhythm. Third-degree atrioventricular block. Junctional escape rhythm, 36/minute",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.21",
   "image": "abedin/abedin_4_21.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.22",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Normal electrocardiogram"
    },
    {
     "letter": "b",
     "text": "Third-degree AV block"
    },
    {
     "letter": "c",
     "text": "AV block, type I (Wenckebach)"
    },
    {
     "letter": "d",
     "text": "First-degree AV block"
    }
   ],
   "correct": "d",
   "answer": "Sinus rhythm, 73/minute. First-degree atrioventricular block (PR 420 msec)",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.22",
   "image": "abedin/abedin_4_22.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.23",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial bigeminy"
    },
    {
     "letter": "b",
     "text": "Sinus arrhythmia"
    },
    {
     "letter": "c",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach)"
    }
   ],
   "correct": "a",
   "answer": "Atrial bigeminy",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-4.23",
   "image": "abedin/abedin_4_23.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.24",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "Third-degree AV block"
    },
    {
     "letter": "c",
     "text": "First-degree AV block"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach)"
    }
   ],
   "correct": "b",
   "answer": "Third-degree atrioventricular block. Sinus tachycardia, 125/minute is dissociated from a junctional escape rhythm, 37/minute",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.24",
   "image": "abedin/abedin_4_24.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.25",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Third-degree AV block"
    },
    {
     "letter": "b",
     "text": "AV block, type I (Wenckebach)"
    },
    {
     "letter": "c",
     "text": "Nonconducted premature atrial beats"
    },
    {
     "letter": "d",
     "text": "AV block, type II (Mobitz II)"
    }
   ],
   "correct": "d",
   "answer": "Sinus rhythm, 88/minute. Second-degree atrioventricular block, type II (Mobitz II) with 4:3 ratio of conduction",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.25",
   "image": "abedin/abedin_4_25.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.26",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "Third-degree AV block"
    },
    {
     "letter": "c",
     "text": "Second-degree AV block with 2:1 conduction"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach)"
    }
   ],
   "correct": "b",
   "answer": "Sinus rhythm, 94/minute. Third-degree atrioventricular block. Junctional escape rhythm, 36/minute",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.26",
   "image": "abedin/abedin_4_26.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.27",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "b",
     "text": "Atrial flutter"
    },
    {
     "letter": "c",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "Multifocal atrial tachycardia"
    }
   ],
   "correct": "b",
   "answer": "Clockwise atrial flutter, 2:1 atrioventricular conduction ratio (320:160)",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-4.27",
   "image": "abedin/abedin_4_27.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.28",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "b",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "c",
     "text": "Atrial tachycardia"
    },
    {
     "letter": "d",
     "text": "Atrial flutter"
    }
   ],
   "correct": "c",
   "answer": "Sinus rhythm. A premature atrial extrasystole initiates atrial tachycardia, 156/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-4.28",
   "image": "abedin/abedin_4_28.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.29",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Nonconducted premature atrial beats"
    },
    {
     "letter": "b",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "c",
     "text": "Sinoatrial block, type II (Mobitz II)"
    },
    {
     "letter": "d",
     "text": "Sinus arrest"
    }
   ],
   "correct": "c",
   "answer": "Sinus rhythm, 71/minute. Second-degree sinoatrial block, type II (Mobitz II)",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.29",
   "image": "abedin/abedin_4_29.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.30",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Nonconducted premature atrial beats"
    },
    {
     "letter": "b",
     "text": "Sinus arrest"
    },
    {
     "letter": "c",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "d",
     "text": "Sinoatrial block, type II (Mobitz II)"
    }
   ],
   "correct": "d",
   "answer": "Sinus rhythm, 65/minute. Second-degree sinoatrial block, type II (Mobitz II)",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.30",
   "image": "abedin/abedin_4_30.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.31",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block with left posterior fascicular block + third-degree AV block"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block with left anterior fascicular block + AV block, type I (Wenckebach)"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block with left anterior fascicular block + third-degree AV block"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block with left anterior fascicular block + AV block, type II (Mobitz II)"
    }
   ],
   "correct": "c",
   "answer": "Sinus rhythm, 94/minute. Right bundle branch block. Left anterior fascicular block. Axis: −75 to −85°. Rhythm strip: third-degree atrioventricular block. Escape rhythm, 45/minute",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-4.31",
   "image": "abedin/abedin_4_31.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.32",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction + AV block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "Anteroseptal infarction + AV block, type I (Wenckebach)"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction + AV block, type I (Wenckebach)"
    },
    {
     "letter": "d",
     "text": "Inferior wall infarction + third-degree AV block"
    }
   ],
   "correct": "c",
   "answer": "Acute inferior wall infarction. Second-degree, type I (Wenckebach) atrioventricular block",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-4.32",
   "image": "abedin/abedin_4_32.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.33",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Sinus arrest"
    },
    {
     "letter": "b",
     "text": "Paroxysmal AV block"
    },
    {
     "letter": "c",
     "text": "AV block, type I (Wenckebach)"
    },
    {
     "letter": "d",
     "text": "Nonconducted premature atrial beats"
    }
   ],
   "correct": "b",
   "answer": "Sinus rhythm, 88/minute. A premature ventricular extrasystole triggers paroxysmal atrioventricular block. Two escape beats from different foci are noted",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.33",
   "image": "abedin/abedin_4_33.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.34",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Multifocal atrial tachycardia"
    },
    {
     "letter": "b",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "c",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "Atrial flutter"
    }
   ],
   "correct": "d",
   "answer": "Counterclockwise atrial flutter with 3:1 atrioventricular conduction. The ventricular response is about 100/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-4.34",
   "image": "abedin/abedin_4_34.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 217,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.35",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block + third-degree AV block"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block + second-degree AV block"
    },
    {
     "letter": "c",
     "text": "Left bundle branch block + second-degree AV block"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block + first-degree AV block"
    }
   ],
   "correct": "c",
   "answer": "Left bundle branch block. Rhythm strip: second-degree atrioventricular block. Escape-capture bigeminy",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-4.35",
   "image": "abedin/abedin_4_35.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.36",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "First-degree AV block"
    },
    {
     "letter": "b",
     "text": "Third-degree AV block"
    },
    {
     "letter": "c",
     "text": "Second-degree sinoatrial block"
    },
    {
     "letter": "d",
     "text": "Second-degree AV block"
    }
   ],
   "correct": "d",
   "answer": "Sinus rhythm, 64/minute. Second-degree atrioventricular block, 2:1 to 3:1 conduction ratio",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.36",
   "image": "abedin/abedin_4_36.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.37",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block with left anterior fascicular block + right ventricular hypertrophy"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block with left posterior fascicular block + left ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block with left anterior fascicular block + left ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block + right ventricular hypertrophy"
    }
   ],
   "correct": "c",
   "answer": "Left anterior fascicular block, QRS axis −55°. Right bundle branch block. Left ventricular hypertrophy",
   "src": "site",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": "AB-4.37",
   "image": "abedin/abedin_4_37.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.38",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block + second-degree AV block with 2:1 conduction"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block + second-degree AV block with 2:1 conduction"
    },
    {
     "letter": "c",
     "text": "Left bundle branch block + first-degree AV block"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block + second-degree sinoatrial block"
    }
   ],
   "correct": "b",
   "answer": "Left bundle branch block. Sinus tachycardia, 115/minute. Second-degree atrioventricular block, 2:1 atrioventricular conduction ratio progressing to high-grade atrioventricular with slow escape rhythm (23/minute). The second QRS complex in the last strip results from momentary sinus capture",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-4.38",
   "image": "abedin/abedin_4_38.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.39",
   "test": "Self-Assessment Test 4",
   "stem": "Two tracings from the same patient. What is evolving?",
   "options": [
    {
     "letter": "a",
     "text": "Acute pericarditis"
    },
    {
     "letter": "b",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "c",
     "text": "Early repolarization"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction"
    }
   ],
   "correct": "d",
   "answer": "ECG of 9/10: hyperacute anteroseptal wall myocardial infarction. ECG of 9/11: acute anteroseptal wall myocardial infarction",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-4.39",
   "image": "abedin/abedin_4_39.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.40",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "b",
     "text": "Posterior wall infarction"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block"
    }
   ],
   "correct": "c",
   "answer": "Right ventricular hypertrophy. Axis: +130 to +140°",
   "src": "site",
   "topics": [
    "Hypertrophy"
   ],
   "claim": true,
   "ecg_id": "AB-4.40",
   "image": "abedin/abedin_4_40.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.41",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "First-degree AV block + nonconducted premature atrial beats"
    },
    {
     "letter": "b",
     "text": "First-degree AV block + AV block, type I (Wenckebach)"
    },
    {
     "letter": "c",
     "text": "Third-degree AV block + nonconducted premature atrial beats"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach) + nonconducted premature atrial beats"
    }
   ],
   "correct": "a",
   "answer": "Sinus rhythm, 83/minute. First-degree atrioventricular block (PR 440 msec). Nonconducted premature atrial beats result in escape-capture bigeminy",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-4.41",
   "image": "abedin/abedin_4_41.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.42",
   "test": "Self-Assessment Test 4",
   "stem": "Two tracings from the same patient. What is evolving, then resolving?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "b",
     "text": "Early repolarization"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction"
    },
    {
     "letter": "d",
     "text": "Acute pericarditis"
    }
   ],
   "correct": "d",
   "answer": "ECG of 12/19: acute pericarditis. ECG of 12/23: resolving pericarditis. The T waves invert as the ST segment returns to the baseline",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-4.42",
   "image": "abedin/abedin_4_42.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.43",
   "test": "Self-Assessment Test 4",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block"
    }
   ],
   "correct": "d",
   "answer": "Left bundle branch block",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-4.43",
   "image": "abedin/abedin_4_43.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.44",
   "test": "Self-Assessment Test 4",
   "stem": "Two tracings from the same patient. How did conduction change?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block, then right bundle branch block with left anterior fascicular block"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block, then left bundle branch block"
    },
    {
     "letter": "c",
     "text": "Left bundle branch block, then normal conduction"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block on both"
    }
   ],
   "correct": "a",
   "answer": "ECG of 5/03: Left bundle branch block. Rhythm strip: sinus tachycardia, 105/minute. Third-degree atrioventricular block. Junctional escape rhythm, 61/minute. ECG of 5/04: right bundle branch block. Left anterior fascicular block. Axis: −55 to −65°. The rhythm is now atrial fibrillation",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-4.44",
   "image": "abedin/abedin_4_44.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-4.45",
   "test": "Self-Assessment Test 4",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block + AV block, type I (Wenckebach)"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block + AV block, type I (Wenckebach)"
    },
    {
     "letter": "c",
     "text": "Left bundle branch block + third-degree AV block"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block + AV block, type II (Mobitz II)"
    }
   ],
   "correct": "b",
   "answer": "Left bundle branch block. Rhythm strip: sinus rhythm, 71/minute. Second-degree, type I (Wenckebach) atrioventricular block, 3:2 to 5:4 conduction ratios. Interventricular conduction partially normalizes owing to longer R–R intervals",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-4.45",
   "image": "abedin/abedin_4_45.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.1",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Inferior wall infarction"
    }
   ],
   "correct": "b",
   "answer": "Sinus tachycardia, 106/minute. Wolff–Parkinson–White syndrome (posterior septal accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.1",
   "image": "abedin/abedin_5_1.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.2",
   "test": "Self-Assessment Test 5",
   "stem": "The most common form of re-entrant tachycardia is",
   "options": [
    {
     "letter": "a",
     "text": "fast–slow atrioventricular nodal re-entrant tachycardia"
    },
    {
     "letter": "b",
     "text": "atrioventricular re-entrant tachycardia"
    },
    {
     "letter": "c",
     "text": "permanent junctional reciprocating tachycardia"
    },
    {
     "letter": "d",
     "text": "slow–fast atrioventricular nodal re-entrant tachycardia"
    }
   ],
   "correct": "d",
   "answer": "slow–fast atrioventricular nodal re-entrant tachycardia",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.3",
   "test": "Self-Assessment Test 5",
   "stem": "The anatomical substrate of the Wolff–Parkinson–White syndrome is",
   "options": [
    {
     "letter": "a",
     "text": "a Mahaim (atriofascicular) fiber"
    },
    {
     "letter": "b",
     "text": "a Kent bundle"
    },
    {
     "letter": "c",
     "text": "a His bundle"
    },
    {
     "letter": "d",
     "text": "a James fiber"
    }
   ],
   "correct": "b",
   "answer": "a Kent bundle",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.4",
   "test": "Self-Assessment Test 5",
   "stem": "Two tracings from the same patient. What was the tachycardia on the first one?",
   "options": [
    {
     "letter": "a",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "b",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "c",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    },
    {
     "letter": "d",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    }
   ],
   "correct": "a",
   "answer": "ECG of 3:31 pm: atrial fibrillation pre-excited tachycardia, 273/minute. ECG of 5:18 pm: Wolff–Parkinson–White syndrome",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": false,
   "ecg_id": "AB-5.4",
   "image": "abedin/abedin_5_4.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.5",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial tachycardia"
    },
    {
     "letter": "b",
     "text": "Atrial flutter"
    },
    {
     "letter": "c",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "d",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    }
   ],
   "correct": "d",
   "answer": "Atrioventricular nodal re-entrant tachycardia (AVNRT), 176/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.5",
   "image": "abedin/abedin_5_5.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.6",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial flutter"
    },
    {
     "letter": "b",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "c",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "d",
     "text": "Sinus tachycardia"
    }
   ],
   "correct": "c",
   "answer": "Atrioventricular re-entrant tachycardia (AVRT), 181/minute. Note precordial ST segment depression. P waves in ST segment",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.6",
   "image": "abedin/abedin_5_6.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.7",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Posterior wall infarction"
    },
    {
     "letter": "d",
     "text": "Left ventricular hypertrophy"
    }
   ],
   "correct": "b",
   "answer": "Right ventricular hypertrophy. Axis: +125 to +135°",
   "src": "site",
   "topics": [
    "Hypertrophy"
   ],
   "claim": true,
   "ecg_id": "AB-5.7",
   "image": "abedin/abedin_5_7.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.8",
   "test": "Self-Assessment Test 5",
   "stem": "Three tracings from the same patient. What ties them together?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial flutter"
    },
    {
     "letter": "b",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "c",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "d",
     "text": "WPW with orthodromic tachycardia"
    }
   ],
   "correct": "d",
   "answer": "ECG of 8/2, 12:47 am: orthodromic tachycardia, 214/minute. ECG of 8/2, 12:50 pm: minimal pre-excitation. ECG of 8/3, 05:53 am: Wolff–Parkinson–White syndrome (right anterior accessory pathway)",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": false,
   "ecg_id": "AB-5.8",
   "image": "abedin/abedin_5_8.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.9",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "b",
     "text": "Atrial tachycardia"
    },
    {
     "letter": "c",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "d",
     "text": "Atrial flutter"
    }
   ],
   "correct": "a",
   "answer": "Atrioventricular nodal re-entrant tachycardia (AVNRT), 215/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.9",
   "image": "abedin/abedin_5_9.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.10",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block"
    },
    {
     "letter": "c",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "d",
     "text": "Right ventricular hypertrophy"
    }
   ],
   "correct": "c",
   "answer": "Wolf–Parkinson–White syndrome (left lateral accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.10",
   "image": "abedin/abedin_5_10.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.11",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "b",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "c",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "d",
     "text": "Atrial flutter"
    }
   ],
   "correct": "b",
   "answer": "Atrioventricular nodal re-entrant tachycardia (AVNRT), 167/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.11",
   "image": "abedin/abedin_5_11.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.12",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV block, type I (Wenckebach)"
    },
    {
     "letter": "b",
     "text": "Paroxysmal AV block"
    },
    {
     "letter": "c",
     "text": "Sinus arrest"
    },
    {
     "letter": "d",
     "text": "Sinoatrial block, type II (Mobitz II)"
    }
   ],
   "correct": "b",
   "answer": "Sinus rhythm, 83/minute. First-degree atrioventricular block (PR 320 msec). An atrial premature beat triggers paroxysmal atrioventricular block. The third QRS complex represents a junctional escape beat",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-5.12",
   "image": "abedin/abedin_5_12.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.13",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Sinoatrial block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "c",
     "text": "Nonconducted premature atrial beats"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach)"
    }
   ],
   "correct": "c",
   "answer": "Sinus rhythm, 84/minute. Nonconducted premature atrial extrasystoles",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.13",
   "image": "abedin/abedin_5_13.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.14",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "b",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "c",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "d",
     "text": "Atrial flutter"
    }
   ],
   "correct": "b",
   "answer": "Atrioventricular re-entrant tachycardia (AVRT), 150/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.14",
   "image": "abedin/abedin_5_14.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.15",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "d",
     "text": "Wolff–Parkinson–White pre-excitation"
    }
   ],
   "correct": "d",
   "answer": "Wolff–Parkinson–White syndrome (posteroseptal accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.15",
   "image": "abedin/abedin_5_15.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 218,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.16",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "b",
     "text": "Atrial flutter"
    },
    {
     "letter": "c",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "d",
     "text": "WPW with orthodromic tachycardia"
    }
   ],
   "correct": "d",
   "answer": "Wolff–Parkinson–White syndrome. Orthodromic tachycardia, 230/minute. Right bundle branch block aberrancy",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.16",
   "image": "abedin/abedin_5_16.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.17",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "b",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "c",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "d",
     "text": "Atrial flutter"
    }
   ],
   "correct": "a",
   "answer": "Atrioventricular nodal re-entrant tachycardia (AVNRT), 190/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.17",
   "image": "abedin/abedin_5_17.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.18",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "b",
     "text": "Sinoatrial block, type II (Mobitz II)"
    },
    {
     "letter": "c",
     "text": "Third-degree AV block"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach)"
    }
   ],
   "correct": "d",
   "answer": "Sinus rhythm, 75/minute. Second-degree, type I (Wenckebach) atrioventricular block",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-5.18",
   "image": "abedin/abedin_5_18.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.19",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial flutter"
    },
    {
     "letter": "b",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "c",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "d",
     "text": "Atrial tachycardia"
    }
   ],
   "correct": "d",
   "answer": "Sinus tachycardia, 106/minute. Atrial tachycardia, 136/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.19",
   "image": "abedin/abedin_5_19.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.20",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "b",
     "text": "Atrial flutter"
    },
    {
     "letter": "c",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "d",
     "text": "Sinus tachycardia"
    }
   ],
   "correct": "a",
   "answer": "Atrioventricular re-entrant tachycardia (AVRT), 187/minute. Note the ST segment depression in the precordial leads and P waves in ST segment",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.20",
   "image": "abedin/abedin_5_20.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.21",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "b",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "c",
     "text": "Atrial flutter"
    },
    {
     "letter": "d",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    }
   ],
   "correct": "b",
   "answer": "Atrioventricular re-entrant tachycardia (AVRT), 190/minute. Note P waves in the ST segment",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.21",
   "image": "abedin/abedin_5_21.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.22",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "b",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "c",
     "text": "Atrial flutter"
    },
    {
     "letter": "d",
     "text": "Atrial tachycardia"
    }
   ],
   "correct": "a",
   "answer": "Atrioventricular nodal re-entrant tachycardia (AVNRT) with alternating cycle lengths. Electrophysiologic study (EPS) revealed that antegrade conduction alternated between two slow pathways with retrograde conduction over a single fast pathway",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.22",
   "image": "abedin/abedin_5_22.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.23",
   "test": "Self-Assessment Test 5",
   "stem": "Three sets from the same patient. What explains all of them?",
   "options": [
    {
     "letter": "a",
     "text": "AVNRT, then ventricular tachycardia"
    },
    {
     "letter": "b",
     "text": "WPW, with orthodromic tachycardia and pre-excited atrial fibrillation"
    },
    {
     "letter": "c",
     "text": "Multifocal atrial tachycardia with aberrancy"
    },
    {
     "letter": "d",
     "text": "Atrial flutter with changing conduction ratios"
    }
   ],
   "correct": "b",
   "answer": "SET 1: sinus tachycardia, 107/minute. Wolff–Parkinson–White syndrome. SET 2: orthodromic tachycardia, 215/minute. SET 3: atrial fibrillation pre-excited QRS complexes. The shortest pre-excited R–R interval is ±160 msec, making the potential ventricular rate ±330/minute",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)",
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-5.23",
   "image": "abedin/abedin_5_23.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.24",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "b",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "c",
     "text": "Atrial flutter"
    },
    {
     "letter": "d",
     "text": "Ventricular tachycardia"
    }
   ],
   "correct": "b",
   "answer": "Atrioventricular re-entry tachycardia (AVRT), 214/minute. Note the subtle QRS alternans in lead V1",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.24",
   "image": "abedin/abedin_5_24.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.25",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial flutter"
    },
    {
     "letter": "b",
     "text": "Multifocal atrial tachycardia"
    },
    {
     "letter": "c",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    }
   ],
   "correct": "a",
   "answer": "Counterclockwise atrial flutter, 2:1 variable conduction",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.25",
   "image": "abedin/abedin_5_25.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.26",
   "test": "Self-Assessment Test 5",
   "stem": "Two tracings from the same patient. What ties them together?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial flutter"
    },
    {
     "letter": "b",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "c",
     "text": "WPW with orthodromic tachycardia"
    },
    {
     "letter": "d",
     "text": "Ventricular tachycardia"
    }
   ],
   "correct": "c",
   "answer": "ECG of 1/13: Wolff–Parkinson–White syndrome (left lateral accessory pathway). ECG of 1/19: orthodromic tachycardia, 197/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": false,
   "ecg_id": "AB-5.26",
   "image": "abedin/abedin_5_26.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.27",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial flutter"
    },
    {
     "letter": "b",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "c",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "d",
     "text": "Ventricular tachycardia"
    }
   ],
   "correct": "c",
   "answer": "Atrioventricular re-entrant tachycardia (AVRT), 214/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.27",
   "image": "abedin/abedin_5_27.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.28",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block"
    },
    {
     "letter": "b",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "d",
     "text": "Right ventricular hypertrophy"
    }
   ],
   "correct": "b",
   "answer": "Left ventricular hypertrophy",
   "src": "site",
   "topics": [
    "Hypertrophy"
   ],
   "claim": true,
   "ecg_id": "AB-5.28",
   "image": "abedin/abedin_5_28.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.29",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block"
    }
   ],
   "correct": "b",
   "answer": "Wolff–Parkinson–White syndrome (right anterior accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.29",
   "image": "abedin/abedin_5_29.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.30",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial tachycardia"
    },
    {
     "letter": "b",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "c",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "d",
     "text": "Atrial flutter"
    }
   ],
   "correct": "b",
   "answer": "Atrioventricular nodal re-entrant tachycardia (AVNRT), 158/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.30",
   "image": "abedin/abedin_5_30.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.31",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "b",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "c",
     "text": "Atrial flutter"
    },
    {
     "letter": "d",
     "text": "Sinus tachycardia"
    }
   ],
   "correct": "b",
   "answer": "Atrioventricular re-entrant tachycardia (AVRT), 187/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.31",
   "image": "abedin/abedin_5_31.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.32",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block"
    },
    {
     "letter": "c",
     "text": "Right bundle branch block"
    },
    {
     "letter": "d",
     "text": "Inferior wall infarction"
    }
   ],
   "correct": "a",
   "answer": "Wolff–Parkinson–White syndrome (right posterior accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.32",
   "image": "abedin/abedin_5_32.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.33",
   "test": "Self-Assessment Test 5",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction + left posterior fascicular block"
    },
    {
     "letter": "b",
     "text": "Acute pericarditis + left posterior fascicular block"
    },
    {
     "letter": "c",
     "text": "Anterior wall infarction + left posterior fascicular block"
    },
    {
     "letter": "d",
     "text": "Anterior wall infarction + left anterior fascicular block"
    }
   ],
   "correct": "c",
   "answer": "Remote anterior wall myocardial infarction. Left posterior fascicular block. Axis: +115 to +125°",
   "src": "site",
   "topics": [
    "Conduction blocks",
    "Infarction and ST changes"
   ],
   "claim": false,
   "ecg_id": "AB-5.33",
   "image": "abedin/abedin_5_33.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.34",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block"
    },
    {
     "letter": "c",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block"
    }
   ],
   "correct": "c",
   "answer": "Wolff–Parkinson–White syndrome (posteroseptal accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.34",
   "image": "abedin/abedin_5_34.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.35",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Hyperkalemia"
    },
    {
     "letter": "b",
     "text": "Early repolarization"
    },
    {
     "letter": "c",
     "text": "Acute pericarditis"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction"
    }
   ],
   "correct": "b",
   "answer": "Early repolarization syndrome",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-5.35",
   "image": "abedin/abedin_5_35.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.36",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Wolff–Parkinson–White pre-excitation"
    }
   ],
   "correct": "d",
   "answer": "Wolff–Parkinson–White syndrome (posterior accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.36",
   "image": "abedin/abedin_5_36.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.37",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial tachycardia"
    },
    {
     "letter": "b",
     "text": "Atrial flutter"
    },
    {
     "letter": "c",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "d",
     "text": "AV re-entrant tachycardia (AVRT)"
    }
   ],
   "correct": "c",
   "answer": "Atrioventricular nodal re-entrant tachycardia (AVNRT), 172/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.37",
   "image": "abedin/abedin_5_37.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.38",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "b",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "c",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "d",
     "text": "Atrial flutter"
    }
   ],
   "correct": "c",
   "answer": "Atrioventricular re-entrant tachycardia (AVRT), 217/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-5.38",
   "image": "abedin/abedin_5_38.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-5.39",
   "test": "Self-Assessment Test 5",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "VVI pacemaker"
    },
    {
     "letter": "b",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "c",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "d",
     "text": "AVRT with left bundle branch block aberrancy"
    }
   ],
   "correct": "d",
   "answer": "Atrioventricular re-entrant tachycardia (AVRT) with left bundle branch block aberrancy. (Inverted P waves are present in the ST segments in the inferior leads.)",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-5.39",
   "image": "abedin/abedin_5_39.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.1",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "DDD pacemaker"
    },
    {
     "letter": "b",
     "text": "VVI pacemaker"
    },
    {
     "letter": "c",
     "text": "VAT pacemaker"
    },
    {
     "letter": "d",
     "text": "AAI pacemaker"
    }
   ],
   "correct": "c",
   "answer": "VAT pacemaker, 75/minute",
   "src": "site",
   "topics": [
    "Pacemakers"
   ],
   "claim": true,
   "ecg_id": "AB-6.1",
   "image": "abedin/abedin_6_1.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.2",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "b",
     "text": "VVI pacemaker"
    },
    {
     "letter": "c",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "d",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    }
   ],
   "correct": "c",
   "answer": "Ventricular tachycardia, 129/minute with 2:1 ventriculoatrial conduction",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.2",
   "image": "abedin/abedin_6_2.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.3",
   "test": "Self-Assessment Test 6",
   "stem": "What is the deflection marked by the arrow?",
   "options": [
    {
     "letter": "a",
     "text": "A ventricular fusion beat"
    },
    {
     "letter": "b",
     "text": "A U wave"
    },
    {
     "letter": "c",
     "text": "A pacemaker spike"
    },
    {
     "letter": "d",
     "text": "An atrial echo beat"
    }
   ],
   "correct": "d",
   "answer": "Sinus tachycardia, 107/minute. Second-degree, type I atrioventricular block. The 5th P wave is a premature atrial extrasystole that re-enters to produce an atrial echo beat (arrow)",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-6.3",
   "image": "abedin/abedin_6_3.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.4",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial tachycardia with three beats of ventricular tachycardia"
    },
    {
     "letter": "b",
     "text": "Atrial tachycardia with three beats of left bundle branch block aberrancy"
    },
    {
     "letter": "c",
     "text": "Atrial tachycardia with three beats of right bundle branch block aberrancy"
    },
    {
     "letter": "d",
     "text": "Sinus rhythm with three paced beats"
    }
   ],
   "correct": "c",
   "answer": "Atrial tachycardia, variable conduction, with 3 beats of right bundle branch block aberrancy",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-6.4",
   "image": "abedin/abedin_6_4.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.5",
   "test": "Self-Assessment Test 6",
   "stem": "The inserts show the patient in sinus rhythm. What is the mechanism of the tachycardia?",
   "options": [
    {
     "letter": "a",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "b",
     "text": "Sinus tachycardia"
    },
    {
     "letter": "c",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "d",
     "text": "Atrial flutter"
    }
   ],
   "correct": "a",
   "answer": "Atrioventricular nodal re-entrant tachycardia (AVNRT), 172/minute. Inserts are sinus rhythm",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-6.5",
   "image": "abedin/abedin_6_5.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.6",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "DDD pacemaker"
    },
    {
     "letter": "b",
     "text": "VVI pacemaker"
    },
    {
     "letter": "c",
     "text": "AAI pacemaker"
    },
    {
     "letter": "d",
     "text": "VAT pacemaker"
    }
   ],
   "correct": "a",
   "answer": "DDD pacemaker. QRS #4 is in response to a premature atrial beat. A premature atrial beat following QRS #5 falls in the PVARP and is not sensed",
   "src": "site",
   "topics": [
    "Pacemakers"
   ],
   "claim": true,
   "ecg_id": "AB-6.6",
   "image": "abedin/abedin_6_6.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.7",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AV block, type I (Wenckebach)"
    },
    {
     "letter": "b",
     "text": "Nonconducted premature atrial beats"
    },
    {
     "letter": "c",
     "text": "Sinus arrest"
    },
    {
     "letter": "d",
     "text": "Paroxysmal AV block"
    }
   ],
   "correct": "d",
   "answer": "Sinus tachycardia, 103/minute. A premature ventricular beat precipitates paroxysmal atrioventricular block",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-6.7",
   "image": "abedin/abedin_6_7.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.8",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Double nodal disease (SA block and AV block together)"
    },
    {
     "letter": "b",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "c",
     "text": "Third-degree AV block"
    },
    {
     "letter": "d",
     "text": "Sinus arrest"
    }
   ],
   "correct": "a",
   "answer": "Sinus bradycardia, 57/minute. First-degree atrioventricular block (PR = 400 msec). Second-degree, type II sinoatrial block. QRS #3 is an escape beat. This is an example of ‘double nodal disease.’",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-6.8",
   "image": "abedin/abedin_6_8.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.9",
   "test": "Self-Assessment Test 6",
   "stem": "Ventricular tachycardia that utilizes the left posterior fascicle for antegrade conduction will exhibit",
   "options": [
    {
     "letter": "a",
     "text": "left bundle branch block morphology with superior axis"
    },
    {
     "letter": "b",
     "text": "right bundle branch block morphology with inferior axis"
    },
    {
     "letter": "c",
     "text": "right bundle branch block morphology with superior axis"
    }
   ],
   "correct": "b",
   "answer": "right bundle branch block morphology with inferior axis",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 219,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.10",
   "test": "Self-Assessment Test 6",
   "stem": "Polymorphic ventricular tachycardia in subjects with Brugada syndrome is most likely to be triggered",
   "options": [
    {
     "letter": "a",
     "text": "during sleep"
    },
    {
     "letter": "b",
     "text": "during exercise"
    },
    {
     "letter": "c",
     "text": "by loud noise"
    }
   ],
   "correct": "a",
   "answer": "during sleep",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.11",
   "test": "Self-Assessment Test 6",
   "stem": "To increase the sensitivity of a pacemaker the setting in . . . must be",
   "options": [
    {
     "letter": "a",
     "text": "millivolts . . . decreased"
    },
    {
     "letter": "b",
     "text": "milliamperes . . . increased"
    },
    {
     "letter": "c",
     "text": "millivolts . . . increased"
    }
   ],
   "correct": "a",
   "answer": "millivolts . . . decreased",
   "src": "book",
   "topics": [
    "Pacemakers"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.12",
   "test": "Self-Assessment Test 6",
   "stem": "Right ventricular outflow tract (RVOT) ventricular tachycardia typically exhibits",
   "options": [
    {
     "letter": "a",
     "text": "right bundle branch block morphology with inferior axis"
    },
    {
     "letter": "b",
     "text": "left bundle branch block morphology with inferior axis"
    },
    {
     "letter": "c",
     "text": "left bundle branch block morphology with superior axis"
    }
   ],
   "correct": "b",
   "answer": "left bundle branch block morphology with inferior axis",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.13",
   "test": "Self-Assessment Test 6",
   "stem": "Catecholaminergic polymorphic ventricular tachycardia is triggered by . . . and is implicated in death due to",
   "options": [
    {
     "letter": "a",
     "text": "loud noises, startle reactions"
    },
    {
     "letter": "b",
     "text": "exercise, drowning"
    },
    {
     "letter": "c",
     "text": "sleep, apnea"
    }
   ],
   "correct": "b",
   "answer": "exercise, drowning",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.14",
   "test": "Self-Assessment Test 6",
   "stem": "‘VAT’ means the pacemaker",
   "options": [
    {
     "letter": "a",
     "text": "senses the atrium and responds to an atrial impulse by pacing the ventricle"
    },
    {
     "letter": "b",
     "text": "senses the ventricle and responds by pacing the ventricle if no intrinsic impulse is sensed"
    },
    {
     "letter": "c",
     "text": "will overdrive ventricular tachycardia"
    }
   ],
   "correct": "a",
   "answer": "senses the atrium and responds to an atrial impulse by pacing the ventricle",
   "src": "book",
   "topics": [
    "Pacemakers"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.15",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "VVI pacemaker"
    },
    {
     "letter": "b",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    },
    {
     "letter": "c",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "d",
     "text": "Ventricular tachycardia"
    }
   ],
   "correct": "d",
   "answer": "Ventricular tachycardia, 152/minute. NB: atrioventricular dissociation",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.15",
   "image": "abedin/abedin_6_15.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.16",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    },
    {
     "letter": "b",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "c",
     "text": "VVI pacemaker"
    },
    {
     "letter": "d",
     "text": "Pre-excited atrial fibrillation (WPW)"
    }
   ],
   "correct": "a",
   "answer": "Supraventricular tachycardia, 156/minute. Left bundle branch block aberrancy. NB: the atrial rhythm is likely atrial flutter with 2:1 conduction",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.16",
   "image": "abedin/abedin_6_16.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.17",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "b",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "c",
     "text": "AVRT with left bundle branch block aberrancy"
    },
    {
     "letter": "d",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    }
   ],
   "correct": "b",
   "answer": "Ventricular tachycardia, 147/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.17",
   "image": "abedin/abedin_6_17.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.18",
   "test": "Self-Assessment Test 6",
   "stem": "A 42-year-old female with repetitive polymorphic ventricular tachycardia is seen in the emergency department. This is her ECG in lead II. The drug of choice for her arrhythmia will be",
   "options": [
    {
     "letter": "a",
     "text": "procainamide"
    },
    {
     "letter": "b",
     "text": "amiodarone"
    },
    {
     "letter": "c",
     "text": "magnesium sulfate"
    }
   ],
   "correct": "c",
   "answer": "magnesium sulfate",
   "src": "book",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-6.18",
   "image": "abedin/abedin_6_18.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.19",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Paroxysmal AV block"
    },
    {
     "letter": "b",
     "text": "AV block, type I (Wenckebach)"
    },
    {
     "letter": "c",
     "text": "Sinus arrest"
    },
    {
     "letter": "d",
     "text": "Nonconducted premature atrial beats"
    }
   ],
   "correct": "a",
   "answer": "Sinus tachycardia, 120/minute. A premature atrial beat precipitates paroxysmal atrioventricular block. QRS #4 is an escape beat",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-6.19",
   "image": "abedin/abedin_6_19.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.20",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "b",
     "text": "Left bundle branch block"
    },
    {
     "letter": "c",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "d",
     "text": "Right bundle branch block"
    }
   ],
   "correct": "c",
   "answer": "Wolff–Parkinson–White syndrome (right anterior accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-6.20",
   "image": "abedin/abedin_6_20.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.21",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Second-degree AV block with 2:1 conduction"
    },
    {
     "letter": "b",
     "text": "AV block, type II (Mobitz II)"
    },
    {
     "letter": "c",
     "text": "Third-degree AV block"
    },
    {
     "letter": "d",
     "text": "AV block, type I (Wenckebach)"
    }
   ],
   "correct": "c",
   "answer": "Sinus tachycardia, 125/minute. Third-degree atrioventricular block. Junctional escape rhythm, 46/minute",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": true,
   "ecg_id": "AB-6.21",
   "image": "abedin/abedin_6_21.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.22",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    },
    {
     "letter": "b",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "c",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "d",
     "text": "AVRT with left bundle branch block aberrancy"
    }
   ],
   "correct": "b",
   "answer": "Ventricular tachycardia, 202/minute. NB: a capture beat occurs in the rhythm strip",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.22",
   "image": "abedin/abedin_6_22.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.23",
   "test": "Self-Assessment Test 6",
   "stem": "What is the pacemaker doing?",
   "options": [
    {
     "letter": "a",
     "text": "Pacing normally in DDD mode"
    },
    {
     "letter": "b",
     "text": "Capturing normally but failing to sense"
    },
    {
     "letter": "c",
     "text": "Failing to capture and failing to sense in both chambers"
    },
    {
     "letter": "d",
     "text": "Sensing normally but failing to capture"
    }
   ],
   "correct": "c",
   "answer": "Sinus rhythm, 60/minute. Lack of capture and sensing in either chamber is noted",
   "src": "site",
   "topics": [
    "Pacemakers"
   ],
   "claim": false,
   "ecg_id": "AB-6.23",
   "image": "abedin/abedin_6_23.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.24",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "VVI pacemaker"
    },
    {
     "letter": "b",
     "text": "VAT pacemaker"
    },
    {
     "letter": "c",
     "text": "AAI pacemaker"
    },
    {
     "letter": "d",
     "text": "DDD pacemaker"
    }
   ],
   "correct": "a",
   "answer": "Sinus rhythm, 91/minute. Atrioventricular dissociation. VVI pacemaker, 75/minute",
   "src": "site",
   "topics": [
    "Pacemakers"
   ],
   "claim": true,
   "ecg_id": "AB-6.24",
   "image": "abedin/abedin_6_24.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.25",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    },
    {
     "letter": "b",
     "text": "AVRT with left bundle branch block aberrancy"
    },
    {
     "letter": "c",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "d",
     "text": "Ventricular tachycardia"
    }
   ],
   "correct": "d",
   "answer": "Sinus tachycardia, 129/minute. Ventricular tachycardia, 151/minute. NB: QRS #2 and #11 are fusion beats. Atrioventricular dissociation is present",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.25",
   "image": "abedin/abedin_6_25.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.26",
   "test": "Self-Assessment Test 6",
   "stem": "What is the pacemaker doing?",
   "options": [
    {
     "letter": "a",
     "text": "Capturing every beat without sensing"
    },
    {
     "letter": "b",
     "text": "Tracking the atrium normally in VAT mode"
    },
    {
     "letter": "c",
     "text": "Capturing every beat with normal sensing"
    },
    {
     "letter": "d",
     "text": "Spikes without capture, with intermittent sensing"
    }
   ],
   "correct": "d",
   "answer": "Sinus rhythm, 62/minute. Premature atrial beats. Pacer spikes without capture. Intermittent appropriate sensing",
   "src": "site",
   "topics": [
    "Pacemakers"
   ],
   "claim": false,
   "ecg_id": "AB-6.26",
   "image": "abedin/abedin_6_26.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.27",
   "test": "Self-Assessment Test 6",
   "stem": "A supraventricular tachycardia with RP > PR is shown (lead II). Which of these is NOT one of the five mechanisms the book lists?",
   "options": [
    {
     "letter": "a",
     "text": "Slow–fast AVNRT"
    },
    {
     "letter": "b",
     "text": "Permanent junctional reciprocating tachycardia (PJRT)"
    },
    {
     "letter": "c",
     "text": "Fast–slow AVNRT"
    },
    {
     "letter": "d",
     "text": "Ectopic atrial tachycardia"
    }
   ],
   "correct": "a",
   "answer": "There are five possibilities: (1) ectopic atrial tachycardia, (2) fast–slow atrioventricular nodal re-entrant tachycardia (F–S AVNRT), (3) slow–slow atrioventricular nodal re-entrant tachycardia (S–S AVNRT), (4) atrioventricular re-entrant tachycardia (AVRT) with ventriculoatrial conduction over a slowly conducting accessory pathway, or (5) permanent junctional reciprocating tachycardia (PJRT)",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-6.27",
   "image": "abedin/abedin_6_27.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.28",
   "test": "Self-Assessment Test 6",
   "stem": "Variable coupling intervals, interectopic intervals that are multiples of a common denominator, and fusion beating are signs of",
   "options": [
    {
     "letter": "a",
     "text": "concealed junctional extrasystoles"
    },
    {
     "letter": "b",
     "text": "parasystolic rhythm"
    },
    {
     "letter": "c",
     "text": "exit block"
    }
   ],
   "correct": "b",
   "answer": "parasystolic rhythm",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.29",
   "test": "Self-Assessment Test 6",
   "stem": "Right bundle branch block morphology, J point elevation greater than 2 mm, and ST segment coving in leads V1–V3 constitute",
   "options": [
    {
     "letter": "a",
     "text": "Wellen’s sign"
    },
    {
     "letter": "b",
     "text": "an Osborne wave"
    },
    {
     "letter": "c",
     "text": "Brugada’s sign"
    }
   ],
   "correct": "c",
   "answer": "Brugada’s sign",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.30",
   "test": "Self-Assessment Test 6",
   "stem": "Apparent second-degree type I and type II block in the same tracing or random variation of PR intervals is consistent with a diagnosis of",
   "options": [
    {
     "letter": "a",
     "text": "concealed junctional extrasystoles"
    },
    {
     "letter": "b",
     "text": "parasystolic junctional rhythm"
    },
    {
     "letter": "c",
     "text": "concealed atrioventricular re-entry"
    }
   ],
   "correct": "a",
   "answer": "concealed junctional extrasystoles",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.31",
   "test": "Self-Assessment Test 6",
   "stem": "You are given a tracing that shows a wide QRS complex tachycardia with left bundle branch morphology. Which observation is not suggestive of ventricular tachycardia?",
   "options": [
    {
     "letter": "a",
     "text": "The interval from the beginning of the QRS complex to the nadir of the S wave is 20 milliseconds"
    },
    {
     "letter": "b",
     "text": "There is notching on the downslope of the S wave"
    },
    {
     "letter": "c",
     "text": "The initial R wave is greater than 30 milliseconds in duration"
    }
   ],
   "correct": "a",
   "answer": "The interval from the beginning of the QRS complex to the nadir of the S wave is 20 milliseconds",
   "src": "book",
   "topics": [
    "Concepts"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.32",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block"
    }
   ],
   "correct": "a",
   "answer": "Wolff–Parkinson–White syndrome (posteroseptal accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-6.32",
   "image": "abedin/abedin_6_32.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.33",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "A pacemaker failing to capture"
    },
    {
     "letter": "b",
     "text": "A VVI pacemaker failing to sense"
    },
    {
     "letter": "c",
     "text": "A pacemaker following an atrial tachycardia 2:1 (upper rate tracking)"
    },
    {
     "letter": "d",
     "text": "Ventricular tachycardia"
    }
   ],
   "correct": "c",
   "answer": "VVI pacer (QRS #1), probable atrial tachycardia, 215/minute with 2:1 paced response (upper rate tracking)",
   "src": "site",
   "topics": [
    "Pacemakers"
   ],
   "claim": false,
   "ecg_id": "AB-6.33",
   "image": "abedin/abedin_6_33.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.34",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AAI pacemaker"
    },
    {
     "letter": "b",
     "text": "VAT pacemaker"
    },
    {
     "letter": "c",
     "text": "DDD pacemaker"
    },
    {
     "letter": "d",
     "text": "VVI pacemaker"
    }
   ],
   "correct": "c",
   "answer": "DDD pacemaker, 82/minute",
   "src": "site",
   "topics": [
    "Pacemakers"
   ],
   "claim": true,
   "ecg_id": "AB-6.34",
   "image": "abedin/abedin_6_34.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.35",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial flutter"
    },
    {
     "letter": "b",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    },
    {
     "letter": "c",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "d",
     "text": "WPW with orthodromic tachycardia"
    }
   ],
   "correct": "d",
   "answer": "Wolff–Parkinson–White syndrome (insets). Orthodromic tachycardia, 230/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-6.35",
   "image": "abedin/abedin_6_35.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.36",
   "test": "Self-Assessment Test 6",
   "stem": "A VVI pacemaker at 60/minute. What is wrong?",
   "options": [
    {
     "letter": "a",
     "text": "It fails to sense"
    },
    {
     "letter": "b",
     "text": "Nothing, it works normally"
    },
    {
     "letter": "c",
     "text": "It fires too fast (runaway pacing)"
    },
    {
     "letter": "d",
     "text": "It fails to capture"
    }
   ],
   "correct": "a",
   "answer": "VVI pacemaker, 60/minute. Failure to sense. QRS #4 is a pseudofusion beat",
   "src": "site",
   "topics": [
    "Pacemakers"
   ],
   "claim": false,
   "ecg_id": "AB-6.36",
   "image": "abedin/abedin_6_36.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.37",
   "test": "Self-Assessment Test 6",
   "stem": "A VVI pacemaker at 68/minute. What is wrong?",
   "options": [
    {
     "letter": "a",
     "text": "It fails to sense only"
    },
    {
     "letter": "b",
     "text": "It intermittently fails to sense and to capture"
    },
    {
     "letter": "c",
     "text": "It fails to capture only"
    },
    {
     "letter": "d",
     "text": "Nothing, it works normally"
    }
   ],
   "correct": "b",
   "answer": "VVI pacemaker, 68/minute. Intermittent failure to sense and capture",
   "src": "site",
   "topics": [
    "Pacemakers"
   ],
   "claim": false,
   "ecg_id": "AB-6.37",
   "image": "abedin/abedin_6_37.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.38",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Polymorphic ventricular tachycardia"
    },
    {
     "letter": "b",
     "text": "Bidirectional ventricular tachycardia"
    },
    {
     "letter": "c",
     "text": "VVI pacemaker"
    },
    {
     "letter": "d",
     "text": "Pre-excited atrial fibrillation (WPW)"
    }
   ],
   "correct": "b",
   "answer": "Bidirectional ventricular tachycardia, 167/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.38",
   "image": "abedin/abedin_6_38.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.39",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "b",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "c",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    },
    {
     "letter": "d",
     "text": "VVI pacemaker"
    }
   ],
   "correct": "b",
   "answer": "Ventricular tachycardia, 160/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.39",
   "image": "abedin/abedin_6_39.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.40",
   "test": "Self-Assessment Test 6",
   "stem": "A 74-year-old male admitted three days ago with an anteroseptal infarction developed third-degree atrioventricular block requiring emergency placement of a transvenous pacemaker. The routine electrocardiogram obtained this morning shows paced ventricular rhythm at 70 per minute with right bundle branch block morphology in lead V1. Which of the following conclusions is least likely?",
   "options": [
    {
     "letter": "a",
     "text": "The pacing electrode is in the right ventricle"
    },
    {
     "letter": "b",
     "text": "The pacing electrode was placed into the coronary sinus"
    },
    {
     "letter": "c",
     "text": "The pacing electrode has eroded through the septum into the left ventricle"
    }
   ],
   "correct": "a",
   "answer": "The pacing electrode is in the right ventricle",
   "src": "book",
   "topics": [
    "Pacemakers"
   ],
   "claim": false,
   "ecg_id": null,
   "image": null,
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.41",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "b",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "c",
     "text": "Atrial flutter"
    },
    {
     "letter": "d",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    }
   ],
   "correct": "a",
   "answer": "Wolff–Parkinson–White syndrome. Atrial fibrillation intermittently conducted over an accessory pathway. The shortest pre-excited R–R interval is 220 msec",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-6.41",
   "image": "abedin/abedin_6_41.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.42",
   "test": "Self-Assessment Test 6",
   "stem": "Which pacemaker is in use here?",
   "options": [
    {
     "letter": "a",
     "text": "AAI pacemaker"
    },
    {
     "letter": "b",
     "text": "VVI pacemaker"
    },
    {
     "letter": "c",
     "text": "VAT pacemaker"
    },
    {
     "letter": "d",
     "text": "DDD pacemaker"
    }
   ],
   "correct": "d",
   "answer": "DDD pacemaker, 62/minute",
   "src": "site",
   "topics": [
    "Pacemakers"
   ],
   "claim": true,
   "ecg_id": "AB-6.42",
   "image": "abedin/abedin_6_42.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.43",
   "test": "Self-Assessment Test 6",
   "stem": "A 32-year-old woman presents with congestive failure and cardiomyopathy. What is the most likely diagnosis?",
   "options": [
    {
     "letter": "a",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "b",
     "text": "Atrial flutter"
    },
    {
     "letter": "c",
     "text": "Atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "Permanent junctional reciprocating tachycardia"
    }
   ],
   "correct": "d",
   "answer": "Permanent junctional reciprocating tachycardia, 131/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.43",
   "image": "abedin/abedin_6_43.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.44",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AVRT with left bundle branch block aberrancy"
    },
    {
     "letter": "b",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    },
    {
     "letter": "c",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "d",
     "text": "Pre-excited atrial fibrillation (WPW)"
    }
   ],
   "correct": "c",
   "answer": "Ventricular tachycardia, 168/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.44",
   "image": "abedin/abedin_6_44.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.45",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Right bundle branch block"
    },
    {
     "letter": "c",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "d",
     "text": "Inferior wall infarction"
    }
   ],
   "correct": "c",
   "answer": "Wolff–Parkinson–White syndrome (posteroseptal accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-6.45",
   "image": "abedin/abedin_6_45.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.46",
   "test": "Self-Assessment Test 6",
   "stem": "What is this tachycardia?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial fibrillation with left bundle branch block"
    },
    {
     "letter": "b",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "c",
     "text": "AVNRT with pre-existing right bundle branch block"
    },
    {
     "letter": "d",
     "text": "Ventricular tachycardia"
    }
   ],
   "correct": "c",
   "answer": "Atrioventricular nodal re-entrant tachycardia (AVNRT), 187/minute. Pre-existing right bundle branch block",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-6.46",
   "image": "abedin/abedin_6_46.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 220,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.47",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Accelerated ventricular rhythm"
    },
    {
     "letter": "b",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "c",
     "text": "Accelerated junctional rhythm"
    },
    {
     "letter": "d",
     "text": "VVI pacemaker"
    }
   ],
   "correct": "a",
   "answer": "Accelerated ventricular rhythm, 86/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.47",
   "image": "abedin/abedin_6_47.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.48",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Ventricular tachycardia with a capture beat"
    },
    {
     "letter": "b",
     "text": "Atrial tachycardia with AV dissociation and an escape rhythm"
    },
    {
     "letter": "c",
     "text": "Atrial flutter with 2:1 conduction"
    },
    {
     "letter": "d",
     "text": "Sinus rhythm with type I (Wenckebach) AV block"
    }
   ],
   "correct": "b",
   "answer": "Probable atrial tachycardia, 174/minute. AV dissociation. Escape rhythm, 73/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-6.48",
   "image": "abedin/abedin_6_48.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.49",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Polymorphic ventricular tachycardia"
    },
    {
     "letter": "b",
     "text": "Atrial flutter"
    },
    {
     "letter": "c",
     "text": "Bidirectional ventricular tachycardia"
    },
    {
     "letter": "d",
     "text": "Pre-excited atrial fibrillation (WPW)"
    }
   ],
   "correct": "a",
   "answer": "Polymorphic ventricular tachycardia",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.49",
   "image": "abedin/abedin_6_49.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.50",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Sinus rhythm with type II AV block"
    },
    {
     "letter": "b",
     "text": "Ventricular tachycardia with exit block"
    },
    {
     "letter": "c",
     "text": "Atrial fibrillation with left bundle branch block"
    },
    {
     "letter": "d",
     "text": "A pacemaker failing to capture"
    }
   ],
   "correct": "b",
   "answer": "Ventricular tachycardia, 131/minute, 6:1 exit block. NB: atrioventricular dissociation is present",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-6.50",
   "image": "abedin/abedin_6_50.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.51",
   "test": "Self-Assessment Test 6",
   "stem": "Three conduction abnormalities are present (lead II). Which three?",
   "options": [
    {
     "letter": "a",
     "text": "First-degree AV block, left anterior fascicular block, type II AV block"
    },
    {
     "letter": "b",
     "text": "First-degree AV block, left bundle branch block, type II sinoatrial block"
    },
    {
     "letter": "c",
     "text": "First-degree AV block, right bundle branch block, third-degree AV block"
    },
    {
     "letter": "d",
     "text": "Wenckebach AV block, left bundle branch block, sinus arrest"
    }
   ],
   "correct": "b",
   "answer": "First-degree atrioventricular block, left bundle branch block, second-degree type II sinoatrial block with 4:1 conduction",
   "src": "site",
   "topics": [
    "Conduction blocks"
   ],
   "claim": false,
   "ecg_id": "AB-6.51",
   "image": "abedin/abedin_6_51.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.52",
   "test": "Self-Assessment Test 6",
   "stem": "What are the AV conduction ratios of this flutter?",
   "options": [
    {
     "letter": "a",
     "text": "Fixed 3:1"
    },
    {
     "letter": "b",
     "text": "2:1 to 4:1"
    },
    {
     "letter": "c",
     "text": "Fixed 2:1"
    },
    {
     "letter": "d",
     "text": "4:1 to 8:1"
    }
   ],
   "correct": "d",
   "answer": "Atrial flutter, 4:1 to 8:1 conduction ratios",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-6.52",
   "image": "abedin/abedin_6_52.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.53",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "AVRT with left bundle branch block aberrancy"
    },
    {
     "letter": "b",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    },
    {
     "letter": "c",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "d",
     "text": "Pre-excited atrial fibrillation (WPW)"
    }
   ],
   "correct": "c",
   "answer": "Ventricular tachycardia, 231/minute. Superior axis",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.53",
   "image": "abedin/abedin_6_53.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.54",
   "test": "Self-Assessment Test 6",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Inferior and posterior wall infarction + right bundle branch block"
    },
    {
     "letter": "b",
     "text": "Inferior and posterior wall infarction + right ventricular hypertrophy"
    },
    {
     "letter": "c",
     "text": "Anteroseptal infarction + left ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Inferior and posterior wall infarction + left ventricular hypertrophy"
    }
   ],
   "correct": "d",
   "answer": "Recent infero-posterior myocardial infarction. Left ventricular hypertrophy",
   "src": "site",
   "topics": [
    "Infarction and ST changes",
    "Hypertrophy"
   ],
   "claim": false,
   "ecg_id": "AB-6.54",
   "image": "abedin/abedin_6_54.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.55",
   "test": "Self-Assessment Test 6",
   "stem": "Which pair of findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Left ventricular hypertrophy + atrial fibrillation"
    },
    {
     "letter": "b",
     "text": "Right ventricular hypertrophy + multifocal atrial tachycardia"
    },
    {
     "letter": "c",
     "text": "Right ventricular hypertrophy + atrial flutter"
    },
    {
     "letter": "d",
     "text": "Right ventricular hypertrophy + atrial fibrillation"
    }
   ],
   "correct": "d",
   "answer": "Atrial fibrillation, right ventricular hypertrophy. Axis: +115 to +125°",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm",
    "Hypertrophy"
   ],
   "claim": false,
   "ecg_id": "AB-6.55",
   "image": "abedin/abedin_6_55.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.56",
   "test": "Self-Assessment Test 6",
   "stem": "What causes the R–R intervals in the rhythm strip to shorten?",
   "options": [
    {
     "letter": "a",
     "text": "Ventricular echo beats from retrograde conduction"
    },
    {
     "letter": "b",
     "text": "Premature ventricular beats from a second focus"
    },
    {
     "letter": "c",
     "text": "Bursts of atrial fibrillation"
    },
    {
     "letter": "d",
     "text": "A pacemaker capturing early"
    }
   ],
   "correct": "a",
   "answer": "Accelerated junctional rhythm, 95/minute. Retrograde conduction produces ventricular echo beats",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": false,
   "ecg_id": "AB-6.56",
   "image": "abedin/abedin_6_56.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.57",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Early repolarization"
    },
    {
     "letter": "b",
     "text": "Acute pericarditis"
    },
    {
     "letter": "c",
     "text": "Left ventricular hypertrophy"
    },
    {
     "letter": "d",
     "text": "Anteroseptal infarction"
    }
   ],
   "correct": "b",
   "answer": "Acute pericarditis. NB: PR segment depression in the inferior leads",
   "src": "site",
   "topics": [
    "Infarction and ST changes"
   ],
   "claim": true,
   "ecg_id": "AB-6.57",
   "image": "abedin/abedin_6_57.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.58",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Right bundle branch block"
    },
    {
     "letter": "b",
     "text": "Wolff–Parkinson–White pre-excitation"
    },
    {
     "letter": "c",
     "text": "Inferior wall infarction"
    },
    {
     "letter": "d",
     "text": "Left bundle branch block"
    }
   ],
   "correct": "b",
   "answer": "Wolff–Parkinson–White syndrome (left posterior accessory pathway)",
   "src": "site",
   "topics": [
    "Pre-excitation (WPW)"
   ],
   "claim": true,
   "ecg_id": "AB-6.58",
   "image": "abedin/abedin_6_58.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.59",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Supraventricular tachycardia with bundle branch block aberrancy"
    },
    {
     "letter": "b",
     "text": "Pre-excited atrial fibrillation (WPW)"
    },
    {
     "letter": "c",
     "text": "Ventricular tachycardia"
    },
    {
     "letter": "d",
     "text": "VVI pacemaker"
    }
   ],
   "correct": "c",
   "answer": "Ventricular tachycardia, 137/minute. NB: atrioventricular dissociation in the rhythm strip",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.59",
   "image": "abedin/abedin_6_59.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  },
  {
   "qid": "AB-Q-6.60",
   "test": "Self-Assessment Test 6",
   "stem": "Which of these findings does the book report on this tracing?",
   "options": [
    {
     "letter": "a",
     "text": "Atrial tachycardia"
    },
    {
     "letter": "b",
     "text": "AV re-entrant tachycardia (AVRT)"
    },
    {
     "letter": "c",
     "text": "Atrial flutter"
    },
    {
     "letter": "d",
     "text": "AV nodal re-entrant tachycardia (AVNRT)"
    }
   ],
   "correct": "d",
   "answer": "Atrioventricular nodal re-entrant tachycardia (AVNRT), 216/minute",
   "src": "site",
   "topics": [
    "Tachycardia and rhythm"
   ],
   "claim": true,
   "ecg_id": "AB-6.60",
   "image": "abedin/abedin_6_60.png",
   "cite": {
    "book": "abedin",
    "edition": "2nd",
    "pdf_page": 221,
    "section": "Answers to self-assessment tests"
   }
  }
 ],
 "ecgs": [
  {
   "ecg_id": "AB-1.3",
   "figure": "1.3",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 20,
   "printed_page": 17,
   "page_basis": "interpolated",
   "file": "abedin/abedin_1_3.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    661
   ],
   "pt": [
    417.5,
    170.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.5",
   "figure": "1.5",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 20,
   "printed_page": 17,
   "page_basis": "interpolated",
   "file": "abedin/abedin_1_5.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1695,
    730
   ],
   "pt": [
    415.0,
    185.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.7",
   "figure": "1.7",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 21,
   "printed_page": 18,
   "page_basis": "running head",
   "file": "abedin/abedin_1_7.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    733
   ],
   "pt": [
    416.0,
    185.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.10",
   "figure": "1.10",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 21,
   "printed_page": 18,
   "page_basis": "running head",
   "file": "abedin/abedin_1_10.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1696,
    662
   ],
   "pt": [
    416.5,
    174.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.11",
   "figure": "1.11",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 22,
   "printed_page": 19,
   "page_basis": "running head",
   "file": "abedin/abedin_1_11.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1707,
    598
   ],
   "pt": [
    416.5,
    155.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.12",
   "figure": "1.12",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 22,
   "printed_page": 19,
   "page_basis": "running head",
   "file": "abedin/abedin_1_12.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    607
   ],
   "pt": [
    416.0,
    157.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.13",
   "figure": "1.13",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 22,
   "printed_page": 19,
   "page_basis": "running head",
   "file": "abedin/abedin_1_13.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    739
   ],
   "pt": [
    414.5,
    194.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.14",
   "figure": "1.14",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 23,
   "printed_page": 20,
   "page_basis": "running head",
   "file": "abedin/abedin_1_14.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1699,
    746
   ],
   "pt": [
    414.5,
    187.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.15",
   "figure": "1.15",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 23,
   "printed_page": 20,
   "page_basis": "running head",
   "file": "abedin/abedin_1_15.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    879
   ],
   "pt": [
    414.5,
    221.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.16",
   "figure": "1.16",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 23,
   "printed_page": 20,
   "page_basis": "running head",
   "file": "abedin/abedin_1_16.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1712,
    605
   ],
   "pt": [
    416.5,
    155.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.17",
   "figure": "1.17",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 24,
   "printed_page": 21,
   "page_basis": "running head",
   "file": "abedin/abedin_1_17.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    711
   ],
   "pt": [
    414.5,
    181.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.18",
   "figure": "1.18",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 24,
   "printed_page": 21,
   "page_basis": "running head",
   "file": "abedin/abedin_1_18.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    851,
    589
   ],
   "pt": [
    411.5,
    151.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.19",
   "figure": "1.19",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 24,
   "printed_page": 21,
   "page_basis": "running head",
   "file": "abedin/abedin_1_19.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    602
   ],
   "pt": [
    415.5,
    157.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-1.20",
   "figure": "1.20",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 1",
   "pdf_page": 25,
   "printed_page": 22,
   "page_basis": "running head",
   "file": "abedin/abedin_1_20.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    767,
    595
   ],
   "pt": [
    412.5,
    142.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.1",
   "figure": "2.1",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 45,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "abedin/abedin_2_1.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    952
   ],
   "pt": [
    414.5,
    238.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.2",
   "figure": "2.2",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 45,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "abedin/abedin_2_2.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    674
   ],
   "pt": [
    417.5,
    171.2
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.3",
   "figure": "2.3",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 46,
   "printed_page": 44,
   "page_basis": "running head",
   "file": "abedin/abedin_2_3.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    812
   ],
   "pt": [
    414.0,
    208.2
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.7",
   "figure": "2.7",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 46,
   "printed_page": 44,
   "page_basis": "running head",
   "file": "abedin/abedin_2_7.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1699,
    496
   ],
   "pt": [
    417.0,
    127.2
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.8",
   "figure": "2.8",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 47,
   "printed_page": 45,
   "page_basis": "running head",
   "file": "abedin/abedin_2_8.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    747
   ],
   "pt": [
    415.5,
    189.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.9",
   "figure": "2.9",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 47,
   "printed_page": 45,
   "page_basis": "running head",
   "file": "abedin/abedin_2_9.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    751
   ],
   "pt": [
    416.0,
    191.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.12",
   "figure": "2.12",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 48,
   "printed_page": 46,
   "page_basis": "running head",
   "file": "abedin/abedin_2_12.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1711,
    1095
   ],
   "pt": [
    416.0,
    274.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.14",
   "figure": "2.14",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 49,
   "printed_page": 47,
   "page_basis": "running head",
   "file": "abedin/abedin_2_14.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1711,
    1453
   ],
   "pt": [
    418.5,
    360.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.15",
   "figure": "2.15",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 49,
   "printed_page": 47,
   "page_basis": "running head",
   "file": "abedin/abedin_2_15.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1699,
    874
   ],
   "pt": [
    419.0,
    220.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.16",
   "figure": "2.16",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 50,
   "printed_page": 48,
   "page_basis": "running head",
   "file": "abedin/abedin_2_16.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    670
   ],
   "pt": [
    414.0,
    169.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.17",
   "figure": "2.17",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 50,
   "printed_page": 48,
   "page_basis": "running head",
   "file": "abedin/abedin_2_17.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    1407
   ],
   "pt": [
    414.0,
    346.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.18",
   "figure": "2.18",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 51,
   "printed_page": 49,
   "page_basis": "running head",
   "file": "abedin/abedin_2_18.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1711,
    1282
   ],
   "pt": [
    418.0,
    316.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.19",
   "figure": "2.19",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 51,
   "printed_page": 49,
   "page_basis": "running head",
   "file": "abedin/abedin_2_19.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    787
   ],
   "pt": [
    416.0,
    201.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.20",
   "figure": "2.20",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 52,
   "printed_page": 50,
   "page_basis": "running head",
   "file": "abedin/abedin_2_20.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    672
   ],
   "pt": [
    413.5,
    173.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.21",
   "figure": "2.21",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 52,
   "printed_page": 50,
   "page_basis": "running head",
   "file": "abedin/abedin_2_21.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    809
   ],
   "pt": [
    414.0,
    201.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.22",
   "figure": "2.22",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 52,
   "printed_page": 50,
   "page_basis": "running head",
   "file": "abedin/abedin_2_22.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    846,
    586
   ],
   "pt": [
    410.0,
    151.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.23",
   "figure": "2.23",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 53,
   "printed_page": 51,
   "page_basis": "running head",
   "file": "abedin/abedin_2_23.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1696,
    609
   ],
   "pt": [
    415.0,
    156.7
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.24",
   "figure": "2.24",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 53,
   "printed_page": 51,
   "page_basis": "running head",
   "file": "abedin/abedin_2_24.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    672
   ],
   "pt": [
    417.0,
    173.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-2.25",
   "figure": "2.25",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 2",
   "pdf_page": 53,
   "printed_page": 51,
   "page_basis": "running head",
   "file": "abedin/abedin_2_25.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1716,
    739
   ],
   "pt": [
    420.0,
    192.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.1",
   "figure": "3.1",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 65,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "abedin/abedin_3_1.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    369
   ],
   "pt": [
    414.0,
    100.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.3",
   "figure": "3.3",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 65,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "abedin/abedin_3_3.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1709,
    316
   ],
   "pt": [
    415.5,
    82.2
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.4",
   "figure": "3.4",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 65,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "abedin/abedin_3_4.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    339
   ],
   "pt": [
    414.5,
    94.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.5",
   "figure": "3.5",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 66,
   "printed_page": 66,
   "page_basis": "running head",
   "file": "abedin/abedin_3_5.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1419,
    1275
   ],
   "pt": [
    358.5,
    314.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.6",
   "figure": "3.6",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 66,
   "printed_page": 66,
   "page_basis": "running head",
   "file": "abedin/abedin_3_6.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    311
   ],
   "pt": [
    413.5,
    83.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.7",
   "figure": "3.7",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 66,
   "printed_page": 66,
   "page_basis": "running head",
   "file": "abedin/abedin_3_7.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1697,
    366
   ],
   "pt": [
    414.0,
    98.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.8",
   "figure": "3.8",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 67,
   "printed_page": 67,
   "page_basis": "running head",
   "file": "abedin/abedin_3_8.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1693,
    877
   ],
   "pt": [
    413.0,
    221.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.9",
   "figure": "3.9",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 67,
   "printed_page": 67,
   "page_basis": "running head",
   "file": "abedin/abedin_3_9.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1710,
    737
   ],
   "pt": [
    416.0,
    189.8
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.12",
   "figure": "3.12",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 68,
   "printed_page": 68,
   "page_basis": "running head",
   "file": "abedin/abedin_3_12.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    1962
   ],
   "pt": [
    415.0,
    480.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.13",
   "figure": "3.13",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 69,
   "printed_page": 69,
   "page_basis": "interpolated",
   "file": "abedin/abedin_3_13.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    671
   ],
   "pt": [
    415.0,
    171.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.15",
   "figure": "3.15",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 69,
   "printed_page": 69,
   "page_basis": "interpolated",
   "file": "abedin/abedin_3_15.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    745
   ],
   "pt": [
    414.5,
    189.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.16",
   "figure": "3.16",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 69,
   "printed_page": 69,
   "page_basis": "interpolated",
   "file": "abedin/abedin_3_16.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    737
   ],
   "pt": [
    415.0,
    189.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.18",
   "figure": "3.18",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 70,
   "printed_page": 70,
   "page_basis": "running head",
   "file": "abedin/abedin_3_18.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    2233
   ],
   "pt": [
    415.5,
    547.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.23",
   "figure": "3.23",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 71,
   "printed_page": 71,
   "page_basis": "running head",
   "file": "abedin/abedin_3_23.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    851,
    1422
   ],
   "pt": [
    411.5,
    370.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.24",
   "figure": "3.24",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 72,
   "printed_page": 72,
   "page_basis": "running head",
   "file": "abedin/abedin_3_24.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    290
   ],
   "pt": [
    414.0,
    78.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.25",
   "figure": "3.25",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 72,
   "printed_page": 72,
   "page_basis": "running head",
   "file": "abedin/abedin_3_25.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1693,
    326
   ],
   "pt": [
    412.5,
    89.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.26",
   "figure": "3.26",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 72,
   "printed_page": 72,
   "page_basis": "running head",
   "file": "abedin/abedin_3_26.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1694,
    234
   ],
   "pt": [
    412.5,
    66.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.27",
   "figure": "3.27",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 72,
   "printed_page": 72,
   "page_basis": "running head",
   "file": "abedin/abedin_3_27.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    662
   ],
   "pt": [
    414.5,
    173.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.28",
   "figure": "3.28",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 73,
   "printed_page": 73,
   "page_basis": "running head",
   "file": "abedin/abedin_3_28.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1694,
    1510
   ],
   "pt": [
    415.5,
    362.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.29",
   "figure": "3.29",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 73,
   "printed_page": 73,
   "page_basis": "running head",
   "file": "abedin/abedin_3_29.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1706,
    791
   ],
   "pt": [
    418.0,
    204.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.30",
   "figure": "3.30",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 74,
   "printed_page": 74,
   "page_basis": "running head",
   "file": "abedin/abedin_3_30.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    809
   ],
   "pt": [
    415.0,
    205.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.31",
   "figure": "3.31",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 74,
   "printed_page": 74,
   "page_basis": "running head",
   "file": "abedin/abedin_3_31.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1695,
    1022
   ],
   "pt": [
    413.5,
    256.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.32",
   "figure": "3.32",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 75,
   "printed_page": 75,
   "page_basis": "running head",
   "file": "abedin/abedin_3_32.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1694,
    1219
   ],
   "pt": [
    413.0,
    301.2
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.33",
   "figure": "3.33",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 75,
   "printed_page": 75,
   "page_basis": "running head",
   "file": "abedin/abedin_3_33.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    680
   ],
   "pt": [
    414.5,
    174.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.34",
   "figure": "3.34",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 76,
   "printed_page": 76,
   "page_basis": "running head",
   "file": "abedin/abedin_3_34.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    834
   ],
   "pt": [
    413.5,
    211.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.35",
   "figure": "3.35",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 76,
   "printed_page": 76,
   "page_basis": "running head",
   "file": "abedin/abedin_3_35.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    805
   ],
   "pt": [
    413.5,
    202.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.36",
   "figure": "3.36",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 76,
   "printed_page": 76,
   "page_basis": "running head",
   "file": "abedin/abedin_3_36.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1714,
    730
   ],
   "pt": [
    418.0,
    183.7
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.37",
   "figure": "3.37",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 77,
   "printed_page": 77,
   "page_basis": "running head",
   "file": "abedin/abedin_3_37.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1694,
    1656
   ],
   "pt": [
    413.0,
    410.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.38",
   "figure": "3.38",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 77,
   "printed_page": 77,
   "page_basis": "running head",
   "file": "abedin/abedin_3_38.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    736
   ],
   "pt": [
    413.5,
    188.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.39",
   "figure": "3.39",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 78,
   "printed_page": 78,
   "page_basis": "running head",
   "file": "abedin/abedin_3_39.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    957
   ],
   "pt": [
    413.0,
    242.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-3.40",
   "figure": "3.40",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 3",
   "pdf_page": 78,
   "printed_page": 78,
   "page_basis": "running head",
   "file": "abedin/abedin_3_40.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1696,
    1160
   ],
   "pt": [
    412.0,
    293.7
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.1",
   "figure": "4.1",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 95,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "abedin/abedin_4_1.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    1093
   ],
   "pt": [
    415.0,
    269.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.2",
   "figure": "4.2",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 95,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "abedin/abedin_4_2.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1697,
    720
   ],
   "pt": [
    412.5,
    180.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.3",
   "figure": "4.3",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 96,
   "printed_page": 98,
   "page_basis": "running head",
   "file": "abedin/abedin_4_3.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    343
   ],
   "pt": [
    416.0,
    94.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.4",
   "figure": "4.4",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 96,
   "printed_page": 98,
   "page_basis": "running head",
   "file": "abedin/abedin_4_4.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1694,
    335
   ],
   "pt": [
    412.0,
    92.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.5",
   "figure": "4.5",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 96,
   "printed_page": 98,
   "page_basis": "running head",
   "file": "abedin/abedin_4_5.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1691,
    412
   ],
   "pt": [
    411.5,
    112.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.6",
   "figure": "4.6",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 96,
   "printed_page": 98,
   "page_basis": "running head",
   "file": "abedin/abedin_4_6.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1695,
    1018
   ],
   "pt": [
    413.5,
    251.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.7",
   "figure": "4.7",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 97,
   "printed_page": 99,
   "page_basis": "running head",
   "file": "abedin/abedin_4_7.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1696,
    1732
   ],
   "pt": [
    414.5,
    426.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.8",
   "figure": "4.8",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 98,
   "printed_page": 100,
   "page_basis": "running head",
   "file": "abedin/abedin_4_8.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    1037
   ],
   "pt": [
    414.5,
    275.7
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.9",
   "figure": "4.9",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 99,
   "printed_page": 101,
   "page_basis": "running head",
   "file": "abedin/abedin_4_9.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1692,
    1709
   ],
   "pt": [
    412.5,
    425.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.10",
   "figure": "4.10",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 99,
   "printed_page": 101,
   "page_basis": "running head",
   "file": "abedin/abedin_4_10.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1697,
    354
   ],
   "pt": [
    414.0,
    95.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.11",
   "figure": "4.11",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 100,
   "printed_page": 102,
   "page_basis": "running head",
   "file": "abedin/abedin_4_11.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1695,
    219
   ],
   "pt": [
    413.0,
    61.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.12",
   "figure": "4.12",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 100,
   "printed_page": 102,
   "page_basis": "running head",
   "file": "abedin/abedin_4_12.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    2003
   ],
   "pt": [
    413.5,
    500.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.13",
   "figure": "4.13",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 101,
   "printed_page": 103,
   "page_basis": "running head",
   "file": "abedin/abedin_4_13.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    1519
   ],
   "pt": [
    414.5,
    373.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.14",
   "figure": "4.14",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 101,
   "printed_page": 103,
   "page_basis": "running head",
   "file": "abedin/abedin_4_14.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1704,
    296
   ],
   "pt": [
    415.0,
    83.2
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.15",
   "figure": "4.15",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 102,
   "printed_page": 104,
   "page_basis": "running head",
   "file": "abedin/abedin_4_15.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    1361
   ],
   "pt": [
    414.0,
    335.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.16",
   "figure": "4.16",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 102,
   "printed_page": 104,
   "page_basis": "running head",
   "file": "abedin/abedin_4_16.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1694,
    292
   ],
   "pt": [
    412.5,
    77.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.17",
   "figure": "4.17",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 102,
   "printed_page": 104,
   "page_basis": "running head",
   "file": "abedin/abedin_4_17.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    290
   ],
   "pt": [
    414.5,
    78.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.18",
   "figure": "4.18",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 103,
   "printed_page": 105,
   "page_basis": "running head",
   "file": "abedin/abedin_4_18.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1712,
    1780
   ],
   "pt": [
    416.5,
    448.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.19",
   "figure": "4.19",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 104,
   "printed_page": 106,
   "page_basis": "running head",
   "file": "abedin/abedin_4_19.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    883
   ],
   "pt": [
    413.5,
    219.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.20",
   "figure": "4.20",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 104,
   "printed_page": 106,
   "page_basis": "running head",
   "file": "abedin/abedin_4_20.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1693,
    290
   ],
   "pt": [
    412.5,
    76.8
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.21",
   "figure": "4.21",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 104,
   "printed_page": 106,
   "page_basis": "running head",
   "file": "abedin/abedin_4_21.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1695,
    290
   ],
   "pt": [
    413.0,
    76.8
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.22",
   "figure": "4.22",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 104,
   "printed_page": 106,
   "page_basis": "running head",
   "file": "abedin/abedin_4_22.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1697,
    234
   ],
   "pt": [
    413.5,
    68.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.23",
   "figure": "4.23",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 104,
   "printed_page": 106,
   "page_basis": "running head",
   "file": "abedin/abedin_4_23.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1704,
    285
   ],
   "pt": [
    415.0,
    75.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.24",
   "figure": "4.24",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 105,
   "printed_page": 107,
   "page_basis": "running head",
   "file": "abedin/abedin_4_24.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1693,
    229
   ],
   "pt": [
    413.0,
    71.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.25",
   "figure": "4.25",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 105,
   "printed_page": 107,
   "page_basis": "running head",
   "file": "abedin/abedin_4_25.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1695,
    237
   ],
   "pt": [
    413.5,
    63.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.26",
   "figure": "4.26",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 105,
   "printed_page": 107,
   "page_basis": "running head",
   "file": "abedin/abedin_4_26.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    268
   ],
   "pt": [
    414.0,
    74.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.27",
   "figure": "4.27",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 105,
   "printed_page": 107,
   "page_basis": "running head",
   "file": "abedin/abedin_4_27.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1695,
    927
   ],
   "pt": [
    413.5,
    230.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.28",
   "figure": "4.28",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 105,
   "printed_page": 107,
   "page_basis": "running head",
   "file": "abedin/abedin_4_28.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1711,
    366
   ],
   "pt": [
    416.5,
    96.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.29",
   "figure": "4.29",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 106,
   "printed_page": 108,
   "page_basis": "running head",
   "file": "abedin/abedin_4_29.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    328
   ],
   "pt": [
    415.0,
    87.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.30",
   "figure": "4.30",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 106,
   "printed_page": 108,
   "page_basis": "running head",
   "file": "abedin/abedin_4_30.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    274
   ],
   "pt": [
    415.0,
    73.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.31",
   "figure": "4.31",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 106,
   "printed_page": 108,
   "page_basis": "running head",
   "file": "abedin/abedin_4_31.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    1573
   ],
   "pt": [
    416.5,
    387.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.32",
   "figure": "4.32",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 107,
   "printed_page": 109,
   "page_basis": "running head",
   "file": "abedin/abedin_4_32.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1710,
    1089
   ],
   "pt": [
    416.5,
    269.7
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.33",
   "figure": "4.33",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 107,
   "printed_page": 109,
   "page_basis": "running head",
   "file": "abedin/abedin_4_33.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1696,
    437
   ],
   "pt": [
    414.0,
    115.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.34",
   "figure": "4.34",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 107,
   "printed_page": 109,
   "page_basis": "running head",
   "file": "abedin/abedin_4_34.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1693,
    518
   ],
   "pt": [
    413.0,
    138.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.35",
   "figure": "4.35",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 108,
   "printed_page": 110,
   "page_basis": "running head",
   "file": "abedin/abedin_4_35.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    1643
   ],
   "pt": [
    414.0,
    403.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.36",
   "figure": "4.36",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 109,
   "printed_page": 111,
   "page_basis": "running head",
   "file": "abedin/abedin_4_36.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1694,
    215
   ],
   "pt": [
    413.5,
    58.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.37",
   "figure": "4.37",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 109,
   "printed_page": 111,
   "page_basis": "running head",
   "file": "abedin/abedin_4_37.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1716,
    1164
   ],
   "pt": [
    417.5,
    293.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.38",
   "figure": "4.38",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 110,
   "printed_page": 112,
   "page_basis": "running head",
   "file": "abedin/abedin_4_38.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    1653
   ],
   "pt": [
    413.5,
    411.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.39",
   "figure": "4.39",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 111,
   "printed_page": 113,
   "page_basis": "running head",
   "file": "abedin/abedin_4_39.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1696,
    1701
   ],
   "pt": [
    413.0,
    427.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.40",
   "figure": "4.40",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 112,
   "printed_page": 114,
   "page_basis": "running head",
   "file": "abedin/abedin_4_40.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    1151
   ],
   "pt": [
    414.5,
    284.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.41",
   "figure": "4.41",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 112,
   "printed_page": 114,
   "page_basis": "running head",
   "file": "abedin/abedin_4_41.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    371
   ],
   "pt": [
    415.0,
    103.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.42",
   "figure": "4.42",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 113,
   "printed_page": 115,
   "page_basis": "running head",
   "file": "abedin/abedin_4_42.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    1440
   ],
   "pt": [
    415.0,
    357.2
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.43",
   "figure": "4.43",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 113,
   "printed_page": 115,
   "page_basis": "running head",
   "file": "abedin/abedin_4_43.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    744
   ],
   "pt": [
    414.5,
    187.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.44",
   "figure": "4.44",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 114,
   "printed_page": 116,
   "page_basis": "running head",
   "file": "abedin/abedin_4_44.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1707,
    1938
   ],
   "pt": [
    415.5,
    475.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-4.45",
   "figure": "4.45",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 4",
   "pdf_page": 115,
   "printed_page": 117,
   "page_basis": "running head",
   "file": "abedin/abedin_4_45.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1709,
    1844
   ],
   "pt": [
    416.0,
    452.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.1",
   "figure": "5.1",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 131,
   "printed_page": 135,
   "page_basis": "interpolated",
   "file": "abedin/abedin_5_1.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    1721
   ],
   "pt": [
    415.0,
    422.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.4",
   "figure": "5.4",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 132,
   "printed_page": 136,
   "page_basis": "running head",
   "file": "abedin/abedin_5_4.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    1552
   ],
   "pt": [
    418.0,
    394.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.5",
   "figure": "5.5",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 133,
   "printed_page": 137,
   "page_basis": "running head",
   "file": "abedin/abedin_5_5.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    714
   ],
   "pt": [
    414.0,
    182.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.6",
   "figure": "5.6",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 133,
   "printed_page": 137,
   "page_basis": "running head",
   "file": "abedin/abedin_5_6.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1721,
    1634
   ],
   "pt": [
    413.0,
    403.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.7",
   "figure": "5.7",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 134,
   "printed_page": 138,
   "page_basis": "running head",
   "file": "abedin/abedin_5_7.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    734
   ],
   "pt": [
    413.0,
    184.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.8",
   "figure": "5.8",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 134,
   "printed_page": 138,
   "page_basis": "running head",
   "file": "abedin/abedin_5_8.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    1669
   ],
   "pt": [
    413.5,
    413.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.9",
   "figure": "5.9",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 135,
   "printed_page": 139,
   "page_basis": "running head",
   "file": "abedin/abedin_5_9.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    1163
   ],
   "pt": [
    416.5,
    289.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.10",
   "figure": "5.10",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 136,
   "printed_page": 140,
   "page_basis": "running head",
   "file": "abedin/abedin_5_10.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1746,
    753
   ],
   "pt": [
    427.5,
    196.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.11",
   "figure": "5.11",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 136,
   "printed_page": 140,
   "page_basis": "running head",
   "file": "abedin/abedin_5_11.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    1432
   ],
   "pt": [
    416.0,
    355.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.12",
   "figure": "5.12",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 137,
   "printed_page": 141,
   "page_basis": "running head",
   "file": "abedin/abedin_5_12.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    347
   ],
   "pt": [
    416.0,
    92.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.13",
   "figure": "5.13",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 137,
   "printed_page": 141,
   "page_basis": "running head",
   "file": "abedin/abedin_5_13.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    364
   ],
   "pt": [
    417.0,
    98.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.14",
   "figure": "5.14",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 137,
   "printed_page": 141,
   "page_basis": "running head",
   "file": "abedin/abedin_5_14.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    1223
   ],
   "pt": [
    417.0,
    320.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.15",
   "figure": "5.15",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 138,
   "printed_page": 142,
   "page_basis": "running head",
   "file": "abedin/abedin_5_15.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    1092
   ],
   "pt": [
    416.0,
    271.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.16",
   "figure": "5.16",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 138,
   "printed_page": 142,
   "page_basis": "running head",
   "file": "abedin/abedin_5_16.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    1090
   ],
   "pt": [
    413.5,
    272.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.17",
   "figure": "5.17",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 139,
   "printed_page": 143,
   "page_basis": "running head",
   "file": "abedin/abedin_5_17.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1699,
    1258
   ],
   "pt": [
    413.5,
    310.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.18",
   "figure": "5.18",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 139,
   "printed_page": 143,
   "page_basis": "running head",
   "file": "abedin/abedin_5_18.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    308
   ],
   "pt": [
    414.0,
    82.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.19",
   "figure": "5.19",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 139,
   "printed_page": 143,
   "page_basis": "running head",
   "file": "abedin/abedin_5_19.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1697,
    296
   ],
   "pt": [
    412.5,
    82.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.20",
   "figure": "5.20",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 140,
   "printed_page": 144,
   "page_basis": "running head",
   "file": "abedin/abedin_5_20.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    1439
   ],
   "pt": [
    413.5,
    352.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.21",
   "figure": "5.21",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 141,
   "printed_page": 145,
   "page_basis": "running head",
   "file": "abedin/abedin_5_21.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1707,
    1630
   ],
   "pt": [
    417.5,
    404.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.22",
   "figure": "5.22",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 142,
   "printed_page": 146,
   "page_basis": "running head",
   "file": "abedin/abedin_5_22.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1510,
    1704
   ],
   "pt": [
    371.5,
    425.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.23",
   "figure": "5.23",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 143,
   "printed_page": 147,
   "page_basis": "running head",
   "file": "abedin/abedin_5_23.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    2051
   ],
   "pt": [
    418.0,
    505.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.24",
   "figure": "5.24",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 144,
   "printed_page": 148,
   "page_basis": "running head",
   "file": "abedin/abedin_5_24.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    1422
   ],
   "pt": [
    416.5,
    358.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.25",
   "figure": "5.25",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 145,
   "printed_page": 149,
   "page_basis": "running head",
   "file": "abedin/abedin_5_25.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1697,
    1387
   ],
   "pt": [
    413.0,
    344.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.26",
   "figure": "5.26",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 146,
   "printed_page": 150,
   "page_basis": "running head",
   "file": "abedin/abedin_5_26.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1706,
    2463
   ],
   "pt": [
    419.5,
    609.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.27",
   "figure": "5.27",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 147,
   "printed_page": 151,
   "page_basis": "running head",
   "file": "abedin/abedin_5_27.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    1472
   ],
   "pt": [
    415.0,
    363.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.28",
   "figure": "5.28",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 148,
   "printed_page": 152,
   "page_basis": "running head",
   "file": "abedin/abedin_5_28.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1696,
    1395
   ],
   "pt": [
    415.0,
    343.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.29",
   "figure": "5.29",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 148,
   "printed_page": 152,
   "page_basis": "running head",
   "file": "abedin/abedin_5_29.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    942
   ],
   "pt": [
    414.0,
    240.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.30",
   "figure": "5.30",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 149,
   "printed_page": 153,
   "page_basis": "running head",
   "file": "abedin/abedin_5_30.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1719,
    1444
   ],
   "pt": [
    412.5,
    357.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.31",
   "figure": "5.31",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 150,
   "printed_page": 154,
   "page_basis": "running head",
   "file": "abedin/abedin_5_31.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    1546
   ],
   "pt": [
    414.5,
    383.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.32",
   "figure": "5.32",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 151,
   "printed_page": 155,
   "page_basis": "running head",
   "file": "abedin/abedin_5_32.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    1010
   ],
   "pt": [
    415.5,
    251.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.33",
   "figure": "5.33",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 151,
   "printed_page": 155,
   "page_basis": "running head",
   "file": "abedin/abedin_5_33.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1704,
    789
   ],
   "pt": [
    421.0,
    200.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.34",
   "figure": "5.34",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 152,
   "printed_page": 156,
   "page_basis": "running head",
   "file": "abedin/abedin_5_34.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    844
   ],
   "pt": [
    414.5,
    213.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.35",
   "figure": "5.35",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 152,
   "printed_page": 156,
   "page_basis": "running head",
   "file": "abedin/abedin_5_35.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1696,
    941
   ],
   "pt": [
    415.0,
    239.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.36",
   "figure": "5.36",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 153,
   "printed_page": 157,
   "page_basis": "running head",
   "file": "abedin/abedin_5_36.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1100,
    1791
   ],
   "pt": [
    389.5,
    448.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.37",
   "figure": "5.37",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 154,
   "printed_page": 158,
   "page_basis": "running head",
   "file": "abedin/abedin_5_37.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    1439
   ],
   "pt": [
    413.0,
    355.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.38",
   "figure": "5.38",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 155,
   "printed_page": 159,
   "page_basis": "running head",
   "file": "abedin/abedin_5_38.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1711,
    1259
   ],
   "pt": [
    424.0,
    333.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-5.39",
   "figure": "5.39",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 5",
   "pdf_page": 156,
   "printed_page": 160,
   "page_basis": "running head",
   "file": "abedin/abedin_5_39.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1708,
    1489
   ],
   "pt": [
    420.0,
    382.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.1",
   "figure": "6.1",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 189,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "abedin/abedin_6_1.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    319
   ],
   "pt": [
    416.5,
    84.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.2",
   "figure": "6.2",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 189,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "abedin/abedin_6_2.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    494
   ],
   "pt": [
    414.5,
    128.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.3",
   "figure": "6.3",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 189,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "abedin/abedin_6_3.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    364
   ],
   "pt": [
    415.5,
    96.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.4",
   "figure": "6.4",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 190,
   "printed_page": 196,
   "page_basis": "running head",
   "file": "abedin/abedin_6_4.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1695,
    753
   ],
   "pt": [
    416.5,
    190.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.5",
   "figure": "6.5",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 190,
   "printed_page": 196,
   "page_basis": "running head",
   "file": "abedin/abedin_6_5.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1107,
    706
   ],
   "pt": [
    413.0,
    180.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.6",
   "figure": "6.6",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 190,
   "printed_page": 196,
   "page_basis": "running head",
   "file": "abedin/abedin_6_6.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1708,
    307
   ],
   "pt": [
    417.5,
    81.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.7",
   "figure": "6.7",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 191,
   "printed_page": 197,
   "page_basis": "running head",
   "file": "abedin/abedin_6_7.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1704,
    367
   ],
   "pt": [
    415.0,
    95.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.8",
   "figure": "6.8",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 191,
   "printed_page": 197,
   "page_basis": "running head",
   "file": "abedin/abedin_6_8.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1605,
    404
   ],
   "pt": [
    391.0,
    107.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.15",
   "figure": "6.15",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 192,
   "printed_page": 198,
   "page_basis": "running head",
   "file": "abedin/abedin_6_15.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1706,
    1620
   ],
   "pt": [
    415.5,
    397.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.16",
   "figure": "6.16",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 193,
   "printed_page": 199,
   "page_basis": "running head",
   "file": "abedin/abedin_6_16.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1704,
    1215
   ],
   "pt": [
    418.5,
    302.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.17",
   "figure": "6.17",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 194,
   "printed_page": 200,
   "page_basis": "running head",
   "file": "abedin/abedin_6_17.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    1424
   ],
   "pt": [
    416.0,
    351.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.18",
   "figure": "6.18",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 194,
   "printed_page": 200,
   "page_basis": "running head",
   "file": "abedin/abedin_6_18.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1720,
    260
   ],
   "pt": [
    412.5,
    73.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.19",
   "figure": "6.19",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 195,
   "printed_page": 201,
   "page_basis": "running head",
   "file": "abedin/abedin_6_19.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1699,
    296
   ],
   "pt": [
    415.5,
    81.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.20",
   "figure": "6.20",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 195,
   "printed_page": 201,
   "page_basis": "running head",
   "file": "abedin/abedin_6_20.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1697,
    806
   ],
   "pt": [
    414.0,
    201.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.21",
   "figure": "6.21",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 195,
   "printed_page": 201,
   "page_basis": "running head",
   "file": "abedin/abedin_6_21.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1706,
    286
   ],
   "pt": [
    416.0,
    79.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.22",
   "figure": "6.22",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 196,
   "printed_page": 202,
   "page_basis": "running head",
   "file": "abedin/abedin_6_22.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    1777
   ],
   "pt": [
    414.5,
    434.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.23",
   "figure": "6.23",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 196,
   "printed_page": 202,
   "page_basis": "running head",
   "file": "abedin/abedin_6_23.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1708,
    352
   ],
   "pt": [
    416.5,
    92.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.24",
   "figure": "6.24",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 197,
   "printed_page": 203,
   "page_basis": "running head",
   "file": "abedin/abedin_6_24.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1715,
    414
   ],
   "pt": [
    418.0,
    108.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.25",
   "figure": "6.25",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 197,
   "printed_page": 203,
   "page_basis": "running head",
   "file": "abedin/abedin_6_25.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    408
   ],
   "pt": [
    414.0,
    106.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.26",
   "figure": "6.26",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 197,
   "printed_page": 203,
   "page_basis": "running head",
   "file": "abedin/abedin_6_26.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1705,
    416
   ],
   "pt": [
    415.5,
    110.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.27",
   "figure": "6.27",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 197,
   "printed_page": 203,
   "page_basis": "running head",
   "file": "abedin/abedin_6_27.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1699,
    409
   ],
   "pt": [
    413.5,
    108.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.32",
   "figure": "6.32",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 198,
   "printed_page": 204,
   "page_basis": "running head",
   "file": "abedin/abedin_6_32.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    1676
   ],
   "pt": [
    414.5,
    412.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.33",
   "figure": "6.33",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 199,
   "printed_page": 205,
   "page_basis": "running head",
   "file": "abedin/abedin_6_33.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1696,
    361
   ],
   "pt": [
    414.0,
    95.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.34",
   "figure": "6.34",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 199,
   "printed_page": 205,
   "page_basis": "running head",
   "file": "abedin/abedin_6_34.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    301
   ],
   "pt": [
    414.5,
    81.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.35",
   "figure": "6.35",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 199,
   "printed_page": 205,
   "page_basis": "running head",
   "file": "abedin/abedin_6_35.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1103,
    943
   ],
   "pt": [
    390.5,
    233.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.36",
   "figure": "6.36",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 199,
   "printed_page": 205,
   "page_basis": "running head",
   "file": "abedin/abedin_6_36.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    356
   ],
   "pt": [
    414.5,
    93.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.37",
   "figure": "6.37",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 200,
   "printed_page": 206,
   "page_basis": "running head",
   "file": "abedin/abedin_6_37.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    355
   ],
   "pt": [
    414.5,
    94.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.38",
   "figure": "6.38",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 200,
   "printed_page": 206,
   "page_basis": "running head",
   "file": "abedin/abedin_6_38.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1696,
    1408
   ],
   "pt": [
    413.0,
    346.8
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.39",
   "figure": "6.39",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 201,
   "printed_page": 207,
   "page_basis": "running head",
   "file": "abedin/abedin_6_39.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1410,
    1342
   ],
   "pt": [
    415.0,
    332.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.41",
   "figure": "6.41",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 202,
   "printed_page": 208,
   "page_basis": "running head",
   "file": "abedin/abedin_6_41.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    1604
   ],
   "pt": [
    413.0,
    395.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.42",
   "figure": "6.42",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 202,
   "printed_page": 208,
   "page_basis": "running head",
   "file": "abedin/abedin_6_42.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1716,
    296
   ],
   "pt": [
    411.5,
    86.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.44",
   "figure": "6.44",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 203,
   "printed_page": 209,
   "page_basis": "running head",
   "file": "abedin/abedin_6_44.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    1356
   ],
   "pt": [
    414.0,
    334.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.45",
   "figure": "6.45",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 204,
   "printed_page": 210,
   "page_basis": "running head",
   "file": "abedin/abedin_6_45.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1703,
    1270
   ],
   "pt": [
    415.0,
    314.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.46",
   "figure": "6.46",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 205,
   "printed_page": 211,
   "page_basis": "running head",
   "file": "abedin/abedin_6_46.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1712,
    1325
   ],
   "pt": [
    417.5,
    325.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.47",
   "figure": "6.47",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 205,
   "printed_page": 211,
   "page_basis": "running head",
   "file": "abedin/abedin_6_47.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1697,
    313
   ],
   "pt": [
    414.0,
    84.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.48",
   "figure": "6.48",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 205,
   "printed_page": 211,
   "page_basis": "running head",
   "file": "abedin/abedin_6_48.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1695,
    356
   ],
   "pt": [
    413.0,
    98.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.49",
   "figure": "6.49",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 206,
   "printed_page": 212,
   "page_basis": "running head",
   "file": "abedin/abedin_6_49.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1699,
    353
   ],
   "pt": [
    414.0,
    96.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.50",
   "figure": "6.50",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 206,
   "printed_page": 212,
   "page_basis": "running head",
   "file": "abedin/abedin_6_50.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1695,
    356
   ],
   "pt": [
    413.0,
    95.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.51",
   "figure": "6.51",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 206,
   "printed_page": 212,
   "page_basis": "running head",
   "file": "abedin/abedin_6_51.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1724,
    235
   ],
   "pt": [
    413.5,
    69.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.52",
   "figure": "6.52",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 206,
   "printed_page": 212,
   "page_basis": "running head",
   "file": "abedin/abedin_6_52.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1704,
    448
   ],
   "pt": [
    416.5,
    120.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.53",
   "figure": "6.53",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 207,
   "printed_page": 213,
   "page_basis": "running head",
   "file": "abedin/abedin_6_53.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1699,
    1480
   ],
   "pt": [
    414.0,
    366.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.54",
   "figure": "6.54",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 208,
   "printed_page": 214,
   "page_basis": "running head",
   "file": "abedin/abedin_6_54.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1698,
    873
   ],
   "pt": [
    416.0,
    219.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.55",
   "figure": "6.55",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 208,
   "printed_page": 214,
   "page_basis": "running head",
   "file": "abedin/abedin_6_55.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1700,
    1001
   ],
   "pt": [
    414.5,
    249.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.56",
   "figure": "6.56",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 209,
   "printed_page": 215,
   "page_basis": "running head",
   "file": "abedin/abedin_6_56.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1697,
    1510
   ],
   "pt": [
    414.5,
    376.5
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.57",
   "figure": "6.57",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 210,
   "printed_page": 216,
   "page_basis": "running head",
   "file": "abedin/abedin_6_57.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1701,
    946
   ],
   "pt": [
    417.0,
    251.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.58",
   "figure": "6.58",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 211,
   "printed_page": 217,
   "page_basis": "running head",
   "file": "abedin/abedin_6_58.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1719,
    1673
   ],
   "pt": [
    423.5,
    411.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.59",
   "figure": "6.59",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 212,
   "printed_page": 218,
   "page_basis": "running head",
   "file": "abedin/abedin_6_59.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1709,
    1071
   ],
   "pt": [
    419.5,
    268.2
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "AB-6.60",
   "figure": "6.60",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 212,
   "printed_page": 218,
   "page_basis": "running head",
   "file": "abedin/abedin_6_60.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1702,
    1285
   ],
   "pt": [
    417.0,
    319.0
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  },
  {
   "ecg_id": "TH-8",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 1,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x8_p1.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    205,
    254
   ],
   "red_fraction": 0.5544,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-115",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 5,
   "printed_page": 2,
   "page_basis": "page marker",
   "file": "thaler/thaler_x115_p5.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    737,
    391
   ],
   "red_fraction": 0.5607,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-219",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 14,
   "printed_page": 16,
   "page_basis": "page marker",
   "file": "thaler/thaler_x219_p14.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    400,
    293
   ],
   "red_fraction": 0.0239,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-227",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 15,
   "printed_page": 17,
   "page_basis": "page marker",
   "file": "thaler/thaler_x227_p15.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    229
   ],
   "red_fraction": 0.1557,
   "small_box_px": 14.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-234",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 16,
   "printed_page": 18,
   "page_basis": "page marker",
   "file": "thaler/thaler_x234_p16.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    186
   ],
   "red_fraction": 0.1277,
   "small_box_px": 7.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-242",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 17,
   "printed_page": 20,
   "page_basis": "page marker",
   "file": "thaler/thaler_x242_p17.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    330,
    299
   ],
   "red_fraction": 0.0802,
   "small_box_px": null,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-256",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 19,
   "printed_page": 22,
   "page_basis": "page marker",
   "file": "thaler/thaler_x256_p19.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    307,
    618
   ],
   "red_fraction": 0.0516,
   "small_box_px": 11.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-277",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 22,
   "printed_page": 25,
   "page_basis": "page marker",
   "file": "thaler/thaler_x277_p22.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    292,
    617
   ],
   "red_fraction": 0.0774,
   "small_box_px": 10.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-284",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 23,
   "printed_page": 26,
   "page_basis": "page marker",
   "file": "thaler/thaler_x284_p23.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    450,
    410
   ],
   "red_fraction": 0.0636,
   "small_box_px": 13.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-291",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 24,
   "printed_page": 27,
   "page_basis": "page marker",
   "file": "thaler/thaler_x291_p24.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    400,
    424
   ],
   "red_fraction": 0.0245,
   "small_box_px": null,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-298",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 25,
   "printed_page": 28,
   "page_basis": "page marker",
   "file": "thaler/thaler_x298_p25.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    389,
    670
   ],
   "red_fraction": 0.0999,
   "small_box_px": 12.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-306",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 26,
   "printed_page": 29,
   "page_basis": "page marker",
   "file": "thaler/thaler_x306_p26.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    246
   ],
   "red_fraction": 0.0377,
   "small_box_px": null,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-445",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 45,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x445_p45.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    315,
    402
   ],
   "red_fraction": 0.0705,
   "small_box_px": null,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-452",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 46,
   "printed_page": 51,
   "page_basis": "page marker",
   "file": "thaler/thaler_x452_p46.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    400,
    497
   ],
   "red_fraction": 0.0425,
   "small_box_px": null,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-466",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 48,
   "printed_page": 53,
   "page_basis": "page marker",
   "file": "thaler/thaler_x466_p48.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    545,
    490
   ],
   "red_fraction": 0.0891,
   "small_box_px": 7.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-474",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 49,
   "printed_page": 54,
   "page_basis": "page marker",
   "file": "thaler/thaler_x474_p49.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    295
   ],
   "red_fraction": 0.0608,
   "small_box_px": 29.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-473",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 49,
   "printed_page": 54,
   "page_basis": "page marker",
   "file": "thaler/thaler_x473_p49.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    314
   ],
   "red_fraction": 0.132,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-482",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 50,
   "printed_page": 55,
   "page_basis": "page marker",
   "file": "thaler/thaler_x482_p50.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    235
   ],
   "red_fraction": 0.1329,
   "small_box_px": 7.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-481",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 50,
   "printed_page": 55,
   "page_basis": "page marker",
   "file": "thaler/thaler_x481_p50.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    499,
    282
   ],
   "red_fraction": 0.0483,
   "small_box_px": 30.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-489",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 51,
   "printed_page": 56,
   "page_basis": "page marker",
   "file": "thaler/thaler_x489_p51.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    337
   ],
   "red_fraction": 0.0445,
   "small_box_px": 37.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-496",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 52,
   "printed_page": 58,
   "page_basis": "page marker",
   "file": "thaler/thaler_x496_p52.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    749,
    377
   ],
   "red_fraction": 0.5933,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-717",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 55,
   "printed_page": 64,
   "page_basis": "page marker",
   "file": "thaler/thaler_x717_p55.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    255,
    327
   ],
   "red_fraction": 0.1117,
   "small_box_px": 9.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-724",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 56,
   "printed_page": 65,
   "page_basis": "page marker",
   "file": "thaler/thaler_x724_p56.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    347,
    369
   ],
   "red_fraction": 0.0285,
   "small_box_px": 2.5,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-731",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 57,
   "printed_page": 66,
   "page_basis": "page marker",
   "file": "thaler/thaler_x731_p57.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    320,
    357
   ],
   "red_fraction": 0.0246,
   "small_box_px": 2.0,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-784",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 64,
   "printed_page": 74,
   "page_basis": "page marker",
   "file": "thaler/thaler_x784_p64.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    399,
    554
   ],
   "red_fraction": 0.3129,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-791",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 65,
   "printed_page": 75,
   "page_basis": "page marker",
   "file": "thaler/thaler_x791_p65.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    447,
    472
   ],
   "red_fraction": 0.4649,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-819",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 69,
   "printed_page": 80,
   "page_basis": "page marker",
   "file": "thaler/thaler_x819_p69.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    450,
    375
   ],
   "red_fraction": 0.0968,
   "small_box_px": 15.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-826",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 70,
   "printed_page": 81,
   "page_basis": "page marker",
   "file": "thaler/thaler_x826_p70.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    430
   ],
   "red_fraction": 0.1129,
   "small_box_px": 16.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-833",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 71,
   "printed_page": 82,
   "page_basis": "page marker",
   "file": "thaler/thaler_x833_p71.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    398
   ],
   "red_fraction": 0.3406,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-840",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 72,
   "printed_page": 84,
   "page_basis": "page marker",
   "file": "thaler/thaler_x840_p72.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    390
   ],
   "red_fraction": 0.4927,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-847",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 73,
   "printed_page": 85,
   "page_basis": "page marker",
   "file": "thaler/thaler_x847_p73.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    447,
    480
   ],
   "red_fraction": 0.5144,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-854",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 74,
   "printed_page": 86,
   "page_basis": "page marker",
   "file": "thaler/thaler_x854_p74.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    450,
    488
   ],
   "red_fraction": 0.5457,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-861",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 75,
   "printed_page": 87,
   "page_basis": "page marker",
   "file": "thaler/thaler_x861_p75.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    315
   ],
   "red_fraction": 0.7431,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-868",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 76,
   "printed_page": 89,
   "page_basis": "page marker",
   "file": "thaler/thaler_x868_p76.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    395,
    450
   ],
   "red_fraction": 0.1391,
   "small_box_px": 24.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-875",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 77,
   "printed_page": 90,
   "page_basis": "page marker",
   "file": "thaler/thaler_x875_p77.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    450,
    368
   ],
   "red_fraction": 0.1211,
   "small_box_px": 12.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-882",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 78,
   "printed_page": 91,
   "page_basis": "page marker",
   "file": "thaler/thaler_x882_p78.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    748,
    457
   ],
   "red_fraction": 0.5669,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-889",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 79,
   "printed_page": 94,
   "page_basis": "page marker",
   "file": "thaler/thaler_x889_p79.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    396
   ],
   "red_fraction": 0.5577,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1041",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 83,
   "printed_page": 99,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1041_p83.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    141
   ],
   "red_fraction": 0.6584,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1048",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 84,
   "printed_page": 101,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1048_p84.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    508,
    318
   ],
   "red_fraction": 0.0547,
   "small_box_px": null,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1055",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 85,
   "printed_page": 102,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1055_p85.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    140
   ],
   "red_fraction": 0.6752,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1062",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 86,
   "printed_page": 104,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1062_p86.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    199
   ],
   "red_fraction": 0.4921,
   "small_box_px": 2.0,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1070",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 87,
   "printed_page": 105,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1070_p87.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    102
   ],
   "red_fraction": 0.6297,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1069",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 87,
   "printed_page": 105,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1069_p87.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    141
   ],
   "red_fraction": 0.6399,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1082",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 89,
   "printed_page": 108,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1082_p89.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    413
   ],
   "red_fraction": 0.4954,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1096",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 91,
   "printed_page": 110,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1096_p91.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    140
   ],
   "red_fraction": 0.7156,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1104",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 92,
   "printed_page": 112,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1104_p92.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    143
   ],
   "red_fraction": 0.8305,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1118",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 94,
   "printed_page": 114,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1118_p94.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    332,
    550
   ],
   "red_fraction": 0.6463,
   "small_box_px": 2.0,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1144",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 98,
   "printed_page": 119,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1144_p98.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    547,
    232
   ],
   "red_fraction": 0.1517,
   "small_box_px": 9.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1151",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 99,
   "printed_page": 121,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1151_p99.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    449
   ],
   "red_fraction": 0.3498,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1158",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 100,
   "printed_page": 122,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1158_p100.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    590,
    278
   ],
   "red_fraction": 0.4783,
   "small_box_px": 8.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1165",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 101,
   "printed_page": 123,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1165_p101.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    405
   ],
   "red_fraction": 0.3931,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1177",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 103,
   "printed_page": 125,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1177_p103.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    392,
    669
   ],
   "red_fraction": 0.2415,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1191",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 105,
   "printed_page": 126,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1191_p105.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    175
   ],
   "red_fraction": 0.5706,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1198",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 106,
   "printed_page": 128,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1198_p106.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    530,
    215
   ],
   "red_fraction": 0.5354,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1205",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 107,
   "printed_page": 129,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1205_p107.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    111
   ],
   "red_fraction": 0.5985,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1212",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 108,
   "printed_page": 130,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1212_p108.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    266
   ],
   "red_fraction": 0.5274,
   "small_box_px": 7.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1220",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 109,
   "printed_page": 131,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1220_p109.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    258
   ],
   "red_fraction": 0.4556,
   "small_box_px": 7.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1231",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 110,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x1231_p110.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    300,
    132
   ],
   "red_fraction": 0.6944,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1230",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 110,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x1230_p110.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    300,
    134
   ],
   "red_fraction": 0.8224,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1229",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 110,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x1229_p110.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    400,
    125
   ],
   "red_fraction": 0.8545,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1228",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 110,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x1228_p110.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    222,
    184
   ],
   "red_fraction": 0.6222,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1238",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 111,
   "printed_page": 132,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1238_p111.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    135
   ],
   "red_fraction": 0.5844,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1245",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 112,
   "printed_page": 134,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1245_p112.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    442,
    425
   ],
   "red_fraction": 0.4598,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1252",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 113,
   "printed_page": 135,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1252_p113.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    587,
    231
   ],
   "red_fraction": 0.5078,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1260",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 114,
   "printed_page": 136,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1260_p114.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    577,
    227
   ],
   "red_fraction": 0.5005,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1259",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 114,
   "printed_page": 136,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1259_p114.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    587,
    231
   ],
   "red_fraction": 0.495,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1267",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 115,
   "printed_page": 138,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1267_p115.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    208
   ],
   "red_fraction": 0.453,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1274",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 116,
   "printed_page": 139,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1274_p116.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    563,
    322
   ],
   "red_fraction": 0.4517,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1281",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 117,
   "printed_page": 140,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1281_p117.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    494,
    549
   ],
   "red_fraction": 0.195,
   "small_box_px": 7.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1288",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 118,
   "printed_page": 141,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1288_p118.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    589,
    320
   ],
   "red_fraction": 0.4122,
   "small_box_px": 9.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1302",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 120,
   "printed_page": 144,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1302_p120.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    577,
    291
   ],
   "red_fraction": 0.4726,
   "small_box_px": 8.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1309",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 121,
   "printed_page": 145,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1309_p121.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    582,
    243
   ],
   "red_fraction": 0.4908,
   "small_box_px": 7.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1316",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 122,
   "printed_page": 146,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1316_p122.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    375,
    264
   ],
   "red_fraction": 0.2759,
   "small_box_px": 11.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1323",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 123,
   "printed_page": 147,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1323_p123.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    147
   ],
   "red_fraction": 0.8423,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1335",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 125,
   "printed_page": 150,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1335_p125.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    487,
    825
   ],
   "red_fraction": 0.3386,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1358",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 128,
   "printed_page": 154,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1358_p128.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    397,
    233
   ],
   "red_fraction": 0.4985,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1357",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 128,
   "printed_page": 154,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1357_p128.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    263,
    168
   ],
   "red_fraction": 0.5314,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1356",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 128,
   "printed_page": 154,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1356_p128.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    690,
    124
   ],
   "red_fraction": 0.5729,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1593",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 131,
   "printed_page": 157,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1593_p131.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    320
   ],
   "red_fraction": 0.1641,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1600",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 132,
   "printed_page": 158,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1600_p132.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    229
   ],
   "red_fraction": 0.2159,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1607",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 133,
   "printed_page": 160,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1607_p133.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    478
   ],
   "red_fraction": 0.1938,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1614",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 134,
   "printed_page": 161,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1614_p134.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    400
   ],
   "red_fraction": 0.4098,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1621",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 135,
   "printed_page": 162,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1621_p135.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    599,
    224
   ],
   "red_fraction": 0.4576,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1636",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 137,
   "printed_page": 165,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1636_p137.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    499,
    391
   ],
   "red_fraction": 0.3895,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1635",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 137,
   "printed_page": 165,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1635_p137.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    191
   ],
   "red_fraction": 0.7171,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1652",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 139,
   "printed_page": 168,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1652_p139.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    290,
    77
   ],
   "red_fraction": 0.8811,
   "small_box_px": 2.0,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1651",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 139,
   "printed_page": 168,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1651_p139.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    289,
    77
   ],
   "red_fraction": 0.8063,
   "small_box_px": 2.0,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1667",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 141,
   "printed_page": 171,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1667_p141.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    326
   ],
   "red_fraction": 0.2636,
   "small_box_px": 2.0,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1674",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 142,
   "printed_page": 173,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1674_p142.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    369
   ],
   "red_fraction": 0.2102,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1681",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 143,
   "printed_page": 174,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1681_p143.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    399,
    312
   ],
   "red_fraction": 0.3853,
   "small_box_px": 8.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1688",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 144,
   "printed_page": 175,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1688_p144.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    193
   ],
   "red_fraction": 0.5352,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1702",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 146,
   "printed_page": 178,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1702_p146.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    327
   ],
   "red_fraction": 0.2523,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1709",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 147,
   "printed_page": 179,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1709_p147.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    408
   ],
   "red_fraction": 0.2328,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1716",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 148,
   "printed_page": 180,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1716_p148.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    399,
    745
   ],
   "red_fraction": 0.347,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1743",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 152,
   "printed_page": 184,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1743_p152.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    648,
    349
   ],
   "red_fraction": 0.6971,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1750",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 153,
   "printed_page": 185,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1750_p153.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    248
   ],
   "red_fraction": 0.0582,
   "small_box_px": 38.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1757",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 154,
   "printed_page": 187,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1757_p154.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    489,
    520
   ],
   "red_fraction": 0.5184,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1770",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 156,
   "printed_page": 189,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1770_p156.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    428,
    216
   ],
   "red_fraction": 0.5457,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1778",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 157,
   "printed_page": 190,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1778_p157.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    367,
    283
   ],
   "red_fraction": 0.4083,
   "small_box_px": 8.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1777",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 157,
   "printed_page": 190,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1777_p157.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    396,
    253
   ],
   "red_fraction": 0.5737,
   "small_box_px": 7.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1792",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 159,
   "printed_page": 192,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1792_p159.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    592,
    224
   ],
   "red_fraction": 0.3708,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1956",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 162,
   "printed_page": 196,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1956_p162.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    230
   ],
   "red_fraction": 0.2172,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1963",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 163,
   "printed_page": 198,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1963_p163.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    441
   ],
   "red_fraction": 0.1051,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1970",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 164,
   "printed_page": 200,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1970_p164.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    490
   ],
   "red_fraction": 0.3869,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1985",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 166,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x1985_p166.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    589,
    274
   ],
   "red_fraction": 0.4569,
   "small_box_px": 8.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-1992",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 167,
   "printed_page": 202,
   "page_basis": "page marker",
   "file": "thaler/thaler_x1992_p167.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    594,
    436
   ],
   "red_fraction": 0.4017,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2007",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 169,
   "printed_page": 205,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2007_p169.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    590,
    157
   ],
   "red_fraction": 0.5796,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2006",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 169,
   "printed_page": 205,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2006_p169.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    643,
    349
   ],
   "red_fraction": 0.4938,
   "small_box_px": 7.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2084",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 172,
   "printed_page": 211,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2084_p172.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    644,
    261
   ],
   "red_fraction": 0.412,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2091",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 173,
   "printed_page": 213,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2091_p173.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    496,
    390
   ],
   "red_fraction": 0.3857,
   "small_box_px": 10.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2098",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 174,
   "printed_page": 214,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2098_p174.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    495,
    390
   ],
   "red_fraction": 0.3965,
   "small_box_px": 10.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2105",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 175,
   "printed_page": 215,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2105_p175.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    398,
    349
   ],
   "red_fraction": 0.374,
   "small_box_px": 9.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2113",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 176,
   "printed_page": 216,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2113_p176.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    593,
    141
   ],
   "red_fraction": 0.4156,
   "small_box_px": 9.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2112",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 176,
   "printed_page": 216,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2112_p176.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    397,
    333
   ],
   "red_fraction": 0.4065,
   "small_box_px": 9.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2120",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 177,
   "printed_page": 217,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2120_p177.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    396,
    350
   ],
   "red_fraction": 0.3987,
   "small_box_px": 9.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2134",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 179,
   "printed_page": 219,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2134_p179.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    394,
    337
   ],
   "red_fraction": 0.3789,
   "small_box_px": 8.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2141",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 180,
   "printed_page": 220,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2141_p180.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    392,
    379
   ],
   "red_fraction": 0.2408,
   "small_box_px": 14.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2149",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 181,
   "printed_page": 221,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2149_p181.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    393,
    386
   ],
   "red_fraction": 0.351,
   "small_box_px": 9.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2180",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 186,
   "printed_page": 226,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2180_p186.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    533,
    450
   ],
   "red_fraction": 0.487,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2187",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 187,
   "printed_page": 227,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2187_p187.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    496,
    571
   ],
   "red_fraction": 0.5018,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2194",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 188,
   "printed_page": 228,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2194_p188.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    348
   ],
   "red_fraction": 0.4124,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2201",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 189,
   "printed_page": 229,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2201_p189.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    544,
    396
   ],
   "red_fraction": 0.4263,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2209",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 190,
   "printed_page": 230,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2209_p190.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    410
   ],
   "red_fraction": 0.6312,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2208",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 190,
   "printed_page": 230,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2208_p190.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    370
   ],
   "red_fraction": 0.6204,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2223",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 192,
   "printed_page": 232,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2223_p192.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    306
   ],
   "red_fraction": 0.4944,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2230",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 193,
   "printed_page": 234,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2230_p193.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    432
   ],
   "red_fraction": 0.3944,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2237",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 194,
   "printed_page": 235,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2237_p194.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    489,
    223
   ],
   "red_fraction": 0.4896,
   "small_box_px": 8.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2256",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 197,
   "printed_page": 239,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2256_p197.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    162
   ],
   "red_fraction": 0.5802,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2263",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 198,
   "printed_page": 240,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2263_p198.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    442,
    499
   ],
   "red_fraction": 0.3965,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2275",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 200,
   "printed_page": 243,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2275_p200.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    497,
    360
   ],
   "red_fraction": 0.5319,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2283",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 201,
   "printed_page": 244,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2283_p201.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    497,
    346
   ],
   "red_fraction": 0.5205,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2282",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 201,
   "printed_page": 244,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2282_p201.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    589,
    217
   ],
   "red_fraction": 0.5107,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2291",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 202,
   "printed_page": 246,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2291_p202.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    642,
    157
   ],
   "red_fraction": 0.6153,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2290",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 202,
   "printed_page": 246,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2290_p202.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    442,
    307
   ],
   "red_fraction": 0.5252,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2464",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 205,
   "printed_page": 252,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2464_p205.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    399,
    350
   ],
   "red_fraction": 0.326,
   "small_box_px": 10.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2471",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 206,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x2471_p206.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    398,
    441
   ],
   "red_fraction": 0.3325,
   "small_box_px": 11.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2478",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 207,
   "printed_page": 253,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2478_p207.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    398,
    390
   ],
   "red_fraction": 0.3398,
   "small_box_px": 10.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2486",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 208,
   "printed_page": 254,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2486_p208.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    209
   ],
   "red_fraction": 0.3572,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2485",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 208,
   "printed_page": 254,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2485_p208.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    398,
    320
   ],
   "red_fraction": 0.4181,
   "small_box_px": 8.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2493",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 209,
   "printed_page": 255,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2493_p209.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    274
   ],
   "red_fraction": 0.3477,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2500",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 210,
   "printed_page": 256,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2500_p210.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    182
   ],
   "red_fraction": 0.399,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2508",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 211,
   "printed_page": 257,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2508_p211.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    157
   ],
   "red_fraction": 0.725,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2507",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 211,
   "printed_page": 257,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2507_p211.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    204
   ],
   "red_fraction": 0.4236,
   "small_box_px": 10.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2515",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 212,
   "printed_page": 258,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2515_p212.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    199
   ],
   "red_fraction": 0.5996,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2522",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 213,
   "printed_page": 259,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2522_p213.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    247
   ],
   "red_fraction": 0.5384,
   "small_box_px": 7.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2529",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 214,
   "printed_page": 261,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2529_p214.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    162
   ],
   "red_fraction": 0.58,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2537",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 215,
   "printed_page": 262,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2537_p215.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    155
   ],
   "red_fraction": 0.6783,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2536",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 215,
   "printed_page": 262,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2536_p215.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    166
   ],
   "red_fraction": 0.5594,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2544",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 216,
   "printed_page": 263,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2544_p216.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    354
   ],
   "red_fraction": 0.3894,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2551",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 217,
   "printed_page": 264,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2551_p217.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    497,
    534
   ],
   "red_fraction": 0.4552,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2558",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 218,
   "printed_page": 265,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2558_p218.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    363
   ],
   "red_fraction": 0.5301,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2566",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 219,
   "printed_page": 266,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2566_p219.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    222
   ],
   "red_fraction": 0.5281,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2565",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 219,
   "printed_page": 266,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2565_p219.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    497,
    327
   ],
   "red_fraction": 0.4093,
   "small_box_px": 8.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2574",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 220,
   "printed_page": 267,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2574_p220.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    182
   ],
   "red_fraction": 0.5552,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2586",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 222,
   "printed_page": 270,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2586_p222.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    597,
    249
   ],
   "red_fraction": 0.5765,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2593",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 223,
   "printed_page": 272,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2593_p223.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    493,
    699
   ],
   "red_fraction": 0.4265,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2729",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 228,
   "printed_page": 278,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2729_p228.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    400,
    238
   ],
   "red_fraction": 0.0361,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2746",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 231,
   "printed_page": 283,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2746_p231.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    449,
    797
   ],
   "red_fraction": 0.4819,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2756",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 232,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x2756_p232.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    400,
    177
   ],
   "red_fraction": 0.6227,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2755",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 232,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x2755_p232.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    400,
    135
   ],
   "red_fraction": 0.6217,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2754",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 232,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x2754_p232.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    400,
    311
   ],
   "red_fraction": 0.5191,
   "small_box_px": 8.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2753",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 232,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x2753_p232.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    400,
    217
   ],
   "red_fraction": 0.6247,
   "small_box_px": 6.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2764",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 233,
   "printed_page": 285,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2764_p233.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    450,
    359
   ],
   "red_fraction": 0.4931,
   "small_box_px": 2.0,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2771",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 234,
   "printed_page": 286,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2771_p234.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    402
   ],
   "red_fraction": 0.4681,
   "small_box_px": 2.0,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2783",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 236,
   "printed_page": 289,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2783_p236.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    201
   ],
   "red_fraction": 0.5638,
   "small_box_px": 5.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2874",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 239,
   "printed_page": 296,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2874_p239.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    340
   ],
   "red_fraction": 0.1773,
   "small_box_px": 12.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2881",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 240,
   "printed_page": 297,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2881_p240.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    592
   ],
   "red_fraction": 0.1796,
   "small_box_px": 19.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2888",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 241,
   "printed_page": 298,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2888_p241.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    365
   ],
   "red_fraction": 0.1884,
   "small_box_px": 28.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2895",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 242,
   "printed_page": 299,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2895_p242.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    589
   ],
   "red_fraction": 0.1773,
   "small_box_px": 19.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2902",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 243,
   "printed_page": 300,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2902_p243.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    340
   ],
   "red_fraction": 0.1827,
   "small_box_px": 12.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2909",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 244,
   "printed_page": 301,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2909_p244.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    544
   ],
   "red_fraction": 0.2368,
   "small_box_px": 11.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2917",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 245,
   "printed_page": 302,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2917_p245.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    285
   ],
   "red_fraction": 0.1644,
   "small_box_px": 14.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2916",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 245,
   "printed_page": 302,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2916_p245.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    379
   ],
   "red_fraction": 0.1814,
   "small_box_px": 19.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2925",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 246,
   "printed_page": 303,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2925_p246.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    450,
    258
   ],
   "red_fraction": 0.1691,
   "small_box_px": 22.5,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2924",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 246,
   "printed_page": 303,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2924_p246.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    190
   ],
   "red_fraction": 0.1866,
   "small_box_px": 19.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2933",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 247,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x2933_p247.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    127
   ],
   "red_fraction": 0.451,
   "small_box_px": 4.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2932",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 247,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x2932_p247.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    500,
    588
   ],
   "red_fraction": 0.1675,
   "small_box_px": 19.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2941",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 248,
   "printed_page": 304,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2941_p248.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    450,
    302
   ],
   "red_fraction": 0.6769,
   "small_box_px": 3.0,
   "quality": "suitable-with-limits",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2940",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 248,
   "printed_page": 304,
   "page_basis": "page marker",
   "file": "thaler/thaler_x2940_p248.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    282
   ],
   "red_fraction": 0.0888,
   "small_box_px": 18.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2950",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 249,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x2950_p249.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    141
   ],
   "red_fraction": 0.0802,
   "small_box_px": 38.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2949",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 249,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x2949_p249.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    140
   ],
   "red_fraction": 0.0699,
   "small_box_px": null,
   "quality": "poor",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "TH-2948",
   "book": "thaler",
   "edition": "5th",
   "pdf_page": 249,
   "printed_page": null,
   "page_basis": "unknown",
   "file": "thaler/thaler_x2948_p249.png",
   "source_format": "raster",
   "licence": "textbook",
   "px": [
    595,
    141
   ],
   "red_fraction": 0.0886,
   "small_box_px": 38.0,
   "quality": "suitable",
   "caliper_enabled": false,
   "caliper_note": "no caliper: raster grid too coarse for reliable measurement"
  },
  {
   "ecg_id": "AB-6.43",
   "figure": "6.43",
   "book": "abedin",
   "edition": "2nd",
   "test": "Self-Assessment Test 6",
   "pdf_page": 203,
   "printed_page": 209,
   "page_basis": "running head",
   "file": "abedin/abedin_6_43.png",
   "source_format": "vector",
   "licence": "textbook",
   "render_dpi": 300,
   "px": [
    1076,
    882
   ],
   "pt": [
    258,
    213
   ],
   "quality": "suitable",
   "small_box_px": null,
   "caliper_enabled": true,
   "caliper_note": "calibrate from this figure's own grid; the PDF grid is close to but not exactly 5 mm per large box"
  }
 ],
 "compare": [
  "compare.stemi.pericarditis",
  "compare.mobitz",
  "compare.af.flutter",
  "compare.avnrt.avrt",
  "compare.vt.svt"
 ],
 "meta": {
  "books": {
   "abedin": {
    "title": "ECG Interpretation: The Self-Assessment Approach",
    "edition": "2nd",
    "authors": "Abedin & Conner"
   },
   "thaler": {
    "title": "The Only EKG Book You'll Ever Need",
    "edition": "5th",
    "authors": "Thaler"
   }
  },
  "built": "2026-12-23",
  "coverage": {
   "abedin": [
    91,
    226
   ],
   "thaler": [
    35,
    251
   ]
  }
 }
};
