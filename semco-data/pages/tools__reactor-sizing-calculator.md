[All engineering tools](https://semcogroups.com/tools)

Vessels & fabrication · Free tool

# Reactor sizing and batch cycle time calculator

Enter how much reaction mass you need to process, the rate law and either a lab batch result or a rate constant. The tool sizes a batch reactor with its full cycle time, compares it with a single CSTR, a CSTR train and a tubular reactor, and checks whether the jacket or limpet coil can carry the heat of reaction.

Reactor KLCycle timeCSTR vs PFRJacket checkMTSR

Try an example:Exothermic organic, 20 KLDEsterification, 2nd orderFast exothermic, aqueousGlass-lined, chilled waterEndothermic, thermic fluid

## 1\. Production and reaction

Reaction mass to process

m³/day

Operating hours

h/day

Rate law (key reactant A)Zero order: −rA = kFirst order: −rA = k·CASecond order: −rA = k·CA·CB

Starting conc. of A

mol/L

kmol/m³, after all feeds are mixed

Target conversion

%

Reaction temperature

°C

## 2\. Kinetics

What do you know?

A lab or pilot batchThe rate constant k

Conversion reached

%

In a reaction time of

min

At a temperature of

°C

Count time at temperature only, not the lab heat-up.

Activation energy Ea

kJ/mol

Typical 40–100 kJ/mol. About 50 doubles the rate for every 10 °C near room temperature.

k at 80 °C0.01664k at 85 °C0.022671/minHalf-life at 85 °C31 min

## 3\. Heat of reaction and properties

Heat of reaction ΔHr

kJ/mol A

Negative = exothermic. Neutralisation about −57, nitration −120 to −150.

Density

kg/m³

Specific heat

kJ/kg·K

Viscosity

cP

Boiling point

°C

Adiabatic rise ΔTad36.0 KMTSR (all charged)121 °C

## 4\. Batch reactor and utilities

Reactors in parallel

nos

Working fill

% of gross

Straight side ÷ diameter (H/D)

ratio

Usual 1.0–1.5. Taller reactors give more jacket area per m³.

ConstructionSS / MS reactor, conventional jacketSS / MS reactor, limpet (half-pipe) coilGlass-lined reactor, jacket

Batch liquidWater-like (aqueous, < 5 cP)Organic solvent / light oilViscous (100–1,000 cP)

U, coolingStandard

W/m²·K

U, heatingStandard

W/m²·K

Heating medium

SteamThermic fluid / hot water

Steam pressure in jacket

bar(g)

Condenses at 143.7 °C

CoolantCooling water, 32 °CChilled water, 7 °CBrine, −10 °C

Coolant flow

m³/h

Per reactor

## 5\. Batch cycle

Charge temperature

°C

Discharge temperature

°C

Charging

min

Sampling and QC

min

Discharging

min

Cleaning, turnaround

min

Heat-up, reaction and cool-down times are calculated. The other steps are your plant's figures: pumps, CIP and QC practice set them.

## 6\. Continuous options

CSTRs in the series

nos

Feed temperature

°C

Tube inside dia.

mm

Parallel tubes

nos

U, jacketed tube

W/m²·K

Double-pipe or shell-and-tube reactor, turbulent: 300–800

CSTRs use the same fill, H/D and jacket as the batch reactor. Continuous feed is 0.91 m³/h (1.36 kmol/h of A).

## 7\. Batch reactor result

Reactor size, cycle time and jacket check for one reactor.

Reactor size

8KL

5.08 m³ working, needs 6.35 KL

Batch cycle

5 h 35 min

3.9 batches/day

Reaction time

2 h 12 min

to 95% at 85 °C

Jacket check

1.19× duty

Jacket keeps up

Batch cycle breakdown, 5 h 35 min

30′132′73′30′30′

Charging30 minHeat to reaction temperature25 minReaction2 h 12 minSampling and QC hold15 minCool to discharge temperature73 minDischarging30 minCleaning and turnaround30 min

Conversion against time

At your temperature and 10 °C either side (Arrhenius, Ea = 65 kJ/mol).

0%25%50%75%100%0123Reaction time (h)Dashed line: target 95%75 °C85 °C95 °CDot: 95% at 85 °C after 2 h 12 min

| Inside diameter × straight side | 1,953 × 2,344 mm |
| Liquid height at working volume | 1,858 mm |
| Jacketed (wetted) area | 12.5 m² (2.47 m²/m³) |
| Batch mass | 4,825 kg |
| U used, cooling / heating | 350 / 420 W/m²·K |
| Steam for heat-up | 311 kg per batch |

Reactor and jacket

| Reaction heat per batch | 121 kWh |
| Peak rate, at the start | 173 kW |
| Average over the reaction | 54.8 kW |
| Jacket cooling capacity at T | 205 kW |
| Coolant outlet at that duty | 43.9 °C |

Heat of reaction (all charged at once)

The jacket removes the peak heat release at 85 °C with 19% margin, with all reactants charged at the start.

## 8\. Batch, CSTR and tubular reactor compared

Same throughput, conversion and temperature in each. Each option is checked for heat removal and, for the tube, length and flow regime.

Batch

1 × 8 KL

Installed

8KL

Cycle

5 h 35 min

Passes the heat and practicality checks

Single CSTR

1 × 20 KL

Installed

20KL

Space time

13 h 58 min

Passes the heat and practicality checks

3 CSTRs in series

Smallest

3 × 1.5 KL

Installed

4.5KL

Space time

3 h 47 min

Passes the heat and practicality checks

Tubular (PFR)

1 × 50 mm, 1,020 m

Volume

2m³

Space time

2 h 12 min

Tube too long for this reaction rate

Smallest option that passes the checks

3 CSTRs in series: 3 × 1.5 KL

Volume is not the only test. Batch reactors suit multi-product plants, campaigns and products that need sampling and release per batch. A CSTR train suits one product at steady throughput. Tubular reactors suit reactions that finish in minutes and release a lot of heat.

## 9\. Side-by-side numbers

Green marks the best value in a row among the options that pass. The CSTR heat check is for the first vessel, which takes the most heat and all of the feed preheat.

| Parameter | Batch | Single CSTR | 3 CSTRs in series | Tubular (PFR) |
| --- | --- | --- | --- | --- |
| Passes the checks? | Yes | Yes | Yes | No |
| Size |
| Time in reactor (reaction / space time) (min) | 132 | 838 | 227 | 132 |
| Working volume, total (m³) | 5.08 | 12.7 | 3.44 | 2 |
| Installed volume, total (KL) | 8 | 20 | 4.5 | 2 |
| Vessels or tubes | 1 × 8 KL | 1 × 20 KL | 3 × 1.5 KL | 1 × 1,020 m |
| Vessel diameter (mm) | 1,953 | 2,651 | 1,118 | 50 |
| Heat transfer |
| Heat transfer area, total (m²) | 12.5 | 23.1 | 14.4 | 160 |
| Area per m³ of liquid (m²/m³) | 2.5 | 1.8 | 4.2 | 80.0 |
| Net heat duty, + remove / − supply (kW) | 173 | -11.4 | -18.6 | -11.4 |
| Jacket / coil capacity for that duty (kW) | 205 | 570 | 118 | 4,703 |
| Capacity ÷ duty | 1.19 | 50.00 | 6.35 | \> 99 |
| Tubular reactor only |
| Velocity, Reynolds number, ΔP | 0.13 m/s · Re 3,054 (transitional) · 0.071 bar |
| Inlet heat release ÷ wall removal | 0.02 |

## 10\. Effect of reaction temperature

How the reaction time and reactor volume change if you run hotter or colder. Check the boiling point and product quality before raising temperature.

| Temperature | k (1/min) | Batch reaction time | Single CSTR (m³) | 3 CSTRs (m³) | PFR (m³) |
| --- | --- | --- | --- | --- | --- |
| 65 °C | 0.00623 | 8 h 1 min | 46.2 | 12.5 | 7.28 |
| 75 °C | 0.0121 | 4 h 7 min | 23.8 | 6.43 | 3.75 |
| 85 °C | 0.0227 | 2 h 12 min | 12.7 | 3.44 | 2 |
| 95 °C | 0.041 | 73 min | 7.02 | 1.9 | 1.11 |
| 105 °C | 0.0719 | 42 min | 4 | 1.08 | 0.631 |

If cooling fails with all reactants charged, the batch could reach about 121 °C (MTSR), above the 110 °C boiling point. Dose the limiting reactant over time (semi-batch), so that the unreacted amount, not the full charge, sets the worst case.

A tubular reactor would need 1,020 m of 50 mm tube: not practical for this reaction rate. Tubular reactors suit reactions that finish in minutes.

Want SEMCO to check this reactor?

Send your reaction data and these results. A SEMCO engineer will check the kinetics, the jacket or limpet design, the agitator and the batch cycle, and send a budget price.

Website

Send my results to an engineer [Discuss on WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Reactor%20sizing%20and%20batch%20cycle%20time.)

Using this for a real plant?

Send your inputs to a SEMCO process engineer. We check the numbers and size the equipment for your duty, free.

SEMCO designs and builds [reactors](https://semcogroups.com/process/equipment/chemical-reactor) in Pune.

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

[Ask an engineer](https://semcogroups.com/contact?subject=Calculator%3A%20Reactor%20sizing%20and%20batch%20cycle%20time) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20the%20Reactor%20sizing%20and%20batch%20cycle%20time.)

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

**1\. Rate constant.** If you enter a lab or pilot batch (for example 95% in 3 hours at 80 °C), the tool back-calculates k from the integrated rate law for the order you choose. The Arrhenius equation then moves k to your plant temperature, and the half-life shows how fast the reaction is.

**2\. Time and volume for each reactor type.** For constant-density liquid reactions, the batch reaction time and the plug-flow space time follow the integrated rate law. A single CSTR runs at the outlet concentration, so it needs a longer space time; a train of equal CSTRs is solved stage by stage until the last vessel reaches the target conversion. Volume is space time × feed flow.

**3\. Batch cycle.** The batch reactor size depends on how many batches fit in a day, and that depends on heat-up and cool-down time, which depend on the reactor size. The tool iterates: it takes your charging, sampling, discharge and cleaning times, calculates heat-up (steam or thermic fluid) and cool-down (cooling water, chilled water or brine) with Kern's equations for the jacketed area at the working level, and repeats until the cycle and the size agree. It then rounds up to a standard reactor size.

**4\. Heat of reaction and jacket check.** With everything charged at the start, heat release is fastest at time zero. The tool compares that peak with what the jacket or limpet coil can remove at the reaction temperature, given the coolant flow. If the jacket falls short it gives the minimum dosing time for semi-batch operation. For CSTRs it checks the first vessel, net of the heat the cold feed absorbs; for the tube it checks the whole length and the inlet, where a hot spot forms first.

**5\. Safety and temperature.** The adiabatic temperature rise and the maximum temperature of the synthesis reaction (MTSR) are compared with the boiling point. A table shows how reaction time and reactor volume change 10 and 20 °C either side of your temperature.

## Formulas used

Arrhenius temperature effect

_k_( _T_)=_k_ _r_ _e_ _f_exp\[−_E_ _a__R_(1_T_−1_T_ _r_ _e_ _f_)\]

T in kelvin, R = 8.314 J/mol·K.

Batch time and PFR space time

_t_ =_C_ _A_ 0 _X__k_( _n_ =0), _t_ =−ln(1− _X_)_k_( _n_ =1), _t_ =ln_M_ − _X__M_(1− _X_)_k_ _C_ _A_ 0( _M_ −1)( _n_ =2)

Second order −rA = k·CA·CB with M = CB0/CA0; for M = 1, t = X ÷ \[k CA0 (1 − X)\]. Levenspiel, Chemical Reaction Engineering, ch. 3 and 5.

CSTR space time and CSTRs in series

τ=_C_ _A_ 0 _X_−_r_ _A_(_C_ _A_, _o_ _u_ _t_),_C_ _i_ −1−_C_ _i_=τ_i_(−_r_ _A_(_C_ _i_))

Each of N equal stages is solved in turn. For first order this gives τ = (N/k)\[(1 − X)^(−1/N) − 1\].

Batch cycle and reactor size

_t_ _c_ _y_ _c_ _l_ _e_=_t_ _c_ _h_ _a_ _r_ _g_ _e_+_t_ _h_ _e_ _a_ _t_+_t_ _r_ _e_ _a_ _c_ _t_+_t_ _Q_ _C_+_t_ _c_ _o_ _o_ _l_+_t_ _d_ _i_ _s_ _c_ _h_ _a_ _r_ _g_ _e_+_t_ _c_ _l_ _e_ _a_ _n_,_V_ _b_ _a_ _t_ _c_ _h_=_V__d_ _a_ _y__t_ _c_ _y_ _c_ _l_ _e__n_ _r_ _e_ _a_ _c_ _t_ _o_ _r_ _s__t_ _d_ _a_ _y_

Heat-up with steam, cool-down with a flowing coolant (Kern)

_t_ =_M_ _c_ _p__U_ _A_ln_T_ _s_−_T_ 1_T_ _s_−_T_ 2, _t_ =_M_ _c_ _p__W_ _c__K__K_ −1ln_T_ 1−_t_ 1_T_ 2−_t_ 1, _K_ =_e_ _U_ _A_/ _W_ _c_

Kern, Process Heat Transfer, ch. 18. Agitated batch, constant U, wall heat capacity neglected.

Heat release and jacket capacity

_q_ _p_ _e_ _a_ _k_=(−Δ_H_ _r_)(−_r_ _A_)0 _V_,_Q_ _j_ _a_ _c_ _k_ _e_ _t_= _W_ _c_( _T_ −_t_ _i_ _n_)(1−_e_ − _U_ _A_/ _W_ _c_)

Adiabatic rise and MTSR (Stoessel)

Δ_T_ _a_ _d_=(−Δ_H_ _r_)_C_ _A_ 0 _X_ρ_c_ _p_, _M_ _T_ _S_ _R_ = _T_ +Δ_T_ _a_ _d_

With all reactants charged; under semi-batch dosing only the unreacted accumulation counts. ΔTad below 50 K is low severity, 50–200 K medium, above 200 K high.

Tubular reactor hydraulics

_L_ =_V__n_ π_d_ 2/4, _R_ _e_ =ρ _u_ _d_μ,Δ _P_ = _f_ _L__d_ρ_u_ 22

f = 64/Re laminar, Swamee-Jain (ε = 0.015 mm) turbulent.

## Assumptions and limits

- Liquid-phase reaction at constant density and constant temperature during the reaction. Gas-phase reactions with a change in moles need a different method.
- One key reaction with a simple power-law rate. Side reactions, equilibrium limits, catalyst decay and mass-transfer-limited (gas-liquid or solid-liquid) reactions are outside this tool and need lab data at plant conditions.
- CSTRs are perfectly mixed and the tubular reactor is in plug flow. Laminar flow or poor mixing makes real conversion lower than calculated.
- Vertical reactor with a 2:1 ellipsoidal bottom head; nominal volume is the straight side plus the bottom head. The jacket covers the wetted area at the working level. Overall U values are typical ranges for each construction and liquid (Coulson & Richardson Vol. 6, Perry section 11) and should be replaced with your own data where you have it.
- Heat-up and cool-down use Kern's equations with constant U and ignore the heat capacity of the vessel wall and any reaction during heat-up. Thermic fluid is taken at 850 kg/m³ and 2.3 kJ/kg·K.
- The thermal safety figures are screening values only. A reaction calorimetry and DSC study, and a proper HAZOP, are needed before any exothermic process is scaled up.

## Worked example

20 m³/day of an exothermic first-order reaction in an organic solvent. The lab batch reached 95% in 180 min at 80 °C; the plant will run at 85 °C. Ea = 65 kJ/mol, CA0 = 1.5 mol/L, ΔHr = −60 kJ/mol, 950 kg/m³, 2.5 kJ/kg·K, boiling point 110 °C. SS reactor with limpet coil, 3 bar(g) steam, cooling tower water at 15 m³/h, 22 operating hours a day.

1. From the lab batch, k = ln(1 ÷ 0.05) ÷ 180 = 0.0166 per min at 80 °C. Arrhenius raises it by a factor of 1.36 to 0.0227 per min at 85 °C, so the reaction takes 132 min to reach 95%.
2. The tool iterates the cycle: 30 min charging, 25 min heating from 30 to 85 °C with steam at 144 °C, 132 min reaction, 15 min QC, 73 min cooling to 45 °C, 30 min discharge and 30 min cleaning, a total of 5 h 35 min, or 3.9 batches a day.
3. Each batch is 5.1 m³, which needs 6.4 KL at 80% fill, so the next standard size is an 8 KL reactor of about 1,950 mm diameter with 12.5 m² of wetted limpet area.
4. Heat release peaks at 173 kW at the start of the batch. The limpet coil removes about 205 kW at 85 °C with 15 m³/h of cooling water, so the jacket keeps up with 19% margin. But the adiabatic rise is 36 K, so a cooling failure with everything charged could take the batch to about 121 °C, above the 110 °C boiling point: the tool advises dosing the limiting reactant.
5. For comparison, a single CSTR needs 12.7 m³ (a 20 KL vessel), three CSTRs in series need 3.4 m³ in total (3 × 1.5 KL), and a plug-flow reactor needs 2.0 m³, which is over 1,000 m of 50 mm tube: impractical for a reaction this slow.

## Frequently asked questions

How do I calculate the size of a batch reactor?

Work out the batch cycle time first: charging, heating, reaction, sampling, cooling, discharge and cleaning. Divide the operating hours in a day by the cycle time to get batches per day, divide the daily volume by that to get the batch volume, and divide by the working fill (usually 70–80%) to get the gross reactor volume. Round up to a standard size. Heat-up and cool-down depend on the reactor size, so the calculation has to be repeated until it settles, which this tool does for you.

Why does a CSTR need a bigger volume than a batch or plug-flow reactor?

A CSTR is perfectly mixed, so the whole vessel reacts at the low outlet concentration, where the rate is slowest. A batch or plug-flow reactor passes through the high concentrations first. For a first-order reaction at 90% conversion a single CSTR needs about 3.9 times the plug-flow volume, and at 99% about 21 times. Splitting the CSTR into three or four vessels in series brings it close to plug flow.

How can I get the rate constant if I only have lab results?

Use the time your lab batch took to reach a known conversion at a steady temperature. For a first-order reaction, k = −ln(1 − X) ÷ t. For other orders the tool uses the matching integrated rate law. Use a point between 80% and 95% conversion and count only the time at temperature, not the heat-up. Two lab runs at different temperatures also give the activation energy.

Will my reactor jacket be able to remove the heat of reaction?

Compare the heat released at the fastest point of the reaction with U × A × the temperature difference to the coolant. In a batch reactor with everything charged at once, the peak is at the start and can be several times the average. If the jacket cannot keep up, dose one reactant over time (semi-batch), add an internal coil or an external loop cooler, or use a colder coolant. The tool gives the minimum dosing time.

What is MTSR and why does it matter?

MTSR, the maximum temperature of the synthesis reaction, is the temperature the batch would reach if cooling failed and all unreacted material then reacted adiabatically. If it is above the boiling point of the solvent, a cooling failure can pressurise the reactor; if it reaches the decomposition temperature, a secondary runaway is possible. Dosing reactants slowly keeps the unreacted amount, and so the MTSR, low.

When is a tubular reactor better than a batch reactor?

When the reaction finishes in seconds to minutes, releases a lot of heat or needs tight temperature control, and the plant makes one product continuously. A tube has far more cooling area per cubic metre than a reactor jacket. For reactions that take hours, the tube becomes hundreds or thousands of metres long, and a batch reactor or CSTR train is the practical choice.

## Need it designed and built?

SEMCO designs, fabricates and commissions evaporators, ZLD plants, heat exchangers, reactors and vacuum systems in its own factories in Pune and Solapur.

[Request a quote](https://semcogroups.com/contact?subject=Enquiry%20from%20Reactor%20sizing%20and%20batch%20cycle%20time)

## Read more

- [Jacketed and limpet coil reactors by SEMCO](https://semcogroups.com/process/equipment/chemical-reactor)
- [Calculating residence time in CSTR reactors](https://semcogroups.com/blog/calculating-residence-time-cstr-reactors)
- [CSTR or tubular reactor for ethoxylation](https://semcogroups.com/blog/cstr-vs-tubular-reactor-for-ethoxylation)
- [Glass-lined, Hastelloy or SS316L reactors](https://semcogroups.com/blog/glass-lined-vs-hastelloy-vs-ss316l-reactors)
- [Reflux condenser sizing for reactors](https://semcogroups.com/blog/reflux-condenser-sizing-layout-reactors-columns)

## Related tools

[Agitator design and comparison tool\
\
Enter your reactor and liquid, pick impellers: get standard dimensions, speed, power, motor, torque, blend time, Njs and h, and compare up to four designs.](https://semcogroups.com/tools/agitator-design-comparison) [Batch heating and cooling time\
\
Time to heat or cool a jacketed reactor or tank with steam or a liquid, plus steam per batch.](https://semcogroups.com/tools/batch-heating-time-calculator) [Tank and vessel volume\
\
Total and partly filled volume of vertical or horizontal tanks with dished or conical heads, with a strapping table.](https://semcogroups.com/tools/tank-volume-calculator)

Results are engineering estimates for early sizing and budgeting. Final designs depend on your liquid, site and codes, and are confirmed in SEMCO's proposal. Method reviewed by [Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO.

[Original page](https://semcogroups.com/tools/reactor-sizing-calculator)
