[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Black Mass Leaching Plant Design After India's Export Ban

24 December 202610 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Since 10 November 2026, India has banned exports of lithium-ion black mass, so it must be refined here. The first step is leaching in sulphuric acid with hydrogen peroxide. For a typical NMC black mass, that needs about 1.1 tonnes of acid per tonne before excess, releases hydrogen from aluminium foil, and produces a graphite residue to filter and wash before impurity removal and solvent extraction.

In this article

01. [What does a black mass refining plant look like?](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#what-does-a-black-mass-refining-plant-look-like)
02. [What happens in the leach?](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#what-happens-in-the-leach)
03. [Worked example: acid, peroxide and hydrogen for a hypothetical NMC feed](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#worked-example-acid-peroxide-and-hydrogen-for-a-hypothetical)
04. [Batch or continuous leaching?](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#batch-or-continuous-leaching)
05. [What should the leach reactor be made of?](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#what-should-the-leach-reactor-be-made-of)
06. [How is the graphite residue separated?](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#how-is-the-graphite-residue-separated)
07. [How are iron, aluminium and copper removed?](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#how-are-iron-aluminium-and-copper-removed)
08. [How is solvent extraction set up?](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#how-is-solvent-extraction-set-up)
09. [What happens to the effluent?](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#what-happens-to-the-effluent)
10. [Checklist before you size a leach plant](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#checklist-before-you-size-a-leach-plant)
11. [Bottom line](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#bottom-line)
12. [Frequently asked questions](https://semcogroups.com/blog/black-mass-leaching-plant-design-india#faq)

> **In one minute**
>
> - On **10 November 2026**, the DGFT moved lithium-ion black mass (ITC HS 85491400) from "Free" to **"Prohibited"** for export, with immediate effect ( [Down To Earth](https://www.downtoearth.org.in/energy/india-bans-black-mass-exports-to-retain-critical-minerals-can-domestic-industry-capture-their-value)).
> - Black mass that used to be shipped out now has to be **leached and refined in India**.
> - The leach is the step that sets acid, peroxide and residue loads for the whole plant. A typical NMC black mass needs about **1.1 t of sulphuric acid per tonne** before excess.
> - The hazard most often missed: **aluminium foil releases hydrogen** in acid, while peroxide releases oxygen into the same headspace.

India's battery recyclers have been producing black mass for years. Much of the value was captured abroad, because domestic refining was limited and exporting the powder was easier. The export ban changes that. It also arrives as the Battery Waste Management Rules start requiring recycled content in new EV and portable batteries: 5% in FY28, rising to 20% from FY31 ( [Outlook Business](https://www.outlookbusiness.com/news/recovering-lithium-is-not-enough-indias-battery-recycling-industry-faces-a-quality-challenge)).

The government's critical mineral recycling incentive scheme uses indicative purity benchmarks of 99% for lithium carbonate, lithium hydroxide, nickel sulphate and cobalt sulphate, and 95% for graphite ( [Outlook Business](https://www.outlookbusiness.com/news/recovering-lithium-is-not-enough-indias-battery-recycling-industry-faces-a-quality-challenge)). Meeting those numbers starts with a well-designed leach.

This article covers the front end of the plant: leaching, solid–liquid separation, impurity removal and solvent extraction. For the crystallisers that make the final salts, see our guide to [crystallization systems for lithium battery recycling](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling).

## What does a black mass refining plant look like?

**It is a chemical plant with six steps, and the leach sets the size of everything after it.**

1. **Leaching** in sulphuric acid with hydrogen peroxide as reducing agent
2. **Solid–liquid separation** to remove graphite and undissolved material
3. **Impurity removal** of iron, aluminium, copper and fluoride by precipitation or cementation
4. **Solvent extraction (SX)** to separate manganese, cobalt and nickel
5. **Crystallisation** of nickel and cobalt sulphates; **precipitation** of lithium carbonate
6. **Effluent treatment**, usually ending in a sodium sulphate evaporator and crystalliser

Feed varies more than in most chemical plants. Indian black mass carries about 35% nickel plus cobalt, against more than 40% in Chinese material, and composition changes with battery maker, chemistry and age ( [Outlook Business](https://www.outlookbusiness.com/news/recovering-lithium-is-not-enough-indias-battery-recycling-industry-faces-a-quality-challenge)). Design for a range, not a single analysis.

## What happens in the leach?

**The metal oxides dissolve in sulphuric acid, and hydrogen peroxide reduces cobalt, nickel and manganese to their soluble divalent form.** For an NMC or LCO cathode:

2LiMO2+3H2SO4+H2O2→2MSO4+Li2SO4+4H2O+O2

where M is nickel, cobalt or manganese. Typical conditions reported in the literature and in practice are 1.5–3 M sulphuric acid, 60–80 °C, 1–3 hours and 50–150 g/L of solids.

LFP black mass is different. It contains no nickel or cobalt, and its lithium content is below 5% ( [S&P Global](https://www.spglobal.com/energy/en/news-research/latest-news/metals/111026-end-of-life-ev-batteries-to-dominate-indias-recycling-feedstock-by-decade-end-recyclekaro-ceo)). LFP plants usually leach selectively, with just enough acid and an oxidant to dissolve lithium while leaving iron phosphate in the residue. The equipment is similar; the acid ratio and the residue are not.

## Worked example: acid, peroxide and hydrogen for a hypothetical NMC feed

Take one tonne of black mass with this assumed composition:

| Element | wt% | kg | kmol | H₂SO₄ needed (kmol) |
| --- | --- | --- | --- | --- |
| Nickel | 25 | 250 | 4.26 | 4.26 |
| Cobalt | 10 | 100 | 1.70 | 1.70 |
| Manganese | 6 | 60 | 1.09 | 1.09 |
| Lithium | 3.5 | 35 | 5.04 | 2.52 |
| Aluminium | 2 | 20 | 0.74 | 1.11 |
| Copper | 1.5 | 15 | 0.24 | 0.24 |
| Iron | 0.5 | 5 | 0.09 | 0.13 |
| Graphite and other | 51.5 | 515 | – | – |
| **Total acid** |  |  |  | **11.05 kmol = 1,084 kg** |

**Sulphuric acid.** About **1.08 t of 100% acid per tonne** of black mass in theory. With 10–20% free acid to keep the leach fast, plan for **1.2–1.3 t**, plus acid consumed by any carbonate or residual electrolyte.

**Hydrogen peroxide.** The reaction needs half a mole of H₂O₂ per mole of transition metal: 7.05×0.5≈3.5 kmol, or about 120 kg of 100% H₂O₂ (240 kg of 50% solution). Peroxide decomposes at leach temperature, so practical use is often **1.5–2 times** this. Each kilogram of 100% H₂O₂ that decomposes releases about 2.9 MJ of heat and half a kilogram of oxygen.

**Hydrogen.** Aluminium dissolves and releases hydrogen:

2Al+3H2SO4→Al2(SO4)3+3H2

At 2% aluminium, that is 1.11 kmol of hydrogen, about **25 Nm³ per tonne of black mass**.

**Leach liquor.** At 100 g/L solids, one tonne makes about 10 m³ of liquor carrying roughly 25 g/L nickel, 10 g/L cobalt and 3.5 g/L lithium before washing dilutes it.

> **Rule of thumb:** Every 1% of aluminium left in black mass adds about 12 Nm³ of hydrogen per tonne and 0.55 kmol of acid demand. Better screening before the leach pays twice.

## Batch or continuous leaching?

**Batch is simpler to start and suits variable feed; continuous is smaller and spreads hydrogen release evenly.** Compare both for a hypothetical plant leaching 10 tonnes per day.

|  | Batch | Continuous cascade |
| --- | --- | --- |
| Arrangement | 4 batches/day of 2.5 t | 3 tanks in series, 2 h total residence |
| Slurry volume | 25 m³ per batch | 4.2 m³/h |
| Reactor size | One of about 32–35 KL, allowing for foam | Three of about 3–4 KL working volume |
| Hydrogen per batch or hour | 62 Nm³ per batch, released fast at the start | About 10 Nm³/h, steady |
| Sweep air to stay below 1% H₂ (25% of LEL) | Up to about 6,000 Nm³/h if half the hydrogen comes off in 30 minutes | About 1,000 Nm³/h |
| Feed variation | Each batch can be adjusted | Needs steady feed and online control |

The hydrogen numbers are the reason many plants slow the first acid or feed addition, or move to continuous leaching as they grow. Size the sweep from the **peak** hydrogen rate, which depends on how fast acid meets aluminium, not on the batch average. Confirm the release rate in lab tests on your own feed, and set the final design through a HAZOP. You can compare batch and continuous reactor volumes with our [reactor sizing calculator](https://semcogroups.com/tools/reactor-sizing-calculator), and check residence time with our guide to [CSTR residence time](https://semcogroups.com/blog/calculating-residence-time-cstr-reactors).

Working on this in your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Black%20Mass%20Leaching%20Plant%20Design%20After%20India%27s%20Export%20Ban) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Black%20Mass%20Leaching%20Plant%20Design%20After%20India%27s%20Export%20Ban.)

## What should the leach reactor be made of?

**Rubber-lined or FRP-lined carbon steel, or solid FRP and PP for smaller tanks, are common choices. Choose only after checking fluoride, temperature and abrasion.**

- **Fluoride** from the electrolyte salt and binder enters the leach liquor. It attacks glass, so glass-lined steel is a poor choice for the leach unless fluoride is very low. See our comparison of [glass-lined, Hastelloy and SS316L reactors](https://semcogroups.com/blog/glass-lined-vs-hastelloy-vs-ss316l-reactors).
- **Hydrogen peroxide** is an oxidiser; stainless steels hold up better in it than in plain sulphuric acid, but chloride and fluoride can still cause pitting. Test before relying on SS316L or higher alloys.
- **Abrasion.** Graphite and undissolved particles wear linings and agitator blades. Specify wear protection on the agitator and at the slurry inlet.
- **Agitation.** The agitator must keep all solids off the bottom and disperse the peroxide quickly. Check the just-suspended speed with our [solids suspension calculator](https://semcogroups.com/tools/solids-suspension-calculator).
- **Foam.** Gas release and fine graphite make foam. Leave headspace, and fit a foam breaker or a controlled antifoam addition.

## How is the graphite residue separated?

**By pressure filtration with thorough cake washing, because metal-rich liquor trapped in the cake is lost value.** The residue is mostly graphite, around a third or more of the black mass by weight.

| Option | Strength | Watch-out |
| --- | --- | --- |
| Filter press | Low cost, common | Manual cake handling; washing less uniform |
| [Agitated nutsche filter dryer](https://semcogroups.com/process/equipment/anfd) | Closed, good reslurry washing, can dry the cake | Higher cost per m² |
| Horizontal belt filter | Continuous, counter-current washing | Larger footprint; suits big plants |

Wash efficiency matters twice. Liquor left in the cake takes nickel, cobalt and lithium with it. Metal and acid left on the graphite also make it harder to meet the 95% graphite purity benchmark if the plant plans to sell graphite.

## How are iron, aluminium and copper removed?

**By raising pH in steps so each impurity precipitates before the valuable metals do.** A typical sequence:

1. **Copper** by cementation on iron powder, sulphide precipitation or a dedicated copper SX step.
2. **Iron** oxidised to Fe³⁺ and precipitated as hydroxide or a more filterable form at about pH 3–4.
3. **Aluminium** precipitated as hydroxide at about pH 4.5–5.
4. **Fluoride** reduced by precipitation if it would interfere downstream.

Aluminium hydroxide is gelatinous and slow to filter, and it can carry nickel and cobalt with it. Slow reagent addition, good mixing, seed recycle and controlled temperature give better crystals. Use a stirred tank series with pH control and a filter after each main step.

## How is solvent extraction set up?

**Organophosphorus extractants in kerosene-type diluents separate the metals in mixer-settlers or extraction columns.** A common arrangement:

| SX circuit | Typical extractant | Separates |
| --- | --- | --- |
| 1 | D2EHPA | Manganese (with zinc, calcium, remaining copper) from cobalt and nickel |
| 2 | Cyanex 272 | Cobalt from nickel |
| 3 | Cyanex 272 or Versatic acid | Nickel from lithium |

Lithium stays in the final raffinate and is recovered as lithium carbonate, usually by adding sodium carbonate at 90–95 °C, where lithium carbonate is least soluble.

Engineering points:

- **Saponification.** Extractants release acid as they load metal, so the organic is pre-neutralised with caustic soda. This is where most of the **sodium sulphate** in the effluent comes from.
- **Contactors.** Mixer-settlers are the usual choice and tolerate solids and crud. [Liquid–liquid extraction columns](https://semcogroups.com/process/equipment/lle-column) save floor space and solvent inventory where the liquor is clean.
- **Organic losses.** Entrained organic in the raffinate costs money and causes foaming in the evaporator later. Use coalescers or activated carbon before the effluent goes to the evaporator; see our guide to [preventing foaming in evaporators](https://semcogroups.com/blog/how-to-prevent-foaming-in-multi-effect-evaporators).
- **Fire safety.** The diluent is flammable. Use high-flash diluents, earth all equipment against static, and design the SX building with fire detection and suppression.

## What happens to the effluent?

**It becomes a sodium sulphate stream that most plants evaporate and crystallise.** Neutralising the leach acid and the SX extractants with sodium hydroxide or carbonate makes sodium sulphate in roughly the same molar amount as the acid used: well over a tonne of sodium sulphate per tonne of black mass. Discharging that is not an option in most Indian states, so the plant needs a [zero liquid discharge](https://semcogroups.com/process/technology/zero-liquid-discharge) system, typically a [multi-effect](https://semcogroups.com/process/equipment/multi-effect-evaporator) or [MVR evaporator](https://semcogroups.com/process/equipment/mvr-evaporator) followed by a crystalliser. Estimate its size with our [ZLD plant estimator](https://semcogroups.com/tools/zld-plant-estimator).

## Checklist before you size a leach plant

- Black mass analysis from several lots, including aluminium, copper, iron, fluoride, carbon and moisture
- Chemistry mix (NMC, LCO, LFP) today and expected in five years
- Lab leach tests: acid and peroxide use, leaching efficiency, hydrogen release rate, foaming
- Filtration tests on the residue: cake resistance, wash ratio, final moisture
- Target products and purities, and whether graphite will be sold
- Sodium sulphate route: crystallised and sold, or disposed of
- HAZOP covering hydrogen, oxygen, peroxide, flammable diluent and fluoride

## Bottom line

The black mass export ban turns India's battery recyclers into chemical plant operators. The leach is the step to get right first: it fixes acid and peroxide use, hydrogen release, residue handling and the liquor volume that every later step must process. Design it from tested feed data, for the peak hydrogen rate, with materials that suit fluoride and abrasion, and plan the sodium sulphate outlet from the start.

SEMCO designs and builds [chemical reactors](https://semcogroups.com/process/equipment/chemical-reactor), extraction columns, filter dryers, evaporators and ZLD systems for process plants. Send us your black mass analysis and target capacity, and our engineers will help you size the leach and the plant around it.

## Frequently asked questions

What is black mass in battery recycling?

Black mass is the fine powder left after spent lithium-ion batteries and manufacturing scrap are discharged, shredded and screened. It contains the cathode metals (nickel, cobalt, manganese and lithium, or lithium and iron phosphate for LFP) mixed with graphite from the anode and small amounts of aluminium, copper and fluoride. Hydrometallurgical plants leach it to recover the metals.

Why did India ban black mass exports?

On 10 November 2026, the Directorate General of Foreign Trade changed the export policy for lithium-ion black mass (ITC HS code 85491400) from free to prohibited, with immediate effect. The aim is to keep lithium, nickel and cobalt in the country, where domestic refining capacity was underused for lack of feedstock.

How much sulphuric acid does black mass leaching need?

For a hypothetical NMC black mass with 25% nickel, 10% cobalt, 6% manganese and 3.5% lithium, the theoretical need is about 1.1 tonnes of sulphuric acid per tonne. Plants add 10–20% excess, so 1.2–1.3 tonnes is a reasonable first estimate. Hydrogen peroxide is added as a reducing agent, typically 1.5–2 times the theoretical amount because some of it decomposes.

Is hydrogen produced during black mass leaching?

Yes. Aluminium foil left in the black mass dissolves in sulphuric acid and releases hydrogen. At 2% aluminium, that is about 25 Nm³ of hydrogen per tonne of black mass. Oxygen from hydrogen peroxide decomposition can be in the same headspace, so leach reactors need a ventilation sweep and ignition-source control.

Who makes leaching reactors and solvent extraction equipment in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd) designs and builds chemical reactors, agitators, liquid–liquid extraction columns, agitated nutsche filter dryers, evaporators and zero liquid discharge systems at its factories in Talawade (Pune), Indapur and Solapur.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Battery RecyclingBlack MassHydrometallurgyAcid LeachingSolvent ExtractionLithium-ionCritical Minerals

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

## Related Engineering Articles

- [Lithium, Nickel & Cobalt Salt Recovery Crystallizers for EV Battery Recycling](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling)
- [Liquid-Liquid Extraction (LLE) Column: Deep Engineering Guide & Market Analysis](https://semcogroups.com/blog/lle-column-engineering-guide)
- [High Vacuum Distillation & Solvent Extraction for Botanical Extracts & Essential Oils](https://semcogroups.com/blog/solvent-extraction-system-for-herbal-botanical-extracts)
- [Black Liquor Evaporator Systems in Pulp & Paper Mills: Process Engineering, Viscosity Dynamics, and Scaling Control](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor)

[Original page](https://semcogroups.com/blog/black-mass-leaching-plant-design-india)
