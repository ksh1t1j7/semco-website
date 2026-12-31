[All engineering tools](https://semcogroups.com/tools) [/ Agitator design calculations](https://semcogroups.com/tools/agitator-design)

Agitators & mixing · Free tool

# Agitator scale-up calculator (pilot to plant)

Take an agitator that works in the lab or pilot plant and find the plant speed and power for a geometrically similar reactor. Compare the five common scale-up rules side by side.

Plant rpmkWAll rules compared

## 1\. Pilot or lab vessel

Impeller typePitched blade turbine (45°, 4 blades)Hydrofoil (high-efficiency, 3 blades)Rushton disc turbine (6 flat blades)Marine propeller (3 blades, pitch = D)Flat blade paddle (2 blades)Retreat curve (3 blades, glass-lined style)Anchor (close clearance)

Pilot vessel diameter T₁

mm

Pilot impeller diameter D₁

mm

Pilot working volume

litres

Pilot speed N₁ that works

rpm

## 2\. Plant vessel and liquid

Plant vessel diameter T₂

mm

Scale-up basisConstant power per volume (P/V)Constant tip speed (torque per volume)Constant solids suspension (Njs)Constant blend timeConstant Reynolds number

Liquid density

kg/m³

Liquid viscosity

cP

Plant speed N₂

85rpm

Constant power per volume (P/V)

Plant shaft power

1.23kW

0.198 kW/m³

Motor

2.2kW

Impeller D₂ 800 mm

| Scale ratio L = T₂/T₁ | 6.67 |
| Plant impeller diameter D₂ | 800 mm |
| Plant working volume | 6.222 m³ (6,222 L) |
| Pilot power and P/V | 4.17 W, 0.198 kW/m³ |
| Pilot tip speed and Re | 1.88 m/s, Re 7,560 |
| Plant Reynolds number | 94,856 |

Geometrically similar scale-up

All scale-up rules compared

| Basis | rpm | kW | kW/m³ | Tip m/s | Re | Blend time × pilot |
| --- | --- | --- | --- | --- | --- | --- |
| Constant power per volume (P/V) | 85 | 1.23 | 0.198 | 3.55 | 94,856 | 3.5 |
| Constant tip speed (torque per volume) | 45 | 0.184 | 0.0296 | 1.88 | 50,400 | 6.7 |
| Constant solids suspension (Njs) | 60 | 0.433 | 0.0696 | 2.51 | 66,991 | 5 |
| Constant blend time | 300 | 54.6 | 8.78 | 12.57 | 3,36,000 | 1 |
| Constant Reynolds number | 6.7 | 0.000625 | 0.0001 | 0.28 | 7,560 | 44.4 |

Use this basis for: Most turbulent duties: mass transfer, gas dispersion, liquid-liquid.

The Reynolds number is 7,560 at one of the scales, below fully turbulent. Power numbers and blend times change between scales; check the regime before relying on P/V.

Want these numbers checked?

Send them to a SEMCO process engineer for a free review, sizing and budget price.

Website

Send my results to an engineer [Discuss on WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Agitator%20scale-up%20calculator.)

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

[Ask an engineer](https://semcogroups.com/contact?subject=Calculator%3A%20Agitator%20scale-up%20calculator) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20the%20Agitator%20scale-up%20calculator.)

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

In geometric scale-up every dimension grows by the same ratio L = T₂/T₁: impeller diameter, liquid height and clearances. The volume grows by L³.

What you hold constant decides the plant speed. Constant power per volume (N ∝ L^-2/3) suits most turbulent duties. Constant tip speed (N ∝ L^-1) keeps the maximum shear the same. Constant Njs (N ∝ L^-0.85) keeps solids suspended. Constant blend time keeps N the same and is usually too expensive. Constant Reynolds number (N ∝ L^-2) is only used in laminar processes.

Power at each scale uses the impeller's power number, including the laminar term, so the tool stays correct when the pilot runs in the transitional regime.

## Formulas used

Scale-up speed

_N_ 2=_N_ 1(_T_ 1_T_ 2)_x_

x = 2/3 for constant P/V, 1 for tip speed, 0.85 for Njs, 0 for blend time, 2 for Reynolds number.

Power

_P_ =_N_ _p_ρ_N_ 3_D_ 5,_N_ _p_=_N_ _p_, _t_ _u_ _r_ _b_+_K_ _p__R_ _e_

## Assumptions and limits

- Geometrically similar vessels and impellers, with the same number of impellers and baffles.
- Same liquid at both scales. If the plant runs hotter or with more solids, change the inputs to suit.
- Heat transfer does not scale with the agitator alone: jacket area per volume falls as 1/L, so check the batch heating time separately.

## Worked example

A 300 mm pilot vessel with a 120 mm pitched blade turbine at 300 rpm, scaled to a 2 m reactor at constant P/V.

1. L = 2,000 ÷ 300 = 6.67. Plant impeller D₂ = 120 × 6.67 = 800 mm, volume grows 296 times.
2. N₂ = 300 × 6.67^(-2/3) ≈ 85 rpm, drawing about 1.2 kW at 0.2 kW/m³, the same P/V as the pilot.
3. Constant tip speed would give 45 rpm and less power; constant blend time would need 300 rpm and hundreds of times more power, which is why it is rarely used.

## Frequently asked questions

Which scale-up rule should I use?

Constant power per volume for most turbulent processes such as reactions with mass transfer, gas dispersion and liquid-liquid dispersion. Constant tip speed for shear-sensitive products. The Njs rule for solids suspension.

Why does blend time get longer in a bigger reactor?

At constant P/V, speed falls as the vessel gets bigger, and turbulent blend time is inversely proportional to speed. A plant reactor typically blends two to four times slower than the pilot vessel.

What if my plant reactor is not geometrically similar?

Use the agitator design and comparison tool with the plant vessel's real dimensions and the pilot's P/V or tip speed as the target.

## Need it designed and built?

SEMCO designs, fabricates and commissions evaporators, ZLD plants, heat exchangers, reactors and vacuum systems in its own factories in Pune and Solapur.

[Request a quote](https://semcogroups.com/contact?subject=Enquiry%20from%20Agitator%20scale-up%20calculator)

## Read more

- [Agitator design and comparison tool](https://semcogroups.com/tools/agitator-design-comparison)
- [Chemical reactors by SEMCO](https://semcogroups.com/process/equipment/chemical-reactor)
- [Reducing power consumption of reactor agitators](https://semcogroups.com/blog/reducing-power-consumption-reactor-agitators)

## Related tools

[Agitator design and comparison tool\
\
Enter your reactor and liquid, pick impellers: get standard dimensions, speed, power, motor, torque, blend time, Njs and h, and compare up to four designs.](https://semcogroups.com/tools/agitator-design-comparison) [Agitator power and motor calculator\
\
Reynolds number, power number, shaft power, torque, tip speed and the motor kW for your reactor or tank.](https://semcogroups.com/tools/agitator-power-calculator) [Batch heating and cooling time\
\
Time to heat or cool a jacketed reactor or tank with steam or a liquid, plus steam per batch.](https://semcogroups.com/tools/batch-heating-time-calculator)

Results are engineering estimates for early sizing and budgeting. Final designs depend on your liquid, site and codes, and are confirmed in SEMCO's proposal. Method reviewed by [Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO.

[Original page](https://semcogroups.com/tools/agitator-scale-up-calculator)
