[All engineering tools](https://semcogroups.com/tools) [/ Agitator design calculations](https://semcogroups.com/tools/agitator-design)

Agitators & mixing · Free tool

# Solids suspension calculator (Zwietering just-suspended speed)

Find the agitator speed that just lifts all solids off the bottom of a tank, and the power and motor needed for each level of suspension. For slurry tanks, dissolvers, catalyst reactors and crystallisers.

Njs rpmkWMotor

## 1\. Impeller and vessel

Impeller typePitched blade turbine (45°, 4 blades)Hydrofoil (high-efficiency, 3 blades)Rushton disc turbine (6 flat blades)Marine propeller (3 blades, pitch = D)Flat blade paddle (2 blades)Retreat curve (3 blades, glass-lined style)Other (enter Zwietering S)

Vessel diameter T

mm

Impeller diameter D

mm

Standard: 0.4 T for pitched blade and hydrofoil, 0.33 T for Rushton.

Slurry volume

m³

## 2\. Solids and liquid

Particle size (d50)

µm

Solid density

kg/m³

Sand 2,650 · salt 2,160 · catalyst 1,500–3,500 · CaCO₃ 2,710

Solids concentration

wt % of slurry

Liquid density

kg/m³

Liquid viscosity

cP

Just-suspended speed Njs

88rpm

Tip speed 4.41 m/s

Design speed (1.15 Njs)

101rpm

5.42 kW at the shaft

Motor

7.5kW

0.542 kW/m³

| Impeller | Pitched blade turbine (45°, 4 blades) |
| Zwietering S used | 5.6 |
| D/T | 0.4 |
| Solids loading X (kg solids per 100 kg liquid) | 17.6 |
| Slurry density | 1,103 kg/m³ |
| Particle free-settling velocity (Newton estimate) | 121 mm/s |

Inputs used

Speed and power for each suspension level

| Level | rpm | kW | kW/m³ | Tip m/s |
| --- | --- | --- | --- | --- |
| On-bottom motion (solids moving, some resting) | 61 | 1.22 | 0.122 | 3.09 |
| Just suspended, Njs (no solids rest > 1–2 s) | 88 | 3.57 | 0.357 | 4.41 |
| Design point (15% margin) | 101 | 5.42 | 0.542 | 5.07 |
| Good suspension, cloud height ~ 0.9 H | 132 | 12 | 1.2 | 6.61 |
| Near-uniform suspension | 175 | 28.5 | 2.85 | 8.82 |

Njs is the speed at which no particle rests on the bottom for more than 1 to 2 seconds. Most solid-liquid reactions and dissolutions need only this; crystallisers and feed tanks for pumps need more.

Want these numbers checked?

Send them to a SEMCO process engineer for a free review, sizing and budget price.

Website

Send my results to an engineer [Discuss on WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Solids%20suspension%20(just-suspended%20speed)%20calculator.)

Using this for a real plant?

Send your inputs to a SEMCO process engineer. We check the numbers and size the equipment for your duty, free.

SEMCO designs and builds [agitators](https://semcogroups.com/process/equipment/agitator) in Pune.

Save as PDF report

## Save your result as a PDF

Your inputs, results and the assumptions, ready for your project file. In the next window choose "Save as PDF".

Email

Phone or WhatsApp

Company (optional, printed on the report)

Project name (optional)

Website

Create the report

You agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

[Ask an engineer](https://semcogroups.com/contact?subject=Calculator%3A%20Solids%20suspension%20speed%20(Zwietering%20Njs)) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20the%20Solids%20suspension%20speed%20(Zwietering%20Njs).)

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

## How this calculator works

Zwietering measured the speed at which no particle rests on the vessel bottom for more than one to two seconds, and fitted it to the liquid viscosity, the density difference, the solids loading, the particle size and the impeller diameter. That speed, Njs, is still the industry's starting point for solids suspension.

The constant S depends on the impeller type and its position in the tank. The tool uses typical values for standard geometry (D/T about 0.33 to 0.4, clearance about T/4); choose 'Other' to enter a value from an impeller maker.

Power at each speed uses the impeller's power number and the slurry density. The table shows the speed and power for on-bottom motion, just suspended, a 15% design margin, good suspension and near-uniform suspension, so you can see how fast power climbs above Njs.

## Formulas used

Zwietering just-suspended speed

_N_ _j_ _s_= _S_ ν0.1(_g_ Δρρ_L_)0.45_X_ 0.13_d_ 0.2_p__D_ −0.85

N in rev/s, ν in m²/s, dp and D in m, X = kg solids per 100 kg liquid.

Shaft power

_P_ =_N_ _p_ρ_s_ _l_ _u_ _r_ _r_ _y__N_ 3_D_ 5

## Assumptions and limits

- Newtonian liquid, fully baffled flat or dished-bottom vessel, single impeller.
- S values are typical for standard geometry; real values vary by ±20% with clearance, blade angle and bottom shape.
- d50 is used as the particle size; a wide size range with a large top size needs a higher speed.
- Above about 40 wt% solids the slurry is non-Newtonian and the correlation is not reliable.

## Worked example

300 µm sand at 15 wt% in water, 2.4 m tank, 0.96 m pitched blade turbine.

1. X = 15 ÷ 85 × 100 = 17.6. ν = 1 × 10⁻⁶ m²/s, Δρ/ρL = 1.65.
2. Njs = 5.6 × (10⁻⁶)^0.1 × (9.81 × 1.65)^0.45 × 17.6^0.13 × (300 × 10⁻⁶)^0.2 × 0.96^-0.85 ≈ 1.46 rev/s, about 88 rpm.
3. Design at 1.15 Njs ≈ 101 rpm. With Np 1.27 and a slurry density of about 1,100 kg/m³, the shaft power is about 5.4 kW, or roughly 0.54 kW/m³ in 10 m³.
4. With gearbox losses and a 20% margin, specify a 7.5 kW motor. A hydrofoil in the same tank needs about a third of this power.

## Frequently asked questions

What is the just-suspended speed Njs?

It is the lowest agitator speed at which no particle stays on the vessel bottom for more than one or two seconds. All solid surface area is then available for reaction or dissolution.

Do I need uniform suspension?

Usually not. Reactions and dissolution need only Njs. Uniform suspension is needed when slurry is drawn off at a fixed level, for example to feed a pump or filter, and it can take two to three times the power.

Which impeller suspends solids with the least power?

Axial-flow impellers pumping down, such as hydrofoils and pitched blade turbines, at about T/4 off the bottom. Radial turbines need noticeably more power for the same duty.

Does particle size matter much?

Less than you might think: Njs rises only with the particle size to the power 0.2. Density difference and solids loading matter more.

## Need it designed and built?

SEMCO designs, fabricates and commissions evaporators, ZLD plants, heat exchangers, reactors and vacuum systems in its own factories in Pune and Solapur.

[Request a quote](https://semcogroups.com/contact?subject=Enquiry%20from%20Solids%20suspension%20speed%20(Zwietering%20Njs))

## Read more

- [Agitator design and comparison tool](https://semcogroups.com/tools/agitator-design-comparison)
- [Agitators and mixers by SEMCO](https://semcogroups.com/process/equipment/agitator)
- [Agitator engineering guide](https://semcogroups.com/blog/agitator-engineering-guide)

## Related tools

[Agitator design and comparison tool\
\
Enter your reactor and liquid, pick impellers: get standard dimensions, speed, power, motor, torque, blend time, Njs and h, and compare up to four designs.](https://semcogroups.com/tools/agitator-design-comparison) [Particle settling velocity\
\
Terminal settling velocity from Stokes to Newton regimes, for clarifiers and crystallisers.](https://semcogroups.com/tools/settling-velocity-calculator) [Agitator scale-up calculator\
\
Scale a pilot or lab agitator to plant size by constant P/V, tip speed, Njs, blend time or Reynolds number.](https://semcogroups.com/tools/agitator-scale-up-calculator)

Results are engineering estimates for early sizing and budgeting. Final designs depend on your liquid, site and codes, and are confirmed in SEMCO's proposal. Method reviewed by [Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO.

[Original page](https://semcogroups.com/tools/solids-suspension-calculator)
