[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Chemical Dosing System Design: Pump Sizing, Tanks and Control

Updated 27 December 20265 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Size a dosing system from the chemical needed per hour, not from pipe size. Convert the dose to litres per hour of the solution you will pump, choose a pump that runs at 30–80% of its range at normal duty, and keep the suction flooded and short. Add a calibration tube, pulsation damper, relief valve and back-pressure valve on every pump.

SEMCO designs and builds this

[Chemical Dosing Systems manufacturer in Pune, India](https://semcogroups.com/process/equipment/dosing-system)

Specifications, sizes we build, and a budget quote for your duty.

[View Chemical Dosing Systems](https://semcogroups.com/process/equipment/dosing-system)

In this article

1. [How do you work out the pump size?](https://semcogroups.com/blog/dosing-system-engineering-guide#how-do-you-work-out-the-pump-size)
2. [Which type of pump?](https://semcogroups.com/blog/dosing-system-engineering-guide#which-type-of-pump)
3. [Why do dosing pumps fail on the suction side?](https://semcogroups.com/blog/dosing-system-engineering-guide#why-do-dosing-pumps-fail-on-the-suction-side)
4. [What should every dosing skid include?](https://semcogroups.com/blog/dosing-system-engineering-guide#what-should-every-dosing-skid-include)
5. [Which control method should you use?](https://semcogroups.com/blog/dosing-system-engineering-guide#which-control-method-should-you-use)
6. [Which materials suit which chemical?](https://semcogroups.com/blog/dosing-system-engineering-guide#which-materials-suit-which-chemical)
7. [Weekly and yearly checks](https://semcogroups.com/blog/dosing-system-engineering-guide#weekly-and-yearly-checks)
8. [Bottom line](https://semcogroups.com/blog/dosing-system-engineering-guide#bottom-line)
9. [Frequently asked questions](https://semcogroups.com/blog/dosing-system-engineering-guide#faq)

> **Quick answer.** Work out the chemical needed per hour, convert it to litres of the solution you will pump, and choose a metering pump that normally runs at 30–80% of its range. Then spend your care on the suction side, because that is where most dosing systems fail.

A dosing system adds a small, measured amount of chemical to a much larger flow. The amounts are small but the effect is not: an evaporator with no antiscalant for one shift can need a full day of cleaning.

## How do you work out the pump size?

### Example 1: antiscalant to an evaporator or RO feed

Feed 100 m³/h, dose 4 mg/L of product.

- Chemical needed: 100 × 4 = **400 g/h**
- Neat product at density 1.1: about **0.36 L/h**, which is too small to meter steadily
- Diluted to 10% by weight: 400 ÷ 0.10 = 4,000 g/h, or about **3.9 L/h**

Choose a pump of about 7–8 L/h, running at half its range. **Dilution is often the cheapest way to improve accuracy**, as long as the maker allows it and the solution is used within a few days.

### Example 2: caustic to neutralise an acidic stream

Feed 20 m³/h at pH 2, target pH 7, strong acid with no buffering.

- Acid to neutralise: 0.01 mol/L × 20,000 L/h = 200 mol/h
- Caustic soda: 200 × 40 = **8 kg/h** as NaOH
- As 48% lye (density about 1.51): 16.7 kg/h, or about **11 L/h**

Now the catch. If the feed drifts to pH 3, the need falls ten times, to about 1.1 L/h. **Each pH unit is a factor of ten**, so a pH system needs either a wide-range pump, two pumps, or an equalisation tank before it. Real effluents also contain weak acids that take more caustic than this sum shows, so always run a titration on a real sample.

## Which type of pump?

|  | Mechanical diaphragm | Hydraulic diaphragm | Plunger | Peristaltic |
| --- | --- | --- | --- | --- |
| Typical pressure | Up to about 10 bar | Up to 100 bar and above | Very high | Up to about 8 bar |
| Accuracy in steady use | ±2–3% | ±1% | ±0.5–1% | ±2–5%, drifts with hose wear |
| Leak risk | Low | Very low | Packing drips | Low until the hose splits |
| Handles gas or slurry | Poorly | Poorly | No | Well |
| Best for | Water treatment, pH | Hazardous or high-pressure duty | Boiler dosing | Hypochlorite, lime, polymer |

> **Rule of thumb.** Keep normal duty between 30% and 80% of the pump's maximum. Below about 10–15% of stroke length, accuracy falls quickly.

## Why do dosing pumps fail on the suction side?

A metering pump draws liquid in pulses. The peak flow in a single-head pump is about three times the average, so a suction pipe that looks generous on paper may starve the pump.

Five rules prevent most problems:

1. **Flooded suction.** Place the tank outlet above the pump.
2. **Short and wide.** Use one size larger than the pump connection, and keep it under about 2–3 m.
3. **Few joints.** Every joint is a possible air leak.
4. **Strainer you can clean** without draining the tank.
5. **Slope the line** back to the tank, so gas can escape.

For thick liquids, run the pump slowly. For liquids that crystallise, such as 48–50% caustic below about 12–15 °C, trace-heat the line or dose a weaker solution.

Chemical dosing systems for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Chemical%20Dosing%20System%20Design%3A%20Pump%20Sizing%2C%20Tanks%20and%20Contro) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Chemical%20Dosing%20System%20Design%3A%20Pump%20Sizing%2C%20Tanks%20and%20Control.)

## What should every dosing skid include?

| Part | Why it is there |
| --- | --- |
| Calibration tube | Measures the real flow in one minute |
| Relief valve, piped back to the tank | A blocked line will otherwise burst something |
| Back-pressure valve | Gives a steady pressure and stops siphoning |
| Pulsation damper | Smooths the flow |
| Non-return valve at the injection point | Keeps process liquid out of the chemical line |
| Injection quill | Puts the chemical in the middle of the pipe, away from the wall |
| Low-level trip | Stops the pump running dry |
| Bund or drip tray | Holds the full tank volume |

The injection point matters too. Allow about 10 pipe diameters, or a static mixer, before any instrument that measures the result.

## Which control method should you use?

- **Fixed rate:** steady flow and steady quality. Simple and reliable.
- **Flow-paced:** the pump follows a flow meter. Right for antiscalant, antifoam and most water chemicals.
- **Feedback:** the pump follows an analyser, such as pH or ORP. Needed for neutralisation. Slow mixing makes it hunt, so give it volume and good stirring.
- **Flow-paced with trim:** follows the flow, corrected by the analyser. The best choice for important duties.

## Which materials suit which chemical?

| Chemical | Usually suitable | Avoid |
| --- | --- | --- |
| Sulphuric acid, 98% | PTFE, PVDF, SS 316L at ambient | PVC at high strength |
| Hydrochloric acid | PP, PVC, PVDF, PTFE | All stainless steel |
| Caustic soda, 48% | PP, SS 304/316L | Aluminium, zinc, glass |
| Sodium hypochlorite | PVC, PVDF, PTFE | Stainless steel, copper |
| Antiscalant, antifoam | PP, PVC, SS 316L | Check the product sheet |

Seals need the same check. EPDM suits caustic, and FKM suits most acids; swapping them is a common cause of leaks.

## Weekly and yearly checks

- Weekly: calibration tube reading compared with set point
- Weekly: strainer, leaks, tank level against expected use
- Monthly: relief valve and low-level trip tested
- Yearly: diaphragm, valves and seats replaced
- Always: eyewash and shower within reach, and labels on every line

The simplest fault-finder is the tank level. If the plant used 80 litres and the sum says 120, the pump is under-dosing.

## Bottom line

Size from the chemical, dilute when the rate is tiny, keep the suction flooded and check the rate every week. See our [dosing system page](https://semcogroups.com/process/equipment/dosing-system), or read how dosing helps in [managing acidic RO reject](https://semcogroups.com/blog/managing-highly-acidic-ro-reject-evaporators). Send us the flow, the analysis and the target, and we will size the skid.

## Frequently asked questions

How do I calculate dosing pump capacity?

For a dose in mg/L, multiply the water flow in m³/h by the dose to get grams per hour. Divide by the strength and density of the solution to get litres per hour. Then choose a pump whose maximum is about 1.5 to 2 times the normal rate.

Which dosing pump is best for sodium hypochlorite?

A diaphragm pump with an automatic degassing head, or a peristaltic pump. Hypochlorite gives off gas in the suction line, and a standard pump head can lose its prime. Keep the suction flooded and the tank cool and shaded.

Why does my dosing pump lose its prime?

Usually air leaking into a suction joint, gas from the chemical, a blocked foot valve or strainer, or a suction lift that is too high. Flooded suction with short, wide pipe and few joints cures most cases.

Do I need a pulsation damper?

Use one on most diaphragm and plunger pumps, unless the line is very short. It protects the pipe, steadies the flow and helps flow meters read correctly. Fit it close to the pump discharge.

Who makes chemical dosing skids in Pune?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, supplies dosing systems with tanks, metering pumps, piping and controls, alone or as part of evaporation, ZLD and reaction plants.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Dosing SystemMetering PumppH ControlAntiscalantDiaphragm Pump

## Need this engineered for your plant?

SEMCO's process engineers design, fabricate and commission evaporators, dryers, reactors, distillation columns, vacuum systems and turnkey ZLD plants. Share your process data and get a technical proposal.

[Request a Quote](https://semcogroups.com/contact) [Call +91 96840 11611](tel:+919684011611) [Free Engineering Tools](https://semcogroups.com/tools)

SEMCORP Process Notes

New engineering guides, free tools and plant lessons on evaporators, ZLD, reactors and process equipment. Every two weeks, no spam.

Work email

Website

Subscribe [Or subscribe on LinkedIn](https://www.linkedin.com/newsletters/7528133810698424320/)

Follow SEMCO

Short engineering posts, plant photos and new free tools, every weekday.

[Follow SEMCO on LinkedIn](https://www.linkedin.com/company/semco-groups "Follow SEMCO on LinkedIn")[Follow SEMCO on X](https://x.com/SEMCO_GROUPS_25 "Follow SEMCO on X")[Follow SEMCO on Instagram](https://www.instagram.com/semcorp_process_2025/ "Follow SEMCO on Instagram")[Follow SEMCO on Facebook](https://www.facebook.com/profile.php?id=61592883711452 "Follow SEMCO on Facebook")[Follow SEMCO on YouTube](https://www.youtube.com/@SEMCORP-o3b "Follow SEMCO on YouTube")

## Related SEMCO Equipment & Solutions

[Chemical Dosing SystemsView specifications and request a quote](https://semcogroups.com/process/equipment/dosing-system)

## Related Engineering Articles

- [Integrated Vacuum Packages for Reactors and Distillation: Buyer's Guide](https://semcogroups.com/blog/integrated-vacuum-package-skid-reactors-distillation)
- [Dry Screw Vacuum Pumps for Solvent Recovery: Sizing and Protection](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing)
- [Optimization of Multi-Effect Evaporators in Zero Liquid Discharge Plants](https://semcogroups.com/blog/optimization-of-multi-effect-evaporators-in-zero-liquid-discharge-plants)
- [Insulation Strategies to Minimize Heat Loss in Industrial Storage Tanks](https://semcogroups.com/blog/insulation-strategies-industrial-storage-tanks)

[Original page](https://semcogroups.com/blog/dosing-system-engineering-guide)
