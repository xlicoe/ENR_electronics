/**
 * ============================================================================
 * CENTRALIZED COURSE CONFIGURATION
 * ============================================================================
 * Edit this file to customize institution branding, course metadata, policies,
 * weekly schedule, slides, assignments, datasheets, and external links.
 *
 * Publishing tip:
 *   Set `status: "published"` once you upload a file into slides/, labs/,
 *   assignments/, datasheets/, or source/. Leave `status: "upcoming"` to show
 *   a clean greyed-out placeholder so students never hit broken 404 links.
 * ============================================================================
 */

window.COURSE_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. Course & Institutional Identity
  // --------------------------------------------------------------------------
  siteBrand: {
    institutionShort: "COE PHYSICS",
    portalLabel: "OPEN COURSEWARE",
    institutionFull: "Coe College",
    department: "Department of Physics",
    // Optional custom logo image path (e.g., "source/BW_COE.jpeg").
    // If missing or left empty, a crisp built-in SVG emblem is rendered.
    logoPath: "source/BW_COE.jpeg",
    copyrightYear: "2026–2027",
    analyticsId: "" // Optional GA4 ID (e.g., "G-2N1TLY46RK")
  },

  course: {
    number: "PHY 245 & 245L",
    shortCode: "PHY 245",
    title: "Basic Electronics & Laboratory",
    term: "Spring 2027",
    level: "Undergraduate",
    credits: "1.0 Course Credit (Lecture + Laboratory)",
    meetingSchedule: {
      lecture: "Mon / Wed  10:00 – 10:50 AM  |  Peterson Hall 135",
      lab: "Tue / Thu  1:00 – 3:50 PM  |  Peterson Hall 142 (Electronics Lab)"
    },
    prerequisites:
      "Introductory Electricity & Magnetism (PHY 215 or equivalent) and Multivariable / Complex Math preparation.",
    heroImage: "assets/images/course-hero.jpg",
    heroCaption:
      "An undergraduate physics electronics laboratory workbench configured for frequency-domain characterization of an active RC/op-amp circuit. Dual-channel oscilloscope probes measure phase shift and gain across a solderless breadboard powered by a ±12 V dual DC supply. (Course Lab Bench Archive.)",
    syllabusPdf: {
      label: "Download Syllabus (PDF)",
      href: "PHY245_Spring_2027_syllabus.pdf",
      size: "240 KB",
      status: "upcoming" // Change to "published" once PDF is added to root
    },
    moodlePortal: {
      label: "Assignment Submission Portal (Moodle)",
      href: "https://coewinmoodle.coe.edu/",
      note: "Submit pre-labs, homework problem sets, lab reports, and project deliverables."
    },
    colabTip:
      'To access Colab (.ipynb) notebooks, right-click the link and choose "Save link as..." to download, then upload to Google Colab.',
    summaryShort: [
      "Basic Electronics & Laboratory is a hands-on undergraduate course designed for physics and science majors. Following the experimental progression of Curtis A. Meyer's Basic Electronics and Lab Manual, the course bridges circuit theory with practical benchtop instrumentation.",
      "Students progress systematically from DC resistive networks and oscilloscope diagnostics to time- and frequency-domain passive filters, semiconductor diodes and power supplies, bipolar junction transistor amplifiers, operational amplifier signal conditioning, analog-to-digital transitions, and digital logic systems."
    ],
    summaryExtended: [
      "The laboratory is the heart of this course. Meeting twice weekly in the electronics bench lab, students build, test, debug, and characterize every circuit family discussed in lecture using digital multimeters, dual-channel oscilloscopes, function generators, and DC power supplies. Each experiment begins with instructor-verified preliminary questions and culminates in an ink-recorded engineering lab notebook.",
      "Alongside physical prototyping, we integrate lightweight computational modeling (Python/Colab and circuit simulation) to compare measured transfer functions, Bode plots, and transient curves against analytical predictions. The semester concludes with an open-ended instrumentation design project."
    ],
    topics: [
      {
        name: "Physics",
        children: [
          {
            name: "Experimental Physics",
            children: [
              { name: "Electronics & Instrumentation" },
              { name: "Signal Conditioning & Measurement" }
            ]
          }
        ]
      },
      {
        name: "Engineering",
        children: [
          {
            name: "Electrical Engineering",
            children: [
              { name: "Analog Circuits & Amplifiers" },
              { name: "Passive & Active Filters" },
              { name: "Digital Logic & Mixed-Signal Systems" }
            ]
          }
        ]
      }
    ],
    learningResourceTypes: [
      { id: "lectures", label: "Lecture Notes & Slides", icon: "slides", route: "#/lectures" },
      { id: "labs", label: "Interactive Lab Manual (11 Labs)", icon: "lab", route: "#/labs" },
      { id: "assignments", label: "Problem Sets & Pre-Labs", icon: "assignment", route: "#/assignments" },
      { id: "exams", label: "Exams & Survival Guides", icon: "exam", route: "#/assignments" },
      { id: "datasheets", label: "IC Datasheets & Manuals", icon: "chip", route: "#/resources" },
      { id: "notebooks", label: "Python / Colab Notebooks", icon: "code", route: "#/lectures" }
    ]
  },

  // --------------------------------------------------------------------------
  // 2. Instructor & Office Hours
  // --------------------------------------------------------------------------
  instructor: {
    name: "Prof. Xiang Li",
    title: "Assistant Professor of Physics",
    email: "xili@coe.edu",
    office: "Peterson Hall 141",
    officeHours: "Mon / Wed 2:00 – 4:00 PM, or by appointment",
    bookingUrl: "https://calendar.app.google/mMhiNsSqtMrCNw287",
    bookingLabel: "Book a Time Slot",
    bio: "Please check this courseware portal regularly for updated lecture notes, pre-lab worksheets, component datasheets, and lab bench tips."
  },

  // --------------------------------------------------------------------------
  // 3. Primary Textbook & Lab Manual
  // --------------------------------------------------------------------------
  textbooks: [
    {
      role: "Primary Textbook",
      title: "Basic Electronics: An Introduction to Electronics for Science Students",
      author: "Curtis A. Meyer",
      publisher: "Carnegie Mellon University / Lulu Press",
      notes: "Core conceptual text covering Chapters 1–12 from DC networks through digital filtering."
    },
    {
      role: "Primary Lab Manual",
      title: "Basic Electronics: Carnegie Mellon Lab Manual",
      author: "Curtis A. Meyer (Ed.)",
      publisher: "Carnegie Mellon University",
      notes: "Basis for Labs 01–11: each module pairs preliminary sign-off questions with step-by-step bench procedures and notebook checkpoints."
    },
    {
      role: "Optional Reference",
      title: "The Art of Electronics (3rd Edition)",
      author: "Paul Horowitz & Winfield Hill",
      publisher: "Cambridge University Press",
      notes: "Gold-standard desk reference for practical analog and digital circuit design intuition."
    }
  ],

  // --------------------------------------------------------------------------
  // 4. Syllabus Policies & Grading
  // --------------------------------------------------------------------------
  syllabus: {
    grading: [
      {
        component: "Laboratory Notebook, Checkpoints & Bench Execution",
        weight: "40%",
        details: "11 structured lab modules recorded in ink in a bound quad-ruled lab notebook; includes in-lab italicized checkpoint questions."
      },
      {
        component: "Pre-Lab Preliminary Questions",
        weight: "10%",
        details: "Theoretical derivations and circuit predictions completed before lab and signed off by the instructor at the start of bench work."
      },
      {
        component: "Weekly Problem Sets & Pop Quizzes",
        weight: "20%",
        details: "Analytical circuit problems, Bode/transient Colab plots, and brief conceptual check-ins."
      },
      {
        component: "Midterm Exam (Written + Practical Bench Check)",
        weight: "15%",
        details: "Week 8 assessment covering Phases 1–2 (DC/AC circuits, filters, diodes, and BJT amplifiers)."
      },
      {
        component: "Capstone Design Project & Presentation",
        weight: "15%",
        details: "Open-ended analog/mixed-signal instrument build, quantitative characterization, and final presentation (Week 16)."
      }
    ],
    labNotebookRules: [
      "Maintain a dedicated, permanently bound (stitched/sewn) quad-ruled laboratory notebook. Loose sheets are not accepted.",
      "Record all data, schematics, component values (nominal and DMM-measured), oscilloscope sketches, and checkpoint answers directly in ink.",
      "Do not erase or white-out mistakes—draw a single clean line through errors and note the correction alongside.",
      "Complete all Preliminary Lab Questions prior to entering the lab; instructor sign-off is required before energizing your breadboard.",
      "Safety first: Always verify power supply current limits and rail polarity before connecting ICs, electrolytic capacitors, or transistors."
    ],
    aiPolicy: {
      title: "AI Policy: AI tools as skates, not crutches",
      principles: [
        "All AI-generated content (code, text, derivations, or graphs) must be clearly cited and labeled.",
        "All AI-generated artifacts (code, text, derivations, or graphs) must be critically reviewed and experimentally or analytically verified by a human before submission.",
        "No AI-generated content, unless independently validated, will grant you credit towards your final grade."
      ],
      labNote:
        "In an experimental electronics course, your oscilloscope and multimeter are the ultimate arbiters of truth. Use computational tools to speed up plotting or syntax—never to fabricate measurements or bypass circuit intuition."
    }
  },

  // --------------------------------------------------------------------------
  // 5. Course Schedule (4 Phases, 16 Weeks — Curtis Meyer Progression)
  // --------------------------------------------------------------------------
  phases: [
    {
      id: "phase-1",
      number: 1,
      title: "Phase 1: DC Foundations, Test Instruments & Linear Passive Circuits",
      weeksRange: "Weeks 1 – 4",
      meyerChapters: "Meyer Ch. 1 – 4",
      summary:
        "Establish core lumped-circuit analysis, master benchtop measurement equipment, and characterize RC/RL/RLC networks in both the time and frequency domains.",
      weeks: [
        {
          week: 1,
          title: "DC Elements, Ohm's & Kirchhoff's Laws, and Thévenin Equivalents",
          reading: "Meyer Ch. 1 (Sections 1.1–1.5)",
          labId: "lab-01",
          labLabel: "Lab 01: DC Elements & Measurements",
          milestone: null,
          resources: [
            { title: "Slides EP01: DC Circuits & Equivalents", type: "pdf", category: "slides", href: "slides/PHY245_EP01_DC_Circuits.pdf", size: "1.4 MB", status: "published" },
            { title: "Assignment #1: Resistive Networks & Loading", type: "pdf", category: "assignment", href: "assignments/245_assignment_01.pdf", size: "310 KB", status: "published" },
            { title: "Pre-Lab #1 Worksheet", type: "pdf", category: "prelab", href: "labs/prelab_01_dc_elements.pdf", size: "185 KB", status: "published" },
            { title: "Colab L01: Linear I-V Fit & Uncertainty", type: "ipynb", category: "code", href: "source/electronics_L01_iv_fit.ipynb", size: "42 KB", status: "published" }
          ]
        },
        {
          week: 2,
          title: "AC Signals, Oscilloscope Triggering & Function Generators",
          reading: "Meyer Ch. 2 (Sections 2.1–2.4)",
          labId: "lab-02",
          labLabel: "Lab 02: Oscilloscope & Signal Generator",
          milestone: null,
          resources: [
            { title: "Slides EP02: Time-Varying Signals & Scopes", type: "pdf", category: "slides", href: "slides/PHY245_EP02_Oscilloscopes.pdf", size: "2.1 MB", status: "published" },
            { title: "Pop Quiz #1: Voltage Dividers & DMM Impedance", type: "pdf", category: "quiz", href: "assignments/245_pop_quiz_01.pdf", size: "145 KB", status: "published" },
            { title: "Assignment #2: Waveforms, RMS & 50 Ω Loading", type: "pdf", category: "assignment", href: "assignments/245_assignment_02.pdf", size: "290 KB", status: "published" },
            { title: "Pre-Lab #2 Worksheet", type: "pdf", category: "prelab", href: "labs/prelab_02_oscilloscope.pdf", size: "190 KB", status: "published" }
          ]
        },
        {
          week: 3,
          title: "Capacitors, Inductors & First-Order Time-Domain Transients",
          reading: "Meyer Ch. 3 (Sections 3.1–3.5)",
          labId: "lab-03",
          labLabel: "Lab 03: RC & RL Time Domain Response",
          milestone: null,
          resources: [
            { title: "Slides EP03: RC & RL Differential Equations", type: "pdf", category: "slides", href: "slides/PHY245_EP03_Time_Domain.pdf", size: "1.8 MB", status: "published" },
            { title: "Assignment #3: Transient Step & Square-Wave Analysis", type: "pdf", category: "assignment", href: "assignments/245_assignment_03.pdf", size: "340 KB", status: "published" },
            { title: "Colab L03: Exponential Fit for RC Time Constant", type: "ipynb", category: "code", href: "source/electronics_L03_rc_transient.ipynb", size: "58 KB", status: "published" }
          ]
        },
        {
          week: 4,
          title: "Complex Impedance, Phasors, Passive Filters & RLC Resonance",
          reading: "Meyer Ch. 4 (Sections 4.1–4.6)",
          labId: "lab-04",
          labLabel: "Lab 04: RC, RL & RLC Frequency Response",
          milestone: null,
          resources: [
            { title: "Slides EP04: Complex Impedance & Bode Plots", type: "pdf", category: "slides", href: "slides/PHY245_EP04_Frequency_Domain.pdf", size: "2.3 MB", status: "published" },
            { title: "Assignment #4: Filter Transfer Functions & Q-Factor", type: "pdf", category: "assignment", href: "assignments/245_assignment_04.pdf", size: "380 KB", status: "published" },
            { title: "Pop Quiz #2: Complex Impedance & -3 dB Point", type: "pdf", category: "quiz", href: "assignments/245_pop_quiz_02.pdf", size: "160 KB", status: "published" },
            { title: "Colab L04: Automated Bode Plot & Phase Overlay", type: "ipynb", category: "code", href: "source/electronics_L04_bode_plotter.ipynb", size: "74 KB", status: "published" }
          ]
        }
      ]
    },
    {
      id: "phase-2",
      number: 2,
      title: "Phase 2: Nonlinear Semiconductors, Power Supplies & BJT Amplifiers",
      weeksRange: "Weeks 5 – 8",
      meyerChapters: "Meyer Ch. 5 – 7",
      summary:
        "Move from linear passive networks into nonlinear semiconductor physics: p-n junctions, power supply rectification/regulation, and bipolar junction transistor buffers and amplifiers.",
      weeks: [
        {
          week: 5,
          title: "Semiconductor Diodes, Rectification & DC Power Supplies",
          reading: "Meyer Ch. 5 (Sections 5.1–5.5)",
          labId: "lab-05",
          labLabel: "Lab 05: AC-to-DC Conversion & Power Supplies",
          milestone: null,
          resources: [
            { title: "Slides EP05: Diode Models, Bridge Rectifiers & Zeners", type: "pdf", category: "slides", href: "slides/PHY245_EP05_Diodes_Power.pdf", size: "1.9 MB", status: "published" },
            { title: "Assignment #5: Ripple Voltage & Regulator Thermal Budget", type: "pdf", category: "assignment", href: "assignments/245_assignment_05.pdf", size: "325 KB", status: "published" },
            { title: "Pre-Lab #5 Worksheet", type: "pdf", category: "prelab", href: "labs/prelab_05_power_supplies.pdf", size: "210 KB", status: "published" }
          ]
        },
        {
          week: 6,
          title: "Bipolar Junction Transistors (BJTs), Biasing & Emitter Followers",
          reading: "Meyer Ch. 6 (Sections 6.1–6.5)",
          labId: "lab-06",
          labLabel: "Lab 06: BJTs & Emitter Followers",
          milestone: null,
          resources: [
            { title: "Slides EP06: BJT Physics, Operating Regions & Buffers", type: "pdf", category: "slides", href: "slides/PHY245_EP06_BJT_Follower.pdf", size: "2.0 MB", status: "published" },
            { title: "Assignment #6: Stiff Voltage Dividers & Follower Impedance", type: "pdf", category: "assignment", href: "assignments/245_assignment_06.pdf", size: "350 KB", status: "upcoming" },
            { title: "Colab L06: BJT Load-Line Visualizer", type: "ipynb", category: "code", href: "source/electronics_L06_bjt_loadline.ipynb", size: "61 KB", status: "upcoming" }
          ]
        },
        {
          week: 7,
          title: "BJT Common-Emitter Inverting Amplifiers & Small-Signal Models",
          reading: "Meyer Ch. 7 (Sections 7.1–7.5)",
          labId: "lab-07",
          labLabel: "Lab 07: BJT Inverting Amplifiers",
          milestone: null,
          resources: [
            { title: "Slides EP07: Common-Emitter Gain, Bias Stability & Bypass Caps", type: "pdf", category: "slides", href: "slides/PHY245_EP07_BJT_Amplifiers.pdf", size: "2.2 MB", status: "upcoming" },
            { title: "Assignment #7: Small-Signal Gain & Headroom Analysis", type: "pdf", category: "assignment", href: "assignments/245_assignment_07.pdf", size: "365 KB", status: "upcoming" },
            { title: "Pop Quiz #3: Transistor Regions & Q-Point", type: "pdf", category: "quiz", href: "assignments/245_pop_quiz_03.pdf", size: "150 KB", status: "upcoming" }
          ]
        },
        {
          week: 8,
          title: "Analog Foundations Review, Bench Practical & Midterm Exam",
          reading: "Review: Meyer Ch. 1 – 7",
          labId: null,
          labLabel: "In-Lab Practical Bench Assessment",
          milestone: { type: "exam", label: "MIDTERM EXAM (Written + Bench Practical)" },
          resources: [
            { title: "Midterm Survival Guide & Formula Reference", type: "pdf", category: "exam", href: "assignments/PHY245_midterm_survival_guide.pdf", size: "420 KB", status: "published" },
            { title: "Midterm Exam Key (Post-Exam)", type: "pdf", category: "exam", href: "assignments/PHY245_midterm_key.pdf", size: "510 KB", status: "upcoming" }
          ]
        }
      ]
    },
    {
      id: "phase-3",
      number: 3,
      title: "Phase 3: Operational Amplifiers, Active Filters & Analog-to-Digital",
      weeksRange: "Weeks 9 – 12",
      meyerChapters: "Meyer Ch. 8 – 11",
      summary:
        "Harness high-gain integrated operational amplifiers with negative and positive feedback for precision amplification, active filtering, comparators, and the bridge into digital logic.",
      weeks: [
        {
          week: 9,
          title: "Operational Amplifiers, Negative Feedback & The Golden Rules",
          reading: "Meyer Ch. 8 (Sections 8.1–8.6)",
          labId: "lab-08",
          labLabel: "Lab 08: Introduction to Operational Amplifiers",
          milestone: null,
          resources: [
            { title: "Slides EP09: Op-Amp Topologies, CMRR & Slew Rate", type: "pdf", category: "slides", href: "slides/PHY245_EP09_OpAmps_Intro.pdf", size: "2.4 MB", status: "upcoming" },
            { title: "Assignment #8: Inverting, Non-Inverting & Summing Stages", type: "pdf", category: "assignment", href: "assignments/245_assignment_08.pdf", size: "330 KB", status: "upcoming" },
            { title: "Additional Light Read: Real Op-Amp Imperfections (Offset & Rails)", type: "pdf", category: "reading", href: "slides/opamp_real_world_notes.pdf", size: "275 KB", status: "upcoming" }
          ]
        },
        {
          week: 10,
          title: "Op-Amps with Reactive Elements: Integrators, Differentiators & Active Filters",
          reading: "Meyer Ch. 9 (Sections 9.1–9.5)",
          labId: "lab-09",
          labLabel: "Lab 09: Op-Amps with Reactive Elements",
          milestone: null,
          resources: [
            { title: "Slides EP10: Active Filters, Integrators & Stability", type: "pdf", category: "slides", href: "slides/PHY245_EP10_Reactive_OpAmps.pdf", size: "2.1 MB", status: "upcoming" },
            { title: "Assignment #9: Active Filter Design & GBW Tradeoffs", type: "pdf", category: "assignment", href: "assignments/245_assignment_09.pdf", size: "390 KB", status: "upcoming" },
            { title: "Colab L09: Active vs. Passive Transfer Function Comparison", type: "ipynb", category: "code", href: "source/electronics_L09_active_filters.ipynb", size: "68 KB", status: "upcoming" }
          ]
        },
        {
          week: 11,
          title: "Positive Feedback, Comparators, Schmitt Triggers & Oscillators",
          reading: "Meyer Ch. 10 (Sections 10.1–10.5)",
          labId: "lab-10",
          labLabel: "Lab 10: Analog-to-Digital Transition",
          milestone: null,
          resources: [
            { title: "Slides EP11: Hysteresis, Noise Immunity & 555 Timers", type: "pdf", category: "slides", href: "slides/PHY245_EP11_Analog_to_Digital.pdf", size: "1.9 MB", status: "upcoming" },
            { title: "Assignment #10: Schmitt Trigger Thresholds & Timing Circuits", type: "pdf", category: "assignment", href: "assignments/245_assignment_10.pdf", size: "310 KB", status: "upcoming" },
            { title: "Pop Quiz #4: Positive vs. Negative Feedback", type: "pdf", category: "quiz", href: "assignments/245_pop_quiz_04.pdf", size: "140 KB", status: "upcoming" }
          ]
        },
        {
          week: 12,
          title: "Boolean Algebra, TTL/CMOS Logic Levels & Combinational Gates",
          reading: "Meyer Ch. 11 (Sections 11.1–11.4)",
          labId: "lab-11",
          labLabel: "Lab 11: Digital Circuits & Logic Gates",
          milestone: { type: "project", label: "Final Project Proposal Due" },
          resources: [
            { title: "Slides EP12: Binary Logic, De Morgan's Laws & Karnaugh Maps", type: "pdf", category: "slides", href: "slides/PHY245_EP12_Digital_Logic.pdf", size: "2.0 MB", status: "upcoming" },
            { title: "Assignment #11: Truth Tables & Gate Minimization", type: "pdf", category: "assignment", href: "assignments/245_assignment_11.pdf", size: "345 KB", status: "upcoming" },
            { title: "Final Project Survival Guide & Rubric", type: "pdf", category: "project", href: "assignments/PHY245_final_project_survival_guide.pdf", size: "290 KB", status: "published" }
          ]
        }
      ]
    },
    {
      id: "phase-4",
      number: 4,
      title: "Phase 4: Sequential Logic, Digital Filtering & Capstone Instrumentation",
      weeksRange: "Weeks 13 – 16",
      meyerChapters: "Meyer Ch. 11 – 12 & Capstone",
      summary:
        "Complete sequential digital systems (flip-flops and counters), introduce sampling and digital filtering, and execute an end-to-end hardware instrumentation capstone project.",
      weeks: [
        {
          week: 13,
          title: "Sequential Logic: Latches, Flip-Flops, Clocks & Binary Counters",
          reading: "Meyer Ch. 11 (Sections 11.5–11.7)",
          labId: "lab-11",
          labLabel: "Lab 11 (Part B): Flip-Flops & Counters + Project Parts Check",
          milestone: null,
          resources: [
            { title: "Slides EP13: SR/D/JK Flip-Flops & Ripple Counters", type: "pdf", category: "slides", href: "slides/PHY245_EP13_Sequential_Logic.pdf", size: "1.7 MB", status: "upcoming" },
            { title: "Assignment #12: Timing Diagrams & Frequency Dividers", type: "pdf", category: "assignment", href: "assignments/245_assignment_12.pdf", size: "295 KB", status: "upcoming" }
          ]
        },
        {
          week: 14,
          title: "Sampling, Nyquist Criterion & Introduction to Digital Filtering",
          reading: "Meyer Ch. 12 (Selected Sections)",
          labId: "capstone",
          labLabel: "Capstone Bench Build: Circuit Prototyping & Debugging",
          milestone: null,
          resources: [
            { title: "Slides EP14: ADC/DAC, Aliasing & Moving-Average Filters", type: "pdf", category: "slides", href: "slides/PHY245_EP14_Digital_Filtering.pdf", size: "2.0 MB", status: "upcoming" },
            { title: "Colab L14: FFT & Digital Low-Pass Filtering of Scope CSV Data", type: "ipynb", category: "code", href: "source/electronics_L14_digital_filter.ipynb", size: "82 KB", status: "upcoming" }
          ]
        },
        {
          week: 15,
          title: "Noise, Grounding, Shielding & Technical Reporting",
          reading: "Selected Notes + G. Whitesides (Writing a Paper)",
          labId: "capstone",
          labLabel: "Capstone Quantitative Characterization & Scope Captures",
          milestone: null,
          resources: [
            { title: "Slides EP15: Ground Loops, Decoupling Caps & Lab Debugging", type: "pdf", category: "slides", href: "slides/PHY245_EP15_Noise_Grounding.pdf", size: "1.6 MB", status: "upcoming" },
            { title: "G. Whitesides: Writing a Paper (Adv. Mater. 2004)", type: "pdf", category: "reading", href: "slides/AM_2004_Whitesides.pdf", size: "120 KB", status: "published" }
          ]
        },
        {
          week: 16,
          title: "Capstone Hardware Demonstrations & Technical Presentations",
          reading: "Final Project Deliverables",
          labId: "capstone",
          labLabel: "Live Bench Demo & Oral Presentation",
          milestone: { type: "capstone", label: "FINAL PROJECT DEMO (Week 16) • OPTIONAL FINAL EXAM (Week 17)" },
          resources: [
            { title: "Presentation Schedule & Demo Checklist", type: "pdf", category: "project", href: "assignments/PHY245_demo_schedule.pdf", size: "150 KB", status: "upcoming" }
          ]
        }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 6. Component Datasheets Library (Standard Meyer Lab Kit Components)
  // --------------------------------------------------------------------------
  datasheets: [
    {
      id: "1n4148",
      part: "1N4148",
      name: "High-Speed Small-Signal Switching Diode",
      category: "Diodes & Regulators",
      package: "DO-35 Axial",
      labs: ["Lab 05", "Lab 10"],
      specs: "VRRM = 100 V | IF = 200 mA | VF ≈ 0.72 V @ 10 mA | trr = 4 ns",
      pinout: "Black band marks the Cathode (−); opposite lead is Anode (+).",
      href: "datasheets/1N4148.pdf",
      externalUrl: "https://www.vishay.com/docs/81857/1n4148.pdf",
      status: "published"
    },
    {
      id: "1n4004",
      part: "1N4004",
      name: "General-Purpose Silicon Rectifier Diode",
      category: "Diodes & Regulators",
      package: "DO-41 Axial",
      labs: ["Lab 05"],
      specs: "VRRM = 400 V | IF(avg) = 1.0 A | VF ≈ 0.9 V @ 1 A",
      pinout: "Silver/white band marks the Cathode (−). Used in half/full-wave bridge rectifiers.",
      href: "datasheets/1N4004.pdf",
      externalUrl: "https://www.vishay.com/docs/88503/1n4001.pdf",
      status: "published"
    },
    {
      id: "1n4733a",
      part: "1N4733A",
      name: "5.1 V, 1 W Zener Voltage Reference Diode",
      category: "Diodes & Regulators",
      package: "DO-41 Axial",
      labs: ["Lab 05"],
      specs: "VZ = 5.1 V (±5%) | PD = 1.0 W | IZT = 49 mA | ZZT = 7 Ω",
      pinout: "Operated reverse-biased (Cathode band to positive rail through series resistor).",
      href: "datasheets/1N4733A.pdf",
      externalUrl: "https://www.vishay.com/docs/85816/1n4728a.pdf",
      status: "published"
    },
    {
      id: "lm7805",
      part: "LM7805",
      name: "+5 V Fixed Linear Voltage Regulator",
      category: "Diodes & Regulators",
      package: "TO-220 (3-Pin)",
      labs: ["Lab 05", "Lab 11"],
      specs: "VOUT = 5.0 V | VIN = 7.5 – 25 V | IOUT(max) = 1.0 A",
      pinout: "Flat face toward you, left to right: Pin 1 = IN, Pin 2 = GND, Pin 3 = OUT.",
      href: "datasheets/LM7805.pdf",
      externalUrl: "https://www.ti.com/lit/ds/symlink/lm340.pdf",
      status: "published"
    },
    {
      id: "2n3904",
      part: "2N3904",
      name: "General-Purpose NPN Bipolar Junction Transistor",
      category: "Transistors",
      package: "TO-92",
      labs: ["Lab 06", "Lab 07"],
      specs: "VCEO = 40 V | IC(max) = 200 mA | hFE (β) = 100–300 | fT = 300 MHz",
      pinout: "Flat face toward you, pins down, left to right: 1 = Emitter (E), 2 = Base (B), 3 = Collector (C).",
      href: "datasheets/2N3904.pdf",
      externalUrl: "https://www.onsemi.com/pdf/datasheet/2n3903-d.pdf",
      status: "published"
    },
    {
      id: "2n3906",
      part: "2N3906",
      name: "General-Purpose PNP Complementary BJT",
      category: "Transistors",
      package: "TO-92",
      labs: ["Lab 06", "Lab 07"],
      specs: "VCEO = −40 V | IC(max) = −200 mA | hFE (β) = 100–300",
      pinout: "Flat face toward you, left to right: 1 = Emitter (E), 2 = Base (B), 3 = Collector (C).",
      href: "datasheets/2N3906.pdf",
      externalUrl: "https://www.onsemi.com/pdf/datasheet/2n3906-d.pdf",
      status: "published"
    },
    {
      id: "tl082",
      part: "TL082",
      name: "Dual JFET-Input Operational Amplifier",
      category: "Op-Amps & Comparators",
      package: "8-Pin DIP",
      labs: ["Lab 08", "Lab 09", "Lab 10"],
      specs: "Supply ±5 V to ±15 V | GBW = 3 MHz | Slew = 13 V/µs | RIN ≈ 10¹² Ω",
      pinout: "Pin 1=OUT1, 2=IN1−, 3=IN1+, 4=V−, 5=IN2+, 6=IN2−, 7=OUT2, 8=V+. Place 0.1 µF decoupling caps on V+/V−.",
      href: "datasheets/TL082.pdf",
      externalUrl: "https://www.ti.com/lit/ds/symlink/tl082.pdf",
      status: "published"
    },
    {
      id: "lm741",
      part: "LM741",
      name: "Classic General-Purpose Operational Amplifier",
      category: "Op-Amps & Comparators",
      package: "8-Pin DIP",
      labs: ["Lab 08", "Lab 09"],
      specs: "Supply ±5 V to ±18 V | GBW = 1 MHz | Slew = 0.5 V/µs | Output swing ≈ V± ∓ 2 V",
      pinout: "Pin 2=IN−, Pin 3=IN+, Pin 4=V−, Pin 6=OUT, Pin 7=V+ (Pins 1 & 5: Offset Null).",
      href: "datasheets/LM741.pdf",
      externalUrl: "https://www.ti.com/lit/ds/symlink/lm741.pdf",
      status: "published"
    },
    {
      id: "lm311",
      part: "LM311",
      name: "Differential Voltage Comparator (Open-Collector)",
      category: "Op-Amps & Comparators",
      package: "8-Pin DIP",
      labs: ["Lab 10"],
      specs: "Response Time = 165 ns | Open-collector output requires external pull-up resistor (1–10 kΩ)",
      pinout: "Pin 1=GND/Emitter, 2=IN+, 3=IN−, 4=V−, 7=OUT (Collector), 8=V+.",
      href: "datasheets/LM311.pdf",
      externalUrl: "https://www.ti.com/lit/ds/symlink/lm311.pdf",
      status: "published"
    },
    {
      id: "ne555",
      part: "NE555",
      name: "Precision Analog/Digital Timer IC",
      category: "Op-Amps & Comparators",
      package: "8-Pin DIP",
      labs: ["Lab 10", "Lab 11"],
      specs: "Supply 4.5 – 16 V | Astable / Monostable modes | Thresholds 1/3 VCC and 2/3 VCC",
      pinout: "Pin 1=GND, 2=TRIG, 3=OUT, 4=RESET, 5=CTRL (0.01 µF to GND), 6=THRES, 7=DISCH, 8=VCC.",
      href: "datasheets/NE555.pdf",
      externalUrl: "https://www.ti.com/lit/ds/symlink/ne555.pdf",
      status: "published"
    },
    {
      id: "74hc00",
      part: "74HC00",
      name: "Quad 2-Input High-Speed CMOS NAND Gate",
      category: "Digital Logic ICs",
      package: "14-Pin DIP",
      labs: ["Lab 11"],
      specs: "VCC = 2.0 – 6.0 V (Standard 5 V) | tpd ≈ 8 ns | Tie unused inputs to GND or VCC",
      pinout: "Pin 7=GND, Pin 14=VCC. Four independent NAND gates: (1,2→3), (4,5→6), (9,10→8), (12,13→11).",
      href: "datasheets/74HC00.pdf",
      externalUrl: "https://www.ti.com/lit/ds/symlink/sn74hc00.pdf",
      status: "published"
    },
    {
      id: "74hc74",
      part: "74HC74",
      name: "Dual Positive-Edge-Triggered D Flip-Flop",
      category: "Digital Logic ICs",
      package: "14-Pin DIP",
      labs: ["Lab 11"],
      specs: "VCC = 5.0 V | Asynchronous active-low CLR & PRE | Divide-by-2 toggle when D connected to Q̄",
      pinout: "Pin 7=GND, Pin 14=VCC. FF1: 1=CLR̄, 2=D, 3=CLK, 4=PRĒ, 5=Q, 6=Q̄.",
      href: "datasheets/74HC74.pdf",
      externalUrl: "https://www.ti.com/lit/ds/symlink/sn74hc74.pdf",
      status: "published"
    }
  ],

  // --------------------------------------------------------------------------
  // 7. Lab Equipment Manuals & External Curated Resources
  // --------------------------------------------------------------------------
  equipmentManuals: [
    {
      title: "Digital Storage Oscilloscope Quick Bench Guide (1×/10× Probes & Triggering)",
      category: "Bench Manual",
      type: "pdf",
      size: "680 KB",
      href: "datasheets/bench_oscilloscope_guide.pdf",
      status: "upcoming"
    },
    {
      title: "Function Generator Output Impedance (50 Ω vs. High-Z Mode) Note",
      category: "Bench Manual",
      type: "pdf",
      size: "220 KB",
      href: "datasheets/bench_funcgen_50ohm_note.pdf",
      status: "upcoming"
    },
    {
      title: "Breadboard Power Rails & Standard Resistor Color Code Chart",
      category: "Bench Reference",
      type: "pdf",
      size: "310 KB",
      href: "datasheets/resistor_color_code_chart.pdf",
      status: "published"
    }
  ],

  externalResources: [
    {
      group: "Subject Matter Reference",
      items: [
        {
          title: "Curtis A. Meyer — Basic Electronics & CMU Course Notes",
          url: "http://www.curtismeyer.com/",
          type: "Book / Author Site",
          description: "Official home of Curtis Meyer's Basic Electronics textbook and Carnegie Mellon lab curriculum."
        },
        {
          title: "MIT OCW 6.002 — Circuits and Electronics (Prof. Anant Agarwal)",
          url: "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/",
          type: "Video Lectures",
          description: "Classic open lecture videos covering lumped-circuit abstractions, MOSFETs, amplifiers, and dynamics."
        },
        {
          title: "All About Circuits — Open Electronics Textbook",
          url: "https://www.allaboutcircuits.com/textbook/",
          type: "Reference",
          description: "Comprehensive free online chapters on DC, AC, semiconductors, op-amps, and digital logic."
        }
      ]
    },
    {
      group: "Simulation & Digital Lab Tools",
      items: [
        {
          title: "Falstad Circuit Simulator (Browser-Based)",
          url: "https://www.falstad.com/circuit/circuitjs.html",
          type: "Interactive Simulator",
          description: "Instant interactive SPICE-like animation of current flow, RC filters, BJTs, op-amps, and logic gates."
        },
        {
          title: "LTspice (Analog Devices)",
          url: "https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html",
          type: "SPICE Simulator",
          description: "Industry-standard desktop SPICE simulator for transient and AC Bode sweep verification."
        },
        {
          title: "Google Colab (Python Analysis Environment)",
          url: "https://colab.research.google.com/",
          type: "Python / Data Analysis",
          description: "Curve fitting, Bode plot overlays, FFT spectra, and uncertainty propagation for lab notebooks."
        },
        {
          title: "Desmos Graphing Calculator",
          url: "https://www.desmos.com/calculator",
          type: "Calculator",
          description: "Fast transfer-function and load-line plotting during pre-lab preparation."
        }
      ]
    }
  ]
};
