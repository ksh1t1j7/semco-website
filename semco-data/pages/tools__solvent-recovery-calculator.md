[All engineering tools](https://semcogroups.com/tools)

Separation & distillation · Free tool

# Solvent recovery unit sizing calculator: mass balance, column, steam, condenser and chiller

Enter your waste solvent stream, the purity and recovery you need and your utilities. The tool works out the mass balance, checks the azeotrope, finds the minimum reflux and the stages, sizes the reboiler, condenser and vent condenser, compares trays with structured and random packing, and estimates the steam bill against the value of the solvent you get back. Water-miscible solvents go to a distillation column; solvents that do not mix with water go to a decanter and steam stripper.

Recovery kg/hSteam kg/hStagesColumn size₹ per year

Try an example:Methanol from mother liquorAcetone, 99.5%IPA to the azeotropeMethanol under vacuumToluene from effluentMDC stripper, chilled water

## 1\. Waste solvent feed

SolventMethanolEthanolIsopropanol (IPA)AcetoneToluene (immiscible: stripper)Dichloromethane (MDC) (immiscible: stripper)n-Hexane (immiscible: stripper)Ethyl acetate (partly soluble) (immiscible: stripper)

No azeotrope with water

Feed flow in

kg/hKLD (m³/day)

Feed flow

kg/h

Feed temperature

°C

Solvent in feed

wt%

Non-volatiles

wt%

Salts, residue, product

Operating hours

h/day

Operating days

days/yr

2,000 kg/h, 2.1 m³/h, density about 934 kg/m³.

## 2\. Targets and column

Recovered solvent purity

wt%

Solvent recovery

%

Share of the solvent in the feed

Column top pressure

mbar abs

1013 = atmospheric. Vacuum lowers temperatures for heat-sensitive residues.

Reflux ratio ÷ minimum (R/Rmin)

×

Usual 1.2 to 1.5. See the trade-off table below.

Feed-bottoms heat exchanger

YesNo

Approach

K

Tray efficiency

%

Overall, 50–70% typical

## 3\. Utilities

Steam pressure

bar(g)

Condenses at 148.0 °C

Reboiler U

W/m²·K

Thermosiphon, aqueous: 900–1,400

Coolant in

°C

Coolant out

°C

Condenser U

W/m²·K

Solvent vapour: 500–900

Heat losses

% of duty

Vent gas leaves condenser at

°C

Vent condenser outlet

°C

Chilled water 5–10, brine −10

Air / N₂ to vent

kg/h

Blanketing and leaks

Chiller COP

kW/kW

## 4\. Costs (for the savings estimate)

Steam cost

₹/tonne

Power cost

₹/kWh

Solvent priceStandard

₹/kg

Indicative only: use your purchase price

Disposal cost avoided

₹/kg

Incineration or co-processing charge per kg of waste solvent

## 5\. Equilibrium data

van Laar A₁₂ (solvent)Standard

ln γ∞

van Laar A₂₁ (water)Standard

ln γ∞

Standard values reproduce published 1 atm x-y data for methanol and water. Enter constants from your own data or a regression if you have them.

## 6\. Result

Continuous distillation column for methanol at atmospheric pressure.

Solvent recovered

597kg/h

16.7 m³/day at 99.50 wt%

Steam

859kg/h

1.45 kg per kg solvent, 18.9 t/day

Column

600 mm× 14.8 m

Trays, 16.0 theoretical stages

Net benefit

₹11.37 crore/yr

Solvent value less steam and chiller power

Flow diagram

E-1 is the feed-bottoms exchanger. Numbers update with your inputs.

Column16.0 stages65 °C top104 °C bottomFeed 2,000 kg/h30.0% Methanol, 30 °CE-177 °C, 94 kWCond.443 kW, coolant 47.6 m³/hReflux drumR = 1.42Product 597 kg/h, 99.50 wt%16.7 m³/dayVent cond.10 °C, 0.38 kWVent loss 0.17 kg/hReb.Steam 859 kg/h3.5 bar(g), 506 kWBottoms 1,403 kg/h, 4,277 ppm solvent

## 7\. Mass balance

| kg/h | Feed | Product | Bottoms |
| --- | --- | --- | --- |
| Solvent | 600 | 594 | 6 |
| Water | 1,360 | 2.985 | 1,357 |
| Non-volatiles | 40 | 0 | 40 |
| Total | 2,000 | 597 | 1,403 |
| Solvent wt% | 30.00 | 99.50 | 0.428 |

| Solvent left in bottoms | 6 kg/h (4,277 ppm) |
| Solvent lost from the vent | 0.17 kg/h, 1.3 t/yr |
| Solvent recovered per year | 4,311 tonnes |
| Highest purity by plain distillation | No azeotrope |

## 8\. Stages and reflux (McCabe-Thiele)

000.20.20.40.40.60.60.80.811x, solvent in liquid (mole fraction)y, solvent in vapourEquilibrium (van Laar)Rectifying line, R = 1.42Stripping line16.0 stages

| Minimum reflux Rmin / reflux used R | 1.09 / 1.42 |
| Minimum stages (total reflux) | 7.8 |
| Theoretical stages, incl. reboiler | 16.0 (feed on stage 11 from the top) |
| Relative volatility, top / bottom | 2.54 / 7.8 |
| Temperatures: top / feed bubble / bottom | 64.7 / 82.1 / 104.0 °C |
| Feed condition q | 1.010 |
| Vapour: top / bottom section | 45.2 / 46.2 kmol/h |

## 9\. Reboiler, condensers and utilities

| Duty, incl. losses | 506 kW |
| Steam | 859 kg/h at 3.5 bar(g) |
| ΔT steam to bottom | 44.0 K |
| Heat transfer area | 10.5 m² |
| Feed preheat recovered | 94 kW |

Reboiler

| Duty | 443 kW |
| Condensing at | 64.7 °C |
| Coolant flow | 47.6 m³/h (32 → 40 °C) |
| LMTD | 28.5 K |
| Area | 22.2 m² |

Main condenser

| Solvent vapour leaving main condenser | 1.17 kg/h |
| Recovered in vent condenser | 1 kg/h |
| Chiller load | 0.38 kW (0.11 TR) |
| Chiller power | 0.11 kW |
| Vent gas | 1.73 m³/h at 10 °C |

Vent condenser and chiller

## 10\. Trays, structured and random packing compared

Same stages and vapour load in each. Diameter for the larger of the top and bottom sections, rounded up to 100 mm.

Sieve or valve trays

Suggested

25 trays at 450 mm

Dia.

600 mm

Height

14.8 m

ΔP

175 mbar

Handles solids, fouling and wide turndown; easy to clean

Structured packing (250 m²/m³ type)

9.0 m of packing (HETP 0.5 m + 20%)

Dia.

500 mm

Height

12.5 m

ΔP

13 mbar

Lowest pressure drop and height; best under vacuum; needs a clean feed

Random packing (38 mm rings)

11.7 m of packing (HETP 0.65 m + 20%)

Dia.

600 mm

Height

15.2 m

ΔP

35 mbar

Cheap and robust for small columns; ceramic or PP for corrosive duty

Suggested column

Sieve or valve trays, 600 mm diameter, about 14.8 m overall

The feed carries 2% non-volatiles, which foul packing in the stripping section. Use trays (sieve or valve), at least below the feed.

## 11\. Reflux against stages and steam

More reflux means a shorter column but more steam and cooling water for every hour it runs. The optimum is usually 1.2 to 1.5 × minimum.

| R ÷ Rmin | Reflux R | Theoretical stages | Steam kg/h | Coolant m³/h | Height, structured (m) | Steam ₹/yr |
| --- | --- | --- | --- | --- | --- | --- |
| 1.1 × | 1.20 | 20.0 | 787 | 43.3 | 14.9 | ₹1.43 crore |
| 1.2 × | 1.31 | 17.5 | 823 | 45.4 | 13.4 | ₹1.49 crore |
| 1.3 × | 1.42 | 16.0 | 859 | 47.6 | 12.5 | ₹1.56 crore |
| 1.5 × | 1.63 | 14.3 | 930 | 51.9 | 11.5 | ₹1.69 crore |
| 2 × | 2.18 | 12.0 | 1,108 | 62.6 | 10.1 | ₹2.01 crore |
| 3 × | 3.27 | 10.5 | 1,464 | 84.0 | 9.2 | ₹2.66 crore |

## 12\. Running cost and value per year

| Operating hours | 7,260 h/yr |
| Value of recovered solvent | ₹12.93 crore |
| Steam | − ₹1.56 crore |
| Chiller power | − ₹6,307 |
| Net benefit before pumps, labour and maintenance | ₹11.37 crore |

Cooling water, pump power, labour and maintenance are left out. Use this to compare options, not as a project cost.

The non-volatiles leave with the bottoms. Check that they stay dissolved at the bottom temperature; salts that crystallise foul the reboiler.

A feed-bottoms exchanger heats the feed to 77 °C, recovering 94 kW from the hot bottoms.

No limits exceeded: the column, reboiler and condensers work with these utilities.

Want SEMCO to check this solvent recovery unit?

Send your waste solvent analysis and these results. A SEMCO process engineer will check the VLE, the column, reboiler, condensers and vent system, and send a budget price.

Website

Send my results to an engineer [Discuss on WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Solvent%20recovery%20unit%20sizing.)

Using this for a real plant?

Send your inputs to a SEMCO process engineer. We check the numbers and size the equipment for your duty, free.

SEMCO designs and builds [solvent recovery plants](https://semcogroups.com/process/technology/solvent-recovery) in Pune.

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

[Ask an engineer](https://semcogroups.com/contact?subject=Calculator%3A%20Solvent%20recovery%20unit%20sizing) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20the%20Solvent%20recovery%20unit%20sizing.)

Agitated thin film evaporator leaflet

How the wiped film works, typical ranges and the duties it suits.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/atfe).

Download PDF

## Agitated thin film evaporator leaflet

PDF, 4 pages

Email

Phone or WhatsApp (optional)

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

## How this calculator works

**1\. Mass balance.** The solvent recovered is the recovery you set times the solvent in the feed. For a miscible solvent, the product purity fixes how much water goes over with it, and everything else, including the non-volatile solids, leaves in the bottoms. For an immiscible solvent, a feed decanter first takes off any free solvent layer; the water phase, saturated with solvent, goes to the stripper, and the product is the solvent layer from the decanters, saturated with water.

**2\. Vapour-liquid equilibrium.** Miscible solvents use modified Raoult's law with van Laar activity coefficients for the solvent-water pair and Antoine vapour pressures; water uses the IAPWS saturation equation. The standard constants reproduce the published 1 atm x-y data in Perry's Handbook within about 0.01 in vapour mole fraction. The tool finds any azeotrope at your column pressure and stops you from asking for a purity plain distillation cannot reach. For immiscible solvents the overhead is the heteroazeotrope, where the partial pressures of the two liquid phases add up to the column pressure; the volatility of the dissolved solvent follows from its solubility in water.

**3\. Reflux and stages.** The feed condition q comes from the feed temperature after the feed-bottoms exchanger. The minimum reflux is the lowest reflux at which neither operating line touches the equilibrium curve, so tangent pinches near an azeotrope (ethanol, IPA, acetone at high purity) are caught, not only the pinch at the feed. Theoretical stages are stepped off on a McCabe-Thiele diagram at your multiple of minimum reflux, assuming constant molar overflow. For the stripper, stages are stepped up from the reboiler at your multiple of the minimum vapour rate.

**4\. Energy and utilities.** The condenser duty is the top vapour times its latent heat. The reboiler duty comes from an overall energy balance (condenser duty plus the heat leaving in the products, minus the heat entering with the feed) plus your heat-loss allowance; steam flow follows from the latent heat at your steam pressure. Areas come from the duty, your U values and the temperature differences. Air or nitrogen leaving the reflux drum carries solvent vapour at its partial pressure; the vent condenser recovers most of it and the rest is the vent loss, which sets the chiller load.

**5\. Column size.** Tray diameters come from the Souders-Brown flooding velocity at 80% of flood with 12% downcomer area; packing diameters come from a design F-factor. The real number of trays uses your overall tray efficiency; packed height uses a typical HETP plus 20%. The tool suggests internals from the solids content, the pressure and the size, and shows how reflux trades column height against steam.

## Formulas used

Mass balance

_S_ _D_=η_S_ _F_, _D_ =_S_ _D__w_ _D_, _B_ = _F_ − _D_

η = solvent recovery, wD = product purity (mass fraction). Non-volatiles all leave in B.

Equilibrium (modified Raoult's law, van Laar)

_y_ _i_ _P_ =_x_ _i_γ_i__P_ _s_ _a_ _t__i_( _T_),lnγ1=_A_ 12(_A_ 21_x_ 2_A_ 12_x_ 1+_A_ 21_x_ 2)2,lnγ2=_A_ 21(_A_ 12_x_ 1_A_ 12_x_ 1+_A_ 21_x_ 2)2

Antoine for the solvent, IAPWS for water. Bubble point found by iteration on T.

Operating lines and feed line

_y_ =_R__R_ +1 _x_ +_x_ _D__R_ +1, _y_ =_q__q_ −1 _x_ −_z_ _F__q_ −1, _q_ =1+_c_ _p_, _F_(_T_ _b_ _p_−_T_ _F_)λ_F_

McCabe-Thiele, constant molar overflow. Rmin found by bisection on R until both lines just touch the equilibrium curve.

Minimum stages (Fenske, for comparison)

_N_ _m_ _i_ _n_=ln\[_x_ _D_1−_x_ _D_·1−_x_ _B__x_ _B_\]lnα_a_ _v_ _g_

The tool steps Nmin off the curve at total reflux, which allows for α changing from top to bottom.

Heteroazeotrope (immiscible solvent)

_a_ _S__P_ _s_ _a_ _t__S_(_T_ _h_)+_a_ _W__P_ _s_ _a_ _t__W_(_T_ _h_)= _P_,_K_ ∞=_a_ _S__x_ _S_, _s_ _a_ _t_·_P_ _s_ _a_ _t__S__P_

aS, aW = activities of solvent and water at mutual saturation (≈ their mole fractions in their own phase).

Reboiler and condenser

_Q_ _C_= _V_ λ_t_ _o_ _p_,_Q_ _R_=_Q_ _C_+ _D_ _h_ _D_+ _B_ _h_ _B_− _F_ _h_ _F_,_m__s_ _t_ _e_ _a_ _m_=_Q_ _R_(1+ _l_ _o_ _s_ _s_)_h_ _f_ _g_, _A_ =_Q__U_ Δ _T_

Vent loss

_n__S_, _v_ _e_ _n_ _t_=_n__i_ _n_ _e_ _r_ _t__p_ _S_(_T_ _v_)_P_ −_p_ _S_(_T_ _v_)−_p_ _W_(_T_ _v_)

Partial pressures over the condensate at the vent condenser outlet temperature.

Column diameter

_u_ _f_=_K_ 1(σ0.02)0.2√ρ_L_−ρ_V_ρ_V_,_u_ _p_ _a_ _c_ _k_ _i_ _n_ _g_=_F_√ρ_V_

Trays: K1 = 0.09 m/s at 0.6 m spacing, 80% of flood (Sinnott, C&R Vol. 6, eq. 11.81). Structured packing F = 2.0, random F = 1.6 Pa^0.5 (Kister).

## Assumptions and limits

- Binary solvent-water systems only. Mixed solvents, and solvents heavier than water (DMF, DMSO, NMP, where water goes overhead), need a multicomponent simulation. So do acetonitrile and THF, whose non-ideal behaviour van Laar cannot represent well: ask SEMCO for these.
- Constant molar overflow and a total condenser with saturated reflux. Methanol, ethanol and IPA with water are close to this; acetone less so, so treat its reflux as a good estimate rather than exact.
- Near an azeotrope the equilibrium curve pinches and the stage count becomes very sensitive to the VLE data. Within 1.5 wt% of the azeotrope, confirm the design with a rigorous simulation. Purity beyond the azeotrope needs another step: molecular sieve, pervaporation, an entrainer (for example cyclohexane for IPA) or pressure-swing distillation.
- Non-volatiles are inert: they raise neither the boiling point nor the solubility. Salts and residues that crystallise or polymerise at the bottom temperature need a forced circulation reboiler or a thin film evaporator before the column.
- The stripper steps stages with a saturated-liquid feed. Heating the water from the feed temperature to the bottom is in the reboiler duty, so the stage count is on the safe side.
- Column hydraulics use typical flooding factors, HETP and pressure drop. Final diameters, internals and heights come from the vendor's hydraulic rating at your actual turndown.

## Worked example

2,000 kg/h of a pharmaceutical mother liquor with 30 wt% methanol and 2 wt% dissolved solids at 30 °C, running 22 h/day for 330 days. Recover 99% of the methanol at 99.5 wt% in an atmospheric column with a feed-bottoms exchanger (15 K approach), 3.5 bar(g) steam, cooling water 32 → 40 °C, a vent condenser at 10 °C and 2 kg/h of air to the vent. Reflux 1.3 × minimum.

1. Mass balance: 600 kg/h methanol, 1,360 kg/h water and 40 kg/h solids in. The product is 594 kg/h methanol plus 3.0 kg/h water (597 kg/h, 16.7 m³/day). The bottoms are 1,403 kg/h with 6 kg/h methanol (4,280 ppm) and all the solids.
2. On a solids-free basis the feed is 19.9 mol% methanol, the product 99.1 mol% and the bottoms 0.25 mol%. The feed boils at 82.1 °C; the feed-bottoms exchanger heats it from 30 to 76.7 °C, recovering 94 kW, so q = 1.010.
3. Minimum reflux is 1.09, so R = 1.42. The column needs 7.8 stages at total reflux and 16.0 theoretical stages at R = 1.42, including the reboiler, with the feed on stage 11 from the top. The relative volatility rises from 2.5 at the top to 7.8 at the bottom.
4. Top vapour is 45.2 kmol/h (1,442 kg/h). The condenser takes 443 kW at 64.7 °C: 47.6 m³/h of cooling water, LMTD 28.5 K and 22.2 m² at U = 700 W/m²K. The reboiler needs 506 kW with 5% losses: 859 kg/h of steam (1.45 kg per kg of methanol) and 10.5 m² at 44 K and U = 1,100 W/m²K.
5. With 2% solids the tool suggests trays: 600 mm diameter, 25 trays at 450 mm spacing (60% efficiency) and about 14.8 m overall, with 175 mbar pressure drop, which puts the bottom at 104 °C. A clean feed could use a 500 mm column with 9 m of structured packing. The vent air carries 1.17 kg/h of methanol from the condenser at 40 °C; the vent condenser at 10 °C recovers 1.0 kg/h and loses 0.17 kg/h, a 0.38 kW chiller load.
6. At ₹2,500 per tonne, steam costs about ₹1.56 crore a year over 7,260 hours. The recovered methanol is worth about ₹12.9 crore a year at the indicative ₹30/kg, so this unit pays for its steam many times over.

## Frequently asked questions

How do you size a solvent recovery unit?

Start from a mass balance: how much solvent comes in, how much you must recover and at what purity, and how much may leave in the effluent. Then check the vapour-liquid equilibrium for an azeotrope, find the minimum reflux and the stages at about 1.3 times minimum, and calculate the reboiler duty and steam, the condenser duty and cooling water, and the vent condenser load. The vapour flow then fixes the column diameter, and the stages fix its height.

How much steam does solvent recovery need?

For a continuous column on a dilute aqueous feed, typically 1 to 2 kg of steam per kg of solvent recovered, rising steeply with purity near an azeotrope and with very dilute feeds, because most of the heat goes into boiling up reflux and heating the water. A feed-bottoms exchanger cuts it by recovering heat from the hot bottoms; for immiscible solvents a decanter and stripper need much less steam per kg of solvent when the feed is rich, but more per kg when it is very dilute.

Why can't I get 99.9% ethanol or IPA by distillation?

Ethanol and IPA form azeotropes with water (95.5 wt% ethanol at 78.1 °C and 87.7 wt% IPA at 80.4 °C at 1 atm). At the azeotrope the vapour has the same composition as the liquid, so no number of stages can go past it. To go further you need a separate dehydration step: molecular sieves, pervaporation membranes, azeotropic distillation with an entrainer such as cyclohexane, or extractive or pressure-swing distillation.

When should a solvent recovery column use trays or packing?

Use trays when the feed carries solids, salts or polymerising material, when you need wide turndown, or for large diameters. Use structured packing under vacuum, where its low pressure drop keeps the bottom temperature down, and when you want a shorter column. Random packing suits small columns (below about 600 mm) and corrosive duties in ceramic or plastic.

How are toluene, MDC or hexane recovered from wastewater?

These solvents hardly dissolve in water, so first a decanter separates any free solvent layer. The water phase, still saturated with solvent, goes to a steam stripper. Because the dissolved solvent is very volatile, a few stages strip it to ppm levels. The overhead condenses into two layers: the solvent layer is the product, and the water layer goes back to the stripper.

Why is a vent condenser needed after the main condenser?

Air leaks and nitrogen blanketing leave through the reflux drum vent, and each kg of gas carries solvent vapour at its partial pressure. With a low-boiling solvent like acetone or MDC, cooling water alone lets several kg/h escape. A vent condenser on chilled water or brine recovers most of it, cuts VOC emissions and, under vacuum, also reduces the load on the vacuum pump.

## Need it designed and built?

SEMCO designs, fabricates and commissions evaporators, ZLD plants, heat exchangers, reactors and vacuum systems in its own factories in Pune and Solapur.

[Request a quote](https://semcogroups.com/contact?subject=Enquiry%20from%20Solvent%20recovery%20unit%20sizing)

## Read more

- [Solvent recovery systems by SEMCO](https://semcogroups.com/process/technology/solvent-recovery)
- [Recovering solvents from pharmaceutical mother liquors](https://semcogroups.com/blog/recovering-solvents-pharmaceutical-mother-liquors)
- [Solvent recovery for agrochemical manufacturing](https://semcogroups.com/blog/solvent-recovery-for-agrochemical-manufacturing)
- [Packed column vs tray column distillation](https://semcogroups.com/blog/packed-column-vs-tray-column-distillation)
- [Distillation column engineering guide](https://semcogroups.com/blog/distillation-column-engineering-guide)
- [Sizing dry screw vacuum pumps for solvent recovery](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing)

## Related tools

[Distillation column stages (McCabe-Thiele)\
\
Minimum reflux, minimum stages and theoretical stages with a live McCabe-Thiele diagram.](https://semcogroups.com/tools/distillation-column-calculator) [Vapour pressure and boiling point\
\
Vapour pressure of water and 18 solvents, and their boiling point at any vacuum.](https://semcogroups.com/tools/vapour-pressure-calculator) [Heat exchanger overall U and design comparison\
\
Tube and shell film coefficients, wall and fouling resistances, clean and design U, area margin and pressure drop, for up to four shell and tube designs side by side.](https://semcogroups.com/tools/heat-exchanger-u-value-calculator)

Results are engineering estimates for early sizing and budgeting. Final designs depend on your liquid, site and codes, and are confirmed in SEMCO's proposal. Method reviewed by [Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO.

[Original page](https://semcogroups.com/tools/solvent-recovery-calculator)
