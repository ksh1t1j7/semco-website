[Back to all articles](https://semcogroups.com/blog)

Reaction Engineering

# Amidification Reactor Design: Water Removal, End Point and Faults

29 December 202611 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

An amidification reactor is limited by how fast it removes water, not by the reaction itself. Size the heating surface, condenser and receiver for the peak water rate early in the batch, fit a packed reflux column if DMAPA will ever be used, and size the vacuum system for the final strip. Most slow, dark or off-spec batches trace to amine lost overhead, poor water removal or a hot wall.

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

01. [Why is water removal the real design problem?](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#why-is-water-removal-the-real-design-problem)
02. [How do you size the heating surface?](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#how-do-you-size-the-heating-surface)
03. [How big should the condenser be?](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#how-big-should-the-condenser-be)
04. [When do you need a packed column instead of a condenser?](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#when-do-you-need-a-packed-column-instead-of-a-condenser)
05. [What vacuum does the final strip need?](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#what-vacuum-does-the-final-strip-need)
06. [How do you know when the batch is finished?](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#how-do-you-know-when-the-batch-is-finished)
07. [Troubleshooting guide: symptom, cause, fix](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#troubleshooting-guide-symptom-cause-fix)
08. [Acid route or methyl ester route?](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#acid-route-or-methyl-ester-route)
09. [Designing one reactor for several products](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#designing-one-reactor-for-several-products)
10. [Questions to ask your equipment supplier](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#questions-to-ask-your-equipment-supplier)
11. [Bottom line](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#bottom-line)
12. [Frequently asked questions](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting#faq)

> **Key takeaways**
>
> - An amidification batch runs **as fast as the plant can take water out**. The reaction chemistry is rarely the limit.
> - Size the heating surface, condenser and receiver for the **peak water rate**, early in the batch, not the average.
> - Decide on day one whether the reactor will ever run **DMAPA**. If yes, it needs a packed reflux column and a flameproof area.
> - Most bad batches (slow, dark, high free amine or high acid value) trace to **three causes**: amine lost overhead, water not leaving, or a wall that is too hot.

Amidification, or amidation, joins a fatty acid or methyl ester to an amine and releases water or methanol. It is the step behind CDEA, CMEA, amidoamines and, one step later, betaines and amine oxides. The basic process, conditions and product families are set out on our [amidification technology page](https://semcogroups.com/process/technology/amidification).

This article goes one level deeper, into the questions that come up once a plant is being designed or is already running. How big should the condenser be? When is a column worth it? What vacuum is needed, and how do you tell when a batch is done? And when batches go wrong, where do you look first?

## Why is water removal the real design problem?

**Because the reaction is reversible: the amide only forms as fast as water leaves the reactor.** If water stays in the batch, the reaction stalls with free fatty acid and free amine still present.

That makes the amidation reactor more like a small distillation unit than a simple stirred vessel. Four parts work together:

| Part | Job | What goes wrong if it is undersized |
| --- | --- | --- |
| Heating surface (jacket, limpet coil) | Supplies the heat that boils water out | Batch time stretches; operators raise oil temperature and colour suffers |
| Condenser or packed column | Condenses water, returns amine | Amine is lost to the receiver; water refluxes back |
| Nitrogen sweep | Carries water vapour out, keeps air out | Slow finish, dark product |
| Vacuum system | Finishes conversion and strips free amine | High free amine, long strip time |

The reactor body, the agitator and the batch size matter, but they are rarely what limits output.

## How do you size the heating surface?

**Size it for the peak water rate at a wall temperature low enough to protect colour.** Most of the heat in the reaction stage goes into boiling off water.

Water comes off fastest in the first hours after the batch passes about 140 °C, then tapers. A useful planning rule is that the peak rate can be about twice the average over the reaction stage. Your laboratory or pilot balance gives the total water; the reactor must handle the peak.

The duty is:

_Q_ _p_ _e_ _a_ _k_=_m__w_, _p_ _e_ _a_ _k_×λ

where _m__w_, _p_ _e_ _a_ _k_ is the peak water rate (kg/s) and λ is the latent heat of water, about 2,260 kJ/kg. Then check the area:

_A_ =_Q_ _p_ _e_ _a_ _k__U_ Δ _T_

### Worked example (hypothetical)

A 10 KL reactor makes a batch that, by laboratory balance, releases 600 kg of water over a 3-hour reaction stage.

- Average rate: 600 / 3 = 200 kg/h. Peak rate, at twice the average: **400 kg/h**.
- Peak duty: 400 × 2,260 / 3,600 ≈ **250 kW**.
- Thermic fluid at 220 °C, batch at 170 °C, so Δ _T_ ≈ 50 °C.
- For a viscous fatty melt in a limpet-coil reactor, take _U_ ≈ 250 W/m²K.
- Area needed: 250,000 / (250 × 50) ≈ **20 m²**.

If the reactor shell offers only 14 m², there are two choices. Run hotter oil, which raises wall temperature and darkens the product, or accept a slower batch. A third option, adding an internal coil, gives more area without raising the wall temperature. See our comparison of [jacket, limpet coil and internal coil reactors](https://semcogroups.com/blog/jacket-vs-limpet-coil-vs-internal-coil-reactors).

> **Rule of thumb:** Heating area is cheaper than a second reactor. If you are choosing between a hotter oil and more area, choose more area.

You can check batch size and cycle time with our [reactor sizing calculator](https://semcogroups.com/tools/reactor-sizing-calculator).

## How big should the condenser be?

**The condenser must take the same peak duty as the heating surface, plus margin for nitrogen in the vapour.** Nitrogen does not condense, and it blankets the tubes, so the overall coefficient falls.

Continuing the example:

- Duty: about 250 kW.
- Vapour at about 100 °C (water at atmospheric pressure), cooling water 32 → 40 °C.
- Log mean temperature difference: about 64 °C.
- With some nitrogen in the vapour, take _U_ ≈ 400 W/m²K.
- Area: 250,000 / (400 × 64) ≈ **10 m²**.
- Cooling water: 250 / (4.18 × 8) ≈ 7.5 kg/s, about **27 m³/h**.

Two details matter as much as the area:

1. **Drain the condensate freely.** If condensate backs up in a vertical condenser, it floods tubes and sends water back to the reactor. Slope the line to the receiver and size it for the peak rate.
2. **Keep the vapour line short and hot.** Fatty acid and amide can carry over as mist and freeze in a cold line. Trace and insulate the vapour line up to the condenser inlet.

Our guide to [reflux condenser sizing and layout](https://semcogroups.com/blog/reflux-condenser-sizing-layout-reactors-columns) covers vertical and horizontal arrangements in detail, and the [shell and tube heat exchanger page](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger) shows the construction options.

## When do you need a packed column instead of a condenser?

**When the amine boils close to water, which in practice means DMAPA.** MEA and DEA boil far above water and a partial condenser is enough.

| Amine | Approximate boiling point | Overhead equipment | What the overhead temperature tells you |
| --- | --- | --- | --- |
| MEA | about 170 °C | Partial condenser | Should stay near 100 °C |
| DEA | about 270 °C | Partial condenser | Should stay near 100 °C |
| DMAPA | about 133 °C | Short packed column with reflux | A rise above about 100–102 °C means DMAPA is going overhead |

A DMAPA column is short. It needs only a few theoretical stages, a reflux divider or a controlled partial condenser on top, and an overhead temperature that drives the reflux. When the overhead temperature rises, reflux goes up and less goes to the receiver. This one control loop decides how much DMAPA the plant buys.

> **Warning:** A reactor built without a flanged top nozzle for a column cannot easily be converted to DMAPA later. If betaines or amine oxides are anywhere in the business plan, fit the nozzle and leave space for the column now.

During the final vacuum strip, free DMAPA is meant to leave the batch. Plants usually switch the overhead to a separate receiver at this point, so stripped DMAPA can be reused rather than mixed with water of reaction. The [distillation column page](https://semcogroups.com/process/equipment/distillation-column) shows the packed column options.

Chemical reactors & vessels for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Amidification%20Reactor%20Design%3A%20Water%20Removal%2C%20End%20Point%20and%20F) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Amidification%20Reactor%20Design%3A%20Water%20Removal%2C%20End%20Point%20and%20Faults.)

## What vacuum does the final strip need?

**Typically 20–50 mbar, set by the free amine limit of the product.** Cosmetic grades need the deeper end.

The vacuum system sees three loads at the end of the batch:

- **Water vapour** from the last of the reaction.
- **Amine vapour** being stripped.
- **Nitrogen and air** from the sweep and from leaks.

Points that make the vacuum stage work:

- **Ramp the vacuum down in steps.** A sudden pull from atmospheric to 50 mbar makes the batch foam into the vapour line.
- **Put a condenser before the pump.** It removes most of the water and amine so the pump handles mainly gas.
- **Choose the pump for amine vapour.** Liquid ring pumps tolerate condensable vapour, and the ring liquid needs bleeding and treatment because it picks up amine. Dry pumps avoid a contaminated ring liquid but need temperature control so amine does not condense inside. See our [vacuum pump range](https://semcogroups.com/vacuum) and the [vacuum pump-down time tool](https://semcogroups.com/tools/vacuum-pump-down-time).
- **Scrub the vent.** Amine vapour is corrosive and smells strongly. An acid scrubber on all amine vents is standard.

## How do you know when the batch is finished?

**When the acid value stops falling and free amine is within the product limit.** Plants follow three laboratory numbers, not the clock.

1. **Acid value** (mg KOH/g): shows unreacted fatty acid. It falls quickly at first, then levels off.
2. **Amine value or free amine**: shows unreacted amine. It is brought down mainly in the vacuum strip.
3. **Water content**: shows whether the last water has gone.

Colour is checked at the same time. Two practical habits help:

- **Plot acid value against time for every batch.** A curve that flattens early, at a higher value than usual, almost always means amine has been lost overhead.
- **Record the receiver contents.** The volume and amine content of the distillate are the quickest way to see whether the overhead system is working.

For CDEA, the [alkanolamides page](https://semcogroups.com/process/technology/alkanolamides) explains why a short ageing step at 60–70 °C pushes amine esters back towards the amide and clears cloudiness.

## Troubleshooting guide: symptom, cause, fix

| Symptom | Likely cause | Check | Fix |
| --- | --- | --- | --- |
| Batch takes much longer than design | Not enough heat, or water refluxing back | Oil inlet and outlet temperatures, condenser drain | More area or less fouling; free-draining condensate line |
| Acid value levels off too high | Amine lost overhead | Overhead temperature, amine in receiver water | Tighter reflux control; check column packing and reflux divider |
| Free amine high after strip | Vacuum not deep enough, or strip too short | Actual pressure at the reactor, leak rate | Find leaks, check pump, add pre-condenser |
| Dark colour | Hot wall, air ingress, iron, long holds | Oil temperature, nitrogen flow, oxygen in headspace | Lower oil temperature, fix nitrogen, cool quickly under nitrogen |
| Cloudy CDEA | Amine esters and amide esters | Reaction temperature profile | Lower final temperature; ageing step at 60–70 °C |
| Foaming at vacuum start | Pressure dropped too fast | Vacuum ramp in the batch sheet | Stepwise ramp; foam break space in the reactor |
| Solid plugs in lines | CMEA and stearic amides freeze | Line temperatures | Heat tracing, jacketed valves, flushing after each batch |
| Strong amine smell at the ETP | Amine in water of reaction and vent | Receiver and scrubber analysis | Better reflux; acid scrubber; segregate the water of reaction |

If your plant shows several of these at once, our [free plant performance audit](https://semcogroups.com/plant-performance-audit) is a structured way to find the root cause.

## Acid route or methyl ester route?

**The acid route is simpler and more common; the ester route runs cooler and suits lighter colour CDEA.** Each changes the equipment.

|  | Fatty acid route | Methyl ester route |
| --- | --- | --- |
| Reaction temperature | 140–180 °C | About 100–120 °C, with alkaline catalyst |
| By-product | Water | Methanol |
| Overhead | Condenser or column, water to effluent treatment | Condenser and methanol recovery |
| Area classification | Flameproof only for DMAPA | Flameproof for methanol |
| Colour | Good with nitrogen and controlled wall temperature | Usually lighter |
| Catalyst handling | None | Catalyst dosing and neutralisation |

## Designing one reactor for several products

Many surfactant producers start with CDEA and later add amidoamine for betaines. A reactor can serve both if the first design allows for it. Use this checklist:

- Flanged top nozzle and structure for a packed column
- Vacuum system able to reach the deepest strip any planned product needs
- Flameproof electrical design in the reactor area if DMAPA or methanol may be used
- Separate receivers for water of reaction and recovered amine
- Agitator sized for the most viscous product, often stearic amides or CMEA melts; see the [agitator page](https://semcogroups.com/process/equipment/agitator)
- Heat tracing on all lines that carry high-melting amides
- Closed amine transfer with vapour return and nitrogen on the amine tanks
- Cleaning plan for changeover between products with different colour limits

The [amidoamines](https://semcogroups.com/process/technology/amidoamines) and [betaines](https://semcogroups.com/process/technology/betaines) pages show what the downstream steps need from the reactor.

## Questions to ask your equipment supplier

1. What peak water rate is the heating surface sized for, and at what oil temperature?
2. What overall heat transfer coefficient did you assume for the batch side, and why?
3. What is the condenser duty and how is condensate drained?
4. If DMAPA is planned, how many theoretical stages does the column give and how is reflux controlled?
5. What vacuum is reached at the reactor, not at the pump, with the expected leak rate?
6. How is amine vapour kept out of the vacuum pump and the plant vent?
7. Which lines are heat-traced, and how are they flushed between batches?

## Bottom line

An amidification reactor is a water-removal system with a reaction inside it. Size heating, condensing and vacuum for the peak water rate, decide early whether DMAPA is in the plan, and follow acid value, free amine and colour rather than the clock. Those decisions set batch time, amine consumption and product colour for the life of the plant.

If you are planning an amidation section or your batches are running slow or dark, send your process data to SEMCO and our engineers will review the reactor, condenser and vacuum design with you.

## Frequently asked questions

Why does an amidation batch slow down near the end?

Amidation is reversible, so the last few percent of conversion only happen if the remaining water is pulled out. As water in the batch falls, its partial pressure falls too, and atmospheric boiling stops removing it. A nitrogen sweep and then vacuum, typically down to 20–50 mbar, finish the conversion and strip free amine at the same time.

Why does a DMAPA amidation reactor need a packed column?

DMAPA boils at about 133 °C, close enough to water that a simple condenser sends both to the receiver. A short packed column with controlled reflux returns DMAPA to the reactor and lets water go overhead. Ethanolamines such as MEA and DEA boil much higher and need only a partial condenser.

How do you know an amidation batch is finished?

Plants follow three laboratory numbers: acid value for unreacted fatty acid, amine value or free amine for unreacted amine, and water content. Colour is checked at the same time. The batch is finished when the acid value has stopped falling and free amine is within the limit set by the end use, which is tightest for cosmetic grades.

What causes dark colour in CDEA or amidoamine?

The usual causes are a heating wall that is too hot, air leaking into the reactor or receiver, iron pick-up, and long holds at reaction temperature. Lower thermic fluid temperature with more heating area, a reliable nitrogen blanket and quick cooling under nitrogen at the end of the batch usually fix it.

Who makes amidation reactors and surfactant plant equipment in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd) designs and builds chemical reactors, agitators, distillation columns, shell and tube heat exchangers and storage tanks at its factories in Talawade (Pune), Indapur and Solapur. Multiple turnkey projects on surfactant chemistries are under execution.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:AmidificationAmidationAlkanolamidesAmidoaminesDMAPACDEASurfactant PlantsReactor Design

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

[Chemical Reactors & VesselsView specifications and request a quote](https://semcogroups.com/process/equipment/chemical-reactor)

## Free tools for this topic

[Reactor sizing and batch cycle timeBatch, CSTR and tubular reactor volume from throughput and kinetics, full batch cycle time, heat of reaction and jacket or limpet duty check.](https://semcogroups.com/tools/reactor-sizing-calculator)

## Related Engineering Articles

- [Esterification Plant Design: Reaction, Water Removal and Equipment](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment)
- [Turnkey Reaction Engineering for Fatty Alcohol Ethoxylates: Kinetics, EO Safety, and Reactor Scale-Up](https://semcogroups.com/blog/ethoxylation-plant-engineering-for-surfactants)
- [High-Pressure Stripping & Evaporation Systems for Petrochemical Effluent & Sour Water Treatment](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries)
- [How Chemical Plants Can Cut Groundwater Use 20% (CGWA Rules)](https://semcogroups.com/blog/reduce-groundwater-use-process-plants-cgwa)

[Original page](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting)
