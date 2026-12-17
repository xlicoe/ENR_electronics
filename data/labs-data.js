/**
 * ============================================================================
 * INTERACTIVE LABORATORY MANUAL DATA (Curtis A. Meyer Progression)
 * ============================================================================
 * Covers all 11 core experiments from Curtis A. Meyer's Basic Electronics &
 * Lab Manual plus the Capstone Instrumentation Project.
 *
 * Student checkbox progress and bench scratchpad notes are saved automatically
 * in the browser via localStorage (keyed by lab `id`).
 * ============================================================================
 */

window.LABS_DATA = [
  {
    id: "lab-01",
    number: "Lab 01",
    shortTitle: "DC Elements & Measurements",
    title: "DC Elements and Measurements",
    week: 1,
    phase: 1,
    meyerChapter: "Meyer Ch. 1 (Sections 1.1 – 1.5)",
    duration: "3 hours",
    manualPdf: { href: "labs/lab_01_dc_elements.pdf", size: "410 KB", status: "published" },
    summary:
      "Master digital multimeter (DMM) measurements, breadboard bus layout, Ohm's law verification, loaded voltage dividers, and experimental Thévenin equivalent extraction.",
    objectives: [
      "Verify breadboard internal row/column continuity and safe DC power supply current-limiting.",
      "Measure resistance, DC voltage, and DC current with proper series/parallel DMM connections.",
      "Quantify voltmeter loading effects on high-impedance voltage dividers.",
      "Experimentally determine the Thévenin equivalent voltage (Vth) and resistance (Rth) of a resistive network."
    ],
    theoryHtml:
      "A linear two-terminal DC network can be replaced by an ideal voltage source <strong>V<sub>th</sub></strong> in series with a single resistance <strong>R<sub>th</sub></strong>. For a loaded voltage divider formed by R<sub>1</sub> and R<sub>2</sub> with load R<sub>L</sub>, the output drops according to <code>V<sub>out</sub> = V<sub>in</sub> · (R<sub>2</sub> ∥ R<sub>L</sub>) / [R<sub>1</sub> + (R<sub>2</sub> ∥ R<sub>L</sub>)]</code>. Remember that a real digital voltmeter has finite input resistance (typically 10 MΩ), which acts as an additional parallel load.",
    equipment: [
      { id: "e1", item: "Benchtop Dual DC Power Supply (0–15 V, current-limited to 100 mA)" },
      { id: "e2", item: "Handheld / Benchtop Digital Multimeter (DMM) with test leads" },
      { id: "e3", item: "Solderless Breadboard & Hookup Wire Kit" },
      { id: "e4", item: "Assorted 1/4 W Carbon-Film Resistors: 1 kΩ, 2.2 kΩ, 4.7 kΩ, 10 kΩ, 1 MΩ, 10 MΩ" },
      { id: "e5", item: "10 kΩ Linear Potentiometer (trimmer)" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "A voltage divider uses R1 = 10 kΩ and R2 = 10 kΩ driven by Vin = 10.0 V. Calculate Vout unloaded, and then calculate Vout when a load resistor RL = 10 kΩ is attached across R2.",
        hint: "Unloaded Vout = 5.00 V. With RL in parallel with R2, R2 || RL = 5 kΩ, so Vout = 10 V × (5 / 15) = 3.33 V."
      },
      {
        id: "p2",
        question:
          "Find the Thévenin equivalent voltage Vth and resistance Rth looking into the output terminals of the unloaded 10 kΩ / 10 kΩ divider above.",
        hint: "Vth is the open-circuit voltage (5.00 V). Zeroing the ideal Vin source places R1 and R2 in parallel: Rth = R1 || R2 = 5.00 kΩ."
      },
      {
        id: "p3",
        question:
          "Why must an ammeter always be inserted in series with a circuit branch, and what happens if you accidentally connect an ammeter directly across a DC power supply?",
        hint: "An ideal ammeter has near-zero internal shunt resistance; placing it across a voltage source creates a dead short and blows the DMM fuse."
      }
    ],
    steps: [
      {
        id: "s1",
        title: "Resistor Identification & Tolerance Audit",
        instruction:
          "Select five nominal resistors (1 kΩ, 2.2 kΩ, 4.7 kΩ, 10 kΩ, and 10 MΩ). Decode their color bands, record nominal values and tolerances, and measure each out-of-circuit with the DMM.",
        checkpoint:
          "Are all measured resistances within the manufacturer's color-band tolerance? Explain why you must never hold both resistor leads with your fingers when measuring the 10 MΩ resistor."
      },
      {
        id: "s2",
        title: "Ohm's Law & Power Dissipation Check",
        instruction:
          "Build a single-resistor circuit with your measured ~1 kΩ resistor. Vary Vs from 0 V to 10 V in 2 V steps, recording both V across the resistor and I in series. Plot I vs. V and extract the slope.",
        checkpoint:
          "Compute the maximum power dissipated at Vs = 10 V (P = V²/R). How close is this to the 1/4 W (250 mW) component rating?"
      },
      {
        id: "s3",
        title: "Stiff vs. Loaded Voltage Dividers & DMM Loading",
        instruction:
          "Construct a 10 kΩ / 10 kΩ divider at Vin = 10.0 V. Measure Vout unloaded, then load it with RL = 100 kΩ, 10 kΩ, and 1 kΩ. Next, repeat the unloaded measurement using two 10 MΩ resistors.",
        checkpoint:
          "Why does the 10 MΩ / 10 MΩ divider read ~3.3 V instead of 5.0 V on a standard 10 MΩ DMM? Use your measured reading to compute the exact input resistance of your DMM."
      },
      {
        id: "s4",
        title: "Experimental Thévenin Equivalent",
        instruction:
          "Assemble a 3-resistor bridge/ladder network (provided in bench schematic). Measure open-circuit voltage Voc, then attach a 10 kΩ potentiometer across the output and adjust until Vout = Voc / 2. Disconnect and measure the potentiometer resistance.",
        checkpoint:
          "Why does setting Vout = Voc / 2 directly yield Rth? Compare your experimental (Vth, Rth) against analytical nodal predictions."
      }
    ]
  },

  {
    id: "lab-02",
    number: "Lab 02",
    shortTitle: "Oscilloscope & Signal Generator",
    title: "Oscilloscope and Signal Generator Operation",
    week: 2,
    phase: 1,
    meyerChapter: "Meyer Ch. 2 (Sections 2.1 – 2.4)",
    duration: "3 hours",
    manualPdf: { href: "labs/lab_02_oscilloscope.pdf", size: "520 KB", status: "published" },
    summary:
      "Develop fluent control of the dual-channel digital oscilloscope and arbitrary function generator, including probe compensation, triggering, AC/DC coupling, and 50 Ω output impedance loading.",
    objectives: [
      "Compensate 10× oscilloscope probes using the built-in 1 kHz calibration square wave.",
      "Configure vertical scale, horizontal timebase, edge triggering, and AC vs. DC input coupling.",
      "Compare peak-to-peak, amplitude, and RMS voltages across sine, triangle, and square waveforms.",
      "Measure the internal 50 Ω output impedance of the bench function generator."
    ],
    theoryHtml:
      "A standard lab function generator behaves as an ideal AC voltage source in series with a <strong>50 Ω output resistance</strong>. When driving a high-impedance oscilloscope input (1 MΩ), the terminal voltage is twice what appears when terminated into a matched 50 Ω load. For a sinusoid of amplitude V<sub>0</sub>, <code>V<sub>rms</sub> = V<sub>0</sub> / √2 = V<sub>pp</sub> / (2√2)</code>.",
    equipment: [
      { id: "e1", item: "Dual-Channel Digital Storage Oscilloscope (DSO)" },
      { id: "e2", item: "Two 1×/10× Switchable Oscilloscope Probes & BNC-to-Clip Cables" },
      { id: "e3", item: "Arbitrary Function Generator (50 Ω output)" },
      { id: "e4", item: "Digital Multimeter (True-RMS AC mode)" },
      { id: "e5", item: "Resistors: 47 Ω (or 51 Ω), 1 kΩ, 10 kΩ; BNC T-adapter" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "If a function generator is set to display 4.0 Vpp assuming a 50 Ω load, what actual peak-to-peak voltage will you observe when connected directly to a 1 MΩ oscilloscope channel?",
        hint: "Because the generator expects a 1:2 voltage divider across its internal 50 Ω and an external 50 Ω load, open-circuiting it into 1 MΩ doubles the observed amplitude to 8.0 Vpp."
      },
      {
        id: "p2",
        question:
          "Calculate the RMS voltage of (a) a 10 Vpp sine wave and (b) a 10 Vpp symmetric square wave centered at 0 V.",
        hint: "Sine wave: V0 = 5 V, so Vrms = 5 / √2 ≈ 3.54 V. Symmetric square wave: |v(t)| = 5 V constantly, so Vrms = 5.00 V."
      },
      {
        id: "p3",
        question:
          "What is the safety hazard of connecting the ground clip of an oscilloscope probe to a non-ground node in a grounded circuit?",
        hint: "All oscilloscope BNC outer shields are tied to earth ground via the power cord; attaching the clip to a live node shorts that node directly to earth ground."
      }
    ],
    steps: [
      {
        id: "s1",
        title: "Probe Compensation & 1×/10× Verification",
        instruction:
          "Set Probe CH1 to 10× and verify the scope channel attenuation menu matches 10×. Clip onto the front-panel PROBE COMP 1 kHz square wave terminal. Sketch the waveform and adjust the compensation trimmer if over- or under-compensated.",
        checkpoint:
          "Sketch over-compensated, under-compensated, and properly compensated square waves in your notebook. Why does an uncompensated probe distort fast edges?"
      },
      {
        id: "s2",
        title: "Triggering & Waveform Measurements",
        instruction:
          "Drive CH1 with a 1 kHz, 4 Vpp sine wave from the function generator. Experiment with Trigger Level, Rising vs. Falling slope, and Normal vs. Auto trigger modes. Repeat with a 2 V DC offset added.",
        checkpoint:
          "Switch CH1 coupling from DC to AC with the +2 V DC offset enabled. What visually changes on screen, and what internal component inside the oscilloscope performs AC coupling?"
      },
      {
        id: "s3",
        title: "Oscilloscope vs. DMM Frequency Response",
        instruction:
          "Measure a 2 Vrms sine wave simultaneously with the DMM (AC V mode) and the oscilloscope from 50 Hz up to 100 kHz (e.g., 50 Hz, 200 Hz, 1 kHz, 10 kHz, 50 kHz, 100 kHz).",
        checkpoint:
          "At what frequency does the handheld DMM reading begin to roll off relative to the oscilloscope? Why should you never trust a standard DMM for high-frequency AC measurements?"
      },
      {
        id: "s4",
        title: "Measuring Function Generator Output Impedance",
        instruction:
          "Set a 1 kHz sine wave with no load and record Voc on the scope. Attach a resistor R across the generator output (try 1 kΩ, then 51 Ω or a potentiometer) until Vout drops to exactly Voc / 2.",
        checkpoint:
          "Calculate the measured output impedance Rout of your function generator. How closely does it match the nominal 50 Ω specification?"
      }
    ]
  },

  {
    id: "lab-03",
    number: "Lab 03",
    shortTitle: "RC & RL Time Domain",
    title: "RC and RL Circuits: Time Domain Response",
    week: 3,
    phase: 1,
    meyerChapter: "Meyer Ch. 3 (Sections 3.1 – 3.5)",
    duration: "3 hours",
    manualPdf: { href: "labs/lab_03_rc_rl_time.pdf", size: "480 KB", status: "published" },
    summary:
      "Observe and fit exponential charging and discharging transients in RC and RL networks, measure time constants directly on the oscilloscope, and explore integrator and differentiator regimes.",
    objectives: [
      "Measure the exponential time constant τ = RC using both 1/e (63.2%) cursor crossings and semi-log Colab fits.",
      "Compare low-pass (voltage across C) and high-pass (voltage across R) step responses to a square wave.",
      "Determine the time constant τ = L/R of an RL circuit while accounting for inductor winding resistance.",
      "Demonstrate time-domain integration and differentiation of square and triangle waveforms."
    ],
    theoryHtml:
      "When an RC circuit responds to a voltage step V<sub>0</sub>, the capacitor voltage evolves as <code>V<sub>C</sub>(t) = V<sub>0</sub>(1 − e<sup>−t/τ</sup>)</code> with <strong>τ = RC</strong>, while the resistor voltage decays as <code>V<sub>R</sub>(t) = V<sub>0</sub>e<sup>−t/τ</sup></code>. For an RL circuit, <strong>τ = L / R<sub>total</sub></strong> where R<sub>total</sub> = R + R<sub>coil</sub> + R<sub>gen</sub>.",
    equipment: [
      { id: "e1", item: "Dual-Channel Oscilloscope (CH1 = Vin, CH2 = Vout) with 10× probes" },
      { id: "e2", item: "Function Generator (Square & Triangle waves)" },
      { id: "e3", item: "Resistors: 100 Ω, 1 kΩ, 10 kΩ, 100 kΩ" },
      { id: "e4", item: "Capacitors: 0.01 µF (10 nF), 0.1 µF (100 nF)" },
      { id: "e5", item: "Inductor: 10 mH (measure DC winding resistance R_coil with DMM first!)" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "For R = 10 kΩ and C = 0.01 µF, calculate the time constant τ = RC and the half-life t1/2 = τ ln(2). What square-wave frequency allows the capacitor to charge for at least 5τ each half-cycle?",
        hint: "τ = 100 µs, t1/2 ≈ 69.3 µs. Half-period T/2 ≥ 5τ = 500 µs ⇒ T ≥ 1 ms ⇒ f ≤ 1 kHz."
      },
      {
        id: "p2",
        question:
          "Why does a 10× oscilloscope probe (10 MΩ, ~15 pF) perturb an RC circuit far less than a 1× probe (1 MΩ, ~100 pF)?",
        hint: "A 1× probe adds ~100 pF of coaxial cable capacitance in parallel with C and loads high-resistance nodes with 1 MΩ."
      },
      {
        id: "p3",
        question:
          "In an RL circuit with L = 10 mH and external R = 100 Ω driven by a 50 Ω function generator, how does ignoring R_gen and R_coil affect your predicted τ?",
        hint: "R_total = R + R_gen + R_coil can easily exceed 170 Ω, making the true τ = L/R_total nearly 40% shorter than L/R!"
      }
    ],
    steps: [
      {
        id: "s1",
        title: "RC Step Response & Direct τ Measurement",
        instruction:
          "Build a series RC circuit (R = 10 kΩ, C = 0.01 µF). Drive with a 500 Hz, 0–5 V square wave. Display Vin on CH1 and VC on CH2. Measure the time from 0% to 63.2% and from 10% to 90% (t_rise ≈ 2.2 τ).",
        checkpoint:
          "Compare τ from (a) measured R·C, (b) 63.2% cursor crossing, and (c) 10%–90% rise time. Export a CSV waveform trace or record 8 (t, V) points for Colab exponential fitting."
      },
      {
        id: "s2",
        title: "RC Integrator & Differentiator Regimes",
        instruction:
          "Keep R = 10 kΩ, C = 0.01 µF and sweep the square-wave frequency from 100 Hz to 20 kHz. Observe both VC (integrator output) and swap component positions to observe VR (differentiator output — keep scope ground on the common node!).",
        checkpoint:
          "At what ratio of period T to τ does VC look like a clean triangle wave (integral of a square wave)? Why did you have to physically swap R and C rather than just moving the probe across R?"
      },
      {
        id: "s3",
        title: "RL Transient & Winding Resistance",
        instruction:
          "Measure the DC resistance R_coil of the 10 mH inductor with a DMM. Build a series RL circuit with R = 220 Ω (or 1 kΩ), grounded on the resistor so CH2 measures VR ∝ I(t). Drive with a square wave and measure τ = L / R_total.",
        checkpoint:
          "Compute L from your measured τ and R_total = R + R_coil + R_gen. Did accounting for R_coil and R_gen improve agreement with the nominal 10 mH rating?"
      },
      {
        id: "s4",
        title: "Hidden Cable Capacitance (Optional Discovery)",
        instruction:
          "Replace C with an open circuit using R = 100 kΩ and attach a 1× probe on CH2. Measure the resulting unexpected RC rise time of the bare scope input + cable.",
        checkpoint:
          "From your measured rise time and R = 100 kΩ, estimate the input capacitance of the 1× probe and BNC cable."
      }
    ]
  },

  {
    id: "lab-04",
    number: "Lab 04",
    shortTitle: "RC/RL/RLC Frequency Domain",
    title: "RC, RL, and RLC Circuits: Frequency Domain Response",
    week: 4,
    phase: 1,
    meyerChapter: "Meyer Ch. 4 (Sections 4.1 – 4.6)",
    duration: "3 hours",
    manualPdf: { href: "labs/lab_04_frequency_domain.pdf", size: "560 KB", status: "published" },
    summary:
      "Characterize passive low-pass, high-pass, and RLC resonant band-pass filters across decades of frequency, constructing quantitative Bode magnitude and phase plots.",
    objectives: [
      "Measure transfer function magnitude |H(f)| = Vout/Vin (in dB) and phase shift φ(f) across 4 decades of frequency.",
      "Verify the −3 dB corner frequency f_c = 1 / (2πRC) and −45° phase shift of first-order RC filters.",
      "Construct a series RLC resonant filter and measure resonant frequency f0, bandwidth Δf, and quality factor Q.",
      "Overlay experimental data with complex-impedance predictions using Colab Notebook L04."
    ],
    theoryHtml:
      "Using complex impedances <code>Z<sub>C</sub> = 1/(jωC)</code> and <code>Z<sub>L</sub> = jωL</code>, a first-order RC low-pass filter has transfer function <code>H(ω) = 1 / (1 + jωRC)</code>, with corner frequency <strong>f<sub>c</sub> = 1 / (2πRC)</strong> where |H| = 1/√2 (−3.01 dB) and φ = −45°. A series RLC circuit resonates at <strong>f<sub>0</sub> = 1 / (2π√(LC))</strong> with quality factor <code>Q = ω<sub>0</sub>L / R<sub>total</sub> = f<sub>0</sub> / Δf<sub>FWHM</sub></code>.",
    equipment: [
      { id: "e1", item: "Dual-Channel Oscilloscope (with Phase / Delay measurement)" },
      { id: "e2", item: "Function Generator (Sine wave sweep: 50 Hz – 200 kHz)" },
      { id: "e3", item: "Resistors: 100 Ω, 1 kΩ, 1.5 kΩ, 10 kΩ" },
      { id: "e4", item: "Capacitors: 0.01 µF, 0.1 µF" },
      { id: "e5", item: "Inductor: 10 mH (record measured R_coil)" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "Design an RC low-pass filter with cutoff frequency fc ≈ 1.6 kHz using standard values (e.g., R = 1 kΩ, C = 0.1 µF). Compute |H(f)| in dB and phase φ at 0.1 fc, fc, and 10 fc.",
        hint: "At 0.1 fc: −0.04 dB, −5.7°. At fc: −3.01 dB, −45°. At 10 fc: −20.04 dB, −84.3° (roll-off slope = −20 dB/decade)."
      },
      {
        id: "p2",
        question:
          "Show how to extract phase shift φ (in degrees) from the oscilloscope time delay Δt between zero-crossings of Vin and Vout at frequency f.",
        hint: "φ = −360° × f × Δt (negative when Vout lags behind Vin)."
      },
      {
        id: "p3",
        question:
          "For a series RLC circuit with L = 10 mH, C = 0.01 µF, and R_total = 200 Ω, predict the resonant frequency f0 and quality factor Q.",
        hint: "f0 = 1 / (2π√(10e-3 × 10e-9)) ≈ 15.9 kHz; ω0L ≈ 1000 Ω ⇒ Q ≈ 1000 / 200 = 5.0."
      }
    ],
    steps: [
      {
        id: "s1",
        title: "RC Low-Pass Bode Sweep",
        instruction:
          "Build the RC low-pass filter (R = 1 kΩ, C = 0.1 µF). Measure Vin, Vout, and Δt at 12 logarithmically spaced frequencies from 100 Hz to 50 kHz (concentrate points near fc ≈ 1.6 kHz).",
        checkpoint:
          "Does your measured gain roll off at −20 dB/decade above fc? Verify whether φ = −45° occurs at the exact same frequency as |H| = 0.707 (−3 dB)."
      },
      {
        id: "s2",
        title: "RC High-Pass Filter Verification",
        instruction:
          "Swap R and C so output is measured across R. Locate the −3 dB frequency and check the sign of the phase shift (does Vout lead or lag Vin?).",
        checkpoint:
          "Record the phase angle at fc for the high-pass filter. Explain physically why a capacitor blocks DC (0 Hz) but passes high-frequency signals."
      },
      {
        id: "s3",
        title: "Series RLC Resonance & Q-Factor",
        instruction:
          "Build a series RLC circuit (L = 10 mH, C = 0.01 µF, R = 100 Ω) taking Vout across R (band-pass). Sweep frequency carefully around f0 to locate the exact peak gain, phase zero-crossing, and both −3 dB frequencies f_low and f_high.",
        checkpoint:
          "Compute experimental Q = f0 / (f_high − f_low). Compare with Q_theory = ω0L / (R + R_coil + R_gen). Why is peak gain Vout/Vin at resonance slightly less than 1.0?"
      },
      {
        id: "s4",
        title: "Damping Comparison",
        instruction:
          "Increase R from 100 Ω to 1 kΩ and re-measure the resonance width Δf and peak sharpness.",
        checkpoint:
          "Sketch both resonance curves on the same axes. How does increasing resistance affect Q and filter selectivity?"
      }
    ]
  },

  {
    id: "lab-05",
    number: "Lab 05",
    shortTitle: "Diodes & Power Supplies",
    title: "AC to DC Conversion and Power Supplies",
    week: 5,
    phase: 2,
    meyerChapter: "Meyer Ch. 5 (Sections 5.1 – 5.5)",
    duration: "3 hours",
    manualPdf: { href: "labs/lab_05_power_supplies.pdf", size: "530 KB", status: "published" },
    summary:
      "Measure nonlinear diode I-V curves, construct half-wave and full-wave bridge rectifiers, quantify capacitor ripple smoothing, and test Zener and LM7805 voltage regulation.",
    objectives: [
      "Characterize the exponential I-V curve and ~0.6–0.7 V forward knee of silicon diodes (1N4148 / 1N4004).",
      "Build and compare half-wave and full-wave bridge rectifiers with capacitive smoothing filters.",
      "Verify the ripple approximation ΔV_ripple ≈ I_load / (f_ripple · C).",
      "Compare line and load regulation between a discrete Zener regulator (1N4733A) and an integrated LM7805."
    ],
    theoryHtml:
      "A silicon p-n junction obeys the Shockley equation <code>I = I<sub>s</sub>(e<sup>qV/nkT</sup> − 1)</code>. In a capacitive-filtered rectifier supplying load current I<sub>load</sub>, peak-to-peak ripple is approximately <strong>ΔV<sub>r</sub> ≈ I<sub>load</sub> / (f<sub>r</sub> C)</strong>, where f<sub>r</sub> = f for half-wave and f<sub>r</sub> = 2f for full-wave rectification.",
    equipment: [
      { id: "e1", item: "Oscilloscope (AC & DC coupling) + Function Generator / Isolated AC Transformer (12 Vrms)" },
      { id: "e2", item: "Diodes: 1× 1N4148 signal diode, 4× 1N4004 rectifier diodes", datasheetId: "1n4004" },
      { id: "e3", item: "1N4733A 5.1 V Zener Diode", datasheetId: "1n4733a" },
      { id: "e4", item: "LM7805 +5 V Linear Regulator (TO-220)", datasheetId: "lm7805" },
      { id: "e5", item: "Electrolytic Capacitors (WATCH POLARITY!): 10 µF, 100 µF, 470 µF (≥25 V rating)" },
      { id: "e6", item: "Resistors: 100 Ω, 220 Ω, 470 Ω, 1 kΩ (1/2 W preferred for power stages)" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "A full-wave bridge rectifier is driven by a 60 Hz, 10 Vpeak sinusoid and feeds a 1 kΩ load with a 100 µF filter capacitor. Estimate the DC peak voltage (accounting for two diode drops) and the peak-to-peak ripple ΔVr.",
        hint: "Vpeak_out ≈ 10 − 2(0.7) = 8.6 V. Iload ≈ 8.6 mA, fr = 120 Hz ⇒ ΔVr ≈ 8.6e-3 / (120 × 100e-6) ≈ 0.72 Vpp."
      },
      {
        id: "p2",
        question:
          "Why can you NOT connect a grounded oscilloscope directly across the input of a full-wave bridge rectifier if the output negative terminal is also grounded?",
        hint: "One of the lower bridge diodes gets shorted directly to earth ground during the negative half-cycle, blowing the diode or tripping the supply!"
      },
      {
        id: "p3",
        question:
          "For a 5.1 V Zener regulator powered from +10 V with a 220 Ω series resistor, calculate the Zener current and power dissipation with no load attached.",
        hint: "Iz = (10 − 5.1) / 220 ≈ 22.3 mA; Pz = 5.1 V × 22.3 mA ≈ 114 mW (well within the 1 W limit of the 1N4733A)."
      }
    ],
    steps: [
      {
        id: "s1",
        title: "Diode Forward I-V Curve",
        instruction:
          "Connect a 1N4148 diode in series with a 1 kΩ current-limiting resistor. Sweep DC supply voltage from 0 V to 10 V, measuring V_diode and V_R (to get I = V_R / R) carefully around 0.4–0.8 V.",
        checkpoint:
          "Plot log(I) vs. V_diode. Extract the diode ideality factor n (using kT/q ≈ 25.8 mV at room temperature). Does your diode turn on sharply near 0.6–0.7 V?"
      },
      {
        id: "s2",
        title: "Half-Wave Rectifier & Capacitive Smoothing",
        instruction:
          "Drive a 1N4004 diode + 1 kΩ load with a 60 Hz (or 100 Hz) 8 Vpeak sine wave. Sketch the unfiltered output. Now add C = 10 µF, then 100 µF across the load (verify polarity!) and switch CH2 to AC coupling to measure ΔV_ripple precisely.",
        checkpoint:
          "Compare measured ΔV_ripple against I_load/(f·C) for both capacitors. Why is AC coupling so helpful when measuring small ripple riding on top of 7 V DC?"
      },
      {
        id: "s3",
        title: "Full-Wave Bridge Rectifier",
        instruction:
          "Construct a 4-diode bridge using 1N4004 diodes powered by an isolated AC source (never share earth ground across input & output!). Measure ripple frequency and amplitude with C = 100 µF and R_L = 1 kΩ.",
        checkpoint:
          "Verify that ripple frequency doubled (2f) and ripple amplitude roughly halved compared to the half-wave circuit. Account for the two-diode peak drop (~1.4 V)."
      },
      {
        id: "s4",
        title: "Zener & LM7805 Voltage Regulation",
        instruction:
          "Feed your smoothed unregulated DC (~10–12 V) into (a) a 1N4733A 5.1 V Zener regulator (R_series = 220 Ω), and (b) an LM7805 with 0.1 µF decoupling caps. Measure output voltage and ripple under R_L = ∞, 1 kΩ, and 220 Ω.",
        checkpoint:
          "Calculate the percent load regulation and ripple rejection ratio for both regulators. Under what load resistance does the Zener drop out of regulation?"
      }
    ]
  },

  {
    id: "lab-06",
    number: "Lab 06",
    shortTitle: "BJTs: Emitter Followers",
    title: "Bipolar Junction Transistors, Emitter Followers",
    week: 6,
    phase: 2,
    meyerChapter: "Meyer Ch. 6 (Sections 6.1 – 6.5)",
    duration: "3 hours",
    manualPdf: { href: "labs/lab_06_bjt_follower.pdf", size: "510 KB", status: "upcoming" },
    summary:
      "Explore NPN Bipolar Junction Transistor behavior, measure current gain β, establish DC bias points, and build an emitter follower (common-collector) impedance buffer.",
    objectives: [
      "Verify the base-emitter and base-collector junctions of a 2N3904 NPN transistor using DMM diode mode.",
      "Measure DC current gain β = IC / IB across active-region operating points.",
      "Design and bias a common-collector emitter follower with AC input/output coupling.",
      "Demonstrate high input impedance, low output impedance, and near-unity voltage gain under heavy loads."
    ],
    theoryHtml:
      "In the forward-active region, an NPN BJT maintains <code>V<sub>BE</sub> ≈ 0.65 V</code> and <strong>I<sub>C</sub> = β I<sub>B</sub></strong>, with I<sub>E</sub> = (β + 1)I<sub>B</sub> ≈ I<sub>C</sub>. An emitter follower delivers voltage gain <code>A<sub>v</sub> ≈ 1</code> while transforming impedance by a factor of β+1: <strong>Z<sub>in</sub> ≈ R<sub>B</sub> ∥ (β + 1)(r<sub>e</sub> + R<sub>E</sub> ∥ R<sub>L</sub>)</strong> and <strong>Z<sub>out</sub> ≈ r<sub>e</sub> + R<sub>source</sub>/(β + 1)</strong>, where <code>r<sub>e</sub> ≈ 25 mV / I<sub>E</sub></code>.",
    equipment: [
      { id: "e1", item: "Dual DC Power Supply (+12 V), Function Generator, Oscilloscope, DMM" },
      { id: "e2", item: "2N3904 NPN Transistor (verify E-B-C pinout!)", datasheetId: "2n3904" },
      { id: "e3", item: "Resistors: 470 Ω, 1 kΩ, 4.7 kΩ, 10 kΩ, 22 kΩ, 47 kΩ, 100 kΩ" },
      { id: "e4", item: "Coupling Capacitors: 2× 1 µF or 10 µF" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "Design a stiff voltage divider to bias the base of a 2N3904 emitter follower at VB = +6.0 V from a +12 V supply, with RE = 1 kΩ. Estimate VE, IE, and the required divider resistances assuming β ≈ 150.",
        hint: "VE ≈ 6.0 − 0.65 = 5.35 V ⇒ IE ≈ 5.35 mA ⇒ IB ≈ 36 µA. Choose divider current ≥ 10·IB ≈ 0.5 mA (e.g., two 10 kΩ resistors give 0.6 mA)."
      },
      {
        id: "p2",
        question:
          "Compute the intrinsic emitter resistance re = 25 mV / IE for IE = 5 mA, and predict the output impedance of your emitter follower when driven by a 1 kΩ source.",
        hint: "re ≈ 5 Ω; Zout ≈ re + Rsource/(β+1) ≈ 5 + 1000/151 ≈ 11.6 Ω (dramatically lower than the 1 kΩ source!)."
      },
      {
        id: "p3",
        question:
          "Why is an AC coupling capacitor needed at the input and output of a single-supply BJT emitter follower?",
        hint: "Input coupling blocks the function generator from shorting the DC base bias to ground; output coupling removes the +5.3 V DC pedestal before driving a grounded load."
      }
    ],
    steps: [
      {
        id: "s1",
        title: "Transistor Pinout & DC β Measurement",
        instruction:
          "Check the 2N3904 base-emitter and base-collector junctions with the DMM diode test. Build a simple test bias (VCC = +12 V, RC = 1 kΩ, RB = 220 kΩ) and measure V_RB and V_RC to calculate IB, IC, and β = IC / IB.",
        checkpoint:
          "Record your measured VBE and β. Gently warm the transistor case with your finger for 10 seconds—which way does IC drift, and why?"
      },
      {
        id: "s2",
        title: "Emitter Follower DC Biasing & Unity Gain",
        instruction:
          "Assemble the +12 V biased emitter follower (R1 = R2 = 10 kΩ, RE = 1 kΩ, Cin = Cout = 10 µF). Measure DC voltages VB, VE, and VC with no signal. Then apply a 1 kHz, 2 Vpp sine wave and measure voltage gain Av = Vout / Vin.",
        checkpoint:
          "Verify VB − VE ≈ 0.65 V and Av ≈ 0.98–1.00. Increase input amplitude until clipping appears—does the top or bottom clip first, and why?"
      },
      {
        id: "s3",
        title: "Impedance Buffering Test (Direct vs. Buffered)",
        instruction:
          "Create a high-impedance source by putting a 10 kΩ resistor in series with the function generator. Drive a 1 kΩ load directly (record attenuation), then insert your emitter follower between the 10 kΩ source and 1 kΩ load.",
        checkpoint:
          "Compare the voltage delivered to the 1 kΩ load without vs. with the emitter follower. Quantify the power gain achieved even though voltage gain Av ≤ 1."
      },
      {
        id: "s4",
        title: "Measuring Input & Output Impedance",
        instruction:
          "Use the series-resistor voltage-drop method at the input (measure Zin) and load-divider method at the output (measure Zout) at 1 kHz.",
        checkpoint:
          "Compare measured Zin and Zout against theoretical small-signal predictions. What component currently limits Zin in your bias network?"
      }
    ]
  },

  {
    id: "lab-07",
    number: "Lab 07",
    shortTitle: "BJTs: Inverting Amplifiers",
    title: "Bipolar Junction Transistors: Inverting Amplifiers",
    week: 7,
    phase: 2,
    meyerChapter: "Meyer Ch. 7 (Sections 7.1 – 7.5)",
    duration: "3 hours",
    manualPdf: { href: "labs/lab_07_bjt_amplifier.pdf", size: "540 KB", status: "upcoming" },
    summary:
      "Design, bias, and characterize a common-emitter BJT inverting voltage amplifier, analyzing quiescent operating points, emitter degeneration, bypass capacitors, and output clipping limits.",
    objectives: [
      "Establish a thermally stable quiescent Q-point centered for maximum symmetrical AC swing.",
      "Verify the degenerated inverting voltage gain formula Av ≈ −RC / (RE + re) and 180° phase inversion.",
      "Observe dramatic gain increase and distortion sensitivity when adding an emitter bypass capacitor CE.",
      "Measure small-signal bandwidth, input/output impedance, and maximum undistorted output swing."
    ],
    theoryHtml:
      "In a common-emitter amplifier with collector resistor R<sub>C</sub> and emitter resistor R<sub>E</sub>, negative local feedback stabilizes both DC bias and AC gain: <strong>A<sub>v</sub> = −R<sub>C</sub> / (R<sub>E</sub> + r<sub>e</sub>) ≈ −R<sub>C</sub> / R<sub>E</sub></strong> (when R<sub>E</sub> ≫ r<sub>e</sub>). Placing a bypass capacitor C<sub>E</sub> across R<sub>E</sub> shorts R<sub>E</sub> at AC, boosting gain toward <code>−R<sub>C</sub> / r<sub>e</sub></code> at the cost of increased temperature dependence and nonlinearity.",
    equipment: [
      { id: "e1", item: "Dual DC Power Supply (+12 V), Function Generator (low-amplitude mV output), Oscilloscope, DMM" },
      { id: "e2", item: "2N3904 NPN Transistor", datasheetId: "2n3904" },
      { id: "e3", item: "Resistors: 470 Ω, 1 kΩ, 4.7 kΩ, 10 kΩ, 22 kΩ, 100 kΩ" },
      { id: "e4", item: "Capacitors: 2× 1 µF (coupling), 1× 47 µF or 100 µF (emitter bypass CE)" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "Design a common-emitter amplifier on VCC = +12 V with IC ≈ 1.0 mA and target inverting gain Av = −5 using RE = 1 kΩ and RC = 5.1 kΩ (or 4.7 kΩ). Calculate ideal DC voltages VE, VB, and VC.",
        hint: "VE = 1 mA × 1 kΩ = 1.0 V ⇒ VB ≈ 1.65 V. VC = 12 V − 1 mA × 4.7 kΩ = 7.3 V (nicely centered between VE = 1 V and VCC = 12 V!)."
      },
      {
        id: "p2",
        question:
          "With IC = 1.0 mA, what is re = 25 mV / IC? Recalculate the exact gain Av = −RC / (RE + re), and predict the gain if RE is fully bypassed by a large capacitor CE.",
        hint: "re = 25 Ω. Unbypassed: Av = −4700 / 1025 ≈ −4.59. Fully bypassed: Av = −4700 / 25 ≈ −188!"
      },
      {
        id: "p3",
        question:
          "What is the theoretical maximum undistorted peak-to-peak AC swing at the collector for VC = 7.3 V and VE = 1.0 V?",
        hint: "Positive peak limited by VCC − VC = 4.7 V; negative peak limited by VC − (VE + 0.2 V) ≈ 6.1 V ⇒ symmetric undistorted swing ≈ 9.4 Vpp."
      }
    ],
    steps: [
      {
        id: "s1",
        title: "DC Q-Point Verification",
        instruction:
          "Build the Av ≈ −5 common-emitter amplifier (choose R1/R2 divider to set VB ≈ 1.65 V, RE = 1 kΩ, RC = 4.7 kΩ). Measure DC voltages VB, VE, and VC before applying any AC signal.",
        checkpoint:
          "Compute actual IC and VCE. Plot your measured Q-point on the DC load line in your lab notebook."
      },
      {
        id: "s2",
        title: "Small-Signal Inverting Gain & Phase",
        instruction:
          "Apply a 1 kHz, 200 mVpp sine wave through Cin. Display Vin on CH1 and AC-coupled Vout on CH2. Verify the 180° phase inversion and measure Av = −Vout / Vin.",
        checkpoint:
          "Compare measured gain against −RC / (RE + re). Attach a 4.7 kΩ load RL across the output—why does gain drop by roughly a factor of two?"
      },
      {
        id: "s3",
        title: "Clipping & Headroom Exploration",
        instruction:
          "Gradually increase Vin until the output waveform begins to clip. Note the exact voltages at which the top (cutoff) and bottom (saturation) flatten.",
        checkpoint:
          "Sketch the clipped waveform and identify which rail corresponds to transistor cutoff vs. saturation."
      },
      {
        id: "s4",
        title: "Emitter Bypass Capacitor Effect",
        instruction:
          "Reduce Vin to ~20 mVpp (use a 10:1 resistive attenuator if your generator can't go low enough). Place CE = 47 µF across RE and measure the new voltage gain and waveform symmetry.",
        checkpoint:
          "How much did gain jump when bypassing RE? Increase Vin slightly and describe the asymmetric distortion that emerges—why did unbypassed RE prevent this?"
      }
    ]
  },

  {
    id: "lab-08",
    number: "Lab 08",
    shortTitle: "Intro to Op-Amps",
    title: "Introduction to Operational Amplifiers",
    week: 9,
    phase: 3,
    meyerChapter: "Meyer Ch. 8 (Sections 8.1 – 8.6)",
    duration: "3 hours",
    manualPdf: { href: "labs/lab_08_opamps_intro.pdf", size: "590 KB", status: "upcoming" },
    summary:
      "Apply the ideal op-amp golden rules to build inverting amplifiers, non-inverting amplifiers, voltage followers, and summing stages—then probe real-world limits including rail saturation and slew rate.",
    objectives: [
      "Wire dual-supply (±12 V) TL082 / LM741 operational amplifiers with 0.1 µF supply decoupling capacitors.",
      "Construct and test inverting, non-inverting, unity-gain buffer, and weighted summing topologies.",
      "Verify the virtual ground concept at the inverting input of an inverting amplifier.",
      "Measure real-world op-amp limitations: output swing saturation, slew rate (V/µs), and gain-bandwidth roll-off."
    ],
    theoryHtml:
      "With <strong>negative feedback</strong>, an ideal op-amp obeys two Golden Rules: (1) zero input current (<code>I<sub>+</sub> = I<sub>−</sub> = 0</code>), and (2) the output drives whatever voltage makes <code>V<sub>+</sub> = V<sub>−</sub></code>. This gives inverting gain <strong>A<sub>v</sub> = −R<sub>f</sub> / R<sub>in</sub></strong> and non-inverting gain <strong>A<sub>v</sub> = 1 + R<sub>f</sub> / R<sub>1</sub></strong>.",
    equipment: [
      { id: "e1", item: "Dual DC Power Supply set symmetrically to +12.0 V and −12.0 V (with common GND)" },
      { id: "e2", item: "TL082 Dual JFET Op-Amp (8-pin DIP)", datasheetId: "tl082" },
      { id: "e3", item: "LM741 Classic Op-Amp (8-pin DIP, for slew-rate comparison)", datasheetId: "lm741" },
      { id: "e4", item: "Decoupling Capacitors: 2× 0.1 µF ceramic (place right across V+/V− pins to GND!)" },
      { id: "e5", item: "Resistors: 1 kΩ, 4.7 kΩ, 10 kΩ (×3), 100 kΩ" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "Derive the closed-loop voltage gain Vout/Vin and input impedance Zin for (a) an inverting amplifier with Rin = 10 kΩ, Rf = 100 kΩ, and (b) a non-inverting amplifier with R1 = 10 kΩ, Rf = 100 kΩ.",
        hint: "Inverting: Av = −10, Zin = Rin = 10 kΩ (virtual ground). Non-inverting: Av = +11, Zin ≈ ∞ (JFET input ~10¹² Ω)."
      },
      {
        id: "p2",
        question:
          "If an LM741 has a slew rate of 0.5 V/µs, what is the maximum undistorted frequency for a 10 Vpeak (20 Vpp) sine wave? (Use SR ≥ 2π f Vpeak.)",
        hint: "f_max = SR / (2π Vpeak) = 0.5e6 / (2π × 10) ≈ 7.96 kHz! Above this, the sine wave morphs into a triangle wave."
      },
      {
        id: "p3",
        question:
          "Draw the 8-pin DIP pinout of the TL082 clearly labeling V+ (Pin 8), V− (Pin 4), and Op-Amp 1 pins (1, 2, 3) before coming to lab.",
        hint: "Always double-check Pin 4 (−12 V) and Pin 8 (+12 V) before powering on—reversed supply rails instantly destroy op-amps!"
      }
    ],
    steps: [
      {
        id: "s1",
        title: "Inverting Amplifier & Virtual Ground Check",
        instruction:
          "Wire a TL082 inverting amplifier (Rin = 10 kΩ, Rf = 100 kΩ, Pin 3 to GND) on ±12 V rails with 0.1 µF decoupling caps. Drive with a 1 kHz, 1 Vpp sine wave. Measure Vout, Vin, and also probe Pin 2 (V−) directly.",
        checkpoint:
          "Confirm Av ≈ −10 and measure the residual voltage at Pin 2 (virtual ground). Increase Vin until saturation occurs and record the exact positive and negative saturation rail voltages."
      },
      {
        id: "s2",
        title: "Non-Inverting Amplifier & Voltage Follower",
        instruction:
          "Reconfigure as a non-inverting Av = +11 amplifier (R1 = 10 kΩ, Rf = 100 kΩ). Verify gain and zero phase shift. Next, build a unity-gain voltage follower (output tied directly to V−) and test buffering a 100 kΩ voltage divider into a 1 kΩ load.",
        checkpoint:
          "How does the op-amp follower compare to your Lab 06 BJT emitter follower in terms of DC offset (VBE drop) and output drive stiffness?"
      },
      {
        id: "s3",
        title: "Weighted Summing Amplifier",
        instruction:
          "Build a two-input inverting summer (Rf = 10 kΩ, Ra = 10 kΩ, Rb = 10 kΩ). Feed a 1 kHz sine wave into input A and a +2 V DC supply (or triangle wave) into input B.",
        checkpoint:
          "Verify superposition: Vout = −(Va + Vb). Why do inputs A and B not interact with or load each other?"
      },
      {
        id: "s4",
        title: "Real-World Limits: Slew Rate & Gain-Bandwidth (LM741 vs. TL082)",
        instruction:
          "Configure an LM741 as a unity-gain follower and feed a 10 kHz, 10 Vpp square wave. Zoom in on the rising edge and measure slope ΔV / Δt (V/µs). Repeat with the TL082! Finally, measure the −3 dB bandwidth of the Av = −100 inverting amplifier.",
        checkpoint:
          "Compare measured slew rates of LM741 (~0.5 V/µs) vs. TL082 (~13 V/µs). Compute Gain × Bandwidth (GBW) for your Av = −100 stage and compare with the datasheet."
      }
    ]
  },

  {
    id: "lab-09",
    number: "Lab 09",
    shortTitle: "Op-Amps with Reactance",
    title: "Operational Amplifiers with Reactive Elements",
    week: 10,
    phase: 3,
    meyerChapter: "Meyer Ch. 9 (Sections 9.1 – 9.5)",
    duration: "3 hours",
    manualPdf: { href: "labs/lab_09_opamps_reactive.pdf", size: "570 KB", status: "upcoming" },
    summary:
      "Combine capacitors with operational amplifiers to realize active low-pass/high-pass filters, practical DC-stabilized integrators, and band-limited differentiators.",
    objectives: [
      "Analyze and build an inverting active low-pass filter with independently set passband gain and cutoff frequency.",
      "Demonstrate why an ideal op-amp integrator rails due to input offset/bias currents, and stabilize it with a feedback bleed resistor Rf.",
      "Build a practical stabilized differentiator and test its response to triangle and sine waveforms.",
      "Compare active filter load-independence against the passive RC filters of Lab 04."
    ],
    theoryHtml:
      "Replacing feedback resistors with complex impedances yields <code>H(ω) = −Z<sub>f</sub>(ω) / Z<sub>in</sub>(ω)</code>. Placing C<sub>f</sub> in parallel with R<sub>f</sub> creates an active low-pass filter (and practical integrator above f<sub>c</sub>): <strong>H(ω) = −(R<sub>f</sub> / R<sub>in</sub>) / (1 + jωR<sub>f</sub>C<sub>f</sub>)</strong>. Unlike passive filters, the op-amp output isolates the filter corner frequency from downstream load impedance.",
    equipment: [
      { id: "e1", item: "Dual ±12 V Supply, Function Generator (Sine, Square, Triangle), Oscilloscope" },
      { id: "e2", item: "TL082 Dual Op-Amp (preferred for ultra-low JFET input bias current!)", datasheetId: "tl082" },
      { id: "e3", item: "Resistors: 1 kΩ, 10 kΩ (×2), 100 kΩ, 1 MΩ" },
      { id: "e4", item: "Capacitors: 0.001 µF (1 nF), 0.01 µF (10 nF), 0.1 µF (100 nF) + 2× 0.1 µF decoupling" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "An active low-pass filter uses Rin = 10 kΩ, Rf = 100 kΩ, and Cf = 0.01 µF in parallel with Rf. Calculate (a) DC passband gain (linear & dB), (b) −3 dB cutoff frequency fc, and (c) the frequency where |H| crosses 0 dB.",
        hint: "DC gain = −10 (20 dB). fc = 1 / (2π × 100 kΩ × 0.01 µF) ≈ 159 Hz. Rolling off at −20 dB/dec, unity gain (0 dB) occurs near 10·fc ≈ 1.59 kHz."
      },
      {
        id: "p2",
        question:
          "Why does omitting Rf in a pure op-amp integrator (only Cf in feedback) usually cause the output to drift steadily into the +11 V or −11 V saturation rail?",
        hint: "At DC (ω = 0), Cf is an open circuit ⇒ infinite DC gain amplifies tiny input offset voltages (mV) and bias currents until the output saturates."
      },
      {
        id: "p3",
        question:
          "In a practical op-amp differentiator (Cin in series with Rin, Rf in feedback), what is the purpose of the small input series resistor Rin?",
        hint: "Without Rin, gain grows linearly with frequency (|H| = ωRfCin) until high-frequency noise and op-amp phase lag cause violent self-oscillation!"
      }
    ],
    steps: [
      {
        id: "s1",
        title: "Active Low-Pass Filter Bode Characterization",
        instruction:
          "Build the active low-pass filter (Rin = 10 kΩ, Rf = 100 kΩ, Cf = 0.01 µF). Sweep a 0.5 Vpp sine wave from 20 Hz to 20 kHz, recording gain (dB) and phase. Then attach a 1 kΩ load resistor across Vout and re-check fc.",
        checkpoint:
          "Plot your active Bode curve alongside theoretical predictions. Did adding the 1 kΩ load shift fc or passband gain? Contrast this with Lab 04's passive RC filter."
      },
      {
        id: "s2",
        title: "Practical Op-Amp Integrator",
        instruction:
          "Feed a 1 kHz (well above fc = 159 Hz) symmetric square wave into your circuit from Step 1. Observe the crisp triangle-wave output and verify its peak-to-peak amplitude against Vout(t) = −(1 / Rin·Cf) ∫ Vin dt.",
        checkpoint:
          "Temporarily remove Rf while watching the oscilloscope on DC coupling. Describe what happens to the output baseline, and explain why Rf = 100 kΩ–1 MΩ fixes it."
      },
      {
        id: "s3",
        title: "Practical Differentiator",
        instruction:
          "Build a stabilized differentiator: Cin = 0.01 µF in series with Rin = 1 kΩ at the inverting input, and Rf = 10 kΩ in feedback. Drive with a 1 kHz, 2 Vpp triangle wave and measure the resulting square wave.",
        checkpoint:
          "Verify the square-wave amplitude matches |Vout| = Rf·Cin·|dVin/dt|. At what upper corner frequency f_high = 1/(2π Rin Cin) does differentiation intentionally roll off?"
      },
      {
        id: "s4",
        title: "Cascading Active Filter Stages (2nd-Order Roll-Off)",
        instruction:
          "Using the second op-amp inside the same TL082 package, cascade two identical active stages (or an active HPF + LPF band-pass). Measure the stopband roll-off slope in dB/decade.",
        checkpoint:
          "Verify the steeper −40 dB/decade roll-off (or band-pass selectivity). Why can active stages be cascaded directly without inter-stage loading recalculation?"
      }
    ]
  },

  {
    id: "lab-10",
    number: "Lab 10",
    shortTitle: "Analog-to-Digital Transition",
    title: "The Transition from Analog to Digital Circuits",
    week: 11,
    phase: 3,
    meyerChapter: "Meyer Ch. 10 (Sections 10.1 – 10.5)",
    duration: "3 hours",
    manualPdf: { href: "labs/lab_10_analog_to_digital.pdf", size: "510 KB", status: "upcoming" },
    summary:
      "Bridge continuous analog voltages to discrete two-state digital signals using comparators, positive-feedback Schmitt triggers with hysteresis, and astable relaxation / 555 oscillators.",
    objectives: [
      "Demonstrate zero-crossing comparator behavior and observe output chatter on noisy analog signals.",
      "Design and measure a Schmitt trigger using positive feedback to introduce defined hysteresis thresholds (V_high, V_low).",
      "Eliminate comparator chatter on a noisy sine wave using hysteresis.",
      "Build and characterize an op-amp relaxation oscillator or NE555 astable clock generator."
    ],
    theoryHtml:
      "Whereas negative feedback stabilizes linear gain, <strong>positive feedback</strong> snaps an amplifier's output to its rails, creating bistable thresholds. For a non-inverting/inverting Schmitt trigger with feedback divider R<sub>1</sub>, R<sub>2</sub>, the switching thresholds are separated by a hysteresis band <code>ΔV<sub>H</sub> = V<sub>UTP</sub> − V<sub>LTP</sub></code>, granting immunity against input noise smaller than ΔV<sub>H</sub>.",
    equipment: [
      { id: "e1", item: "Dual ±12 V & +5 V Supplies, Function Generator, Oscilloscope (XY mode useful!)" },
      { id: "e2", item: "TL082 Op-Amp or LM311 Comparator (+ 2.2 kΩ pull-up resistor if using LM311)", datasheetId: "lm311" },
      { id: "e3", item: "NE555 Timer IC (8-pin DIP)", datasheetId: "ne555" },
      { id: "e4", item: "1N4148 Diode (optional output clamping to 0–5 V logic)", datasheetId: "1n4148" },
      { id: "e5", item: "Resistors: 1 kΩ, 10 kΩ (×3), 100 kΩ; Capacitors: 0.01 µF, 0.1 µF" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "An inverting Schmitt trigger uses a TL082 swinging ±10.5 V with R1 = 10 kΩ (from V+ to GND) and R2 = 100 kΩ (from Vout to V+). Calculate the upper (V_UTP) and lower (V_LTP) trigger thresholds.",
        hint: "β = R1 / (R1 + R2) = 10 / 110 = 1/11 ≈ 0.0909 ⇒ V_UTP ≈ +0.95 V and V_LTP ≈ −0.95 V (hysteresis band ΔVH ≈ 1.9 V)."
      },
      {
        id: "p2",
        question:
          "Why does an open-collector comparator like the LM311 require an external pull-up resistor to +5 V, and why is this feature convenient when interfacing analog circuits to 5 V digital logic?",
        hint: "The LM311 output transistor only pulls down to GND; tying a pull-up resistor to +5 V cleanly shifts the logic HIGH level to +5 V even when the analog input stage runs on ±12 V!"
      },
      {
        id: "p3",
        question:
          "For an NE555 astable oscillator with RA = 10 kΩ, RB = 10 kΩ, and C = 0.01 µF, predict the oscillation frequency f = 1.44 / ((RA + 2RB)C) and duty cycle.",
        hint: "f ≈ 1.44 / (30e3 × 10e-9) ≈ 4.8 kHz; duty cycle = (RA + RB) / (RA + 2RB) = 2/3 ≈ 66.7%."
      }
    ],
    steps: [
      {
        id: "s1",
        title: "Open-Loop Comparator & Switching Edge",
        instruction:
          "Connect a comparator (LM311 with 2.2 kΩ pull-up to +5 V, or open-loop TL082) with Vref = 0 V. Feed a 1 kHz, 4 Vpp sine wave and observe the converted square wave. Now reduce Vin to 50 mVpp or slowly sweep a noisy triangle wave.",
        checkpoint:
          "Describe any double-triggering or chatter near the 0 V crossing. Why are clean monotonic edges essential when feeding digital counters?"
      },
      {
        id: "s2",
        title: "Schmitt Trigger Hysteresis Loop (XY Mode)",
        instruction:
          "Add positive feedback (R1 = 10 kΩ, R2 = 100 kΩ) to form an inverting Schmitt trigger. Feed a 500 Hz, 6 Vpp triangle wave into Vin. Measure V_UTP and V_LTP in time mode, then switch the oscilloscope to X-Y mode (X = Vin, Y = Vout) to view the hysteresis loop directly!",
        checkpoint:
          "Sketch the X-Y hysteresis loop with arrows showing traversal direction. Compare measured V_UTP and V_LTP to your pre-lab calculation."
      },
      {
        id: "s3",
        title: "Op-Amp Relaxation Oscillator",
        instruction:
          "Connect an RC feedback branch (R = 10 kΩ, C = 0.01 µF) from Vout to V− of your Schmitt trigger (disconnect external Vin). Display both V_C (capacitor sawtooth-exponential) and Vout (square wave).",
        checkpoint:
          "Measure oscillation period T and compare against T = 2RC ln((1 + β)/(1 − β)). Explain how the capacitor charging between V_LTP and V_UTP sustains self-oscillation."
      },
      {
        id: "s4",
        title: "NE555 Astable Digital Clock Source",
        instruction:
          "Wire the NE555 timer on +5 V in astable mode (RA = RB = 10 kΩ, C = 0.01 µF, 0.01 µF on Pin 5). Measure Pin 3 (digital clock output) and Pin 6/2 (capacitor voltage cycling between 1/3 VCC and 2/3 VCC).",
        checkpoint:
          "Record measured frequency, duty cycle, and capacitor min/max voltages. Confirm Pin 3 levels meet 5 V CMOS logic thresholds."
      }
    ]
  },

  {
    id: "lab-11",
    number: "Lab 11",
    shortTitle: "Digital Circuits & Logic Gates",
    title: "Digital Circuits and Logic Gates",
    week: 12,
    phase: 3,
    meyerChapter: "Meyer Ch. 11 (Sections 11.1 – 11.7)",
    duration: "3 hours (Parts A & B across Weeks 12–13)",
    manualPdf: { href: "labs/lab_11_digital_logic.pdf", size: "620 KB", status: "upcoming" },
    summary:
      "Build combinational logic networks using universal NAND gates, verify De Morgan's theorems, eliminate switch bounce with SR latches, and construct edge-triggered D flip-flop frequency dividers and binary counters.",
    objectives: [
      "Verify 5 V CMOS logic thresholds (VIH, VIL) and demonstrate why floating CMOS inputs cause erratic behavior.",
      "Construct NOT, AND, OR, and XOR functions exclusively from 74HC00 quad NAND gates.",
      "Build a NAND SR latch to debounce a mechanical switch.",
      "Cascade 74HC74 D flip-flops to create a divide-by-2 and divide-by-4 binary ripple counter driven by a 555 clock."
    ],
    theoryHtml:
      "Digital circuits abstract voltage into two noise-tolerant logic bands (for 5 V 74HC CMOS: LOW < 1.5 V, HIGH > 3.5 V). Because NAND is functionally complete (<strong>De Morgan's Law: A + B = (Ā · B̄)̄</strong>), any combinational truth table can be synthesized from 74HC00 chips. Adding clocked feedback via 74HC74 D flip-flops introduces memory and state.",
    equipment: [
      { id: "e1", item: "+5.0 V Regulated DC Supply (NEVER exceed 6 V on 74HC chips!), Oscilloscope, DMM" },
      { id: "e2", item: "2× 74HC00 Quad 2-Input NAND Gate (14-pin DIP)", datasheetId: "74hc00" },
      { id: "e3", item: "74HC74 Dual Positive-Edge D Flip-Flop (14-pin DIP)", datasheetId: "74hc74" },
      { id: "e4", item: "NE555 Clock (from Lab 10) or Function Generator (0–5 V TTL pulse output)" },
      { id: "e5", item: "LEDs (×4) with 330 Ω current-limiting resistors; 10 kΩ pull-up/pull-down resistors; push-button switch" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "Show using gate schematics how to construct a 2-input OR gate and a 2-input XOR gate using ONLY 2-input NAND gates (hint: XOR takes exactly 4 NAND gates).",
        hint: "OR: invert both inputs with 1-input NANDs, then NAND them together. XOR: Gate1 = NAND(A,B); Gate2 = NAND(A,G1); Gate3 = NAND(B,G1); Out = NAND(G2,G3)."
      },
      {
        id: "p2",
        question:
          "Why must every unused input pin on a 74HC CMOS logic chip be tied directly to GND or +5 V (never left floating)?",
        hint: "Floating CMOS gates hover in the linear switching region, causing both upper and lower MOSFETs to conduct simultaneously—resulting in oscillation, excess current, and heating."
      },
      {
        id: "p3",
        question:
          "Draw the timing diagram (CLK, Q0, Q1) for 6 rising clock edges when two 74HC74 D flip-flops are wired in toggle mode (D connected to Q̄) as a 2-bit ripple counter.",
        hint: "Q0 toggles on every rising edge of CLK (f/2); feeding Q̄0 into CLK1 toggles Q1 at f/4, counting 00 → 01 → 10 → 11 → 00."
      }
    ],
    steps: [
      {
        id: "s1",
        title: "Logic Gate Truth Tables & CMOS Threshold Check",
        instruction:
          "Power a 74HC00 at +5.0 V (Pin 14 = +5 V, Pin 7 = GND, 0.1 µF decoupling cap). Tie all unused gate inputs to GND. Measure the output of one NAND gate across all 4 input combinations (00, 01, 10, 11) and sweep one input smoothly with a potentiometer to find the exact switching threshold.",
        checkpoint:
          "Record the measured logic switching voltage (expect ~2.5 V for 74HC at 5 V). Why does CMOS draw nearly zero static DC current when outputs are steady?"
      },
      {
        id: "s2",
        title: "Universal NAND Synthesis: 4-Gate XOR Circuit",
        instruction:
          "Wire the 4-NAND XOR circuit using a single 74HC00 package, driving an LED (via a 330 Ω series resistor) on the output. Test all four input states with jumper wires or switches.",
        checkpoint:
          "Verify your experimental truth table matches A ⊕ B. Explain one practical use of an XOR gate in electronics (e.g., half-adder sum bit or digital phase detector)."
      },
      {
        id: "s3",
        title: "Contact Bounce & NAND SR Latch Debouncer",
        instruction:
          "Observe a raw mechanical push-button switch (with 10 kΩ pull-up) on a single-shot oscilloscope trigger (2 ms/div) to capture real mechanical bounce! Then build a cross-coupled NAND SR latch with a SPDT switch to debounce it.",
        checkpoint:
          "Sketch the raw switch bounce trace (note duration in ms) alongside the clean single-edge latched output."
      },
      {
        id: "s4",
        title: "74HC74 D Flip-Flop Frequency Divider & 2-Bit Counter",
        instruction:
          "Power a 74HC74 (+5 V, Pin 14; GND, Pin 7; tie active-low PRĒ and CLR̄ pins to +5 V!). Wire FF1 with D1 = Q̄1, clock it with a 1 kHz 0–5 V square wave, and cascade Q̄1 into CLK2 of FF2 (D2 = Q̄2). Display CLK and Q1/Q2 on the oscilloscope, then slow the clock to 2 Hz to watch LEDs count in binary!",
        checkpoint:
          "Verify f(Q1) = f_clk / 2 and f(Q2) = f_clk / 4 on the scope. Measure the propagation delay t_pd between the rising clock edge and Q1 transition."
      }
    ]
  },

  {
    id: "capstone",
    number: "Capstone",
    shortTitle: "Final Design Project",
    title: "Capstone Instrumentation Design Project & Digital Filtering",
    week: 15,
    phase: 4,
    meyerChapter: "Meyer Ch. 12 + Open Design Capstone",
    duration: "Weeks 14 – 16",
    manualPdf: { href: "assignments/PHY245_final_project_survival_guide.pdf", size: "290 KB", status: "published" },
    summary:
      "Design, prototype, quantitatively characterize, and present an original analog or mixed-signal electronic instrument combining at least two circuit domains covered in PHY 245.",
    objectives: [
      "Formulate quantitative engineering specifications (gain, bandwidth, SNR, threshold accuracy, or timing precision).",
      "Combine sensing, analog conditioning (filters/amplifiers), and digital or computational post-processing.",
      "Capture oscilloscope waveforms, transfer curves, and Python/Colab digital filtering analysis in a crisp technical report.",
      "Deliver a live bench demonstration and 8-minute oral/poster presentation in Week 16."
    ],
    theoryHtml:
      "Real physics instrumentation cascades modular stages: <strong>Transducer / Sensor → Analog Front-End (Amplifier + Anti-Aliasing Filter) → Comparator / ADC / Digital Stage</strong>. Apply Nyquist sampling (<code>f<sub>s</sub> &gt; 2 f<sub>max</sub></code>), clean star grounding, and 0.1 µF per-IC power-rail decoupling to achieve lab-grade stability.",
    equipment: [
      { id: "e1", item: "Approved Project Proposal & Complete Bill of Materials (BOM) (Due Week 12)" },
      { id: "e2", item: "Dedicated Project Breadboard (or Perfboard) & Lab Bench Storage Bin" },
      { id: "e3", item: "Core Lab Kit (TL082, 2N3904, 1N4148, LM311, NE555, 74HCxx, Passive Assortment)" },
      { id: "e4", item: "Optional Specialty Sensors (Photodiode, Thermistor, Electret Mic, Piezo, Hall Sensor)" }
    ],
    prelab: [
      {
        id: "p1",
        question:
          "Draft a 1-page block diagram showing each circuit stage, power rail requirements, signal levels (Vpp / frequency) at each node, and how you will quantitatively test each block independently.",
        hint: "Modular debugging is the secret to finishing on time: always test your power supply, sensor stage, filter, and digital logic separately before connecting them!"
      },
      {
        id: "p2",
        question:
          "Simulate at least one critical analog sub-circuit in LTspice or Falstad and attach predicted Bode or transient plots to your proposal.",
        hint: "Simulation catches rail saturation and wrong cutoff frequencies in 2 minutes before you wire a single resistor."
      }
    ],
    steps: [
      {
        id: "s1",
        title: "Milestone 1 (Week 12): Proposal & Schematic Review",
        instruction:
          "Submit your block diagram, preliminary schematic, quantitative specs, and component list for instructor sign-off.",
        checkpoint:
          "List the single riskiest stage in your design and your backup plan if a component behaves non-ideally."
      },
      {
        id: "s2",
        title: "Milestone 2 (Week 14): Sub-Circuit Bench Verification",
        instruction:
          "Build and verify each functional block independently on your breadboard, recording real oscilloscope measurements in your lab notebook.",
        checkpoint:
          "Do measured stage gains, corner frequencies, or switching thresholds match your design specs within 10%?"
      },
      {
        id: "s3",
        title: "Milestone 3 (Week 15): Full Integration & Python Data Analysis",
        instruction:
          "Integrate all stages, verify clean power-rail decoupling, and export oscilloscope CSV captures into Colab to compare analog output with optional digital filtering / FFT spectrum.",
        checkpoint:
          "Record at least two clean labeled plots comparing theoretical expectations to experimental performance (reference G. Whitesides' writing guide)."
      },
      {
        id: "s4",
        title: "Milestone 4 (Week 16): Live Hardware Demo & Presentation",
        instruction:
          "Demonstrate your working circuit live on the lab bench and present your design methodology, data, and lessons learned.",
        checkpoint:
          "Be prepared to explain any signal node on your schematic when probed live during Q&A!"
      }
    ]
  }
];
