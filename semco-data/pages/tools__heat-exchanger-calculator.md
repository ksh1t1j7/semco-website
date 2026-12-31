[All engineering tools](https://semcogroups.com/tools)

Heat transfer · Free tool

# Heat exchanger LMTD and area calculator

Size a shell and tube, double pipe or plate heat exchanger for a first estimate. Enter the hot and cold streams, or heat with steam, and get the heat duty, LMTD, F-correction, the area you need and roughly how many tubes.

Duty kWLMTDArea m²Tubes

## 1\. Hot side

Heating medium

Liquid or gasCondensing steam

Flow

kg/h

Specific heat

kJ/kg·K

Water 4.18, oils ~2.0

Inlet

°C

Outlet

°C

## 2\. Cold side

Work out

Cold outlet temperatureCold flow needed

Flow

kg/h

Specific heat

kJ/kg·K

Inlet

°C

## 3\. Exchanger

Flow arrangementShell and tube, 1 shell pass, 2+ tube passesPure counter-current (double pipe, plate)Co-current (parallel flow)

Service (typical U, W/m²K)Water to water (800–1,500)Condensing steam to water (1,500–3,500)Condensing steam to light oil / solvent (300–900)Light organics to organics (200–500)Oil to water cooler (150–500)Viscous liquid to water (50–250)Gas / air to water (20–100)Vapour condenser, cooling water (1,000–2,500)Enter my own U value

Design margin

%

10–25% for fouling and uncertainty.

Tube OD19.05 mm (3/4 in)25.4 mm (1 in)

Tube length

m

Area needed

19.3m²

16.8 m² + 15% margin

Heat duty

609.6kW

5,24,242 kcal/h

Corrected MTD

32.97°C

| Hot side | 95.0 → 60.0 °C |
| Cold side | 30,000 kg/h, 32.0 → 49.5 °C |
| Terminal differences | 45.50 °C and 28.00 °C |
| LMTD | 36.04 °C |
| F correction | 0.915 (R = 2.00, P = 0.278) |
| U used | 1,100 W/m²K |
| Tubes needed | about 54 tubes of 19.05 mm × 6 m |

Details

Want these numbers checked?

Send them to a SEMCO process engineer for a free review, sizing and budget price.

Website

Send my results to an engineer [Discuss on WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Heat%20exchanger%20LMTD%20and%20area%20calculator.)

Using this for a real plant?

Send your inputs to a SEMCO process engineer. We check the numbers and size the equipment for your duty, free.

SEMCO designs and builds [heat exchangers](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger) in Pune.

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

[Ask an engineer](https://semcogroups.com/contact?subject=Calculator%3A%20Heat%20exchanger%20LMTD%20and%20area%20calculator) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20the%20Heat%20exchanger%20LMTD%20and%20area%20calculator.)

Heat exchanger, condenser and reboiler questionnaire

15 questions, Excel. The data we need to size the equipment and prepare an offer.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/heat-exchanger).

Download Excel

## Heat exchanger, condenser and reboiler questionnaire

Excel file

Name

Email

Phone or WhatsApp

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

## How this calculator works

The calculator first balances heat: what the hot stream gives up, the cold stream takes in. From the hot side flow, specific heat and temperatures it finds the duty, then works out either the cold outlet temperature or the cold flow you need. With condensing steam, the steam side stays at its saturation temperature and the steam flow is the duty divided by the latent heat.

It then calculates the log mean temperature difference (LMTD) from the temperature differences at the two ends. For a shell and tube exchanger with one shell pass and two or more tube passes, flow is partly co-current, so the LMTD is multiplied by the correction factor F from the Bowman, Mueller and Nagle equation.

Finally, area = duty ÷ (U × corrected MTD), plus your design margin. U comes from the typical range for the service you pick, or your own value.

## Formulas used

Heat duty

_Q_ =_m__h__c_ _p_, _h_(_T_ _h_, _i_ _n_−_T_ _h_, _o_ _u_ _t_)=_m__c__c_ _p_, _c_(_T_ _c_, _o_ _u_ _t_−_T_ _c_, _i_ _n_)

Log mean temperature difference

LMTD=Δ_T_ 1−Δ_T_ 2ln(Δ_T_ 1/Δ_T_ 2)

F correction for 1 shell, 2+ tube passes

_F_ =√_R_ 2+1ln1− _P_1− _P_ _R_( _R_ −1)ln2− _P_( _R_ +1−√_R_ 2+1)2− _P_( _R_ +1+√_R_ 2+1)

R = (Th,in − Th,out) / (Tc,out − Tc,in), P = (Tc,out − Tc,in) / (Th,in − Tc,in).

Area

_A_ =_Q__U_· _F_·LMTD

## Assumptions and limits

- Specific heats are constant over the temperature range. For large temperature changes, use the average value.
- U values are typical ranges for clean-to-moderately fouled service. A detailed design calculates U from film coefficients, wall and fouling resistances.
- With steam heating, the steam is dry saturated and condenses fully, with condensate leaving at saturation temperature.
- Tube count uses the outside area of plain tubes and ignores tubesheet thickness.

## Worked example

Cool 15,000 kg/h of hot water from 95 °C to 60 °C with 30,000 kg/h of cooling water at 32 °C in a 1-2 shell and tube exchanger.

1. Duty = 15,000/3,600 × 4.18 × (95 − 60) ≈ 609.6 kW.
2. Cooling water outlet = 32 + 609.6 ÷ (30,000/3,600 × 4.18) ≈ 49.5 °C.
3. End differences: 95 − 49.5 = 45.5 °C and 60 − 32 = 28 °C, so LMTD ≈ 36.0 °C.
4. R = 35 ÷ 17.5 = 2.0 and P = 17.5 ÷ 63 ≈ 0.28, giving F ≈ 0.915.
5. With U = 1,100 W/m²K, area = 609,600 ÷ (1,100 × 0.915 × 36.0) ≈ 16.8 m², or about 19.3 m² with a 15 percent margin.

## Frequently asked questions

What is a good U value for a shell and tube heat exchanger?

It depends on the fluids. Water to water is typically 800 to 1,500 W/m²K, condensing steam to water 1,500 to 3,500, oil coolers 150 to 500, and gas coolers only 20 to 100. Viscous liquids and fouling services are at the low end.

Why use a correction factor F?

In a multi-pass shell and tube exchanger, the flow is not purely counter-current, so the real mean temperature difference is lower than the LMTD. F, usually 0.8 to 1, accounts for this. Designs with F below about 0.75 to 0.8 are avoided.

What is a temperature cross?

When the cold outlet is hotter than the hot outlet. It is possible in pure counter-current flow but not in a single 1-2 shell; it then needs shells in series.

How much margin should be added to the area?

Commonly 10 to 25 percent, more for fouling liquids such as effluents, slurries or cooling water with poor treatment.

## Need it designed and built?

SEMCO designs, fabricates and commissions evaporators, ZLD plants, heat exchangers, reactors and vacuum systems in its own factories in Pune and Solapur.

[Request a quote](https://semcogroups.com/contact?subject=Enquiry%20from%20Heat%20exchanger%20LMTD%20and%20area%20calculator)

## Read more

- [Shell and tube heat exchangers by SEMCO](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger)
- [Spiral heat exchangers by SEMCO](https://semcogroups.com/process/equipment/spiral-heat-exchanger)
- [Shell and tube vs spiral heat exchanger](https://semcogroups.com/blog/shell-tube-vs-spiral-heat-exchanger-selection)
- [Diagnosing poor heat transfer in shell and tube exchangers](https://semcogroups.com/blog/diagnosing-poor-heat-transfer-shell-tube-exchangers)

## Related tools

[Saturated steam table calculator\
\
Temperature, pressure, enthalpy, latent heat and specific volume of saturated steam, in bar(g), bar(a), kg/cm² or psi.](https://semcogroups.com/tools/steam-table) [Pipe sizing and pressure drop calculator\
\
Velocity, Reynolds number, friction factor and pressure drop for liquids and steam, with recommended pipe size.](https://semcogroups.com/tools/pipe-sizing-calculator) [Process engineering unit converter\
\
Pressure and vacuum (gauge and absolute), flow, energy, heat transfer coefficient, viscosity and more.](https://semcogroups.com/tools/engineering-unit-converter)

Results are engineering estimates for early sizing and budgeting. Final designs depend on your liquid, site and codes, and are confirmed in SEMCO's proposal. Method reviewed by [Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO.

[Original page](https://semcogroups.com/tools/heat-exchanger-calculator)
