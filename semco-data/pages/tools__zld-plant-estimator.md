[All engineering tools](https://semcogroups.com/tools)

Evaporation & ZLD · Free tool

# ZLD plant sizing and running cost estimator

Estimate a zero liquid discharge plant from two numbers: effluent flow and TDS. See how much water RO recovers, the evaporator and dryer loads, the salt you will have to handle, steam and power, and the running cost per KL.

Water recoveredEvaporator loadSalt kg/dayCost per KL

## 1\. Effluent

Effluent flow

KLD (m³/day)

Total dissolved solids (TDS)

mg/L

Plant running hours

h/day

## 2\. Treatment train

Reverse osmosis before evaporation?

Yes, use RONo, evaporate directly

RO recovery

%

Often 60–85%

Salt rejection

%

MEE outlet

% solids

Often 25–40%

MEE effects

Moisture in dried salt

%

## 3\. Costs

Steam

₹/t

Power

₹/kWh

Salt disposal

₹/t

Secured landfill (TSDF) charges; 0 if the salt is reused.

Running cost

₹279per KL

₹27,907 per day

Water recovered

99%

99 m³/day back for reuse

Salt to handle

0.85t/day

Flow through the plant

1. Effluent in

4.55 m³/h at 8,000 mg/L TDS (36.4 kg/h of dissolved salts)

2. Reverse osmosis

3.41 m³/h permeate (≈240 mg/L) back to use; 1.14 m³/h reject at ≈31,280 mg/L to the evaporator

3. 4-effect evaporator (MEE)

Evaporates 1,009 kg/h; 127 kg/h of concentrate at 28% to the dryer. Steam ≈ 297 kg/h

4. Agitated thin film dryer (ATFD)

Evaporates 88 kg/h; 38.6 kg/h of dry salt out. Steam ≈ 110 kg/h


| Steam, total | 407 kg/h (9.0 t/day) |
| Power, total | 29.7 kW (RO 11.4 kW) |
| Steam cost | ₹19,712/day |
| Power cost | ₹5,220/day |
| Salt disposal | ₹2,975/day |
| Total running cost | ₹27,907/day ≈ ₹92.09 lakh/year at 330 days |

Utilities and daily cost

Chemicals, membranes, labour and maintenance are not included; they typically add 15–30% to these figures.

Want these numbers checked?

Send them to a SEMCO process engineer for a free review, sizing and budget price.

Website

Send my results to an engineer [Discuss on WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20ZLD%20plant%20sizing%20estimator.)

Using this for a real plant?

Send your inputs to a SEMCO process engineer. We check the numbers and size the equipment for your duty, free.

SEMCO designs and builds [ZLD plants](https://semcogroups.com/process/technology/zero-liquid-discharge) in Pune.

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

[Ask an engineer](https://semcogroups.com/contact?subject=Calculator%3A%20ZLD%20plant%20sizing%20estimator) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20the%20ZLD%20plant%20sizing%20estimator.)

Multiple effect evaporator leaflet

MEE, TVR, MVR and hybrid compared: steam use, power use and where each fits.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/mee).

Download PDF

## Multiple effect evaporator leaflet

PDF, 4 pages

Email

Phone or WhatsApp (optional)

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

## How this calculator works

A typical Indian ZLD plant has three stages after pretreatment: reverse osmosis recovers most of the water, a multi-effect evaporator (MEE) concentrates the RO reject, and an agitated thin film dryer (ATFD) turns the concentrate into dry salt. The calculator follows the dissolved salts through each stage.

RO splits the flow by your recovery percentage. A small share of salt passes into the permeate, set by the salt rejection, and the rest goes to the reject. The MEE evaporates water until the concentrate reaches your outlet concentration. The ATFD then evaporates the remaining water, leaving salt with the moisture you specify.

Steam for the MEE uses a steam economy of 0.85 per effect; the ATFD evaporates about 0.8 kg of water per kg of steam. Power covers RO (about 2.5 kWh per m³ of feed, or 4.5 for high-TDS feed), and about 3 kWh per tonne evaporated for pumps, vacuum and cooling tower, plus the dryer drive.

## Formulas used

RO reject concentration

_C_ _r_ _e_ _j_ _e_ _c_ _t_=_C_ _f_ _e_ _e_ _d_− _r_·_C_ _p_ _e_ _r_ _m_ _e_ _a_ _t_ _e_1− _r_

Evaporation in the MEE

_E_ _M_ _E_ _E_=_F_ _M_ _E_ _E_(1−_x_ _i_ _n__x_ _o_ _u_ _t_)

Dry salt from the ATFD

_m__s_ _a_ _l_ _t_=_m__s_ _o_ _l_ _i_ _d_ _s_1−_w_ _m_ _o_ _i_ _s_ _t_ _u_ _r_ _e_

Steam

_S_ =_E_ _M_ _E_ _E_0.85 _n_+_E_ _A_ _T_ _F_ _D_0.8

## Assumptions and limits

- TDS in mg/L is treated as ppm by weight and solution density as about 1 kg/L. At high concentrations this slightly overstates evaporation, which is on the safe side.
- All dissolved solids end up as salt. Organics that burn or volatilise, and suspended solids removed in pretreatment, are not separated out.
- Pretreatment (equalisation, clarification, softening, biological treatment) is assumed to be in place and is not costed.
- Chemicals, membrane replacement, labour and maintenance are not included.
- Evaporator condensate is counted as recovered water; in practice it may need polishing before reuse.

## Worked example

100 KLD of effluent at 8,000 mg/L TDS, RO at 75 percent recovery, 4-effect MEE to 28 percent solids, 22 hours a day.

1. Feed = 100 ÷ 22 ≈ 4.55 m³/h carrying about 36 kg/h of salts.
2. RO gives about 3.41 m³/h of permeate and 1.14 m³/h of reject at roughly 31,000 mg/L.
3. The MEE concentrates 1,136 kg/h of reject from about 3.1 percent to 28 percent, evaporating about 1,010 kg/h with about 300 kg/h of steam.
4. The ATFD dries 127 kg/h of concentrate to about 39 kg/h of salt with 8 percent moisture, evaporating about 88 kg/h with about 110 kg/h of steam.
5. About 99 percent of the water is recovered and about 0.85 tonnes of salt is produced each day.

## Frequently asked questions

What does a ZLD plant cost to run per KL?

It varies widely with TDS, the share of water RO can recover, and steam cost. For moderate-TDS effluents with RO, running costs are often a few hundred rupees per KL; for high-TDS effluents evaporated directly, they can be much higher. Use the calculator with your own figures.

Why use RO before the evaporator?

RO removes water using electricity at a fraction of the cost of evaporating it. Every cubic metre RO recovers is a cubic metre the evaporator does not have to boil, which cuts the size and steam use of the thermal plant.

When should RO be skipped?

When TDS is already too high for RO (above about 40,000 mg/L), when the effluent has high organics, silica or scaling salts that foul membranes, or for small flows where a single evaporator is simpler.

What happens to the salt from a ZLD plant?

Mixed salts are usually sent to a secured landfill (TSDF). Some plants recover sodium sulphate or sodium chloride pure enough to reuse, which needs extra separation steps.

Is MVR better than MEE for ZLD?

MVR has a lower running cost for large, steady flows with low boiling point rise, while MEE suits high-TDS brines and plants with cheap steam. Many plants combine them. Compare them in the evaporator cost calculator.

## Need it designed and built?

SEMCO designs, fabricates and commissions evaporators, ZLD plants, heat exchangers, reactors and vacuum systems in its own factories in Pune and Solapur.

[Request a quote](https://semcogroups.com/contact?subject=Enquiry%20from%20ZLD%20plant%20sizing%20estimator)

## Read more

- [Turnkey ZLD plants by SEMCO](https://semcogroups.com/process/technology/zero-liquid-discharge)
- [Agitated thin film dryers and evaporators](https://semcogroups.com/process/equipment/atfe)
- [Optimising MEE in ZLD plants](https://semcogroups.com/blog/optimization-of-multi-effect-evaporators-in-zero-liquid-discharge-plants)
- [ZLD for textile dyeing effluent](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide)

## Related tools

[Evaporator energy and cost comparison\
\
Single effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison) [Saturated steam table calculator\
\
Temperature, pressure, enthalpy, latent heat and specific volume of saturated steam, in bar(g), bar(a), kg/cm² or psi.](https://semcogroups.com/tools/steam-table) [Vapour-liquid separator sizing\
\
Souders-Brown sizing of knockout drums and evaporator vapour separators: diameter, height and velocity check.](https://semcogroups.com/tools/vapor-liquid-separator-sizing)

Results are engineering estimates for early sizing and budgeting. Final designs depend on your liquid, site and codes, and are confirmed in SEMCO's proposal. Method reviewed by [Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO.

[Original page](https://semcogroups.com/tools/zld-plant-estimator)
