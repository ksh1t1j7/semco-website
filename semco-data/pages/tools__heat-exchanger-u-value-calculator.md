[All engineering tools](https://semcogroups.com/tools)

Heat transfer · Free tool

# Heat exchanger overall U calculator: film coefficients, fouling and design comparison

Enter the process stream, the cooling or heating medium and up to four shell and tube designs. The tool works out the duty and LMTD, calculates the tube-side and shell-side film coefficients, adds the wall and fouling resistances to get the clean and design U, and checks each design for area margin, pressure drop, velocity and the F-correction, so you can see which one does the job.

hi and hoU clean / designArea marginΔPSide-by-side

Try an example:Solvent cooler, cooling tower waterMEE feed preheater, 3 bar(g) steamMethanol chiller, glycol brineFurnace oil heater, thermic fluid

## 1\. Process stream

FluidCooling tower waterProcess or soft waterChilled water (closed loop)DM water or condensateEffluent or salt solution (dilute)Glycol brine (30% MEG)Light solvent (toluene, xylene type)Methanol or ethanolLight oil (diesel, kerosene type)Heavy oil (furnace oil, LDO)Thermic fluid (mineral hot oil)Other liquid (enter properties)

Flow

kg/h

Flow unitkg/hm³/h

Inlet

°C

Outlet

°C

Outlet below inlet: the process is cooled.

Properties at the mean temperature, 65.0 °C. Edit any value to use your own.

DensityStandard

kg/m³

Specific heatStandard

kJ/kg·K

ConductivityStandard

W/m·K

ViscosityStandard

cP

Fouling resistanceStandard

× 10⁻⁴ m²K/W

## 2\. Service stream

Heating or cooling medium

LiquidCondensing steam

FluidCooling tower waterProcess or soft waterChilled water (closed loop)DM water or condensateEffluent or salt solution (dilute)Glycol brine (30% MEG)Light solvent (toluene, xylene type)Methanol or ethanolLight oil (diesel, kerosene type)Heavy oil (furnace oil, LDO)Thermic fluid (mineral hot oil)Other liquid (enter properties)

Inlet

°C

What do you know?

Outlet temperatureFlow rate

Outlet

°C

Needs 74.2 m³/h

Show flow inm³/hkg/h

Properties at the mean temperature, 35.0 °C. Edit any value to use your own.

DensityStandard

kg/m³

Specific heatStandard

kJ/kg·K

ConductivityStandard

W/m·K

ViscosityStandard

cP

Fouling resistanceStandard

× 10⁻⁴ m²K/W

## 3\. Tubes, method and limits

Which stream goes in the tubes?

ServiceProcess

Tube materialCarbon steel (50 W/m·K)SS 304 / 316L (16 W/m·K)Duplex 2205 (17 W/m·K)Titanium Gr. 2 (21 W/m·K)Cupro-nickel 90/10 (50 W/m·K)Admiralty brass (111 W/m·K)Copper (380 W/m·K)Hastelloy C-276 (10.5 W/m·K)Nickel 200 (70 W/m·K)

Wall conductivityStandard

W/m·K

Tube-side correlation (turbulent)Gnielinski (recommended)Dittus-BoelterSieder-Tate

Below Re 2,300 the laminar Sieder-Tate equation is used.

Target area margin

%

Extra area over the fouled requirement. 10–20% is usual.

Max tube ΔP

bar

Max shell ΔP

bar

## 4\. Heat duty and temperature difference

Heat duty

513.9kW

4,42,160 kcal/h

LMTD, counter-current

23.5K

ΔT ends 52.0 and 8.0 K

Service flow needed

74.2m³/h

32 → 38 °C

R and P (for F)

8.33 · 0.103

R = hot ΔT ÷ cold ΔT

## 5\. Exchanger designs to compare

Shell diameter, tube pitch and baffle spacing are set from standard proportions; edit any of them. Each design is rated for the same duty.

\+ Add design

Design A

RecommendedRemove

Tube OD

mm

19.05 or 25.4 usual

Wall

mm

16 BWG = 1.65

Tube length

m

No. of tubes

nos

Tube passes1 pass2 passes4 passes6 passes8 passes

Shells in series

nos

Tube layoutTriangular 30°Square 90°Rotated square 45°

Bundle typeFixed tubesheet or U-tubeSplit-ring floating headPull-through floating head

Tube pitch1.25 × OD

mm

Shell IDAuto

mm

Baffle spacing0.4 × shell

mm

U design

625W/m²K

Margin

19%

Area

47.4m²

ΔP tube / shell

0.14 / 0.30bar

Meets the duty with 15%+ margin and ΔP within limits

Showing detailsUse 168 tubes for 15% margin

Design B

Remove

Tube OD

mm

19.05 or 25.4 usual

Wall

mm

16 BWG = 1.65

Tube length

m

No. of tubes

nos

Tube passes1 pass2 passes4 passes6 passes8 passes

Shells in series

nos

Tube layoutTriangular 30°Square 90°Rotated square 45°

Bundle typeFixed tubesheet or U-tubeSplit-ring floating headPull-through floating head

Tube pitch1.25 × OD

mm

Shell IDAuto

mm

Baffle spacing0.4 × shell

mm

U design

447W/m²K

Margin

-29%

Area

39.5m²

ΔP tube / shell

0.07 / 0.06bar

Area short: margin -29% vs 15% target

Show detailsUse 246 tubes for 15% margin

Design C

Remove

Tube OD

mm

19.05 or 25.4 usual

Wall

mm

16 BWG = 1.65

Tube length

m

No. of tubes

nos

Tube passes1 pass2 passes4 passes6 passes8 passes

Shells in series

nos

Tube layoutTriangular 30°Square 90°Rotated square 45°

Bundle typeFixed tubesheet or U-tubeSplit-ring floating headPull-through floating head

Tube pitch1.25 × OD

mm

Shell IDAuto

mm

Baffle spacing0.4 × shell

mm

U design

724W/m²K

Margin

21%

Area

41.7m²

ΔP tube / shell

2.59 / 0.64bar

Tube ΔP 2.59 bar over the 0.7 bar limit

Show detailsUse 108 tubes for 15% margin

Best of your designs

Design A: 176 tubes 19.05 × 1.65 mm × 4.50 m, 2-pass, 385 mm shell

The smallest area that meets the duty: 47.4 m² against 39.8 m² needed (19% margin), U 625 W/m²K fouled and 912 clean, pressure drop 0.14 bar in the tubes and 0.30 bar in the shell.

## 6\. Side-by-side numbers

Green marks the best value in a row among the designs that pass. Coefficients and U are on the outside tube area.

| Parameter | Design A | Design B | Design C |
| --- | --- | --- | --- |
| Meets the duty and limits? | Yes | No | No |
| Geometry |
| Shell inside diameter (mm) | 385 | 502 | 339 |
| Tubes × length | 176 × 4.50 m | 110 × 4.50 m | 116 × 6.00 m |
| Baffle spacing / no. of baffles | 154 mm / 28 | 201 mm / 21 | 136 mm / 43 |
| Area available (m²) | 47.4 | 39.5 | 41.7 |
| Thermal |
| Tube-side h (W/m²K) | 6,432 | 5,127 | 16,561 |
| Shell-side h (W/m²K) | 1,257 | 706 | 1,445 |
| U clean (W/m²K) | 912 | 571 | 1,139 |
| U design (with fouling) (W/m²K) | 625 | 447 | 724 |
| F-correction | 0.879 | 0.879 | 0.879 |
| Area required (m²) | 39.8 | 55.7 | 34.3 |
| Area margin (%) | 19.1 | -29.0 | 21.3 |
| Fouling it can carry (× 10⁻⁴ m²K/W) | 8.1 | none | 8.0 |
| Hydraulics |
| Tube velocity (m/s) | 1.20 | 0.98 | 3.65 |
| Tube Reynolds number | 26,179 | 29,851 | 79,440 |
| Tube-side ΔP (bar) | 0.135 | 0.069 | 2.594 |
| Shell velocity (cross-flow) (m/s) | 0.55 | 0.32 | 0.71 |
| Shell Reynolds number | 17,097 | 18,684 | 22,051 |
| Shell-side ΔP (bar) | 0.304 | 0.055 | 0.643 |

## 7\. Where the resistance lies

Each bar is 1/U split into its five parts; a longer bar is a lower U. Improve the largest part first: a higher velocity on the side with the biggest film resistance, or a cleaner service if fouling dominates.

Design AU 62550%13%19%12%Design BU 44763%9%13%10%Design CU 72450%14%22%

Shell filmShell foulingTube wallTube foulingTube film

## 8\. Design A in detail

Every intermediate number, for checking by hand or against a vendor's datasheet.

Design ADesign BDesign C

U design

625W/m²K

Clean 912, fouling adds 46% area

Area needed

39.8m²

at F × LMTD = 20.7 K

Area margin

19.1%

47.4 m² installed

Heat flux

12.9kW/m²

12,917 W/m²

Light solvent (toluene, xylene type) in, 90 °Cout, 40 °CCooling tower waterin 32 °C, out 38 °C same end4.50 m tubes · 176 × 19.05 mm · 2 tube passes⌀38528 baffles at 154 mm, 25% cut

| Tube ID, tubes per pass | 15.75 mm, 88.0 |
| Flow, mean temperature | 73,764 kg/h, 35.0 °C |
| Velocity | 1.20 m/s |
| Reynolds, Prandtl | 26,179 (turbulent), 4.82 |
| Viscosity bulk / at wall | 0.719 / 0.671 cP |
| Film coefficient hi | 6,432 W/m²K (Gnielinski) |
| hi referred to outside, hio | 5,318 W/m²K |
| Fouling (inside) | 2.5 × 10⁻⁴ m²K/W |
| Pressure drop | 0.135 bar (1.38 m of water) |

Tube side: Cooling tower water

| Correlation | Nu | h, W/m²K |
| --- | --- | --- |
| Gnielinski | 162.3 | 6,432 |
| Dittus-Boelter | 147.6 | 5,850 |
| Sieder-Tate, turbulent | 157.6 | 6,244 |
| Sieder-Tate, laminar (out of range) | 14.3 | 567 |

Tube-side correlations compared

| Bundle diameter, shell ID | 372 mm, 385 mm |
| Pitch, baffle spacing | 23.81 mm, 154 mm |
| Cross-flow area, equivalent dia. | 0.0119 m², 13.53 mm |
| Mass velocity, velocity | 469 kg/m²s, 0.55 m/s |
| Reynolds, Prandtl | 17,097, 5.27 |
| Viscosity bulk / at wall | 0.371 / 0.427 cP |
| Film coefficient ho (Kern) | 1,257 W/m²K |
| Fouling (outside) | 2 × 10⁻⁴ m²K/W |
| Pressure drop | 0.304 bar |

Shell side: Light solvent (toluene, xylene type)

| 1/ho, shell film | 7.96 × 10⁻⁴ |
| Rfo, shell fouling | 2 × 10⁻⁴ |
| Wall, do·ln(do/di)/2kw | 1.13 × 10⁻⁴ |
| Rfi·do/di, tube fouling | 3.02 × 10⁻⁴ |
| (1/hi)·do/di, tube film | 1.88 × 10⁻⁴ |
| U clean / U design | 912 / 625 W/m²K |
| Fouling specified / it can carry | 5.02 / 8.08 × 10⁻⁴ m²K/W |
| Wall temperature, tube / shell side | 38.5 / 50.1 °C |

Overall coefficient, outside area basis

No warnings for Design A: velocities, Reynolds numbers, F-factor and proportions are all in the usual design ranges.

Wall temperatures are at the mean bulk temperatures; check the hot end separately for fluids that crack, polymerise or scale with temperature.

Want SEMCO to rate this exchanger?

Send your process data and these designs. A SEMCO engineer will check the thermal and mechanical design to TEMA and ASME, and send a budget price.

Website

Send my results to an engineer [Discuss on WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Heat%20exchanger%20U-value%20and%20design%20comparison.)

Using this for a real plant?

Send your inputs to a SEMCO process engineer. We check the numbers and size the equipment for your duty, free.

SEMCO designs and builds [shell and tube heat exchangers](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger) in Pune.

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

[Ask an engineer](https://semcogroups.com/contact?subject=Calculator%3A%20Heat%20exchanger%20overall%20U%20and%20design%20comparison) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20the%20Heat%20exchanger%20overall%20U%20and%20design%20comparison.)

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

**1\. Duty and temperature difference.** The process stream fixes the heat duty from its flow, specific heat and temperature change. For a liquid service, the tool finds either the flow needed for the outlet temperature you set or the outlet temperature your flow will reach. For condensing steam it finds the saturation temperature and the steam consumption. The counter-current LMTD then gets an F-correction for 1 shell pass with 2 or more tube passes (and for several shells in series). With condensing steam, or a single tube pass, F is 1.

**2\. Physical properties.** Water-based fluids use temperature-dependent water properties (density and specific heat from the IAPWS saturation equations, viscosity and conductivity from fits to IAPWS data). Other fluids use typical values, with viscosity moved to the mean temperature by the Andrade equation. Every value is shown and can be replaced with your own data, which is the single biggest step towards an accurate answer for a real product.

**3\. Tube-side coefficient.** From the tubes per pass the tool gets velocity, Reynolds and Prandtl numbers. In turbulent and transition flow it uses Gnielinski by default (valid from Re 2,300) and also shows Dittus-Boelter and Sieder-Tate for comparison; below Re 2,300 it uses the laminar Sieder-Tate equation. A viscosity correction uses the viscosity at the wall, found by iterating the wall temperature.

**4\. Shell-side coefficient.** For a liquid on the shell side it uses Kern's method: bundle diameter from the tube count and layout, shell diameter from the bundle-to-shell clearance of the bundle type, cross-flow area at the shell centre line, equivalent diameter, and Kern's correlation for 25% cut segmental baffles. For condensing steam it uses Nusselt's equation for a horizontal tube bundle with Kern's correction for the number of tubes in a vertical row.

**5\. Overall U, area and checks.** The five resistances (shell film, shell fouling, tube wall, tube fouling and tube film, all on the outside area) add up to 1/U. U clean leaves out fouling; U design includes it. The area required is the duty divided by U design × F × LMTD, and the margin is the installed area over that. Each design is then checked against your margin target, pressure drop limits, minimum water velocity, Reynolds number ranges and F-factor. The "Use N tubes" button finds the fewest tubes that give the target margin, re-sizing the shell as it goes.

## Formulas used

Overall coefficient on the outside tube area

1_U_ _o_=1_h_ _o_+_R_ _f_ _o_+_d_ _o_ln(_d_ _o_/_d_ _i_)2_k_ _w_+_R_ _f_ _i__d_ _o__d_ _i_+1_h_ _i__d_ _o__d_ _i_

U clean drops the two fouling terms. Sinnott, Coulson & Richardson Vol. 6, eq. 12.2.

Tube side, Gnielinski (2,300 < Re < 5×10⁶)

_N_ _u_ =( _f_/8)( _R_ _e_ −1000) _P_ _r_1+12.7√_f_/8( _P_ _r_ 2/3−1), _f_ =(0.790ln _R_ _e_ −1.64)−2

Multiplied by (μ/μw)^0.11 for liquids.

Tube side, Dittus-Boelter and Sieder-Tate (Re > 10,000)

_N_ _u_ =0.023 _R_ _e_ 0.8 _P_ _r_ _n_( _n_ =0.4 heating,0.3 cooling), _N_ _u_ =0.027 _R_ _e_ 0.8 _P_ _r_ 1/3(μ/μ_w_)0.14

Tube side, laminar (Re < 2,300)

_N_ _u_ =1.86( _R_ _e_ _P_ _r_ _d_ _i__L_)1/3(μμ_w_)0.14, _N_ _u_ ≥3.66

Sieder and Tate (1936).

Shell side, Kern's method

_A_ _s_=(_p_ _t_−_d_ _o_)_D_ _s__l_ _B__p_ _t_, _N_ _u_ =0.36 _R_ _e_ 0.55_s_ _P_ _r_ 1/3(μμ_w_)0.14, _R_ _e_ _s_=_G_ _s__D_ _e_μ

De = 1.10/do × (pt² − 0.917 do²) triangular, 4(pt² − π do²/4)/(π do) square. Kern, Process Heat Transfer; SI form in Kakaç & Liu, ch. 8. Valid 2,000 < Re < 10⁶ with 25% cut baffles.

Condensing steam on a horizontal bundle

_h_ _c_=0.95_k_ _L_\[ρ_L_(ρ_L_−ρ_v_) _g_μ_L_Γ_h_\]1/3_N_ −1/6_r_,Γ_h_=_W__L_ _N_ _t_

Nr = 2/3 of the tubes in the centre row. Sinnott eq. 12.50.

Bundle diameter

_D_ _b_=_d_ _o_(_N_ _t__K_ 1)1/_n_ 1

K1 and n1 for the layout and number of passes from Sinnott Table 12.4 (pitch 1.25 do, scaled for other pitches). Shell ID = Db + clearance for the bundle type (Sinnott Fig. 12.10).

F-correction, 1 shell pass and 2 or more tube passes

_F_ =√_R_ 2+1ln1− _P_1− _P_ _R_( _R_ −1)ln2− _P_( _R_ +1−√_R_ 2+1)2− _P_( _R_ +1+√_R_ 2+1)

R = (T1 − T2)/(t2 − t1), P = (t2 − t1)/(T1 − t1). For N shells in series P is first converted to a per-shell value (Bowman, Mueller and Nagle, 1940).

Pressure drop

Δ_P_ _t_=_N_ _p_\[ _f_ _L__d_ _i_(μμ_w_)− _m_+2.5\]ρ_u_ 2_t_2,Δ_P_ _s_=_f_ _s__G_ 2_s_(_N_ _b_+1)_D_ _s_2ρ_D_ _e_(μ/μ_w_)0.14

Darcy f from Swamee-Jain (64/Re laminar), 2.5 velocity heads per pass for returns (Sinnott eq. 12.20). Shell side fs = exp(0.576 − 0.19 ln Res) (Kern, Kakaç & Liu).

## Assumptions and limits

- Single-phase liquids on both sides, or condensing steam on the shell side. Gases, boiling, partial condensation and condensing organic vapours need other methods.
- Kern's method treats the shell side as ideal cross-flow and does not account for leakage and bypass streams separately. It is a good preliminary method and usually conservative for heat transfer, but a Bell-Delaware or HTRI rating should confirm a final design, especially for viscous fluids and low shell-side Reynolds numbers.
- Segmental baffles with 25% cut, no sealing strips, equal baffle spacing along the tube length. Inlet and outlet baffle spacing, nozzles and impingement plates are not included in pressure drop.
- Properties are evaluated at the arithmetic mean of inlet and outlet temperatures and held constant along the exchanger. Where viscosity changes strongly from end to end (heavy oils), split the exchanger into zones or ask for a full rating.
- Standard fouling resistances are typical values from Sinnott (C&R Vol. 6, Table 12.2) and TEMA. Replace them with your plant's experience: fouling often decides more area than the film coefficients do.
- Mechanical design (tube sheet, shell and channel thickness, expansion joints, vibration check) is not covered. Tube vibration in particular should be checked for high shell-side velocities and long unsupported spans.

## Worked example

Cooling 20,000 kg/h of a toluene-type solvent from 90 to 40 °C with cooling tower water from 32 to 38 °C. Water in the tubes, solvent on the shell side, SS 316L tubes, 15% area margin, 0.7 bar pressure drop allowed on each side. Design A: 176 tubes of 19.05 × 1.65 mm, 4.5 m long, 2 passes, triangular pitch, fixed tubesheet.

1. Duty = 20,000/3,600 × 1.85 × 50 = 514 kW. The water needs 73,760 kg/h (74 m³/h). LMTD = (52 − 8)/ln(52/8) = 23.5 K. With R = 8.33 and P = 0.103, F = 0.879, so the effective temperature difference is 20.7 K.
2. Tube side: 88 tubes per pass of 15.75 mm ID give 1.20 m/s and Re = 26,200 at 35 °C (Pr 4.8). Gnielinski gives Nu = 162 and hi = 6,430 W/m²K; Dittus-Boelter gives 5,850 W/m²K.
3. Shell side: the bundle is 372 mm, so the shell is 385 mm with 154 mm baffle spacing (28 baffles). Cross-flow area 0.0119 m², equivalent diameter 13.5 mm, Re = 17,100 and Pr = 5.3 give ho = 1,257 W/m²K by Kern's method.
4. Resistances (× 10⁻⁴ m²K/W): shell film 7.96, shell fouling 2.0, wall 1.13, tube fouling 3.02, tube film 1.88. U clean = 912 and U design = 625 W/m²K. Half the resistance is the solvent film, so shell-side velocity is the lever.
5. Area required = 514,000/(625 × 20.7) = 39.8 m² against 47.4 m² installed, a 19% margin. Pressure drops are 0.14 bar in the tubes and 0.30 bar in the shell. For comparison, 110 tubes of 25.4 mm on a square pitch give only U = 447 and fall 29% short, while 116 tubes 6 m long in 4 passes reach the area but need 2.6 bar on the water side at 3.65 m/s.

## Frequently asked questions

How do I calculate the overall heat transfer coefficient of a shell and tube heat exchanger?

Add the five resistances in series on one area basis, usually the outside of the tubes: the shell-side film (1/ho), shell-side fouling, the tube wall (do·ln(do/di)/2k), tube-side fouling times do/di, and the tube-side film times do/di. U is one over the total. The film coefficients come from correlations: Gnielinski or Dittus-Boelter for turbulent flow inside tubes, and Kern's or the Bell-Delaware method for the shell side.

What is the difference between clean U and design (dirty) U?

Clean U leaves out the fouling resistances and is what a new or freshly cleaned exchanger achieves. Design U includes them and is what the exchanger must still achieve just before its next cleaning. The difference shows how much extra area you are buying for fouling: with cooling tower water on one side and an organic on the other it is often 30–50%.

Which tube-side correlation should I use: Dittus-Boelter, Sieder-Tate or Gnielinski?

Gnielinski is the most accurate for most liquids and is valid from Re 2,300 upwards, so it covers the transition range. Dittus-Boelter is simple and widely used, but only for Re above 10,000 and moderate temperature differences, and it typically comes out 5–15% lower. Sieder-Tate adds a wall viscosity correction, which matters for viscous oils. The tool shows all three so you can see the spread.

Which fluid should go in the tubes?

Put the fluid that fouls more, is more corrosive, is at higher pressure or is cooling water in the tubes: tubes are easier to clean mechanically, and only the tubes and channels need the expensive alloy or pressure rating. Put the more viscous fluid or the lower flow on the shell side, where baffles create turbulence at a lower Reynolds number. Condensing steam goes on the shell side.

How much area margin should a heat exchanger have?

Typically 10–20% over the fouled requirement, on top of the fouling allowance in U design. Use more where the physical properties are uncertain, the duty may grow, or the shell side is viscous and Kern's method is less reliable. Very large margins are not free: in a cooling duty they cause the process to be overcooled when clean, and low velocities that make fouling worse.

What tube velocity should I design for?

For water in the tubes, 1 to 2.5 m/s: below about 1 m/s scale and silt settle, above 2.5–3 m/s erosion starts at the tube inlets, earlier in copper alloys. For organic liquids 1–2 m/s is usual. On the shell side, 0.3–1 m/s for liquids. The tool warns when a design leaves these ranges.

## Need it designed and built?

SEMCO designs, fabricates and commissions evaporators, ZLD plants, heat exchangers, reactors and vacuum systems in its own factories in Pune and Solapur.

[Request a quote](https://semcogroups.com/contact?subject=Enquiry%20from%20Heat%20exchanger%20overall%20U%20and%20design%20comparison)

## Read more

- [Shell and tube heat exchangers by SEMCO](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger)
- [Shell and tube heat exchanger engineering guide](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide)
- [Diagnosing poor heat transfer in shell and tube exchangers](https://semcogroups.com/blog/diagnosing-poor-heat-transfer-shell-tube-exchangers)
- [Calculating pressure drop in shell and tube exchangers](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers)
- [Optimising cooling water for vapour condensers](https://semcogroups.com/blog/optimizing-cooling-water-vapor-condensers)

## Related tools

[Heat exchanger LMTD and area calculator\
\
Heat duty, missing outlet temperature, LMTD, F-correction and the heat transfer area you need.](https://semcogroups.com/tools/heat-exchanger-calculator) [Pipe sizing and pressure drop calculator\
\
Velocity, Reynolds number, friction factor and pressure drop for liquids and steam, with recommended pipe size.](https://semcogroups.com/tools/pipe-sizing-calculator) [Saturated steam table calculator\
\
Temperature, pressure, enthalpy, latent heat and specific volume of saturated steam, in bar(g), bar(a), kg/cm² or psi.](https://semcogroups.com/tools/steam-table)

Results are engineering estimates for early sizing and budgeting. Final designs depend on your liquid, site and codes, and are confirmed in SEMCO's proposal. Method reviewed by [Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO.

[Original page](https://semcogroups.com/tools/heat-exchanger-u-value-calculator)
