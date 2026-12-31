[Back to all articles](https://semcogroups.com/blog)

Zero Liquid Discharge

# Design Standards for ZLD Plants in India: Codes, Rules and Checks

27 December 20265 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

No single code covers a whole ZLD plant in India. Vessels normally follow ASME Section VIII, heat exchangers TEMA, piping ASME B31.3 and panels IEC 61439. Pollution rules decide what must be measured and where the salt goes. The most useful standard is your own design basis: the worst-case effluent, not the average.

In this article

1. [Which engineering codes apply to each part?](https://semcogroups.com/blog/zld-plant-design-standards-codes-india#which-engineering-codes-apply-to-each-part)
2. [Which pollution rules shape the design?](https://semcogroups.com/blog/zld-plant-design-standards-codes-india#which-pollution-rules-shape-the-design)
3. [What should the design basis contain?](https://semcogroups.com/blog/zld-plant-design-standards-codes-india#what-should-the-design-basis-contain)
4. [How do the stages fit together? A 100 KLD example](https://semcogroups.com/blog/zld-plant-design-standards-codes-india#how-do-the-stages-fit-together-a-100-kld-example)
5. [How should materials be chosen?](https://semcogroups.com/blog/zld-plant-design-standards-codes-india#how-should-materials-be-chosen)
6. [Checklist: reviewing a ZLD offer](https://semcogroups.com/blog/zld-plant-design-standards-codes-india#checklist-reviewing-a-zld-offer)
7. [Common mistakes](https://semcogroups.com/blog/zld-plant-design-standards-codes-india#common-mistakes)
8. [Bottom line](https://semcogroups.com/blog/zld-plant-design-standards-codes-india#bottom-line)
9. [Frequently asked questions](https://semcogroups.com/blog/zld-plant-design-standards-codes-india#faq)

> **Quick answer.** Three sets of rules apply to a ZLD plant. **Engineering codes** say how to build it safely. **Pollution rules** say what to measure and where the salt goes. **Your design basis** says what it must handle. Most ZLD plants that fail were built to the right codes on the wrong design basis.

Buyers often ask for "a ZLD plant as per standard". There is no such single standard. This page lists the codes and rules that do apply, what each one covers, and a checklist you can use to review any supplier's offer.

## Which engineering codes apply to each part?

| Part of the plant | Usual code or standard | What to ask for |
| --- | --- | --- |
| Separators, vacuum vessels | ASME Section VIII Div. 1 | Thickness calculation for full vacuum |
| Calandrias, condensers, preheaters | TEMA (class C or B) with ASME VIII | Tube thickness and tube joint type |
| Process piping | ASME B31.3 | Line list with material and schedule |
| Steam piping from a boiler | Indian Boiler Regulations (IBR), where applicable | IBR papers for pipes, valves and fittings |
| Storage tanks | API 650 principles or IS 803 | Plate thickness, vent size |
| Dryer jacket (ATFD) | ASME Section VIII Div. 1 | Jacket hydrotest record |
| Panels | IEC 61439 | Type of assembly, IP rating |
| Welding | ASME Section IX | Welder and procedure records |

Codes set the minimum. They do not say whether the evaporator will scale, foam or choke. That is the job of the design basis.

## Which pollution rules shape the design?

**Consent conditions.** The consent to establish and consent to operate from your State Pollution Control Board come first. They state whether ZLD is required and which streams it covers. Design to the consent text, not to a general idea of ZLD.

**Monitoring.** CPCB's guidelines for online effluent monitoring ask units claiming ZLD to install a camera and a flow meter at the discharge point ( [CPCB reply to the National Green Tribunal, 2025](https://www.greentribunal.gov.in/sites/default/files/news_updates/Reply%20by%20R-2%20in%20OA%20No.47-2025%20(page%20nos.127-141).pdf)). CPCB also asks for a separate flow meter on each stream, so that low-TDS and high-TDS effluent do not share one ( [CPCB data submission note](https://cpcb.nic.in/upload/thrust-area/ocems_data_submission.pdf)). Plan the meter positions and straight pipe lengths at layout stage.

**Salt and sludge.** Evaporator salt is usually treated as hazardous waste. Under the 2016 rules, storage at site is limited to 90 days in most cases, with records kept ( [Tamil Nadu Pollution Control Board summary](https://tnpcb.gov.in/hazardous-waste-rules.php)). So the plant needs a covered, lined storage area with a drain back to the feed tank.

> **Check the date.** Rules and state conditions change. Confirm the current text with your board or consultant before you freeze the design.

## What should the design basis contain?

A one-page design basis prevents most disputes. It should state:

1. **Flow:** average and peak, in KLD, and hours of operation per day.
2. **Analysis:** at least three samples from different production weeks. Include TDS, chloride, sulphate, calcium, magnesium, silica, COD, oil, ammonia and pH.
3. **Worst case:** the sample that sets materials and scaling, marked clearly.
4. **Water quality needed:** what the recovered water will be used for.
5. **Salt condition:** moisture limit, and whether it goes to disposal or reuse.
6. **Utilities:** steam pressure at the plant, power, cooling water temperature in May.
7. **Future load:** planned expansion, so that space and pipe sizes allow it.

Working on this in your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Design%20Standards%20for%20ZLD%20Plants%20in%20India%3A%20Codes%2C%20Rules%20and%20C) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Design%20Standards%20for%20ZLD%20Plants%20in%20India%3A%20Codes%2C%20Rules%20and%20Checks.)

## How do the stages fit together? A 100 KLD example

Take 100 KLD of effluent with 10,000 mg/L of dissolved solids. That is 1,000 kg of salt a day.

| Stage | In | Out | What it does |
| --- | --- | --- | --- |
| RO | 100 KLD at 1% | 25 KLD reject at 4% | Recovers 75 KLD at low energy |
| MEE or MVR | 25 KLD at 4% | 2.5 t/day at 40% | Evaporates 22.5 t/day |
| ATFD | 2.5 t/day at 40% | 1.05 t/day at 5% moisture | Evaporates 1.45 t/day |

Two design lessons sit in this table. The dryer handles only about 1.5% of the water, yet it uses the most steam per litre, so concentrate as far as the salt allows before it. And if RO recovery falls from 75% to 60%, the evaporator load rises from 25 to 40 KLD. That is a 60% increase, so **RO recovery must be proved, not assumed**. You can test your own figures in the [ZLD plant estimator](https://semcogroups.com/tools/zld-plant-estimator).

## How should materials be chosen?

Choose for the last effect and the dryer, where chloride and temperature are highest.

| Condition in the concentrate | Common choice |
| --- | --- |
| Chloride below about 1,000 mg/L, neutral pH | SS 316L |
| Chloride up to about 10,000–20,000 mg/L, moderate temperature | Duplex 2205 |
| Higher chloride, hot, crystallising | Super duplex, or titanium tubes |
| Strong acid, or acid with chloride | Neutralise first; Hastelloy only where you cannot |

These are starting points. Temperature, pH, oxygen and deposits all shift the limits, so ask for the reasoning, not only the grade. Our [comparison of SS 316L and duplex 2205](https://semcogroups.com/blog/stainless-steel-316l-vs-duplex-2205-for-mee) explains the difference.

## Checklist: reviewing a ZLD offer

- Design basis attached and signed by both sides
- Worst-case analysis used for materials and boiling point rise
- Steam and power stated per KL, at your steam pressure
- Spare capacity stated (15–25% on heating area is common)
- Cleaning method and time per clean included in the daily capacity
- A plan for the days when the evaporator is down, such as feed tank storage
- Vessel, exchanger and IBR documents listed
- Meters and camera positions shown on the drawing
- Salt storage area and drain included
- Performance test: what is measured, for how long, and by whom

## Common mistakes

- **Designing on the average sample.** The plant then fails in the weeks with high COD or hardness.
- **Leaving out pre-treatment.** Hardness and silica that are not removed become scale inside the evaporator.
- **No standby for small pumps.** A single transfer pump can stop the whole plant.
- **Treating the salt as an afterthought.** Handling, bagging and storage need space and money.

## Bottom line

Use ASME, TEMA and IEC codes for the equipment, your consent for the monitoring and salt, and a signed worst-case design basis for everything else. If you are planning or repairing a ZLD system, look at our [ZLD plant page](https://semcogroups.com/process/technology/zero-liquid-discharge) and [MEE page](https://semcogroups.com/process/equipment/multi-effect-evaporator), or ask for a [free plant performance audit](https://semcogroups.com/plant-performance-audit). Send us your effluent analysis and consent conditions, and we will comment on the scheme.

## Frequently asked questions

Is there one Indian standard for ZLD plant design?

No. CPCB has published guidelines on zero liquid discharge and on online monitoring, but not a design code. Equipment is designed to engineering codes such as ASME Section VIII, TEMA and ASME B31.3, and the consent issued by the State Pollution Control Board sets the operating conditions.

What monitoring does a ZLD plant need?

CPCB's guidelines ask units that claim zero liquid discharge to install a camera and a flow meter at the discharge point. Many consents also ask for meters on fresh water, effluent to the ZLD plant and recovered water. Read your own consent, because state boards add conditions.

How is salt from a ZLD plant disposed of?

Mixed salt from an evaporator or dryer is generally handled as hazardous waste and sent to an authorised disposal facility. The Hazardous Waste Rules, 2016 allow storage at site for up to 90 days in most cases. A single clean salt may be reusable, if your board permits it.

Which material standard suits ZLD evaporators?

There is no fixed grade. SS 316L suits low-chloride feeds, duplex 2205 suits moderate to high chloride, and super duplex or titanium tubes suit hot, concentrated chloride brine. The choice follows chloride, pH and temperature in the last effect, not in the feed tank.

Who designs and builds ZLD plants in Pune?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds ZLD plants with evaporators, dryers and vacuum systems from its own factories in the Pune and Solapur districts, and can also supply the evaporation section alone.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:ZLDDesign StandardsASMECPCBComplianceIndia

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

[Zero liquid discharge (ZLD) plantsEffluent to reusable water and dry salts with MEE or MVR evaporators and ATFD.](https://semcogroups.com/process/technology/zero-liquid-discharge)

## Free tools for this topic

[ZLD plant sizing estimatorFrom effluent flow and TDS to RO reject, evaporator load, salt generated and daily running cost.](https://semcogroups.com/tools/zld-plant-estimator) [Pressure vessel thickness (ASME VIII-1)Shell and head thickness under internal pressure, corrosion allowance, plate selection and MAWP.](https://semcogroups.com/tools/pressure-vessel-thickness-calculator)

## Related Engineering Articles

- [CETP Zero Liquid Discharge Design Standards for Industrial Parks](https://semcogroups.com/blog/zld-for-chemical-industrial-parks-common-effluent)
- [Zero Liquid Discharge Systems for Textile & Dyeing Unit Effluents: Engineering Guide](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide)
- [Stainless Steel 316L vs. Duplex 2205 for MEE & ZLD Evaporators](https://semcogroups.com/blog/stainless-steel-316l-vs-duplex-2205-for-mee)
- [Automated Multi-Tank CIP Systems for Dairy & Beverage Lines: Engineering & Sanitary Design Guide](https://semcogroups.com/blog/cip-systems-for-hygiene-beverage-bottling-plants)

[Original page](https://semcogroups.com/blog/zld-plant-design-standards-codes-india)
