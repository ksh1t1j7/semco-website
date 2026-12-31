[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Dry Screw Vacuum Pumps for Solvent Recovery: Sizing and Protection

8 December 202610 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Size a dry screw vacuum pump for solvent recovery at its hardest duty point, which is usually the end of drying or distillation, when pressure is lowest and the air leak dominates the volumetric load. Then protect it: keep liquid and powder out with a catchpot and filter, run the pump hot enough that vapour cannot condense inside, purge seals with nitrogen, check discharge temperature against solvent ignition temperatures, and flush before every shutdown.

SEMCO designs and builds this

[Vacuum Pumps and Systems manufacturer in Pune, India](https://semcogroups.com/vacuum)

Specifications, sizes we build, and a budget quote for your duty.

[View Vacuum Pumps and Systems](https://semcogroups.com/vacuum)

Vacuum pump and vacuum skid questionnaire

16 questions, Excel. The data we need to size the equipment and prepare an offer.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/vacuum-pump).

Download Excel

## Vacuum pump and vacuum skid questionnaire

Excel file

Name

Email

Phone or WhatsApp

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

In this article

01. [Where do dry screw pumps fit in solvent recovery?](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#where-do-dry-screw-pumps-fit-in-solvent-recovery)
02. [Step 1: List every duty point](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#step-1-list-every-duty-point)
03. [Step 2: Calculate the gas load at each point](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#step-2-calculate-the-gas-load-at-each-point)
04. [Step 3: Worked example (hypothetical RVPD drying methanol)](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#step-3-worked-example-hypothetical-rvpd-drying-methanol)
05. [Step 4: Check pump-down and power](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#step-4-check-pump-down-and-power)
06. [How do you keep vapour from condensing inside the pump?](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#how-do-you-keep-vapour-from-condensing-inside-the-pump)
07. [Protection checklist](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#protection-checklist)
08. [Flammable solvents: discharge temperature and hazardous zones](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#flammable-solvents-discharge-temperature-and-hazardous-zones)
09. [Troubleshooting: symptom, cause, fix](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#troubleshooting-symptom-cause-fix)
10. [Bottom line](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#bottom-line)
11. [Frequently asked questions](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing#faq)

> **Key takeaways**
>
> - **Size for the hardest duty point**, not the average. In drying and batch distillation this is usually the end of the batch, at the lowest pressure.
> - The **air leak** decides pump size at low pressure; the **vapour slip** decides it at high vapour load. Work out both.
> - Run the pump **hot enough that vapour stays vapour** inside it, then condense the solvent at the discharge.
> - **Flush with nitrogen before every stop.** It is the cheapest protection a dry pump can have.

Dry screw pumps have replaced many liquid ring pumps on solvent recovery duty in Indian pharma, agrochemical and specialty chemical plants. The reasons are clear: no seal water to treat, no solvent lost into a water ring, deeper vacuum and solvent recovered clean at the pump discharge.

But a dry pump is less forgiving than a liquid ring pump. Its rotors run at clearances of a fraction of a millimetre, at high temperature, with no liquid to wash them. Sized wrongly, it cannot hold the vacuum at the end of the batch. Protected badly, it seizes on a Monday morning. This guide covers both: a step-by-step sizing method with a worked example, then a protection checklist and a troubleshooting table.

If you are still choosing between pump types, read our [dry screw vs liquid ring comparison](https://semcogroups.com/blog/dry-screw-vs-liquid-ring-vacuum-pump-comparison) first.

## Where do dry screw pumps fit in solvent recovery?

They suit any duty where solvent vapour reaches the pump and you want it back, not in an effluent stream.

| Duty | Typical pressure | Why a dry screw pump helps |
| --- | --- | --- |
| Reactor solvent stripping and distillation | 20–200 mbar | Solvent recovered at discharge; no contaminated seal water |
| [Rotary vacuum paddle dryer (RVPD)](https://semcogroups.com/process/equipment/rvpd) and [ANFD](https://semcogroups.com/process/equipment/anfd) drying | 10–100 mbar | Handles changing vapour load from wet start to dry finish |
| [Agitated thin film evaporator (ATFE)](https://semcogroups.com/process/equipment/atfe) solvent stripping | 5–50 mbar | Deep vacuum lowers temperature for heat-sensitive products |
| Mother liquor solvent recovery columns | 50–300 mbar | Steady vacuum, low running cost |
| [High vacuum distillation](https://semcogroups.com/process/equipment/high-vacuum-distillation) (with booster) | 0.5–5 mbar | Dry backing pump keeps the system oil-free |

## Step 1: List every duty point

A batch never runs at one condition. Write down at least three points.

| Duty point | What happens | What dominates the load |
| --- | --- | --- |
| **A. Pump-down** | Vessel taken from atmosphere to working pressure | Vessel volume and required time |
| **B. Peak vapour** | Solvent boils off fastest (start of drying, start of distillation) | Vapour slip past the condenser |
| **C. End of batch** | Final drying or stripping at the lowest pressure | Air leak, now a large volume at low pressure |

The pump must meet the highest volumetric flow (m³/h at suction conditions) among these, not the highest mass flow.

## Step 2: Calculate the gas load at each point

At each duty point, add:

- **Air leak** _m__a_ _i_ _r_ (kg/h): from a rate-of-rise test on an existing system, or the specified tightness of a new one, with margin for ageing seals.
- **Nitrogen** entering the process: blanketing, purges into the dryer, filter blow-back. (Seal purge nitrogen injected into the pump itself is usually added after the suction and does not take up suction capacity, but confirm with the pump maker.)
- **Vapour slip**: solvent leaving the inlet condenser saturated at its outlet temperature.

The volumetric flow at the pump inlet is:

_S_ =_n__t_ _o_ _t_ _a_ _l_ _R_ _T__p_

where _n__t_ _o_ _t_ _a_ _l_ is the total molar flow (air + nitrogen + vapour), _T_ the gas temperature at the inlet and _p_ the absolute suction pressure. The key point is that **the same kilogram of air takes ten times the volume at 10 mbar that it takes at 100 mbar**.

## Step 3: Worked example (hypothetical RVPD drying methanol)

A rotary vacuum paddle dryer dries a methanol-wet cake. An inlet condenser on chilled water has its outlet at **10 °C**. The air leak into dryer, dust filter, condenser and piping is **1.5 kg/h** (0.052 kmol/h).

**Duty point B: peak drying at 100 mbar**

Methanol vapour pressure at 10 °C is about **74 mbar** (Antoine equation). So the gas leaving the condenser is mostly methanol:

- Air partial pressure: 100−74=26 mbar
- Methanol carried with the air: 0.052×74/26≈0.147 kmol/h ≈ **4.7 kg/h**
- Total flow: 0.052+0.147=0.199 kmol/h
- Volume at 100 mbar and 10 °C: 199×8.314×283/10,000≈ **47 m³/h**

Without the methanol slip, the air alone would need only about 12 m³/h. The condenser temperature has quadrupled the load.

**Duty point C: final drying at 10 mbar**

By now the cake is nearly dry, so vapour load is small; assume the air leak dominates.

- Volume of 0.052 kmol/h of air at 10 mbar and 20 °C: 52×8.314×293/1,000≈ **127 m³/h**

**Result:** point C needs almost three times the speed of point B, even though far less mass is moving. Choose a pump that gives **about 160–190 m³/h at 10 mbar** (30–50% margin), checked against the maker's speed curve at that pressure, not its nominal displacement.

> **Rule of thumb.** If the end-of-batch pressure is ten times lower than the peak-vapour pressure, the air leak will usually decide the pump size. Halving the leak can save a whole pump size. Fix the leaks before you buy.

**What about the methanol slip at point B?** This is where a dry pump earns its keep. The 4.7 kg/h of methanol passes through the pump and reaches the discharge at atmospheric pressure. A discharge condenser on cooling-tower water with its outlet at 35 °C (methanol vapour pressure about 280 mbar) leaves only about 0.052×280/733≈0.020 kmol/h, or **0.6 kg/h**, in the vent. Around **4 kg/h is recovered** without any brine. A small brine condenser or scrubber on the vent then catches most of the rest.

## Step 4: Check pump-down and power

Pump-down time from atmosphere for a vessel of volume _V_ and average speed _S_:

_t_ =_V__S_ln_p_ 0_p_ 1

For a 6 m³ dryer with 170 m³/h to 100 mbar: _t_ =0.035×ln(10.1)≈0.08 h, about **5 minutes**, which is no constraint here. Try your own figures with the free [vacuum pump-down time calculator](https://semcogroups.com/tools/vacuum-pump-down-time).

Ask the vendor for absorbed power at each duty point, not just motor rating. Running power matters more than motor size on a pump that runs 7,000 hours a year.

Vacuum pumps and systems for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Dry%20Screw%20Vacuum%20Pumps%20for%20Solvent%20Recovery%3A%20Sizing%20and%20Prot) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Dry%20Screw%20Vacuum%20Pumps%20for%20Solvent%20Recovery%3A%20Sizing%20and%20Protection.)

## How do you keep vapour from condensing inside the pump?

Keep the pump body **hotter than the dew point of the gas at the discharge pressure.**

Inside the pump, gas is compressed from suction pressure up to about 1 bar. Every vapour's partial pressure rises by the same ratio. If that partial pressure exceeds the vapour pressure at the pump's internal temperature, the vapour condenses on the rotors.

**Example.** Toluene at 9 mbar partial pressure in 50 mbar total gas is compressed about 20 times, to about 180 mbar at the discharge. Toluene's saturation temperature at 180 mbar is about **59 °C**. The pump's discharge section must stay well above that.

Water is the trap many plants fall into. Drying a water-wet cake at 50 mbar with 30 mbar of water vapour gives about 600 mbar of water at the discharge, which condenses below about **86 °C**. A pump that is overcooled, or started cold straight onto the process, will condense water inside and corrode or seize.

Ways to manage this:

- **Thermostatic cooling**: control the pump's jacket temperature with a thermostatic valve, so it runs hot, not cold.
- **Warm-up before process**: run the pump on nitrogen or isolated for 15–30 minutes (as the maker advises) before opening to wet vapour.
- **Inlet condenser**: take out the bulk of the vapour before the pump.
- **Gas ballast / nitrogen dilution**: lowers the vapour's partial pressure inside the pump, at the cost of some extra gas load.

> **Warning.** Do not run a dry screw pump on raw cooling-tower water with no temperature control "to keep it cool". A cold dry pump on wet duty is a seizure waiting to happen.

## Protection checklist

Run through this list for every dry screw pump on solvent duty.

**Keep liquid and solids out**

- Catchpot with level switch (alarm or trip) at the inlet
- Dust filter or cyclone on dryer and filter duty, with differential pressure indication
- Inlet line slopes back to the process or catchpot, never to the pump

**Temperature and condensation**

- Thermostatic cooling water control, with low-flow trip
- Discharge gas temperature measured and tripped on high
- Warm-up step in the start sequence

**Nitrogen**

- Shaft seal purge with flow indication and low-pressure trip
- Post-batch nitrogen flush in the shutdown sequence
- Nitrogen dilution if the gas can enter the flammable range inside the pump

**Flushing and deposits**

- Solvent flush connection and procedure if the duty carries salts, sublimates, monomers or sticky residues
- Planned inspection of the rotors at the first shutdown, to see whether deposits are forming

**Discharge**

- Discharge condenser and separator with a drain that cannot back up into the pump
- Non-return valve at the discharge to stop back-flow on stop
- Back-pressure kept low: discharge line sized generously and routed to vent, scrubber or brine condenser

**Corrosion**

- Wetted materials and coatings chosen for the acids or halogens present (for example, HCl from chlorination or acid chlorides)
- Gearbox oil checked for solvent dilution at each oil change

## Flammable solvents: discharge temperature and hazardous zones

The pump's internal surfaces and discharge gas must stay below the **auto-ignition temperature (AIT)** of every solvent that can reach it, with a margin. Hazardous-area equipment is marked with a temperature class that sets the maximum surface temperature.

| Temperature class | Max surface temperature | Example solvents it covers (approx. AIT) |
| --- | --- | --- |
| T1 | 450 °C | Toluene (~480 °C), acetone (~465 °C), methanol (~464 °C) |
| T2 | 300 °C | Ethyl acetate (~427 °C), IPA (~399 °C), THF (~321 °C) |
| T3 | 200 °C | n-Hexane (~225 °C) |
| T4 | 135 °C | Diethyl ether (~160 °C) |

A pump suitable for a toluene plant may not be acceptable for a plant that also handles hexane or ether. Check the AIT of every solvent on the site, take the lowest, and ask the vendor for the pump's maximum discharge temperature at your worst duty point and its certified temperature class for the whole package.

Other measures for flammable duty:

- Flame arresters at the inlet and/or discharge, where the risk assessment calls for them
- Nitrogen purge to keep the gas outside the flammable range during start-up and shutdown
- Earthing and bonding of the skid, condensers and piping
- Package certified for the zone, not just the motor

## Troubleshooting: symptom, cause, fix

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Vacuum fine at start, poor at end of drying | Air leak too large for the pump at low pressure | Rate-of-rise test; fix leaks; check pump speed at the final pressure |
| Vacuum poor during peak vapour | Condenser too warm or undersized; vapour slip overloads pump | Check coolant temperature and flow; colder coolant; larger condenser |
| Pump trips on high discharge temperature | Overload at high suction pressure; cooling failure; back-pressure | Check cooling water; discharge line restriction; add variable-speed control |
| Pump hard to turn or seized after stop | Condensate or deposits hardened inside | Nitrogen and solvent flush at shutdown; warm before restart; maker's procedure to free rotors |
| Solvent in gearbox oil | Seal purge too low; worn shaft seals | Restore purge flow; replace seals; change oil |
| Corrosion pitting on rotors | Water condensing inside with acid gases | Run hotter; better coating; remove acids upstream |
| Solvent smell at vent | No discharge condenser, or condenser outlet too warm | Add or enlarge discharge condenser; vent to brine condenser or scrubber |

## Bottom line

A dry screw pump will recover solvent cleanly and cut effluent for years, if it is sized for the hardest duty point and kept hot, dry inside and flushed. Do the gas-load calculation at the end of the batch as well as at the peak, fix your leaks, and build the warm-up and nitrogen flush into the control sequence from day one.

SEMCO builds dry screw pumps and [integrated vacuum packages](https://semcogroups.com/blog/integrated-vacuum-package-skid-reactors-distillation) for [solvent recovery plants](https://semcogroups.com/process/technology/solvent-recovery), dryers and reactors; see the range on our [vacuum systems page](https://semcogroups.com/vacuum). Send us your solvent list, pressures, batch cycle and utilities, and our engineers will size and protect a dry screw system for your duty.

## Frequently asked questions

How do I size a dry screw vacuum pump for solvent recovery?

List the duty points (pump-down, peak vapour, end of batch), and at each one add the air leak, any nitrogen entering the process and the solvent vapour that is not condensed before the pump. Convert each to m³/h at the pressure of that duty point and pick a pump whose speed curve covers the largest with 30–50% margin. The end-of-batch point at the lowest pressure is often the one that decides the size.

Can a dry screw pump handle solvent vapour without an inlet condenser?

Yes, within limits. A dry screw pump can pump solvent vapour and let you condense it at the discharge at atmospheric pressure, where cooling-tower water is enough. But a large vapour load makes the pump much bigger and hotter, so most plants use an inlet condenser for the bulk of the vapour and recover the remainder at the discharge.

Why do dry screw pumps seize after shutdown?

Usually because vapour condensed inside the pump as it cooled, or sticky residues, salts or polymer were left on the rotors. When the deposits harden, the small rotor clearances lock. A shutdown sequence that isolates the process, runs the pump on nitrogen for several minutes, and flushes with a compatible solvent where deposits form, prevents most seizures.

Are dry screw pumps safe for flammable solvents?

They can be, if the pump and package are certified for the hazardous zone, the gas discharge temperature is kept below the auto-ignition temperature of every solvent with a safety margin, and flame arresters, nitrogen purging and earthing are designed in. Check this for each solvent: hexane and diethyl ether ignite at much lower temperatures than methanol or toluene.

Who makes dry screw vacuum pumps in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), with factories in Talawade (Pune), Indapur and Solapur, makes SDSP dry screw vacuum pumps for chemical, pharmaceutical and food plants, including oil-free models for solvent recovery and ATEX versions, and combines them with twin lobe boosters in integrated packages.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Dry Screw Vacuum PumpSolvent RecoveryVacuum DryingATEXVacuum System DesignPharmaceutical Plants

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

[Solvent recovery plantsDistillation plants that return methanol, acetone, IPA, ethyl acetate and more to use.](https://semcogroups.com/process/technology/solvent-recovery)

## Free tools for this topic

[Vacuum pump-down time calculatorHow long a vacuum pump takes to evacuate a vessel, or the pump size you need for a target time.](https://semcogroups.com/tools/vacuum-pump-down-time) [Solvent recovery unit sizingMass balance, azeotrope check, reflux and stages, reboiler steam, condenser water, vent chiller and column size for recovering solvent from aqueous waste.](https://semcogroups.com/tools/solvent-recovery-calculator)

## Related Engineering Articles

- [Dry Screw Vacuum Pump vs. Liquid Ring Vacuum Pump Comparison Guide](https://semcogroups.com/blog/dry-screw-vs-liquid-ring-vacuum-pump-comparison)
- [Rotary Vane Vacuum Pumps: Selection, Oil Care and Process Limits](https://semcogroups.com/blog/rotary-vane-vacuum-pump-selection-oil-management)
- [Integrated Vacuum Packages for Reactors and Distillation: Buyer's Guide](https://semcogroups.com/blog/integrated-vacuum-package-skid-reactors-distillation)
- [Twin Lobe Roots Vacuum Booster: When and How to Add One](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add)
- [Recovering Valuable Solvents from Pharmaceutical Mother Liquors: A Comprehensive Engineering Guide](https://semcogroups.com/blog/recovering-solvents-pharmaceutical-mother-liquors)
- [Chemical Dosing System Design: Pump Sizing, Tanks and Control](https://semcogroups.com/blog/dosing-system-engineering-guide)
- [Sizing Liquid Ring Vacuum Pumps for Wet Process Gases](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases)

[Original page](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing)
