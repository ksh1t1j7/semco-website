[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Agitator Design: Impeller Choice, Speed, Power and Shaft

Updated 27 December 20265 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Agitator design starts with the duty: blending, suspending solids, dispersing gas or moving heat. The duty and viscosity choose the impeller; the duty sets the speed; speed and diameter set the power. A 5 KL reactor blending a thin liquid with a 720 mm pitched-blade turbine at 100 rpm draws about 1.2 kW and usually gets a 2.2 kW motor.

SEMCO designs and builds this

[Agitators manufacturer in Pune, India](https://semcogroups.com/process/equipment/agitator)

Specifications, sizes we build, and a budget quote for your duty.

[View Agitators](https://semcogroups.com/process/equipment/agitator)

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

01. [Step 1: What is the agitator's real job?](https://semcogroups.com/blog/agitator-engineering-guide#step-1-what-is-the-agitator-s-real-job)
02. [Step 2: Which impeller suits the duty?](https://semcogroups.com/blog/agitator-engineering-guide#step-2-which-impeller-suits-the-duty)
03. [Step 3: What size and speed?](https://semcogroups.com/blog/agitator-engineering-guide#step-3-what-size-and-speed)
04. [Step 4: Calculate the power](https://semcogroups.com/blog/agitator-engineering-guide#step-4-calculate-the-power)
05. [Step 5: Choose the motor](https://semcogroups.com/blog/agitator-engineering-guide#step-5-choose-the-motor)
06. [Step 6: Check the shaft and seal](https://semcogroups.com/blog/agitator-engineering-guide#step-6-check-the-shaft-and-seal)
07. [What goes wrong, and what to check first](https://semcogroups.com/blog/agitator-engineering-guide#what-goes-wrong-and-what-to-check-first)
08. [What to send for a quotation](https://semcogroups.com/blog/agitator-engineering-guide#what-to-send-for-a-quotation)
09. [Bottom line](https://semcogroups.com/blog/agitator-engineering-guide#bottom-line)
10. [Frequently asked questions](https://semcogroups.com/blog/agitator-engineering-guide#faq)

> **Quick answer.** Decide what the agitator must do, choose the impeller for that duty and viscosity, set the speed, calculate the power, add a margin for the motor, then check the shaft. Doing it in the other order, starting from a motor size, is why many tanks are badly mixed or waste power.

## Step 1: What is the agitator's real job?

A tank usually has one duty that is harder than the others. Design for that one and check the rest.

| Duty | How you know it is working | What controls it |
| --- | --- | --- |
| Blending thin liquids | Samples from top and bottom agree | Flow from the impeller |
| Suspending solids | Nothing rests on the bottom for more than a second or two | Speed and distance from the base |
| Dispersing gas | Fine bubbles, no surging | Power per volume |
| Mixing two liquids that do not mix | Even droplet size | Tip speed |
| Heating or cooling | Batch time met | Flow past the wall |
| Thick products | No dead zones, no hot layer on the wall | Close-clearance impeller |

## Step 2: Which impeller suits the duty?

| Impeller | Viscosity range | Power number\* | Best at |
| --- | --- | --- | --- |
| Hydrofoil | Up to about 3,000 cP | About 0.3 | Blending, light solids, low power |
| Pitched blade, 45°, four blades | Up to about 10,000 cP | About 1.3 | General duty, solids, heat transfer |
| Rushton (flat disc) turbine | Up to about 5,000 cP | About 5 | Gas dispersion |
| Propeller | Up to about 2,000 cP | About 0.35 | Small tanks, high speed |
| Anchor | 5,000–50,000 cP | Falls as viscosity rises | Wall heat transfer |
| Helical ribbon | Above about 50,000 cP | Falls as viscosity rises | Very thick products |

\*In turbulent flow with baffles. Exact values depend on blade width and clearance.

Many reactors change duty during the batch. If a product starts thin and ends thick, design for the end condition and add a variable speed drive, or combine an anchor with a fast central impeller.

## Step 3: What size and speed?

Good starting points for a baffled tank with thin liquid:

- Impeller diameter: 0.33–0.45 of the tank diameter
- Distance from the bottom: one-quarter to one-third of the tank diameter
- Second impeller when liquid depth is more than about 1.2–1.3 times the diameter
- Tip speed: 2–3 m/s for gentle blending, 3–5 m/s for general duty, 5–6 m/s and above for dispersion

_v_ _t_ _i_ _p_=π× _D_ × _N_

Solids suspension needs its own check, because the speed depends on particle size and density. Use the [solids suspension calculator](https://semcogroups.com/tools/solids-suspension-calculator).

## Step 4: Calculate the power

First check the flow regime with the Reynolds number:

_R_ _e_ =ρ _N_ _D_ 2μ

Above about 10,000 the flow is turbulent and the power number is constant. Then:

_P_ =_N_ _p_ρ_N_ 3_D_ 5

**Example: 5 KL reactor.** Diameter 1.8 m, liquid depth about 2.1 m, density 1,000 kg/m³, viscosity 20 cP. Impeller: 720 mm pitched blade, power number 1.3.

| Speed | Tip speed | Absorbed power | Power per m³ |
| --- | --- | --- | --- |
| 80 rpm | 3.0 m/s | 0.60 kW | 120 W |
| 100 rpm | 3.8 m/s | 1.17 kW | 230 W |
| 120 rpm | 4.5 m/s | 2.0 kW | 400 W |

Look at the pattern. **Raising the speed by 20% raises the power by about 73%.** That is why a drive that lets you slow down after the difficult step saves so much energy. A larger, slower impeller usually blends with less power than a small, fast one.

> **Do not mix up units.** Speed must be in revolutions per second. Using rpm gives an answer 216,000 times too big.

Agitators for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Agitator%20Design%3A%20Impeller%20Choice%2C%20Speed%2C%20Power%20and%20Shaft) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Agitator%20Design%3A%20Impeller%20Choice%2C%20Speed%2C%20Power%20and%20Shaft.)

## Step 5: Choose the motor

Add gearbox and seal losses, then a margin for changes in density, level and viscosity:

_P_ _m_ _o_ _t_ _o_ _r_=_P_0.85×1.25

At 100 rpm: 1.17 ÷ 0.85 × 1.25 = 1.7 kW, so the next standard motor is **2.2 kW**. For products that thicken, or that settle and set during a power cut, calculate the restart torque separately. It can be several times the running torque. See [choosing motor size for mixers](https://semcogroups.com/blog/determining-right-motor-hp-industrial-mixers-reactors).

## Step 6: Check the shaft and seal

The impeller pushes sideways as well as turning, so an overhung shaft bends. Three checks matter:

1. **Strength:** torque and bending together, with the allowable stress reduced for corrosion and keyways.
2. **Critical speed:** running speed should stay below about 65–70% of the shaft's first natural frequency.
3. **Movement at the seal:** too much shaft movement destroys mechanical seals.

Long shafts can be made stiffer with a larger diameter, a hollow shaft, or a bottom steady bearing. A steady bearing sits in the product, so avoid it with abrasive solids.

| Seal | Suits |
| --- | --- |
| Lip seal or stuffing box | Open or atmospheric tanks, non-hazardous products |
| Single mechanical seal | Low pressure, moderate hazard |
| Double mechanical seal | Vacuum, pressure, flammable or toxic products |
| Magnetic drive | High purity or very toxic products |

## What goes wrong, and what to check first

| What you see | Likely cause | First check |
| --- | --- | --- |
| Deep vortex, poor mixing | No baffles, or baffles too narrow | Baffle width |
| Solids piled in the centre or corners | Impeller too high or too slow | Distance from the base |
| Vibration at one level only | Liquid surface at the impeller during emptying | Stop or slow at low level |
| Motor trips late in the batch | Viscosity higher than designed | Current against time |
| Seal leaks every few months | Shaft movement | Run-out at the seal |

## What to send for a quotation

- Vessel drawing, or diameter, height, bottom shape and top nozzle
- Working volumes, lowest and highest
- Density and viscosity at the start and end of the batch
- Solids: percentage, particle size and density
- Temperature, pressure or vacuum, and materials
- The duty from Step 1, and the time allowed for it
- Hazardous area class

## Bottom line

Duty first, motor last. You can run this whole sequence, including shaft checks and a side-by-side comparison of impellers, in our free [agitator design and comparison tool](https://semcogroups.com/tools/agitator-design-comparison). For supply, see the [agitator page](https://semcogroups.com/process/equipment/agitator). Send us the vessel and product data, and we will recommend the impeller and drive.

## Frequently asked questions

How is agitator power calculated?

Power equals the power number times density, times speed in revolutions per second cubed, times impeller diameter to the fifth power. A four-blade pitched turbine has a power number of about 1.3 in turbulent flow, a Rushton turbine about 5 and a hydrofoil about 0.3.

Which impeller is best for solids suspension?

A down-pumping pitched-blade turbine or hydrofoil near the bottom of a dished vessel, with baffles. It drives liquid along the base and lifts the solids for the least power.

When should I use an anchor or helical ribbon?

Use an anchor when the viscosity is roughly above 5,000–10,000 cP and the wall must be swept for heat transfer. Above about 50,000 cP a helical ribbon is better, because it also moves the product up and down.

Do all agitated tanks need baffles?

Most thin-liquid tanks do. Four baffles, each about one-tenth to one-twelfth of the tank diameter, stop the liquid spinning as one body. Thick liquids above about 5,000 cP usually do not need them.

Who manufactures agitators in Pune?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds agitators for reactors and tanks, including the impeller, shaft, seal and drive selection, alone or with the vessel.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Agitator DesignImpeller SelectionPower NumberReactor MixingScale-up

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

[AgitatorsView specifications and request a quote](https://semcogroups.com/process/equipment/agitator) [Chemical Reactors & VesselsView specifications and request a quote](https://semcogroups.com/process/equipment/chemical-reactor)

## Free tools for this topic

[Reactor sizing and batch cycle timeBatch, CSTR and tubular reactor volume from throughput and kinetics, full batch cycle time, heat of reaction and jacket or limpet duty check.](https://semcogroups.com/tools/reactor-sizing-calculator) [Agitator design and comparison toolEnter your reactor and liquid, pick impellers: get standard dimensions, speed, power, motor, torque, blend time, Njs and h, and compare up to four designs.](https://semcogroups.com/tools/agitator-design-comparison)

## Related Engineering Articles

- [Selecting the Right Agitator Impeller for High-Viscosity Mixing](https://semcogroups.com/blog/selecting-right-agitator-impeller-high-viscosity-mixing)
- [Reducing Power Consumption in High-Speed Reactor Agitators: A Technical Guide](https://semcogroups.com/blog/reducing-power-consumption-reactor-agitators)
- [Sulphonation Plant Design: Process Route, Reactor Choice and Safety](https://semcogroups.com/blog/sulphonation-plant-design-reactor-choice-safety)
- [The Ultimate Engineering Guide to Chemical Reactors: Design, Thermodynamics, and Scale-Up](https://semcogroups.com/blog/chemical-reactor-engineering-guide)

[Original page](https://semcogroups.com/blog/agitator-engineering-guide)
