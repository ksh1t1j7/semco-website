[All engineering tools](https://semcogroups.com/tools) [/ Agitator design calculations](https://semcogroups.com/tools/agitator-design)

Agitators & mixing · Free tool

# Agitator power, torque and motor size calculator

Estimate the power an agitator draws in a reactor or tank, the shaft torque and tip speed, and the motor size to specify. Works for water-thin liquids through to viscous pastes with anchors.

Shaft kWMotor kWTorqueTip speed

[Designing a new agitator?The agitator design and comparison tool sets standard impeller dimensions and speed for your duty, and compares up to four impellers side by side.Open the design tool →](https://semcogroups.com/tools/agitator-design-comparison)

## 1\. Impeller

Impeller typeRushton turbine (6 flat blades)Pitched blade turbine, 45°, 4 bladesHydrofoil (high-efficiency, 3 blades)Marine propeller, 3 bladesFlat paddle, 2 bladesAnchor (close clearance)

Impeller diameter

m

Number on shaft

Speed

rpm

Vessel diameter

m

## 2\. Liquid and vessel

Density

kg/m³

Viscosity

cP

Water 1, glycerine ~1,000

Liquid volume

m³

## 3\. Drive

Gearbox efficiency

%

Motor margin

%

Start-up, viscosity rise

Suggested motor

2.2kW

1.96 kW needed

Shaft power

1.48kW

Power per volume

0.18kW/m³

Blending and moderate heat transfer

| Impeller Reynolds number | 20,160 (Turbulent) |
| Power number used | 1.27 |
| Shaft torque | 157 N·m |
| Tip speed | 3.77 m/s |
| Impeller / vessel diameter (D/T) | 0.36 |
| Flow pattern | axial |

Details

Values assume a baffled vessel (four baffles of T/10). Without baffles, turbulent power numbers can be 50–70% lower and a vortex forms.

Want these numbers checked?

Send them to a SEMCO process engineer for a free review, sizing and budget price.

Website

Send my results to an engineer [Discuss on WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Agitator%20power%20and%20motor%20calculator.)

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

[Ask an engineer](https://semcogroups.com/contact?subject=Calculator%3A%20Agitator%20power%20and%20motor%20calculator) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20the%20Agitator%20power%20and%20motor%20calculator.)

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

Agitator power depends on the liquid density, the impeller speed cubed and the impeller diameter to the fifth power, multiplied by a power number that depends on the impeller shape and the flow regime.

The calculator first finds the impeller Reynolds number to see whether flow is laminar, transitional or turbulent. The power number is then the turbulent value for the impeller plus a laminar term that grows as the Reynolds number falls. This simple blend follows published power curves closely enough for motor sizing.

The motor size adds gearbox losses and your margin, and is rounded up to the next standard IEC motor rating.

## Formulas used

Impeller Reynolds number

_R_ _e_ =ρ _N_ _D_ 2μ

Power number (blended laminar and turbulent)

_N_ _p_=_N_ _p_, _t_ _u_ _r_ _b_+_K_ _p__R_ _e_

Shaft power

_P_ =_N_ _p_ρ_N_ 3_D_ 5

N in revolutions per second, D in metres.

Torque and tip speed

τ=_P_2π _N_,_v_ _t_ _i_ _p_=π _D_ _N_

## Assumptions and limits

- Fully baffled vessel with four baffles of one-tenth the vessel diameter, impeller clearance about one impeller diameter off the bottom.
- Power numbers are typical published values: Rushton 5.0, 45° pitched blade 1.27, hydrofoil 0.3, propeller 0.35, flat paddle 1.7. Actual values vary with blade width and thickness.
- Multiple impellers on one shaft are assumed spaced at least one impeller diameter apart, so each draws full power.
- Gas sparging lowers power draw, and solids raise the effective density; adjust inputs accordingly.

## Worked example

A 0.8 m pitched blade turbine at 90 rpm in 8 m³ of liquid at 1,050 kg/m³ and 50 cP.

1. N = 90 ÷ 60 = 1.5 rev/s. Re = 1,050 × 1.5 × 0.8² ÷ 0.05 ≈ 20,160, turbulent.
2. Np = 1.27 + 45 ÷ 20,160 ≈ 1.27.
3. P = 1.27 × 1,050 × 1.5³ × 0.8⁵ ≈ 1,477 W, or about 1.5 kW at the shaft.
4. With 94 percent gearbox efficiency and a 25 percent margin, the motor needs about 1.96 kW, so specify 2.2 kW.
5. Power per volume ≈ 0.18 kW/m³, suitable for blending and moderate heat transfer.

## Frequently asked questions

How do I calculate agitator power?

Use P = Np × ρ × N³ × D⁵, with N in revolutions per second and D in metres. Np is the impeller's power number, which is constant in turbulent flow and rises as flow becomes laminar.

How much power per cubic metre does a reactor agitator need?

Roughly 0.1 to 0.2 kW/m³ for gentle blending, 0.5 to 1 kW/m³ for solids suspension and reactions with heat transfer, and 1 to 2 kW/m³ or more for gas dispersion.

Why does doubling speed need eight times the power?

Because power rises with speed cubed. A small speed increase therefore needs a much bigger motor, while a slightly larger, slower impeller can give the same mixing for less power.

Which impeller is best for viscous liquids?

Above about 5,000 to 10,000 cP, close-clearance anchors or helical ribbons work best because turbines only mix the region near the blades.

## Need it designed and built?

SEMCO designs, fabricates and commissions evaporators, ZLD plants, heat exchangers, reactors and vacuum systems in its own factories in Pune and Solapur.

[Request a quote](https://semcogroups.com/contact?subject=Enquiry%20from%20Agitator%20power%20and%20motor%20calculator)

## Read more

- [Industrial agitators by SEMCO](https://semcogroups.com/process/equipment/agitator)
- [Chemical reactors by SEMCO](https://semcogroups.com/process/equipment/chemical-reactor)
- [Determining the right motor size for mixers and reactors](https://semcogroups.com/blog/determining-right-motor-hp-industrial-mixers-reactors)
- [Selecting impellers for high-viscosity mixing](https://semcogroups.com/blog/selecting-right-agitator-impeller-high-viscosity-mixing)

## Related tools

[Agitator design and comparison tool\
\
Enter your reactor and liquid, pick impellers: get standard dimensions, speed, power, motor, torque, blend time, Njs and h, and compare up to four designs.](https://semcogroups.com/tools/agitator-design-comparison) [Solids suspension speed (Zwietering Njs)\
\
Just-suspended speed, power and motor to keep solids off the bottom of a stirred tank, for each level of suspension.](https://semcogroups.com/tools/solids-suspension-calculator) [Agitator scale-up calculator\
\
Scale a pilot or lab agitator to plant size by constant P/V, tip speed, Njs, blend time or Reynolds number.](https://semcogroups.com/tools/agitator-scale-up-calculator)

Results are engineering estimates for early sizing and budgeting. Final designs depend on your liquid, site and codes, and are confirmed in SEMCO's proposal. Method reviewed by [Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO.

[Original page](https://semcogroups.com/tools/agitator-power-calculator)
