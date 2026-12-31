[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Power Cuts at Process Plants: Safe Shutdown and Restart Guide

24 November 202610 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

When power fails, the damage comes from what keeps going after the motors stop: steam still heats, exotherms still release heat, and hot slurries settle and set. Make every valve fail to a safe position, keep cooling water, the PLC and a few critical motors on backup power, and use a written restart sequence. That protects reactors, evaporators, ATFDs and crystallizers through unscheduled outages.

SEMCO designs and builds this

[Chemical Reactors & Vessels manufacturer in Pune, India](https://semcogroups.com/process/equipment/chemical-reactor)

Specifications, sizes we build, and a budget quote for your duty.

[View Chemical Reactors & Vessels](https://semcogroups.com/process/equipment/chemical-reactor)

Agitated reactor questionnaire

17 questions, Excel. The data we need to size the equipment and prepare an offer.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/reactor).

Download Excel

## Agitated reactor questionnaire

Excel file

Name

Email

Phone or WhatsApp

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

In this article

1. [What happens in the first minutes of a power cut?](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors#what-happens-in-the-first-minutes-of-a-power-cut)
2. [Equipment by equipment: risks and safe actions](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors#equipment-by-equipment-risks-and-safe-actions)
3. [Which loads need backup power?](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors#which-loads-need-backup-power)
4. [Fail-safe positions: a design checklist](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors#fail-safe-positions-a-design-checklist)
5. [How to restart safely after an outage](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors#how-to-restart-safely-after-an-outage)
6. [Rising fuel costs: what can you do with steam and power?](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors#rising-fuel-costs-what-can-you-do-with-steam-and-power)
7. [Bottom line](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors#bottom-line)
8. [Frequently asked questions](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors#faq)

> **Quick answer.** In a process plant, a power cut does most of its damage after the motors stop: steam still heats the evaporator, an exothermic batch still releases heat, and hot slurries settle and set. Make every valve fail to a safe position, keep the PLC, cooling water and a short list of critical motors on backup power, and restart from a written sequence. Do not try to keep the whole plant running on a DG set.

In October 2026, India's coal supply came under severe pressure. Coal stocks at nearly half of coal-fired power stations had fallen below a quarter of the required level by 10 October, and the grid was short by nearly 4 GW a day on average in the first ten days of the month, according to [Business Today](https://www.businesstoday.in/industry/story/coal-crisis-deepens-factories-face-12-hour-power-cuts-electricity-costs-surge-561340-2026-10-13) and [Engineering News](https://www.engineeringnews.co.za/article/blackouts-hit-indian-factories-as-coal-crunch-feeds-into-economy-2026-10-12), both citing government data. Small steel mills in Chhattisgarh reported 10–12 hour daily cuts, and units in Punjab reported unscheduled 3–4 hour outages.

Captive power users were also squeezed. Coal India's spot auction premiums averaged 94% over the base price in September, up from 59% in August, with Northern and South Eastern Coalfields charging more than 200%. Coal stocks at thermal plants had already fallen to about 55% of the normative level in mid-August, against 88% a year earlier, [S&P Global reported](https://www.spglobal.com/energy/en/news-research/latest-news/coal/082026-indias-power-plants-face-sharply-depleting-coal-cover-despite-policy-push).

For chemical, pharma and ZLD plants, the lesson is the same whatever the cause of the outage. **Unscheduled cuts are a process safety and equipment problem, not only a production loss.** An industry representative quoted in those reports said sudden stops and restarts raise the risk of accidents. This guide covers what happens to each type of equipment, which loads need backup power, and how to restart safely.

## What happens in the first minutes of a power cut?

When the grid drops, motors stop at once. Several things do not stop:

- **Steam keeps flowing** unless the control valve closes. Boilers on captive power may also trip, but steam already in the header keeps heating for a while.
- **Exothermic reactions keep releasing heat.** Cooling may stop; the reaction does not.
- **Hot liquor and slurries stay hot.** Salts and solids begin to settle, and anything near its saturation point starts to crystallise as it cools.
- **Vacuum collapses** when the vacuum pump and its cooling water or seal water stop.
- **Instrument air pressure falls** as the compressor stops, and valves move to their fail position.

So the plant's behaviour in the first minutes is set by two things you decide at the design stage: **where each valve goes on failure** and **which loads have backup power**.

## Equipment by equipment: risks and safe actions

### Exothermic batch reactors

| Risk | Why | Safe action |
| --- | --- | --- |
| Temperature rise | Agitator and cooling stop; reaction continues | Stop dosing at once (feed valve fail-closed, dosing pump interlocked to agitator) |
| Layers of unreacted material | Without mixing, dosed reagent settles or floats | Do not restart the agitator blindly; follow a reviewed restart procedure |
| Pressure rise at reflux | Condenser loses cooling water | Keep cooling water on backup power or a gravity tank; relief path to a catch tank or scrubber |

The agitator is part of the cooling system: without it, jacket heat transfer falls sharply. On reactors with a significant exotherm, the agitator and the cooling water pump are the first loads to put on backup power. See [interlocks and safety systems for exothermic reactors](https://semcogroups.com/blog/interlocks-safety-systems-exothermic-chemical-reactors) and our [chemical reactors](https://semcogroups.com/process/equipment/chemical-reactor).

### Falling film and multi-effect evaporators

- **Dry tubes and burnt-on scale.** In a [falling film evaporator](https://semcogroups.com/process/equipment/falling-film-evaporator), the film stops when the recirculation pump stops. If steam keeps flowing, the tubes dry out and the deposits that form are much harder to clean than normal scale.
- **Back-flow and flashing.** Liquor and condensate can run back between effects as the vacuum profile collapses.
- **Safe action:** the steam control valve must **fail closed**; feed and product valves should fail to a position that keeps the tubes wetted or drains them, not one that traps concentrated liquor. For outages of more than a few minutes, flush the hottest effects with condensate.

### Forced circulation evaporators and crystallizers

This is where outages cost the most. In a [forced circulation evaporator](https://semcogroups.com/process/equipment/forced-circulation-evaporator) or crystallizer, the circulation pump keeps salt crystals suspended. When it stops, the slurry settles in the calandria, the bottom cone and the circulation pipe. As it cools, more salt crystallises and the settled bed sets hard.

- **Keep the circulation pump on backup power** if possible. It is often the single most valuable load to protect in a ZLD plant.
- If that is not possible, **drain or dilute** the slurry within the time it takes to settle and set. Find that time on your own slurry in trials, not by guessing.
- See [crystallizer types](https://semcogroups.com/blog/crystallizer-types-forced-circulation-vs-dtb-vs-oslo) for how slurry density affects this.

### ATFD and other wiped-film equipment

In an [ATFD](https://semcogroups.com/process/equipment/atfd) or [ATFE](https://semcogroups.com/process/equipment/atfe), the rotor keeps the heated wall clean. When it stops:

- Concentrate on the hot wall dries into a hard layer.
- Feed in the inlet line and solids in the discharge cone cool and solidify.
- On restart the rotor can jam or trip on overload, and hard deposits can damage blades or the wall.

**Safe action:** steam to the jacket must cut off at once (fail-closed valve, interlocked to the rotor motor). Either keep the rotor on backup power long enough to run it empty, or flush it with hot water or condensate before the deposits set. See [managing viscous sludges in an ATFD](https://semcogroups.com/blog/managing-viscous-sludges-atfd).

### Vacuum distillation and vacuum systems

- Vacuum collapses when the pump stops. If the system then draws air back through the pump or a leak, air meets hot solvent, which is a fire and product quality risk.
- **Safe action:** a non-return valve or an automatic isolation valve on the pump suction, and a **nitrogen vacuum break** rather than air. Liquid ring pumps need seal water on restart before the motor starts. See our [vacuum systems](https://semcogroups.com/vacuum).

### MVR evaporators

An [MVR evaporator](https://semcogroups.com/process/equipment/mvr-evaporator) runs entirely on electricity. When the compressor trips, evaporation stops at once, and restart usually needs start-up steam and a controlled ramp. Frequent outages therefore hurt MVR systems more than steam-driven ones. This is not a reason to avoid MVR, but it is a reason to plan for it (see below).

Chemical reactors & vessels for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Power%20Cuts%20at%20Process%20Plants%3A%20Safe%20Shutdown%20and%20Restart%20Guid) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Power%20Cuts%20at%20Process%20Plants%3A%20Safe%20Shutdown%20and%20Restart%20Guide.)

## Which loads need backup power?

Backup power is for holding the plant in a **safe state**, not for production. A short, honest list keeps the DG set small and reliable.

| Priority | Load | Why |
| --- | --- | --- |
| 1 | PLC, DCS, instruments, gas detectors (on UPS) | You must see and control the plant during the outage |
| 1 | Cooling water to reactor and vent condensers | Prevents pressure rise and solvent release |
| 1 | Agitators on exothermic reactors | Keeps heat transfer and mixing |
| 1 | Scrubber fan on toxic vents | Keeps toxic gas out of the building |
| 2 | Crystallizer and FC evaporator circulation pumps | Prevents settled, set slurry |
| 2 | ATFD rotor | Prevents hard deposits on the wall |
| 2 | Instrument air compressor (or an air receiver sized for the outage) | Keeps valves controllable |
| 3 | Boiler feed pump and ID fan, if the boiler runs on captive fuel | Keeps steam for a controlled shutdown |
| — | Feed pumps, product pumps, MVR compressor, centrifuges | Can wait for grid power |

> **Starting current matters more than running load.** A large motor started direct-on-line can draw about six times its running current. Put critical motors on soft starters or VFDs and stagger their restart on the DG, or the DG trips just when you need it.

### Worked example: backup load for a 100 KLD ZLD block

Take a hypothetical 100 KLD ZLD block with a forced circulation MEE, a crystallizer and an ATFD. The safe-state loads might be:

| Load | Running kW |
| --- | --- |
| PLC, instruments, UPS charger | 3 |
| Cooling water pump (condensers only) | 30 |
| FC evaporator circulation pump | 37 |
| Crystallizer circulation pump | 22 |
| ATFD rotor | 22 |
| Instrument air compressor | 11 |
| Lighting and scrubber fan | 8 |
| **Total** | **133 kW** |

At a power factor of 0.8 that is about 166 kVA running. With the large motors on VFDs or soft starters and a staggered start, a DG of about 250 kVA gives a sensible margin. Starting all of these motors direct-on-line at once would need a much larger set. Treat these numbers as an illustration only; size your own from actual motor lists and starting methods.

## Fail-safe positions: a design checklist

- **Steam valves fail closed** on every evaporator, ATFD, reboiler and reactor jacket.
- **Cooling water valves fail open** on reactors and condensers.
- **Dosing and feed valves to reactors fail closed**, and dosing pumps are interlocked to agitator running.
- **Vent valves fail open** to the scrubber or relief system; nothing isolates a boiling vessel from its relief path.
- **Vacuum break on nitrogen**, not air, for flammable solvents.
- **Non-return or auto-isolation valves** on vacuum pump suctions.
- **UPS for the PLC and instruments** sized for the full outage or for the time to a safe shutdown, whichever is longer.
- **Instrument air receiver** sized to hold valves in position until the DG is on line.
- **Gravity cooling water tank** on critical reactors, if outages are frequent.

Our [PLC panels](https://semcogroups.com/process/equipment/plc-panel) and [instrument and control panels](https://semcogroups.com/process/equipment/instruments-control-panel) are designed with these fail-safe states as part of the control philosophy.

## How to restart safely after an outage

Restarting is when many incidents happen. Use a written sequence like this, adapted to your plant:

1. **Check before you start.** Note temperatures, pressures and levels on every vessel. Find out what was being dosed or fed when power failed, and how much.
2. **Restore utilities first:** instrument air, cooling water, seal water, then nitrogen.
3. **Reactors:** do not restart the agitator on an exothermic batch until the process chemist's procedure says it is safe. If reagent may have accumulated, cool first and restart agitation at low speed if the drive allows.
4. **Crystallizers and FC evaporators:** check the circulation pump turns freely; if the slurry has settled, dilute and loosen it before restarting.
5. **ATFD:** turn the rotor by hand or at low speed before full start; flush if it is stiff.
6. **Vacuum:** start seal water, then the pump, then open to the system slowly.
7. **Steam last.** Bring the evaporator up on condensate or water, establish flow and vacuum, then open steam gradually.
8. **Record what happened:** outage time, actions, any trips. Over a season, this record tells you which loads really need backup.

## Rising fuel costs: what can you do with steam and power?

The same coal squeeze that cut grid supply also raised the cost of fuel for captive boilers and power. Two kinds of measures help, and they work together:

- **Use less steam per tonne of water evaporated.** Add an effect, add thermal vapour recompression, recover heat from condensate and hot product, and cut losses from steam traps and venting. See [how to calculate and improve steam economy](https://semcogroups.com/blog/calculate-improve-steam-economy-evaporators) and [condensate heat recovery in ZLD plants](https://semcogroups.com/blog/condensate-heat-recovery-zld-plants).
- **Choose the energy source that matches your supply risk.** MVR has the lowest running energy, but only while the grid is steady. Where outages are frequent, a hybrid with steam-driven effects or a steam back-up line on the MVR keeps evaporation going. Our [evaporator cost comparison tool](https://semcogroups.com/tools/evaporator-cost-comparison) lets you compare options with your own steam and power prices.

> **Plan it once, then test it.** A shutdown plan that has never been tried will not work at 2 a.m. Run a planned shutdown drill on each section at least once a year, and after any change to the plant.

## Bottom line

Power cuts are worst for equipment that holds heat, reaction or slurry: exothermic reactors, forced circulation evaporators, crystallizers and ATFDs. Design every valve to fail safe, keep a short list of critical loads on UPS and DG with soft starts, and restart in a fixed order with steam last. That keeps an outage a production loss rather than a cleaning job or an incident.

SEMCO designs [zero liquid discharge plants](https://semcogroups.com/process/technology/zero-liquid-discharge), [multi-effect evaporators](https://semcogroups.com/process/equipment/multi-effect-evaporator) and reactor systems with fail-safe controls built in. Send us your process flow diagram and motor list, and we will help you work out your safe-state loads and shutdown sequence.

## Frequently asked questions

What happens to a multi-effect evaporator during a power cut?

Feed and circulation pumps stop, but steam can keep flowing into the first effect and the hot liquor stays in the tubes. Film tubes can dry out and scale, forced circulation loops can settle and plug with salt, and vacuum is lost when the vacuum pump and cooling water stop. The steam valve should close automatically on power loss, and the system should be flushed or drained if the outage lasts more than a short time.

Which loads should be on a DG set in a chemical or ZLD plant?

The loads that hold the plant in a safe state: the PLC and instruments (on UPS), cooling water to reactor condensers, agitators on exothermic reactors, circulation pumps on crystallizers and forced circulation evaporators, the ATFD rotor if product can set on the wall, and any scrubber fan on toxic vents. Not the whole plant: production loads can wait for grid power.

Is it safe to restart a reactor agitator after a power failure?

Not automatically. If dosing continued or reagent had built up before the trip, the batch may have separated into layers of unreacted material. Restarting the agitator can mix them suddenly and release a large amount of heat at once. Check temperature and how much reagent was added, and follow a written restart procedure that has been reviewed by the process chemist.

How do power cuts damage an ATFD?

When the rotor stops, the hot concentrate on the heated wall is no longer wiped. It dries and sets into a hard layer, and solids in the feed line and the bottom cone can solidify as they cool. On restart the rotor may jam or overload. Steam to the jacket should cut off at once, and the dryer should be flushed with water or condensate if the rotor cannot be kept turning.

Should a plant choose MVR or steam evaporation if power supply is unreliable?

MVR uses much less energy, but it depends entirely on electricity, so every outage stops evaporation and restart takes time. A steam-driven multi-effect evaporator keeps running through grid outages if the boiler and a few pumps have backup power. Where outages are frequent, many plants keep steam-driven capacity or a steam start-up and backup line on an MVR system.

Who manufactures chemical reactors & vessels in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds chemical reactors & vessels, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Power FailurePlant SafetyMulti-Effect EvaporatorATFDBatch ReactorZero Liquid DischargeDG BackupCoal Shortage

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

[Chemical Reactors & VesselsView specifications and request a quote](https://semcogroups.com/process/equipment/chemical-reactor) [Multi-Effect Evaporator (MEE)View specifications and request a quote](https://semcogroups.com/process/equipment/multi-effect-evaporator) [Agitated Thin Film Dryer (ATFD)View specifications and request a quote](https://semcogroups.com/process/equipment/atfd)

## Free tools for this topic

[Reactor sizing and batch cycle timeBatch, CSTR and tubular reactor volume from throughput and kinetics, full batch cycle time, heat of reaction and jacket or limpet duty check.](https://semcogroups.com/tools/reactor-sizing-calculator) [Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison)

## Related Engineering Articles

- [FGD Blowdown Treatment & ZLD Engineering in Power Stations](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization)
- [Customized MEE & ATFD Systems for Fine & Specialty Chemicals](https://semcogroups.com/blog/zld-for-specialty-chemical-manufacturing-plants)
- [CETP Zero Liquid Discharge Design Standards for Industrial Parks](https://semcogroups.com/blog/zld-for-chemical-industrial-parks-common-effluent)
- [Optimization of Multi-Effect Evaporators in Zero Liquid Discharge Plants](https://semcogroups.com/blog/optimization-of-multi-effect-evaporators-in-zero-liquid-discharge-plants)
- [Single Effect vs. Triple Effect Evaporator: Steam Economy & Payback Economics](https://semcogroups.com/blog/single-effect-vs-triple-effect-evaporator-economics)
- [Reducing Power Consumption in High-Speed Reactor Agitators: A Technical Guide](https://semcogroups.com/blog/reducing-power-consumption-reactor-agitators)
- [Quaternization Plant Design: Process, Reactors and Safety](https://semcogroups.com/blog/quaternization-plant-design-process-equipment)

[Original page](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors)
