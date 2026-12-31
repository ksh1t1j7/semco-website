[All engineering tools](https://semcogroups.com/tools)

Pumps, piping & valves · Free tool

# Vacuum pump-down time and pump size calculator

Work out how long a vacuum pump takes to evacuate a reactor, dryer, evaporator or receiver, or what pump capacity you need to reach a vacuum in a given time. The calculation allows for the pump's ultimate pressure.

Pump-down timePump size m³/h

## 1\. What to work out

Mode

Pump-down timePump size for a target time

## 2\. System

Volume to evacuate

m³

Vessel plus pipework and condenser shell.

Start pressure

mbar(a)

End pressure

mbar(a)

Pump typeLiquid ring pump, water seal at 30 °C (≈50 mbar)Liquid ring pump, chilled seal at 15 °C (≈25 mbar)Two-stage liquid ring pump (≈20 mbar)Two-stage steam ejector (≈50 mbar)Dry screw pump (≈0.05 mbar)Oil-sealed rotary vane pump (≈0.01 mbar)Roots booster + dry screw (≈0.005 mbar)Enter ultimate pressure

Pump speed (suction capacity)

m³/h

Safety factor

1.2–1.5 covers leaks, outgassing and piping losses.

Pump-down time

7.7min

5.9 min ideal × 1.3

Time constant V/S

2.00min

Pressure ratio

10.1

| 200 mbar(a) | 4.83 min |
| 100 mbar(a) | 7.69 min |

Time to reach each pressure

Want these numbers checked?

Send them to a SEMCO process engineer for a free review, sizing and budget price.

Website

Send my results to an engineer [Discuss on WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Vacuum%20pump-down%20time%20calculator.)

Using this for a real plant?

Send your inputs to a SEMCO process engineer. We check the numbers and size the equipment for your duty, free.

SEMCO designs and builds [vacuum systems](https://semcogroups.com/vacuum) in Pune.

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

[Ask an engineer](https://semcogroups.com/contact?subject=Calculator%3A%20Vacuum%20pump-down%20time%20calculator) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20the%20Vacuum%20pump-down%20time%20calculator.)

Vacuum pump and vacuum skid questionnaire

16 questions, Excel. The data we need to size the equipment and prepare an offer.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/vacuum-pump).

Download Excel

## Vacuum pump and vacuum skid questionnaire

Excel file

Name

Email

Phone or WhatsApp

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

## How this calculator works

During pump-down, the gas removed each moment is the pump speed times the pressure. Integrating this over time gives a logarithmic decay: each time constant (volume divided by pump speed) reduces the pressure by a factor of about 2.7.

A real pump loses speed as it approaches its ultimate pressure. The calculator models this by reducing the effective speed in proportion to how close the pressure is to that ultimate value, which is why a pump-down slows sharply near the end.

The safety factor covers small leaks, vapour from wet surfaces or product, and the resistance of piping between the vessel and the pump.

## Formulas used

Pump-down time with ultimate pressure

_t_ =_V__S_ln_P_ 1−_P_ _u__P_ 2−_P_ _u_

Pump speed for a target time

_S_ =_V__t_ln_P_ 1−_P_ _u__P_ 2−_P_ _u_

## Assumptions and limits

- Dry gas pump-down. If the vessel holds liquid or wet product, vapour from it can dominate and the pump-down takes much longer; size for the vapour load instead.
- Pump speed is the nominal suction capacity, assumed constant above the ultimate pressure apart from the approach to ultimate.
- Piping conductance is not calculated. Short, generously sized suction lines are assumed; the safety factor covers modest losses.
- Ultimate pressures for each pump type are typical values; check the manufacturer's curve.

## Worked example

Evacuate a 10 m³ reactor from 1,013 mbar to 100 mbar with a 300 m³/h liquid ring pump (ultimate about 50 mbar).

1. Time constant V/S = 10 ÷ 300 h = 2 minutes.
2. ln((1,013 − 50) ÷ (100 − 50)) = ln(19.3) ≈ 2.96.
3. Ideal time = 2 × 2.96 ≈ 5.9 minutes.
4. With a 1.3 safety factor, plan for about 7.7 minutes.

## Frequently asked questions

How do I calculate vacuum pump-down time?

Divide the volume by the pump speed to get the time constant, and multiply by the natural log of the start pressure over the end pressure. Subtract the pump's ultimate pressure from both pressures for a more realistic answer.

Why does pump-down slow down near the end?

Because a pump's effective speed drops as it approaches its ultimate pressure, and leaks and outgassing become a larger share of the gas load at low pressure.

Which vacuum pump suits a process reactor?

Liquid ring pumps handle wet, condensable vapours down to about 30 to 50 mbar. Dry screw pumps reach below 1 mbar without seal water and let you recover solvents. For deep vacuum, a Roots booster is added.

Does a bigger pump always help?

Only up to the point where the suction pipe and vapour load limit flow. Beyond that, a larger suction line or a condenser before the pump is often the better fix.

## Need it designed and built?

SEMCO designs, fabricates and commissions evaporators, ZLD plants, heat exchangers, reactors and vacuum systems in its own factories in Pune and Solapur.

[Request a quote](https://semcogroups.com/contact?subject=Enquiry%20from%20Vacuum%20pump-down%20time%20calculator)

## Read more

- [Dry screw vs liquid ring vacuum pumps](https://semcogroups.com/blog/dry-screw-vs-liquid-ring-vacuum-pump-comparison)
- [Sizing liquid ring vacuum pumps for wet gases](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases)
- [Troubleshooting vacuum loss in steam ejectors](https://semcogroups.com/blog/troubleshooting-vacuum-loss-steam-jet-ejectors)

## Related tools

[Process engineering unit converter\
\
Pressure and vacuum (gauge and absolute), flow, energy, heat transfer coefficient, viscosity and more.](https://semcogroups.com/tools/engineering-unit-converter) [Saturated steam table calculator\
\
Temperature, pressure, enthalpy, latent heat and specific volume of saturated steam, in bar(g), bar(a), kg/cm² or psi.](https://semcogroups.com/tools/steam-table) [Pipe sizing and pressure drop calculator\
\
Velocity, Reynolds number, friction factor and pressure drop for liquids and steam, with recommended pipe size.](https://semcogroups.com/tools/pipe-sizing-calculator)

Results are engineering estimates for early sizing and budgeting. Final designs depend on your liquid, site and codes, and are confirmed in SEMCO's proposal. Method reviewed by [Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO.

[Original page](https://semcogroups.com/tools/vacuum-pump-down-time)
