[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Pressure Vessel Design to ASME Section VIII: Steps and Example

Updated 27 December 20265 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Pressure vessel design to ASME Section VIII Division 1 starts from design pressure, design temperature, material and corrosion allowance. A 2 m carbon steel vessel at 8 bar(g) needs a shell of about 9.9 mm with spot radiography, including 3 mm for corrosion, so a 10 mm plate just meets the code and 12 mm gives a margin.

SEMCO designs and builds this

[Pressure Vessels manufacturer in Pune, India](https://semcogroups.com/process/equipment/pressure-vessel)

Specifications, sizes we build, and a budget quote for your duty.

[View Pressure Vessels](https://semcogroups.com/process/equipment/pressure-vessel)

In this article

01. [Step 1: Set the design conditions](https://semcogroups.com/blog/pressure-vessel-engineering-guide#step-1-set-the-design-conditions)
02. [Step 2: Choose the material](https://semcogroups.com/blog/pressure-vessel-engineering-guide#step-2-choose-the-material)
03. [Step 3: Calculate the shell](https://semcogroups.com/blog/pressure-vessel-engineering-guide#step-3-calculate-the-shell)
04. [Step 4: Choose and calculate the heads](https://semcogroups.com/blog/pressure-vessel-engineering-guide#step-4-choose-and-calculate-the-heads)
05. [Step 5: Reinforce the openings](https://semcogroups.com/blog/pressure-vessel-engineering-guide#step-5-reinforce-the-openings)
06. [Step 6: Test and document](https://semcogroups.com/blog/pressure-vessel-engineering-guide#step-6-test-and-document)
07. [Which Indian rules may apply?](https://semcogroups.com/blog/pressure-vessel-engineering-guide#which-indian-rules-may-apply)
08. [Relief valve: the last line](https://semcogroups.com/blog/pressure-vessel-engineering-guide#relief-valve-the-last-line)
09. [Bottom line](https://semcogroups.com/blog/pressure-vessel-engineering-guide#bottom-line)
10. [Frequently asked questions](https://semcogroups.com/blog/pressure-vessel-engineering-guide#faq)

> **Quick answer.** Fix four inputs: design pressure, design temperature, material and corrosion allowance. The code formula then gives the thickness. The amount of radiography you choose changes that thickness, and nozzles, supports and vacuum often matter more than the shell itself.

This guide takes one vessel through the main steps: a **2,000 mm inside diameter carbon steel receiver for 6 bar(g) operation at 120 °C**. It is for understanding and for checking offers. The final calculation belongs to a qualified designer using the current code edition.

## Step 1: Set the design conditions

| Input | How to choose it | Our example |
| --- | --- | --- |
| Design pressure | Highest operating pressure plus a margin, often 10% or 1.5–2 bar | 8 bar(g) = 0.8 MPa |
| Design temperature | Highest metal temperature, plus a margin | 150 °C |
| Lowest metal temperature | Coldest start-up, or sudden pressure release | 0 °C |
| Vacuum | Can it cool down closed, or be pumped out? | Full vacuum |
| Corrosion allowance | Corrosion rate × life | 3 mm |

> **The forgotten case is vacuum.** A vessel full of steam that is closed and cooled can collapse. If this can happen, design for full vacuum or fit protection, and write it on the data sheet.

## Step 2: Choose the material

| Material | Suits | Note |
| --- | --- | --- |
| SA-516 Gr. 70 | Steam, air, oils, many solvents | Low cost; needs a corrosion allowance |
| SA-240 304 / 304L | Clean and food products | Avoid hot chlorides |
| SA-240 316L | Organic acids, mild chlorides | Common in chemical plants |
| Duplex 2205 | Chloride brines | Higher strength, thinner wall |

SA-516 Gr. 70 has an allowable stress of about **138 MPa** at our design temperature.

## Step 3: Calculate the shell

_t_ =_P_ _R__S_ _E_ −0.6 _P_

Use the corroded radius: 1,000 + 3 = 1,003 mm. With spot radiography, E = 0.85:

_t_ =0.8×1003138×0.85−0.6×0.8=6.9mm

Add 3 mm for corrosion and you need **9.9 mm**.

**What radiography does to the plate:**

| Radiography | Joint efficiency | Thickness with corrosion allowance |
| --- | --- | --- |
| None | 0.70 | 11.3 mm |
| Spot | 0.85 | 9.9 mm |
| Full | 1.00 | 8.8 mm |

Full radiography costs more in testing but may save a plate size on a large vessel. On small vessels it rarely pays, unless the service requires it, as lethal service does.

A 10 mm plate meets the pressure case on paper, but plate tolerance, forming and the vacuum case are still to be checked. Here a designer would normally move to **12 mm**, or add stiffening rings.

Pressure vessels for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Pressure%20Vessel%20Design%20to%20ASME%20Section%20VIII%3A%20Steps%20and%20Examp) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Pressure%20Vessel%20Design%20to%20ASME%20Section%20VIII%3A%20Steps%20and%20Example.)

## Step 4: Choose and calculate the heads

| Head | Thickness compared with the shell | Use |
| --- | --- | --- |
| Hemispherical | About half | High pressure, large vessels |
| 2:1 ellipsoidal | About the same | Most process vessels |
| Torispherical (dished) | About 1.7 times for the usual shape | Low pressure |
| Flat | Many times | Small diameters only |

For a one-piece 2:1 ellipsoidal head with E = 1.0:

_t_ =_P_ _D_2 _S_ _E_ −0.2 _P_=0.8×20062×138−0.16=5.8mm

Add 3 mm for corrosion to get 8.8 mm. Heads thin by about 10–15% at the knuckle during forming, so order **12 mm nominal** and state the **minimum thickness after forming**.

## Step 5: Reinforce the openings

Every nozzle removes metal that was carrying load. The code asks you to replace that area nearby, using spare shell thickness, spare nozzle thickness or a pad. Three habits save trouble:

- Keep nozzles out of the head knuckle and away from main weld seams.
- Use thicker nozzle necks instead of pads for hot or cyclic service, because pads trap heat and crack.
- Give pads a tell-tale hole, so leaks show.

Also check **external loads from pipes**. A stiff pipe can overload a nozzle that is perfectly safe for pressure.

## Step 6: Test and document

**Hydrotest:** at least 1.3 × the allowable working pressure × a stress ratio. For our vessel that is about 1.3 × 8 = **10.4 bar(g)** as a minimum, held while every weld is inspected. For stainless steel use low-chloride water, usually below 50 ppm, and drain and dry it at once.

**Ask for these papers with the vessel:**

- Design calculation with code edition
- As-built drawing with the nameplate data
- Material test certificates matched to plate numbers
- Welding procedures and welder qualifications (ASME Section IX)
- Radiography or ultrasonic reports
- Hydrotest certificate with calibrated gauges
- Third-party inspection release, if ordered

## Which Indian rules may apply?

- **Compressed gas storage:** the SMPV (Unfired) Rules, 2016 cover storage and transport of compressed gases in pressure vessels ( [PESO procedure, December 2024](https://peso.gov.in/web/sites/default/files/2024-12/SOP%20for%20SMPV%28U%29%20Rules%2C%202016-Final%20-%2002.12.2024.pdf)). Vessels that are part of a processing plant are generally exempt, with conditions ( [Rule 3](https://future.indiankanoon.org/doc/166908556/)).
- **Steam:** vessels and pipes connected to a boiler may come under the Indian Boiler Regulations.
- **State factory rules:** most states require periodic examination of pressure plant by a competent person.

## Relief valve: the last line

A vessel is only as safe as its relief path. Size the valve for the worst realistic case, such as fire, a blocked outlet or a failed regulator. Set it no higher than the allowable working pressure, and never put a closed valve in front of it. See [relief valve sizing basics](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels) and the [safety valve calculator](https://semcogroups.com/tools/safety-valve-sizing-calculator).

## Bottom line

The formula is short; the judgement is in the inputs. Get pressure, temperature, vacuum and corrosion right, and check nozzles as carefully as the shell. Try your own figures in the [pressure vessel thickness calculator](https://semcogroups.com/tools/pressure-vessel-thickness-calculator), or see our [pressure vessel page](https://semcogroups.com/process/equipment/pressure-vessel). Send us your data sheet, and we will check it and quote.

## Frequently asked questions

How is the shell thickness of a pressure vessel calculated?

For a cylinder under internal pressure, thickness equals P times R divided by (S times E minus 0.6 P), then add corrosion allowance. P is design pressure, R the inside radius in the corroded condition, S the allowable stress at design temperature and E the weld joint efficiency.

What is joint efficiency?

It is the credit given to a welded seam, based on how much of it is radiographed. For a double-welded butt joint in Division 1 it is 1.0 with full radiography, 0.85 with spot radiography and 0.70 with none. A lower value means thicker plate.

What is the hydrotest pressure under ASME Section VIII Div. 1?

At least 1.3 times the maximum allowable working pressure, multiplied by the ratio of allowable stress at test temperature to that at design temperature. The older factor was 1.5.

Do pressure vessels in India need PESO approval?

Vessels that store or transport compressed gas and hold more than 1,000 litres of water capacity come under the Static and Mobile Pressure Vessels (Unfired) Rules, 2016. Vessels that form part of a processing plant are generally exempt, with conditions. Confirm your case with PESO or a competent person.

Who manufactures pressure vessels in Pune?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and fabricates pressure vessels, receivers, separators and reactor shells in carbon steel, stainless steel and duplex, to ASME Section VIII Division 1 or as specified.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Pressure Vessel DesignASME Section VIIIShell ThicknessHydrotestMAWPPESO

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

[Pressure VesselsView specifications and request a quote](https://semcogroups.com/process/equipment/pressure-vessel)

## Free tools for this topic

[Pressure vessel thickness (ASME VIII-1)Shell and head thickness under internal pressure, corrosion allowance, plate selection and MAWP.](https://semcogroups.com/tools/pressure-vessel-thickness-calculator)

## Related Engineering Articles

- [Shell and Tube Heat Exchanger Design: Steps and Worked Example](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide)
- [Distillation Column Design Steps with a Worked Example](https://semcogroups.com/blog/distillation-column-engineering-guide)
- [Calculating Pressure Drop in Shell and Tube Heat Exchangers](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers)
- [Flash Vessel Integration for Energy Savings in Continuous Processes](https://semcogroups.com/blog/flash-vessel-energy-savings)

[Original page](https://semcogroups.com/blog/pressure-vessel-engineering-guide)
