[Back to all articles](https://semcogroups.com/blog)

Reaction Engineering

# Esterification Plant Design: Reaction, Water Removal and Equipment

15 December 20268 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

An esterification plant is a reactor plus a water-removal system. The acid–alcohol reaction stops at equilibrium, so conversion depends on taking water out as it forms. Small, volatile esters use direct or reactive distillation. Plasticisers and lubricant esters use excess alcohol as the water carrier, a decanter to return it, and vacuum or nitrogen stripping to finish. The column, condenser and decanter are sized from the peak water rate.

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

01. [Why does water removal control everything?](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment#why-does-water-removal-control-everything)
02. [Worked example: a hypothetical plasticiser batch](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment#worked-example-a-hypothetical-plasticiser-batch)
03. [The four ways to remove water](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment#the-four-ways-to-remove-water)
04. [Batch or continuous?](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment#batch-or-continuous)
05. [How to choose the catalyst](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment#how-to-choose-the-catalyst)
06. [What equipment does an esterification plant need?](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment#what-equipment-does-an-esterification-plant-need)
07. [Troubleshooting: symptom, cause, fix](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment#troubleshooting-symptom-cause-fix)
08. [Checklist before you ask for quotes](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment#checklist-before-you-ask-for-quotes)
09. [Bottom line](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment#bottom-line)
10. [Frequently asked questions](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment#faq)

> **Key takeaways**
>
> - Esterification stops at equilibrium. **The plant is designed around removing water**, not around the reaction.
> - **Volatile esters** (ethyl, butyl acetate): direct distillation or reactive distillation.
> - **Heavy esters** (plasticisers, lubricant esters, polyol esters): excess alcohol carries water overhead, a **decanter** returns the alcohol, and **vacuum or nitrogen** finishes the job.
> - Size the column, condenser and decanter from the **peak** water rate, which can be two to three times the batch average.

Esterification reacts an acid with an alcohol to make an ester and water. It produces plasticisers for PVC, lubricant base stocks, flavour and fragrance esters, solvents like ethyl acetate, emulsifiers and many pharma intermediates.

On paper it is one of the gentlest reactions in a chemical plant: mild heat release, no pressure, few side reactions. In practice, plants struggle with long batch times, high acid values, dark colour and alcohol losses. Almost all of these come back to one design question: **how fast and how cleanly can the plant take water out?**

This guide walks through a worked example of a plasticiser batch, then covers the choices for water removal, catalyst, equipment and common problems.

## Why does water removal control everything?

**Because the reaction runs backwards as water builds up.** The general reaction is:

RCOOH+R'OH⇌RCOOR'+H2O

At equilibrium:

_K_ =\[ester\]\[water\]\[acid\]\[alcohol\]

For the classic case of acetic acid and ethanol, _K_ is about 4. With equal moles of acid and alcohol and no water removed, the conversion _x_ comes from:

_x_ 2(1− _x_)2=4⇒ _x_ =23≈67%

Using three moles of alcohol per mole of acid helps:

_x_ 2(1− _x_)(3− _x_)=4⇒3_x_ 2−16 _x_ +12=0⇒ _x_ ≈90%

That is still not enough for most products, which need 99% or more. The only practical way there is to **remove water continuously** so the equilibrium keeps shifting towards the ester.

## Worked example: a hypothetical plasticiser batch

Take a batch making 1,000 kg of a terephthalate plasticiser (DOTP) from purified terephthalic acid (PTA) and 2-ethylhexanol (2-EH):

PTA+22-EH→DOTP+2H2O

| Component | Molar mass (kg/kmol) | kmol | kg |
| --- | --- | --- | --- |
| DOTP (product) | 390.6 | 2.56 | 1,000 |
| PTA (charge) | 166.1 | 2.56 | 425 |
| 2-EH (stoichiometric) | 130.2 | 5.12 | 667 |
| Water (formed) | 18.0 | 5.12 | **92** |

Check: 425 + 667 = 1,092 kg in; 1,000 + 92 = 1,092 kg out.

Plants normally charge excess alcohol, say 20%, so 2-EH charged is about **800 kg** and about **133 kg** must be recovered at the end.

What this means for equipment:

- **92 kg of water** has to leave the reactor over the reaction time. If the reaction runs for 8 hours, the average is about **11.5 kg/h**.
- The rate is not even. Early in the batch, when acid concentration is high, water can come off at **two to three times the average**. Design for about **25–35 kg/h** of water.
- Water cannot leave alone. 2-EH boils at about 184 °C and forms a heterogeneous azeotrope with water, so a large flow of alcohol vapour goes up with it, condenses, separates in the decanter and flows back. The condenser must handle **water plus refluxing alcohol**, not just water.

A rough condenser duty for the water alone at peak:

_Q_ water≈35kg/h×2,260kJ/kg3,600≈22kW

The alcohol reflux typically adds several times that. Size the condenser and reactor heating for the total vapour, and check the overhead line for the vapour velocity at peak boil-up. The [heat exchanger calculator](https://semcogroups.com/tools/heat-exchanger-calculator) and [pipe sizing calculator](https://semcogroups.com/tools/pipe-sizing-calculator) help with first estimates.

## The four ways to remove water

| Method | How it works | Best for | Watch out for |
| --- | --- | --- | --- |
| **Direct distillation** | Water distils from the reactor through a short packed column; alcohol is refluxed | Alcohols much heavier than water | Column must hold back alcohol; loses efficiency as water concentration falls |
| **Azeotropic distillation with decanter** | Excess alcohol or an entrainer (toluene, cyclohexane, xylene) carries water overhead; water separates in a decanter; organic layer returns | Plasticisers, lube esters, fatty esters | Decanter sizing, emulsions, entrainer must be stripped later |
| **Vacuum** | Lowers boiling points to pull the last water and excess alcohol | Finishing stage, heat-sensitive products | Vacuum system sized for vapour load; foaming |
| **Nitrogen sparging** | Inert gas strips water from the liquid | Final acid value polish, high-viscosity esters | Nitrogen consumption; alcohol losses in the vent |
| **Reactive distillation** | Reaction and separation in one column with catalyst in the column | Methyl and ethyl acetate, other volatile esters | Complex design; best for continuous, single-product plants |

**Most heavy-ester plants use a combination:** azeotropic removal with a decanter for the main reaction, then vacuum and nitrogen for the finish.

Chemical reactors & vessels for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Esterification%20Plant%20Design%3A%20Reaction%2C%20Water%20Removal%20and%20Equ) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Esterification%20Plant%20Design%3A%20Reaction%2C%20Water%20Removal%20and%20Equipment.)

## Batch or continuous?

| Choose batch when… | Choose continuous when… |
| --- | --- |
| You make several esters in campaigns | One ester at steady high volume |
| Capacity is modest, say up to a few thousand tonnes a year per product | Capacity is large and stable |
| Product specs change with customers | Specs are fixed |
| Reaction times are long (many hours) | Reaction is fast enough for a column or reactor train |

Many Indian plasticiser and specialty ester plants are batch, because the same reactor makes DOP, DOTP, DINP, adipates and polyol esters in turn. Acetate plants at scale are continuous, often with reactive distillation.

For the wider trade-offs, see [batch vs continuous distillation](https://semcogroups.com/blog/batch-distillation-vs-continuous-distillation).

## How to choose the catalyst

| Catalyst | Typical temperature | Pros | Cons |
| --- | --- | --- | --- |
| Sulphuric acid | Lower | Cheap, active | Dark colour, side reactions (ethers, olefins), corrosion, needs neutralisation |
| para-Toluene sulphonic acid (PTSA), methane sulphonic acid (MSA) | Lower | Active, less charring than H2SO4 | Still acidic, needs neutralisation and washing |
| Titanate, tin compounds | Higher (around 200 °C and above for plasticisers) | Good colour, fewer side reactions | Slower at low temperature; catalyst removal step |
| Solid acid resins | Moderate | No neutralisation, can sit in a column | Temperature limits, resin life |

The catalyst changes the equipment:

- **Acid catalysts** mean corrosive conditions at temperature, a neutralisation and washing step, and wastewater with salts and organics.
- **Titanate catalysts** mean higher temperatures, so the reactor needs thermic fluid heating or high-pressure steam, and the catalyst is removed by hydrolysis and filtration after the reaction.

## What equipment does an esterification plant need?

A typical batch plasticiser or lube-ester plant has:

1. **Reactor** with agitator and a jacket or limpet coil, usually heated by thermic fluid for temperatures near or above 200 °C. See [jacket vs limpet coil vs internal coil](https://semcogroups.com/blog/jacket-vs-limpet-coil-vs-internal-coil-reactors).
2. **Short packed column** above the reactor to hold back alcohol and acid while letting water and azeotrope through.
3. **Overhead condenser**, sized for total vapour (water plus refluxing alcohol or entrainer).
4. **Decanter** (reflux drum with phase separation) to split water from the organic layer and return the organic.
5. **Vacuum system** for the finishing and dealcoholisation stage, with a condenser and receiver for recovered alcohol. See [integrated vacuum packages](https://semcogroups.com/blog/integrated-vacuum-package-skid-reactors-distillation).
6. **Nitrogen** sparge and blanketing.
7. **Neutralisation and washing vessel**, then **steam or nitrogen stripping** to remove light odour compounds and traces of alcohol.
8. **Filtration** to remove catalyst residues and adsorbent.
9. **Alcohol recovery** and storage, so excess alcohol is reused in the next batch.

### Decanter sizing in brief

The decanter must give droplets enough time to separate. A first estimate is the residence time in the decanter at peak flow, typically several minutes for a clean water/alcohol split, more if emulsions form. Then check:

- **Interface level control:** a reliable interface level transmitter or sight glass, with the water outlet from the bottom and organic overflow back to the column.
- **Temperature:** water and many alcohols separate better when cooled, but too cold can raise viscosity.
- **Emulsions:** surfactant-like impurities or catalyst residues make emulsions. A coalescing pad or a larger decanter helps.

## Troubleshooting: symptom, cause, fix

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Acid value stops falling | Water not leaving: condenser overloaded, decanter returning water, column flooded | Check decanter split and water collected vs theory; reduce boil-up; add vacuum or nitrogen in finish |
| Long batch time | Low heat input, low temperature, weak catalyst, too little excess alcohol | Check thermic fluid temperature and flow; review catalyst dose and alcohol ratio |
| Dark product | Too hot, too long, acid catalyst, air leak | Lower temperature, nitrogen blanket, switch to titanate if spec allows, check vacuum tightness |
| High alcohol losses | Vent condenser undersized, vacuum pump pulling vapour, poor decanter | Add vent condenser, cold trap before vacuum pump, fix interface control |
| Foaming in finish | Rapid pressure drop under vacuum, impurities | Ramp vacuum slowly, control boil-up, add disengagement space |
| Water in recovered alcohol | Decanter too small or too warm | Increase residence time, cool feed to decanter |

## Checklist before you ask for quotes

- Product, acid and alcohol, and any catalyst preference
- Batch size or continuous capacity, and the number of products
- Target acid value, colour and other specs
- Alcohol excess and how it will be recovered
- Heating medium available (thermic fluid, high-pressure steam) and its temperature
- Vacuum level needed in the finish
- Wastewater and by-product handling (neutralisation water, spent catalyst)
- Materials of construction expectations, especially if acid catalysts are used

## Bottom line

An esterification plant is a reactor wrapped around a water-removal system. Calculate how much water the batch makes, estimate the peak rate, and size the column, condenser, decanter and vacuum system for that peak. Pick the catalyst with the equipment in mind, because it decides the temperature, the materials and the finishing steps.

SEMCO builds [esterification process systems](https://semcogroups.com/process/technology/esterification) with [chemical reactors](https://semcogroups.com/process/equipment/chemical-reactor), [distillation columns](https://semcogroups.com/process/equipment/distillation-column) and [shell and tube condensers](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger). Send us your acid, alcohol, capacity and product specification, and our process team will propose a water-removal scheme and plant layout.

## Frequently asked questions

Why is water removed during esterification?

Esterification is an equilibrium reaction: acid plus alcohol gives ester plus water, and the water can reverse it. For ethanol and acetic acid with equal moles, the reaction stops at about two-thirds conversion. Removing water as it forms pushes the reaction towards the ester and lets conversion reach the high values products need.

What are the methods of water removal in esterification?

The main methods are direct distillation of water through a packed column, azeotropic distillation using excess alcohol or an entrainer with a decanter to separate water, vacuum in the later stages, and nitrogen sparging. Reactive distillation combines reaction and separation in one column for volatile esters like acetates.

What catalyst is used for esterification?

Strong acids such as sulphuric acid, para-toluene sulphonic acid and methane sulphonic acid are common and work at lower temperatures, but they can darken the product and need neutralisation. Titanate and tin catalysts are widely used for plasticisers at higher temperatures and give better colour. Solid acid resins are used in some continuous acetate processes.

How do you know when an esterification batch is complete?

The usual end-point is the acid value, measured by titration in mg KOH per gram, falling below the product specification. Operators also watch the water collected in the decanter against the theoretical amount. Once the acid value is reached, excess alcohol is stripped off under vacuum.

Who makes esterification plants in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd) designs and builds esterification systems with reactors, distillation columns, condensers, reflux drums and decanters, for batch and continuous operation, at its factories in Talawade (Pune), Indapur and Solapur.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:EsterificationPlasticiser PlantWater RemovalAzeotropic DistillationBatch ReactorDecanterVacuum Stripping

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

[Esterification plant and reactor systemsSCI, EGDS, GMS, sorbitan and other fatty esters, with water removal and deep vacuum.](https://semcogroups.com/process/technology/esterification) [Chemical Reactors & VesselsView specifications and request a quote](https://semcogroups.com/process/equipment/chemical-reactor) [Distillation ColumnsView specifications and request a quote](https://semcogroups.com/process/equipment/distillation-column)

## Free tools for this topic

[Reactor sizing and batch cycle timeBatch, CSTR and tubular reactor volume from throughput and kinetics, full batch cycle time, heat of reaction and jacket or limpet duty check.](https://semcogroups.com/tools/reactor-sizing-calculator) [Vacuum pump-down time calculatorHow long a vacuum pump takes to evacuate a vessel, or the pump size you need for a target time.](https://semcogroups.com/tools/vacuum-pump-down-time)

## Related Engineering Articles

- [High-Pressure Stripping & Evaporation Systems for Petrochemical Effluent & Sour Water Treatment](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries)
- [Amidification Reactor Design: Water Removal, End Point and Faults](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting)
- [Turnkey Reaction Engineering for Fatty Alcohol Ethoxylates: Kinetics, EO Safety, and Reactor Scale-Up](https://semcogroups.com/blog/ethoxylation-plant-engineering-for-surfactants)
- [Reflux Condenser Sizing and Layout for Reactors and Columns](https://semcogroups.com/blog/reflux-condenser-sizing-layout-reactors-columns)
- [Estimating Steam Requirements for Batch Distillation: A Comprehensive Engineering Guide](https://semcogroups.com/blog/estimating-steam-requirements-batch-distillation)

[Original page](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment)
