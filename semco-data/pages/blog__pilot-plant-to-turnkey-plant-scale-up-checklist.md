[Back to all articles](https://semcogroups.com/blog)

Reaction Engineering

# Pilot Plant to Turnkey Plant: Scale-Up Risks and a Checklist

30 November 20268 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Scale-up fails mostly on things that do not change in the lab: heat transfer area per cubic metre falls about tenfold from a 5 L flask to a 5 KL reactor, mixing slows, filter cakes get deeper and layers take longer to settle. Measure heat of reaction, test on a pilot skid that copies plant geometry, set dosing by cooling capacity, and size filtration, drying and solvent recovery from pilot data, not lab times.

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

01. [What actually changes when a vessel gets bigger?](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#what-actually-changes-when-a-vessel-gets-bigger)
02. [Risk 1: the exotherm that the lab never showed you](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#risk-1-the-exotherm-that-the-lab-never-showed-you)
03. [Risk 2: mixing that is fast in a flask and slow in a reactor](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#risk-2-mixing-that-is-fast-in-a-flask-and-slow-in-a-reactor)
04. [Risk 3: filtration and drying set the cycle time](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#risk-3-filtration-and-drying-set-the-cycle-time)
05. [Risk 4: layers that take longer to separate](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#risk-4-layers-that-take-longer-to-separate)
06. [Risk 5: solvent swaps, distillation and solvent recovery](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#risk-5-solvent-swaps-distillation-and-solvent-recovery)
07. [Risk 6: materials, hold times and the things nobody tested](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#risk-6-materials-hold-times-and-the-things-nobody-tested)
08. [How should a pilot plant be designed so it actually predicts the plant?](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#how-should-a-pilot-plant-be-designed-so-it-actually-predicts)
09. [Scale-up checklist before you freeze design](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#scale-up-checklist-before-you-freeze-design)
10. [Bottom line](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#bottom-line)
11. [Frequently asked questions](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist#faq)

> **Quick answer.** Scale-up rarely fails on the chemistry. It fails on heat transfer, mixing, filtration and separation, which all change when the vessel grows. Heat transfer area per cubic metre falls about tenfold between a 5 L flask and a 5 KL reactor. Size every step from data taken in equipment that behaves like the plant, and set dosing by cooling capacity, not by the lab clock.

India's chemical industry is adding capacity fast. The Union Chemicals Minister has set a target of a US$1 trillion chemicals and petrochemicals sector by 2040, and specialty chemical, agrochemical and pharma intermediate makers are moving products from the lab to the plant at a steady pace. Many of those moves run into the same problems: a batch that took six hours in the kilo lab takes eighteen in the plant, a filtration that took minutes takes a shift, or an exotherm that was easy to hold in an ice bath trips the reactor.

This guide explains why, with numbers you can check, and ends with a checklist to use before the basic engineering package is frozen.

## What actually changes when a vessel gets bigger?

Volume grows with the cube of the vessel diameter. Almost everything that removes heat, moves liquid or separates phases grows more slowly:

| What | Grows with | So, per cubic metre of batch… |
| --- | --- | --- |
| Batch volume, heat released | _D_ 3 | stays the same |
| Jacket or coil area | _D_ 2 | falls as 1/ _D_ |
| Liquid depth, filter cake depth | _D_ | rises |
| Blend time at equal power per volume | rises with scale | mixing is slower |
| Heat-up and cool-down time | rises with 1/( _A_/ _V_) | longer |

The first two rows are the ones that hurt. For vessels of similar shape (straight side about 1.2 times the diameter), the wetted jacket area per cubic metre works out roughly as follows:

| Vessel | Approx. diameter | Jacket area per m³ |
| --- | --- | --- |
| 5 L flask | 0.17 m | about 28 m²/m³ |
| 50 L pilot reactor | 0.38 m | about 13 m²/m³ |
| 500 L pilot reactor | 0.81 m | about 6 m²/m³ |
| 5 KL plant reactor | 1.74 m | about 2.8 m²/m³ |
| 20 KL plant reactor | 2.77 m | about 1.75 m²/m³ |

From the lab flask to a 5 KL reactor, the area available to remove each kilojoule falls by a factor of about ten. Our [jacket vs limpet coil guide](https://semcogroups.com/blog/jacket-vs-limpet-coil-vs-internal-coil-reactors) covers how to claw some of that back.

## Risk 1: the exotherm that the lab never showed you

Heat removal is

_Q_ = _U_ _A_ Δ _T_

Take a worked example. A reagent dosed into the batch releases 300 kJ per kg of batch. The batch density is about 1,000 kg/m³, so each cubic metre must lose 300,000 kJ during the dose.

- **Lab flask in an ice bath:** say _U_ ≈150 W/m²K, _A_/ _V_ ≈28 m²/m³, Δ _T_ ≈40 K. Cooling is about 170 kW per m³, so the heat can be removed in roughly **30 minutes**.
- **5 KL stainless reactor on chilled water:** say _U_ ≈300 W/m²K, _A_/ _V_ ≈2.8 m²/m³, Δ _T_ ≈30 K. Cooling is about 25 kW per m³, so the same heat needs roughly **3.3 hours**.

If the plant copies the lab's 30-minute dose, reagent arrives nearly seven times faster than the jacket can remove its heat. If the reaction also keeps up, the temperature rises. If it does not keep up, unreacted reagent accumulates, which is worse: the heat is still coming, just later.

The ceiling on that risk is the adiabatic temperature rise:

Δ_T_ _a_ _d_=Δ_H_ _r__c_ _p_

With 300 kJ/kg and _c_ _p_≈2 kJ/kg·K, Δ_T_ _a_ _d_≈150 K. If all of the accumulated reagent reacted at once with no cooling, the batch could rise 150 °C above the dosing temperature. Compare that with the solvent's boiling point and the decomposition onset of the mass.

> **Rule of thumb.** Measure heat of reaction and accumulation by reaction calorimetry before you scale up, then set the plant dosing rate so the jacket can remove the heat as it is released, with margin. Interlock the feed on high temperature, agitator failure and loss of cooling. See our guide to [interlocks and safety systems for exothermic reactors](https://semcogroups.com/blog/interlocks-safety-systems-exothermic-chemical-reactors).

## Risk 2: mixing that is fast in a flask and slow in a reactor

A magnetic stirrer in a 5 L flask blends the batch in seconds. In a 5 KL reactor, blend time is usually tens of seconds to minutes, depending on impeller, speed and viscosity. That matters when:

- **Reactions are fast compared with mixing.** Local excess of reagent at the feed point gives side products that never appeared in the lab. Feed below the liquid surface, near the impeller, and check the selectivity at pilot scale.
- **Solids must stay suspended.** Just-suspended speed rises with particle size and density difference; a slurry that looked fine in a flask can settle in a dished bottom.
- **Viscosity rises during the batch.** A turbine that mixes a 50 cP start can leave dead zones at 5,000 cP.

Check impeller choice, speed, power and blend time for the plant vessel early. Our free [agitator design and comparison tool](https://semcogroups.com/tools/agitator-design-comparison) compares up to four impeller types for your reactor and duty.

Chemical reactors & vessels for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Pilot%20Plant%20to%20Turnkey%20Plant%3A%20Scale-Up%20Risks%20and%20a%20Checklist) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Pilot%20Plant%20to%20Turnkey%20Plant%3A%20Scale-Up%20Risks%20and%20a%20Checklist.)

## Risk 3: filtration and drying set the cycle time

In the lab, a Büchner funnel holds a cake one or two centimetres deep. A plant [agitated nutsche filter dryer](https://semcogroups.com/process/equipment/anfd) or centrifuge may build a cake of 30 cm or more. At constant pressure, filtration time rises roughly with the square of cake depth:

_t_ ≈μα _c_2Δ _P_(_V__A_)2

A cake ten times deeper takes on the order of a hundred times longer to filter, before you count washing. Fine or compressible crystals make it worse. The fixes are found upstream: crystallisation conditions that give larger, more even crystals, the right filter area for the batch, and a realistic washing plan.

Drying behaves the same way. A thin layer in a lab vacuum oven dries overnight; a deep bed in a plant dryer is limited by the heated area and by vapour escaping through the cake. Pilot drying data in the same type of dryer, at a realistic bed depth, is worth far more than lab loss-on-drying curves.

## Risk 4: layers that take longer to separate

Liquid-liquid work-ups that split in two minutes in a separating funnel can take an hour in a 5 KL reactor, because the droplets have to travel through a much deeper liquid and the agitator may have made them smaller. Rag layers and emulsions also appear more often at scale. Measure settling time at pilot scale with plant-like agitation, and think about whether a continuous [liquid-liquid extraction column](https://semcogroups.com/process/equipment/lle-column) or a dedicated settler is the better route for large volumes.

## Risk 5: solvent swaps, distillation and solvent recovery

A rotary evaporator strips a solvent quickly because it spreads the liquid in a thin film over a large hot surface under good vacuum. A plant reactor doing the same job boils a deep pool through a limited jacket, and the condenser and vacuum system often set the rate. Plan:

- condenser area and coolant temperature for the real vapour load, including non-condensables;
- vacuum system capacity at the actual leak and light-ends load;
- whether a thin film evaporator or a separate column would do the strip faster and gentler;
- how the recovered solvent will be purified and reused. See our [solvent recovery](https://semcogroups.com/process/equipment/solvent-recovery) page.

## Risk 6: materials, hold times and the things nobody tested

- **Materials of construction.** Glassware hides corrosion. Chlorides, acids and high temperatures decide between SS316L, duplex, Hastelloy and glass-lined steel.
- **Hold times.** A plant batch sits hot for longer during heat-up, transfers and sampling. Check product stability over the real hold time.
- **Gas and foam.** Gas evolved during dosing must leave through a vent sized for the plant rate; foaming that was harmless in a flask can carry over into the condenser.
- **Utilities.** Steam pressure, chilled water temperature and nitrogen supply in the plant are rarely what the lab assumed.

## How should a pilot plant be designed so it actually predicts the plant?

A pilot skid earns its cost only if it reproduces the plant's limiting steps. That usually means:

1. **A real jacketed reactor (50–500 L)** with the plant's type of agitator and a heat transfer area per cubic metre you can scale from, not a glass flask in a bath.
2. **Condenser, receiver and vacuum system** sized so distillation and solvent swaps behave like the plant.
3. **A filter or filter dryer with a realistic cake depth**, so filtration, washing and drying times can be measured.
4. **Instrumentation that logs temperatures, dosing rate, pressure and power**, so heat balances can be closed and the data used for design.
5. **Flexibility**: spare nozzles, removable internals and a modular frame, so the skid can serve the next product too.

## Scale-up checklist before you freeze design

- Heat of reaction, accumulation and adiabatic temperature rise measured by calorimetry
- Decomposition onset of reaction mass and product known (DSC or ARC)
- Plant dosing time set from cooling capacity (_U_ _A_ Δ _T_), with margin
- Feed, temperature, agitation and cooling interlocks defined
- Relief sized for the runaway case, not just fire
- Impeller type, speed, power and blend time checked for the plant vessel
- Solids suspension and viscosity range checked across the whole batch
- Filtration, washing and drying rates measured at realistic cake depth
- Phase separation time measured at pilot scale
- Condenser and vacuum duty calculated for distillation and solvent swaps
- Solvent recovery route and purity specification agreed
- Materials of construction confirmed with corrosion data
- Product stability checked over real hold times
- Vent, scrubber and foam handling sized for plant gas rates
- Utilities (steam, chilled water, nitrogen, power) confirmed against plant supply

## Bottom line

The chemistry that works in a 5 L flask will usually work in a 5 KL reactor. What changes is the equipment around it: less cooling area per cubic metre, slower mixing, deeper cakes and liquids, and longer holds. Find those limits on a pilot skid that behaves like the plant, size the plant from that data, and the start-up is far more likely to hit design throughput in the first month.

If you are moving a product from lab or pilot to plant scale, send your process data to SEMCO and our engineers will review the scale-up risks and the reactor, separation and solvent recovery equipment it needs.

## Frequently asked questions

Why does a reaction that was safe in the lab overheat in the plant?

Because heat removal scales with jacket area and heat generation scales with volume. Going from a 5 L flask to a 5 KL reactor of similar shape cuts the area per cubic metre roughly tenfold. A dosing rate that the lab flask could cool easily can outrun the plant jacket, so unreacted material builds up and the temperature climbs.

How do you work out the safe dosing time at plant scale?

Divide the heat the dosed reagent will release by the cooling capacity of the plant reactor (U × A × ΔT), then add margin. For example, 300 kJ/kg released into a 5 KL batch with about 25 kW of cooling per cubic metre needs about 3.3 hours, against about 30 minutes in a lab flask.

What size should a pilot plant be?

Large enough to reproduce the plant's limiting steps: typically a 50 to 500 L reactor with a real jacket, a condenser and receiver, a vacuum system, and a filter or filter dryer with a realistic cake depth. The aim is not volume; it is to make the same heat transfer, mixing and separation limits show up before the plant is built.

Which steps are most often underestimated on scale-up?

Filtration and drying, phase separation, solvent swaps and distillation, and heat-up and cool-down times. These are fast in the lab because the layers are thin and the surfaces are large relative to the volume. In the plant they often set the batch cycle time.

Who manufactures chemical reactors & vessels in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds chemical reactors & vessels, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Scale-UpPilot PlantSpecialty ChemicalsBatch ReactorHeat TransferFiltrationTurnkey Projects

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

[Reactor sizing and batch cycle timeBatch, CSTR and tubular reactor volume from throughput and kinetics, full batch cycle time, heat of reaction and jacket or limpet duty check.](https://semcogroups.com/tools/reactor-sizing-calculator) [Heat exchanger LMTD and area calculatorHeat duty, missing outlet temperature, LMTD, F-correction and the heat transfer area you need.](https://semcogroups.com/tools/heat-exchanger-calculator)

## Related Engineering Articles

- [Optimization of Multi-Effect Evaporators in Zero Liquid Discharge Plants](https://semcogroups.com/blog/optimization-of-multi-effect-evaporators-in-zero-liquid-discharge-plants)
- [Jacket vs Limpet Coil vs Internal Coil for Reactor Heating and Cooling](https://semcogroups.com/blog/jacket-vs-limpet-coil-vs-internal-coil-reactors)
- [Turnkey Reaction Engineering for Fatty Alcohol Ethoxylates: Kinetics, EO Safety, and Reactor Scale-Up](https://semcogroups.com/blog/ethoxylation-plant-engineering-for-surfactants)
- [Customized MEE & ATFD Systems for Fine & Specialty Chemicals](https://semcogroups.com/blog/zld-for-specialty-chemical-manufacturing-plants)
- [Designing SCADA Architecture for Turnkey ZLD Plants](https://semcogroups.com/blog/designing-scada-architecture-turnkey-zld-plants)
- [Turnkey vs Split Equipment Procurement: Cost, Risk and When Each Works](https://semcogroups.com/blog/turnkey-epc-vs-split-equipment-procurement)

[Original page](https://semcogroups.com/blog/pilot-plant-to-turnkey-plant-scale-up-checklist)
