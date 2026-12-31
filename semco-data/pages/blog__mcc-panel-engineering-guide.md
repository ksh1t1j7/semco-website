[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# MCC Panel Design: Load List, Busbar, Fault Level and Starters

Updated 27 December 20265 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Design an MCC panel from the load list. Add the motor ratings, apply a demand factor to get the incomer current, and check the transformer's fault level to set the busbar and breaker rating. Then choose a starter for each motor and a form of separation. A 158 kW process plant needs an incomer of about 400 A.

SEMCO designs and builds this

[MCC Panel manufacturer in Pune, India](https://semcogroups.com/process/equipment/mcc-panel)

Specifications, sizes we build, and a budget quote for your duty.

[View MCC Panel](https://semcogroups.com/process/equipment/mcc-panel)

In this article

01. [Step 1: Make the load list](https://semcogroups.com/blog/mcc-panel-engineering-guide#step-1-make-the-load-list)
02. [Step 2: Size the incomer](https://semcogroups.com/blog/mcc-panel-engineering-guide#step-2-size-the-incomer)
03. [Step 3: Check the fault level](https://semcogroups.com/blog/mcc-panel-engineering-guide#step-3-check-the-fault-level)
04. [Step 4: Choose a starter for each motor](https://semcogroups.com/blog/mcc-panel-engineering-guide#step-4-choose-a-starter-for-each-motor)
05. [Step 5: Protect each motor](https://semcogroups.com/blog/mcc-panel-engineering-guide#step-5-protect-each-motor)
06. [Step 6: Choose the form of separation](https://semcogroups.com/blog/mcc-panel-engineering-guide#step-6-choose-the-form-of-separation)
07. [Step 7: Deal with heat](https://semcogroups.com/blog/mcc-panel-engineering-guide#step-7-deal-with-heat)
08. [Order checklist](https://semcogroups.com/blog/mcc-panel-engineering-guide#order-checklist)
09. [Bottom line](https://semcogroups.com/blog/mcc-panel-engineering-guide#bottom-line)
10. [Frequently asked questions](https://semcogroups.com/blog/mcc-panel-engineering-guide#faq)

> **Quick answer.** Four numbers define an MCC panel: the **total running load**, the **incomer current**, the **fault level** at that point, and the **ambient temperature**. Everything else, including busbar size, breaker rating and starter type, follows from them.

A motor control centre (MCC) holds the starters for the motors of a plant in one panel. This guide designs one for a real type of duty, a small evaporator and dryer plant, so that you can repeat the steps for your own list.

## Step 1: Make the load list

| Motor | Rating | Starter |
| --- | --- | --- |
| Feed pump | 5.5 kW | Direct-on-line |
| Recirculation pump 1 | 30 kW | Variable speed drive |
| Recirculation pump 2 | 30 kW | Variable speed drive |
| Recirculation pump 3 | 22 kW | Star-delta or soft starter |
| Condensate pump | 3.7 kW | Direct-on-line |
| Vacuum pump | 15 kW | Star-delta |
| Cooling water pump | 18.5 kW | Star-delta |
| Cooling tower fan | 7.5 kW | Direct-on-line |
| Dryer rotor | 22 kW | Variable speed drive |
| Dosing and small loads | 4 kW | Direct-on-line |
| **Connected load** | **158.2 kW** |  |

Leave standby motors out of the running total, but give each one a feeder.

## Step 2: Size the incomer

_I_ =_P_ × _D_ _F_η×cosφ×√3× _V_

With a demand factor of 0.8, efficiency of 0.92, power factor of 0.85 and 415 V:

- Running demand: 158.2 × 0.8 ÷ 0.92 = **138 kW**
- Apparent power: 138 ÷ 0.85 = **162 kVA**
- Current: 162 ÷ (√3 × 0.415) = **225 A**

Add 25% for growth and you get 281 A. A 400 A incomer and busbar leaves room, and allows for the panel running hot. A 315 A incomer would work on paper with little to spare.

## Step 3: Check the fault level

The panel must survive the largest short circuit the transformer can feed. A quick upper limit is:

_I_ _s_ _c_=_I_ _r_ _a_ _t_ _e_ _d_% _Z_/100

| Transformer | Impedance | Fault current at 415 V terminals |
| --- | --- | --- |
| 500 kVA | 4.75% | About 14.6 kA |
| 1,000 kVA | 5% | About 27.8 kA |
| 1,600 kVA | 6.25% | About 35.6 kA |

Cables reduce this a little; running motors add to it. So a panel near a 1,000 kVA transformer is normally ordered at **35 kA for one second**. Ask for the type test report or design verification under IEC 61439 at that rating. The words "suitable for 35 kA" are not enough.

MCC panel for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20MCC%20Panel%20Design%3A%20Load%20List%2C%20Busbar%2C%20Fault%20Level%20and%20Starter) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20MCC%20Panel%20Design%3A%20Load%20List%2C%20Busbar%2C%20Fault%20Level%20and%20Starters.)

## Step 4: Choose a starter for each motor

| Starter | Starting current | Use it for | Watch |
| --- | --- | --- | --- |
| Direct-on-line | 6–8 times full load | Small motors, usually up to 7.5–11 kW | Voltage dip |
| Star-delta | About one-third of that | Pumps and fans that start lightly loaded | Current jump at change-over |
| Soft starter | 2.5–4 times | Belt drives, large pumps, water hammer | No speed control in running |
| Variable speed drive | About 1–1.5 times | Flow control, agitators, dryer rotors | Heat and harmonics |

**Agitators and dryer rotors** often start under load. A star-delta starter gives only about one-third of full starting torque, so these motors usually need a drive or a soft starter sized for the duty.

## Step 5: Protect each motor

Full load currents at 415 V are roughly 10 A for 5.5 kW, 26 A for 15 kW, 38 A for 22 kW and 52 A for 30 kW. For each feeder specify:

- A breaker for short circuit protection, at the full fault rating of the panel
- A contactor of category AC-3, or AC-4 where the motor is jogged
- An overload relay set to the motor's nameplate current, class 10 for normal starts and class 20 or 30 for heavy ones
- Single-phasing and earth fault protection
- A dry-run or low-current trip for pumps with mechanical seals

**Type 1 or Type 2 coordination?** With Type 1, a short circuit may destroy the contactor and relay. With Type 2, the starter must remain usable. Ask for Type 2 on every motor whose failure stops the plant, and ask for the maker's tested combination table as proof.

## Step 6: Choose the form of separation

| Form | What is separated | Suits |
| --- | --- | --- |
| Form 2 | Busbars from the feeders | Small skids |
| Form 3 | Also feeders from each other | Most batch plants |
| Form 4 | Also the outgoing cable terminals | Continuous plants that cannot be shut down |

Separation limits the spread of a fault and makes work on one feeder safer. It does not make live work safe. Isolate and lock out wherever the plant allows it.

## Step 7: Deal with heat

A drive loses about 3% of its rating as heat. Two 30 kW drives and one 22 kW drive together give off about 2.5 kW, which needs roughly 760 m³/h of air for a 10 °C rise:

_Q_ =3.1×_P_ _l_ _o_ _s_ _s_Δ _T_=3.1×246010≈760m3/h

In a room at 45 °C, fans alone will not hold the drives within their limits. Cool the room, derate the drives, or use closed panels with air conditioners.

## Order checklist

- Load list with duty and standby marked
- Incomer rating and fault level in kA for one second
- Busbar material (copper or aluminium) and temperature rise limit
- Form of separation and IP rating (IP 42 in a clean room, IP 54 in dust)
- Coordination type for each feeder
- Ambient temperature used for derating
- Signals to the PLC: running, trip, remote, start
- 20% spare feeders or space
- Routine test certificate and verified fault rating

## Bottom line

Start from the load list, fix the incomer and fault level, then choose starters motor by motor. For the panel, see our [MCC panel page](https://semcogroups.com/process/equipment/mcc-panel); for the automation above it, read [how to specify a PLC panel](https://semcogroups.com/blog/plc-panel-engineering-guide). Send us your motor list and transformer rating, and we will size the panel with you.

## Frequently asked questions

How do I size the incomer of an MCC panel?

Add the kW of all running motors, multiply by a demand factor of about 0.8, divide by efficiency and power factor to get kVA, then convert to amps at 415 V. Add 20–25% for growth and choose the next standard breaker size.

What is Type 2 coordination?

After a short circuit, a Type 2 starter must be fit for further use. Light welding of the contactor contacts is allowed if they separate easily. A Type 1 starter may need parts replaced. Type 2 costs more and suits motors that must restart quickly.

Is Form 4 separation always needed?

No. Form 4 separates the busbars, each feeder and its cable terminals, so one feeder can be worked on with less risk while others run. It suits continuous plants. Small skids and batch plants that can be isolated often use Form 2 or Form 3 at lower cost.

Should variable speed drives be inside the MCC?

Small drives can be, if each compartment is ventilated. A drive gives off about 3% of its rating as heat, so a 30 kW drive releases about 900 W. Larger drives are usually kept in a separate, cooled panel.

What is the difference between an MCC and a PCC?

A power control centre (PCC) takes the main supply from the transformer and feeds large loads and other panels. An MCC is fed from the PCC and holds the starters for individual motors.

Who manufactures MCC panel in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds MCC panel, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:MCC PanelMotor Control CentreType 2 CoordinationForm 4Fault LevelIEC 61439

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

[MCC PanelView specifications and request a quote](https://semcogroups.com/process/equipment/mcc-panel)

## Related Engineering Articles

- [LT Panel Design & Engineering Guide: Specifications, Busbar Sizing, and Component Selection](https://semcogroups.com/blog/lt-panel-engineering-guide)
- [PLC Panel Specification for Process Plants: I/O, Power and Cooling](https://semcogroups.com/blog/plc-panel-engineering-guide)
- [Level Control Strategies for Foaming Liquids in Evaporators](https://semcogroups.com/blog/level-control-strategies-foaming-liquids-evaporators)
- [Instruments Control Panel: Comprehensive Engineering Design and Automation Architecture](https://semcogroups.com/blog/instruments-control-panel-engineering-guide)
- [Determining the Right Motor HP for Industrial Mixers and Reactors: A Comprehensive Engineering Guide](https://semcogroups.com/blog/determining-right-motor-hp-industrial-mixers-reactors)

[Original page](https://semcogroups.com/blog/mcc-panel-engineering-guide)
