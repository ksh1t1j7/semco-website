[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Why Process Vent Scrubbers Fail: HCl, Chlorine and SO2 Fixes

15 December 202610 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Most vent scrubbers that release acidic fumes are badly run, not undersized. Common causes are spent caustic, a tripped or throttled pump, blocked distributors or fouled packing, gas peaks during charging or quench that exceed design, and sub-micron acid mist a packed tower cannot catch. Fix them by monitoring liquor strength and flow, interlocking dosing with scrubber health, designing for the peak and adding mist removal.

SEMCO designs and builds this

[Wet Scrubber manufacturer in Pune, India](https://semcogroups.com/process/equipment/wet-scrubber)

Specifications, sizes we build, and a budget quote for your duty.

[View Wet Scrubber](https://semcogroups.com/process/equipment/wet-scrubber)

In this article

01. [What does a vent scrubber actually need to do?](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting#what-does-a-vent-scrubber-actually-need-to-do)
02. [Troubleshooting table: symptom, cause, fix](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting#troubleshooting-table-symptom-cause-fix)
03. [Why does spent caustic cause so many failures?](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting#why-does-spent-caustic-cause-so-many-failures)
04. [Is the tower sized for the peak or the average?](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting#is-the-tower-sized-for-the-peak-or-the-average)
05. [Why does a white plume persist even with good liquor?](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting#why-does-a-white-plume-persist-even-with-good-liquor)
06. [Interlocks: make dosing depend on the scrubber](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting#interlocks-make-dosing-depend-on-the-scrubber)
07. [Materials: what survives in scrubber service?](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting#materials-what-survives-in-scrubber-service)
08. [A weekly scrubber health routine](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting#a-weekly-scrubber-health-routine)
09. [Bottom line](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting#bottom-line)
10. [Frequently asked questions](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting#faq)

> **In one minute**
>
> - In October 2026, the Maharashtra Pollution Control Board issued closure notices to chemical units in Morivali MIDC, Ambernath, after inspections found **gas scrubbing systems not being run properly**, releasing acidic fumes.
> - Most scrubber failures are **operating failures**, not design failures: spent caustic, tripped pumps, blocked distributors, fouled packing.
> - The rest are **design gaps**: the tower was sized for average flow, not the charging or quench peak; or the gas carries **fine acid mist** that a packed tower cannot catch.
> - The fix is part hardware and part discipline: **measure scrubber health, interlock dosing with it, and log it**.

Every plant that chlorinates, sulphonates, uses chlorosulphonic acid, thionyl chloride or phosphorus chlorides, or handles hydrochloric and nitric acid, has at least one vent scrubber. When it works, nobody notices. When it does not, the neighbourhood notices first.

As reported by [Newsband](https://newsband.in/article_detail/mpcb-issues-closure-notices-to-chemical-units) on 20 October 2026, MPCB issued closure notices to two chemical companies in Morivali MIDC after complaints of gas pollution, with inspections finding that some factories were not operating their gas-scrubbing systems properly. A local social worker quoted in the report said notices had earlier gone to many more units in the area. In the same month, [MPCB ordered closure of 17 factories in Nashik's Ambad MIDC](https://www.freepressjournal.in/pune/nashik-mpcb-shuts-17-factories-in-ambad-midc-over-effluent-discharge) where treatment systems were found shut or not working.

The message for plant heads is clear: **pollution control equipment is judged by whether it is working at the moment of inspection or complaint, not by whether it was installed.** This guide is a practical troubleshooting walkthrough for the most common scrubber in a chemical plant: the packed tower on a reactor vent.

## What does a vent scrubber actually need to do?

**It must absorb the worst gas flow the process can produce, at any moment, with liquid that still has capacity to absorb.** That sounds obvious, but most failures break one of those three conditions: worst flow, any moment, or remaining capacity.

Typical gases and the liquid that suits them:

| Gas | Source examples | Scrubbing liquid | Notes |
| --- | --- | --- | --- |
| **HCl** | Chlorination, chlorosulphonation, acid chloride reactions, HCl storage | Water first, then dilute caustic | Very soluble in water; a falling film absorber can make saleable HCl |
| **Chlorine** | Chlorination reactors, chlorine unloading, tonner rooms | Dilute caustic soda | Makes sodium hypochlorite; needs cooling and excess caustic |
| **SO2** | Sulphonation off-gas, sulphur burning, thionyl chloride reactions | Dilute caustic soda | Makes sulphite and bisulphite |
| **SO3 / sulphuric acid mist** | SO3 sulphonation, oleum handling | Mist eliminator or electrostatic precipitator, then caustic scrubber | Sub-micron mist passes through packed towers |
| **NOx** | Nitration, nitric acid handling | Staged absorption, often with oxidising or reducing scrubbing | Needs specialist design |
| **Ammonia** | Amination, ammonia storage | Water or dilute acid | Ammonia plus HCl in the same vent makes a dense white ammonium chloride plume |

## Troubleshooting table: symptom, cause, fix

| Symptom | Likely cause | How to check | Fix |
| --- | --- | --- | --- |
| Fumes at stack, pump running | Scrubbing liquid spent or too weak | Test caustic strength or pH of circulating liquid | Replace or top up liquor; set a minimum strength and alarm; automatic make-up |
| Fumes at stack, liquor fresh | Liquid not wetting the packing: distributor blocked, spray nozzles choked, pump throttled | Check circulation flow and pressure; inspect distributor | Clean distributor, add strainer upstream; flow transmitter with low-flow alarm |
| Fumes at reactor manhole or charging hole, not at stack | Blower undersized, ducts leaking or choked, damper closed | Measure suction at reactor vent | Size blower for peak; maintain suction at the source; keep manholes closed during reaction |
| Fumes only during charging, dosing or quench | Gas peak exceeds tower design | Compare peak gas release (from dosing rate) with design | Slow the dosing step, add a buffer tank, or resize the scrubber for the peak |
| White plume that does not clear | Sub-micron acid mist (SO3, HCl with moisture, NH4Cl) | Plume persists even with good liquor | Add a mist eliminator, candle filter or ESP; separate ammonia and HCl vents |
| Pressure drop rising over weeks | Packing fouled by salts or solids | Trend pressure drop | Wash packing; control liquor strength to avoid salt crystallisation; purge more often |
| Chlorine smell from a "working" caustic scrubber | Caustic exhausted; hypochlorite decomposing | Check free caustic, ORP and temperature | Keep free caustic above a set minimum; cool the loop; replace liquor earlier |
| Scrubber liquor very hot | Heat of absorption, no cooler | Measure liquor temperature | Add a cooler in the circulation loop; increase liquid inventory |
| Packing damaged or collapsed | Hot gas, thermal shock, wrong packing material | Internal inspection | Choose packing and shell material for the real temperature; quench hot gas first |

## Why does spent caustic cause so many failures?

**Because nothing looks wrong until it is too late.** A caustic scrubber keeps running at the same flow and pressure drop whether the liquid has 10% free caustic or none. The only sign is the smell at the stack.

Chlorine scrubbing is the clearest example. Chlorine reacts with caustic to make hypochlorite:

Cl2+2NaOH→NaOCl+NaCl+H2O

By mass, that is:

2×4071≈1.13kg NaOH per kg Cl2

For SO2 absorbed to sulphite:

SO2+2NaOH→Na2SO3+H2O2×4064≈1.25kg NaOH per kg SO2

A worked example for a hypothetical chlorination batch that may vent up to **20 kg of chlorine** in an upset:

- NaOH needed by stoichiometry: 20×1.13≈23 kg.
- With a safety factor of 2 for CO2 pick-up, uneven mixing and keeping free caustic: about **45–50 kg NaOH**.
- At 10% w/w caustic, that is roughly **450–500 kg of solution** that must be in the sump and **still fresh** when the upset happens.

> **Rule of thumb:** size the caustic inventory for the largest credible release, not the normal vent, and replace it on measured strength, not on a calendar.

What happens when caustic runs low in a chlorine scrubber is worse than "nothing". As free caustic is used up, pH falls, hypochlorite becomes unstable and chlorine can be released back out of the liquid. The liquor also heats up, which speeds decomposition. Keep the loop cool and keep free caustic well above zero.

**What to install:**

- An online **pH or conductivity** measurement on the circulating liquid, with alarms. For chlorine service, **ORP** is also useful.
- A **temperature** measurement and a cooler on the circulation loop for continuous chlorine duty.
- **Automatic caustic make-up** from a day tank, through a [dosing system](https://semcogroups.com/process/equipment/dosing-system), controlled on pH or conductivity.
- A **liquor change log**: date, strength before and after, volume.

Wet scrubber for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Why%20Process%20Vent%20Scrubbers%20Fail%3A%20HCl%2C%20Chlorine%20and%20SO2%20Fixes) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Why%20Process%20Vent%20Scrubbers%20Fail%3A%20HCl%2C%20Chlorine%20and%20SO2%20Fixes.)

## Is the tower sized for the peak or the average?

**It must be sized for the peak.** Reactor vents are not steady. The gas flow during charging a reactive solid, dosing chlorosulphonic acid, adding thionyl chloride, or quenching a sulphonation mass can be many times the average over the batch.

Start from the dosing rate. For example, if a reaction releases one mole of HCl per mole of reagent, and the reagent is dosed at a rate that releases up to **100 kg/h of HCl** at peak, then:

- HCl volume at about 30 °C: 100/36.5≈2.7 kmol/h, or roughly **70 m³/h** of HCl gas, plus nitrogen, air and solvent vapour sweeping the vent.
- If that HCl is absorbed in water to make about 30% acid, the water needed is about 100×70/30≈233 kg/h.
- Absorption of HCl in water releases a lot of heat. An adiabatic packed tower can run hot and lose efficiency; a **falling film absorber** with cooling removes the heat and can produce a stronger, saleable acid.

Then check the tower against that peak flow:

- **Gas velocity** well below flooding at peak.
- **Liquid irrigation rate** high enough to wet all of the packing at every point in the cycle. Too little liquid gives dry patches where gas slips through.
- **Packing height** enough for the removal needed at peak inlet concentration.
- **Liquid distribution** that is even across the tower cross-section. See [fixing channeling and mal-distribution in packed columns](https://semcogroups.com/blog/fixing-channeling-mal-distribution-packed-columns): the same rules apply to absorbers.

If the existing scrubber cannot meet the peak, there are three options, in order of cost: **slow the dosing**, **spread the release** (for example, a vent buffer or staged dosing), or **upgrade the scrubber**.

## Why does a white plume persist even with good liquor?

**Because it is a fine mist, not a gas.** SO3 from sulphonation and oleum handling meets moisture and forms sulphuric acid droplets smaller than a micron. HCl and ammonia from different vents meeting in a common header form ammonium chloride fume. Packed towers are designed to absorb gases; very fine droplets follow the gas through the packing.

Fixes:

- For SO3 and sulphuric acid mist: a **candle-type fibre mist eliminator** or an **electrostatic precipitator** before the caustic scrubber. Our [sulphonation plant guide](https://semcogroups.com/blog/sulphonation-plant-design-reactor-choice-safety) covers this in the SO3 route.
- **Do not combine** ammonia vents with HCl or chlorine vents in one header.
- **Dry the gas path** where SO3 is present, so mist does not form before the collector.

## Interlocks: make dosing depend on the scrubber

**If the scrubber is not healthy, the reactor should not be dosing.** That one principle prevents most scrubber-related releases. Typical permissives before chlorine, chlorosulphonic acid, thionyl chloride or oleum dosing starts, and trips if they are lost during dosing:

- Scrubber circulation pump running **and** flow above minimum (a flow transmitter, not just the motor status)
- Blower running **and** suction at the reactor vent within range
- Scrubbing liquid strength or pH above minimum
- Liquor temperature below maximum
- Sump level within range
- Pressure drop across packing within range (alarm on high and on very low, which can mean bypassing)

These signals belong in the reactor control logic. See [interlocks and safety systems for exothermic reactors](https://semcogroups.com/blog/interlocks-safety-systems-exothermic-chemical-reactors) and our [instrumentation and control panels](https://semcogroups.com/process/equipment/instruments-control-panel).

## Materials: what survives in scrubber service?

| Part | Common choices | Notes |
| --- | --- | --- |
| Tower shell | FRP, PP, PVDF-lined, rubber-lined MS | Check maximum temperature of the material; quench hot gas first |
| Packing | PP, PVDF, ceramic | PP is common for cool service; ceramic or PVDF for hotter or more aggressive conditions |
| HCl falling film absorber | Graphite, PTFE-lined | Handles heat of absorption with cooling water |
| Pumps | Polymer-lined or alloy centrifugal, magnetic drive | Seal-less pumps avoid leaks of acid or hypochlorite |
| Ducts | FRP, PP, PVDF | Slope to drain; no low points that collect acid |

Stainless steels are attacked by wet chlorine, hypochlorite and hydrochloric acid, so they are rarely the right choice for wet scrubber parts in these services.

## A weekly scrubber health routine

A short routine, signed by shift in-charge, catches most problems before a complaint does:

1. **Every batch:** confirm permissives are healthy before dosing; record liquor strength or pH, flow and temperature.
2. **Daily:** check pressure drop trend, sump level, make-up tank level, and the stack for visible plume.
3. **Weekly:** inspect distributor and nozzles through the sight glass or inspection port; clean strainers; check duct suction at each reactor.
4. **Monthly:** calibrate pH, conductivity and flow instruments; review liquor change frequency against production.
5. **Yearly or at shutdown:** open the tower, inspect and wash packing, check the shell and lining.

Keep these records. They show the board and your own management that the system is run, not just installed.

## Bottom line

A scrubber that releases fumes is usually telling you one of four things: the liquid is spent, the liquid is not reaching the packing, the gas peak is bigger than the design, or the pollutant is a mist that needs a different device. Measure scrubber health continuously, tie reactant dosing to it, design for the peak, and add mist removal where SO3 or ammonium chloride is involved.

SEMCO designs absorbers, scrubbers and fume handling as part of its [chlorination](https://semcogroups.com/process/technology/chlorination), [sulphonation](https://semcogroups.com/process/technology/sulphonation) and [quaternization](https://semcogroups.com/process/technology/quaternization) plants. Send us your vent gas composition, peak flow and current scrubber details, and our process team will review where the gap is.

## Frequently asked questions

Why does a scrubber still release fumes when it is running?

A running pump and blower do not mean the scrubber is absorbing. The scrubbing liquid may be spent, the liquid may be bypassing the packing because a distributor is blocked, or the gas flow may be higher than the tower was designed for during a charging or quench step. Fine acid mist from SO3 or HCl reacting with moisture also passes through packed towers.

What liquid is used to scrub HCl, chlorine and SO2?

HCl is very soluble in water, so it is absorbed in water, often producing a saleable hydrochloric acid, with a small caustic stage after it. Chlorine and SO2 need an alkaline liquid, usually dilute caustic soda, because they are much less soluble in plain water. Many plants use water first and caustic second.

How much caustic does a chlorine or SO2 scrubber use?

By stoichiometry, absorbing chlorine into caustic soda uses about 1.13 kg of NaOH per kg of chlorine. Absorbing SO2 to sodium sulphite uses about 1.25 kg of NaOH per kg of SO2. Real consumption is higher because caustic also absorbs CO2 from air, and a margin of free caustic must always remain.

How can a plant prove its scrubber is working?

Keep records of scrubbing liquid strength or pH, circulation flow, pressure drop across the packing and blower status for every batch. Interlock reactant dosing so it cannot start or continue unless the scrubber is healthy, and test outlet gas periodically. These records are also what pollution control boards look for during inspections.

Who makes scrubbers for chlorination and sulphonation plants in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd) designs absorbers, off-gas scrubbers and fume handling systems as part of its chlorination, sulphonation and quaternization plants, built at its factories in Talawade (Pune), Indapur and Solapur.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:ScrubberGas ScrubbingHCl AbsorberChlorine ScrubberSO2Acid MistAir Pollution ControlMPCB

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

[Wet ScrubberView specifications and request a quote](https://semcogroups.com/process/equipment/wet-scrubber)

## Related Engineering Articles

- [Chlorination Plant Design: Reactor, HCl Handling and Safety](https://semcogroups.com/blog/chlorination-plant-design-reactor-hcl-safety)
- [Why Is My Heat Exchanger Not Cooling? Causes, Tests and Fixes](https://semcogroups.com/blog/diagnosing-poor-heat-transfer-shell-tube-exchangers)
- [Reflux Condenser Sizing and Layout for Reactors and Columns](https://semcogroups.com/blog/reflux-condenser-sizing-layout-reactors-columns)
- [Air-Cooled Condensers (ACC) vs. Water-Cooled Shell & Tube Condensers: Comprehensive Engineering & Lifecycle Buyer Guide](https://semcogroups.com/blog/air-cooled-condenser-vs-water-cooled-shell-tube)

[Original page](https://semcogroups.com/blog/process-vent-scrubber-hcl-chlorine-so2-troubleshooting)
