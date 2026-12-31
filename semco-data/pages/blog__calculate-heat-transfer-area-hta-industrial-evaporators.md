[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# How to Calculate Heat Transfer Area (HTA) for Industrial Evaporators: A Comprehensive Engineering Guide

Updated 13 November 20269 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Evaporator heat transfer area is A = Q ÷ (U × ΔT), where Q is the heat duty, U the overall heat transfer coefficient and ΔT the effective temperature difference after subtracting boiling point rise. U depends on evaporator type and liquid: roughly 1,500–3,000 W/m²K for falling film on clean aqueous duties and less for viscous or fouling liquids. Add a fouling margin.

SEMCO designs and builds this

[Pulse Jet Bag Filter manufacturer in Pune, India](https://semcogroups.com/process/equipment/bag-filter)

Specifications, sizes we build, and a budget quote for your duty.

[View Pulse Jet Bag Filter](https://semcogroups.com/process/equipment/bag-filter)

In this article

1. [The Fundamental Heat Transfer Equation](https://semcogroups.com/blog/calculate-heat-transfer-area-hta-industrial-evaporators#the-fundamental-heat-transfer-equation)
2. [Step-by-Step Methodology for HTA Calculation](https://semcogroups.com/blog/calculate-heat-transfer-area-hta-industrial-evaporators#step-by-step-methodology-for-hta-calculation)
3. [Advanced Considerations: Multi-Effect (MEE) and MVR Systems](https://semcogroups.com/blog/calculate-heat-transfer-area-hta-industrial-evaporators#advanced-considerations-multi-effect-mee-and-mvr-systems)
4. [Case Study: Calculating HTA for a Forced Circulation ZLD Plant](https://semcogroups.com/blog/calculate-heat-transfer-area-hta-industrial-evaporators#case-study-calculating-hta-for-a-forced-circulation-zld-plan)
5. [The Impact of Geometric Configuration on HTA](https://semcogroups.com/blog/calculate-heat-transfer-area-hta-industrial-evaporators#the-impact-of-geometric-configuration-on-hta)
6. [Real-World Variables and Margin of Safety](https://semcogroups.com/blog/calculate-heat-transfer-area-hta-industrial-evaporators#real-world-variables-and-margin-of-safety)
7. [Conclusion](https://semcogroups.com/blog/calculate-heat-transfer-area-hta-industrial-evaporators#conclusion)
8. [Frequently asked questions](https://semcogroups.com/blog/calculate-heat-transfer-area-hta-industrial-evaporators#faq)

For process designers, plant engineers, and EPC consultants, sizing an industrial evaporator is a critical task that directly dictates both the Capital Expenditure (CAPEX) and Operational Expenditure (OPEX) of a Zero Liquid Discharge (ZLD) or concentration facility. The cornerstone of this sizing process is the calculation of the Heat Transfer Area (HTA).

At SEMCORP Process and Vacuum Systems Pvt Ltd., we recognize that an undersized evaporator leads to compromised capacity and product quality, whereas an oversized system results in unnecessary capital outlay and potential operational inefficiencies due to low velocities and increased fouling.

This exhaustive guide delineates the rigorous engineering methodology required to calculate the HTA for industrial evaporators, encompassing [Multi-Effect Evaporators](https://semcogroups.com/process/equipment/multi-effect-evaporator) (MEE), Agitated Thin Film Dryers (ATFD), and Mechanical/Thermal Vapor Recompression (MVR/TVR) systems.

## 1\. The Fundamental Heat Transfer Equation

The foundational principle governing evaporator sizing is the basic heat transfer equation:

_Q_ = _U_ × _A_ ×Δ_T_ _m_

Where:

- **Q** = Total Heat Load or Rate of Heat Transfer (W, kW, or kcal/hr)
- **U** = Overall Heat Transfer Coefficient (W/m²·K or kcal/hr·m²·°C)
- **A** = Heat Transfer Area (HTA) (m²)
- **Δ_T_ _m_** = Effective Mean Temperature Difference, often the Logarithmic Mean Temperature Difference (LMTD) (°C or K)

Rearranging for our target variable:

_A_ =_Q__U_ ×Δ_T_ _m_

While this equation appears straightforward, the complexity in industrial evaporator design lies in accurately determining _Q_, _U_, and Δ_T_ _m_ under dynamic, real-world process conditions involving viscous fluids, scaling tendencies, and multi-component mixtures.

## 2\. Step-by-Step Methodology for HTA Calculation

### Step 1: Determining the Heat Load (Q)

The heat load _Q_ represents the total thermal energy required to achieve the desired evaporation rate. It is derived from mass and enthalpy balances across the evaporator system. The total heat load comprises three primary components:

1. **Sensible Heat (_Q_ _s_):** The energy required to raise the feed solution from its inlet temperature to its boiling point at the operating pressure.
_Q_ _s_=_m_ _f_×_C_ _p_×(_T_ _b_−_T_ _f_)
Where _m_ _f_ is feed mass flow rate, _C_ _p_ is specific heat capacity of the feed, _T_ _b_ is boiling temperature, and _T_ _f_ is feed temperature.

2. **Latent Heat of Vaporization (_Q_ _v_):** The primary energy consumer, required to convert the solvent (typically water) from liquid to vapor at the boiling point.
_Q_ _v_=_m_ _v_×λ
Where _m_ _v_ is the mass evaporation rate and λ is the latent heat of vaporization at _T_ _b_.

3. **Heat of Solution/Crystallization (_Q_ _c_):** Often neglected in simple calculations, this is critical for highly concentrated solutions or crystallizers. As concentration increases, heat is either absorbed (endothermic) or released (exothermic).


**Total Heat Load:** _Q_ _t_ _o_ _t_ _a_ _l_=_Q_ _s_+_Q_ _v_±_Q_ _c_

_Engineering Insight:_ In MEE systems, the latent heat of the vapor generated in one effect acts as the heating medium for the subsequent effect. A rigorous enthalpy-concentration (_H_ − _x_) diagram or thermodynamic simulation is essential for accurate _Q_ distribution across multiple effects.

### Step 2: Evaluating the Overall Heat Transfer Coefficient (U)

The Overall Heat Transfer Coefficient (_U_) is the most challenging parameter to estimate. It dictates the resistance to heat flow from the heating medium (usually steam) through the tube wall to the boiling liquor.

1_U_=1_h_ _o_+_R_ _f_ _o_+_x_ _w__k_ _w_+_R_ _f_ _i_+1_h_ _i_

Where:

- **_h_ _o_** = Outside (steam side) film coefficient
- **_R_ _f_ _o_** = Outside fouling factor (minimal for clean utility steam)
- **_x_ _w_/_k_ _w_** = Tube wall resistance (thickness / thermal conductivity)
- **_R_ _f_ _i_** = Inside (process side) fouling factor
- **_h_ _i_** = Inside (boiling liquid side) film coefficient

#### Factors Influencing 'U' Values:

- **Fluid Viscosity:** As concentration increases, viscosity rises exponentially, drastically reducing _h_ _i_. Forced Circulation (FC) evaporators are mandated for high viscosities to maintain turbulent flow.
- **Fouling and Scaling:** Effluents with high Total Dissolved Solids (TDS), hardness, or organics will precipitate on the tubes, increasing _R_ _f_ _i_. Designing with adequate velocities (>2.0 m/s in FC systems) mitigates this.
- **Evaporator Type:** The flow regime fundamentally dictates _U_.

  - _Falling Film (FFE):_ High _U_ (typically 1500−3000W/m2K) due to thin-film turbulence; ideal for low viscosity, non-scaling liquids.
  - _Forced Circulation (FCE):_ Lower _U_ (800−1500W/m2K) but robust against scaling and high viscosity.
  - _Agitated Thin Film Dryer (ATFD):_ Uses mechanical agitation to maintain high heat transfer (400−1200W/m2K) even at extreme viscosities near the solid phase.

_Table 1: Indicative U-Values for Various Evaporator Types (Water-based effluents)_

| Evaporator Type | Typical U-Value (kcal/hr·m²·°C) | Typical U-Value (W/m²·K) |
| --- | --- | --- |
| Falling Film (FFE) | 1200 - 2500 | 1400 - 2900 |
| Rising Film (RFE) | 1000 - 1800 | 1150 - 2100 |
| Forced Circulation (FCE) | 600 - 1200 | 700 - 1400 |
| ATFD / [ATFE](https://semcogroups.com/process/equipment/atfe) | 350 - 1000 | 400 - 1150 |

_Disclaimer: These are empirical ranges. Actual values require rigorous calculation based on Reynolds, Prandtl, and Nusselt numbers for the specific liquor._

### Step 3: Calculating the Effective Mean Temperature Difference (Δ_T_ _m_)

The driving force for heat transfer is the temperature differential between the heating medium (steam/vapor) and the boiling liquid.

For evaporators, we typically use the apparent temperature difference, adjusted for Boiling Point Elevation (BPE).

1. **Available Temperature Drop (Δ_T_ _t_ _o_ _t_ _a_ _l_):** Δ_T_ _t_ _o_ _t_ _a_ _l_=_T_ _s_ _t_ _e_ _a_ _m_−_T_ _c_ _o_ _n_ _d_ _e_ _n_ _s_ _e_ _r_
In an MEE, this total Δ _T_ is distributed across the effects.

2. **Boiling Point Elevation (BPE):**
A fundamental thermodynamic reality: as solute concentration increases, the vapor pressure of the solvent decreases, meaning the solution boils at a higher temperature than pure water at the same pressure.
_B_ _P_ _E_ =_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_\_ _s_ _o_ _l_ _u_ _t_ _i_ _o_ _n_−_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_\_ _p_ _u_ _r_ _e_\_ _w_ _a_ _t_ _e_ _r_
BPE represents a _loss_ of driving force. High TDS effluents (like RO reject or textile wash water) can exhibit BPEs of 5°C to 15°C at final concentrations.

3. **Effective Temperature Difference (Δ_T_ _e_ _f_ _f_):**
For a single effect:
Δ_T_ _e_ _f_ _f_=_T_ _s_ _t_ _e_ _a_ _m_−(_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_\_ _w_ _a_ _t_ _e_ _r_+ _B_ _P_ _E_)

_Engineering Insight:_ If Δ_T_ _e_ _f_ _f_ drops below 3°C to 5°C, the required HTA becomes impractically large. This thermodynamic pinch point dictates the maximum number of effects in an MEE system or the compression ratio required in an MVR.


Pulse jet bag filter for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20How%20to%20Calculate%20Heat%20Transfer%20Area%20(HTA)%20for%20Industrial%20Eva) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20How%20to%20Calculate%20Heat%20Transfer%20Area%20(HTA)%20for%20Industrial%20Evaporators%3A%20A%20Comprehe.)

## 3\. Advanced Considerations: Multi-Effect (MEE) and MVR Systems

Calculating HTA for single-effect evaporators is an iterative process. For MEE and MVR systems, it becomes a complex matrix of simultaneous equations.

### HTA Distribution in Multi-Effect Evaporators

In a standard forward-feed MEE, the vapor from Effect 1 heats Effect 2, and so on. The total HTA is usually distributed equally among the effects to standardize heat exchanger design, lower manufacturing costs, and simplify spare parts inventory.

To achieve equal area (_A_ 1=_A_ 2=_A_ 3= _A_), the temperature drops (Δ _T_) across the effects will naturally adjust to be inversely proportional to the respective _U_ values (since _Q_ is roughly constant across effects).

_A_ =_Q_ 1_U_ 1Δ_T_ 1=_Q_ 2_U_ 2Δ_T_ 2=_Q_ 3_U_ 3Δ_T_ 3

Because _U_ decreases in later effects (due to higher concentration and viscosity), Δ _T_ must be higher in the later effects to maintain the same HTA.

### Mechanical Vapor Recompression (MVR) Integration

In MVR systems, the vapor evaporated from the product is compressed by a mechanical compressor (centrifugal fan, turbo compressor, or root blower). This compression increases the vapor's pressure and temperature, allowing it to be used as the heating medium for the same evaporator.

- **CAPEX vs. OPEX Trade-off:** The HTA calculation is highly sensitive to the compressor design. A smaller compressor provides a smaller temperature boost (Δ_T_ _e_ _f_ _f_≈4−8°C). This requires a massive HTA (high CAPEX) but consumes minimal electrical power (low OPEX). A larger compressor provides a higher Δ_T_ _e_ _f_ _f_, reducing HTA but increasing continuous power consumption.
- Optimal MVR design by SEMCORP engineers involves plotting CAPEX amortized over 5-10 years against OPEX to find the economic optimum HTA.

## 4\. Case Study: Calculating HTA for a Forced Circulation ZLD Plant

Let's walk through a simplified practical example.

**Problem:** Design a single-effect [Forced Circulation Evaporator](https://semcogroups.com/process/equipment/forced-circulation-evaporator) to concentrate a saline effluent.

- Feed Rate (_m_ _f_): 5,000kg/hr
- Feed Concentration: 5%TDS
- Target Concentration: 25%TDS
- Feed Temp (_T_ _f_): 60°C
- Evaporation Pressure: 0.3bar(a) (Saturation temp of water ≈69°C)
- Steam Supply: 2.0bar(a) (Saturation temp ≈120°C)
- Estimated BPE at 25%TDS: 4°C
- Estimated _U_ (from SEMCORP empirical data): 950W/m2K

**Calculation Steps:**

1. **Mass Balance:**


   - Solids in feed = 5000×0.05=250kg/hr
   - Product rate (at 25%) = 250/0.25=1,000kg/hr
   - Evaporation Rate (_m_ _v_) = 5000−1000=4,000kg/hr(1.11kg/s)

2. **Heat Load (_Q_):**


   - _Sensible Heat (_Q_ _s_):_ Boiling temp _T_ _b_=69+4=73°C.
     _Q_ _s_=_m_ _f_×_C_ _p_×(_T_ _b_−_T_ _f_)=(5000/3600)×4.18×(73−60)≈75.5kW
   - _Latent Heat (_Q_ _v_):_ Latent heat of water vapor at 0.3bar(a)≈2336kJ/kg.
     _Q_ _v_=1.11×2336≈2593kW
   - _Total _Q__ ≈75.5+2593=2668.5kW (incorporating a 5% safety margin for heat losses → _Q_ =2802kW)

3. **Effective Temperature Difference (Δ_T_ _e_ _f_ _f_):**


   - Δ_T_ _e_ _f_ _f_=_T_ _s_ _t_ _e_ _a_ _m_−_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_=120−73=47°C (or 47K)

4. **Heat Transfer Area (_A_):**


   - _A_ =_Q__U_ ×Δ_T_ _e_ _f_ _f_=2802×103W950W/m2K×47K
   - _A_ ≈2,802,00044,650≈62.75m2

**Conclusion of Case Study:** A minimum HTA of 63m2 is required. Standard engineering practice at SEMCORP would likely select a standard shell diameter accommodating roughly 65−70m2 of tube surface area to provide an operational buffer.

## 5\. The Impact of Geometric Configuration on HTA

Once the theoretical HTA is calculated, the physical design of the heat exchanger (calandria) must be detailed.

- **Tube Dimensions:** Standard evaporator tubes are typically 25.4mm to 38.1mm (1" to 1.5") Outer Diameter (OD). Smaller tubes provide more area per unit volume but are highly susceptible to scaling and harder to clean (hydro-jetting).
- **Tube Length:** FFE systems often use long tubes (6m to 12m) to maximize contact time and film development. FCE systems use shorter tubes (3m to 6m) to minimize pressure drop on the circulation pump.
- **Tube Count Calculation:** _A_ = _N_ ×π× _O_ _D_ × _L_
Where _N_ is the number of tubes, _O_ _D_ is the outside diameter, and _L_ is the effective tube length.

## 6\. Real-World Variables and Margin of Safety

Theoretical calculations must always be bridged with practical realities. SEMCORP engineers routinely factor in:

- **Fouling Factors (Over-sizing):** HTA is usually increased by 10% to 25% depending on the effluent's scaling tendency. A well-designed [CIP](https://semcogroups.com/process/equipment/cip-system) (Clean-in-Place) system does not negate the need for a fouling margin; it merely dictates the cleaning frequency.
- **Non-Condensable Gases (NCGs):** The presence of air, _C_ _O_ 2, or other NCGs in the steam drastically reduces the steam-side heat transfer coefficient (_h_ _o_). Proper venting design is as critical as HTA calculation.
- **Wetting Rate:** In [Falling Film evaporators](https://semcogroups.com/process/equipment/falling-film-evaporator), ensuring the tubes are adequately wetted is paramount. If the calculated HTA requires a tube count that results in a liquid loading (Γ) below the minimum wetting rate, dry spots will form, leading to instantaneous scaling. In such cases, recirculation is mandated, or a different evaporator topology (like FCE) must be chosen.

## Conclusion

Calculating the Heat Transfer Area (HTA) for industrial evaporators is not a mere textbook exercise; it is the fundamental bridge between process chemistry, thermodynamic physics, and mechanical engineering. Precise HTA calculation ensures that ZLD systems, chemical recovery plants, and concentration facilities operate reliably, meet capacity guarantees, and offer a sustainable return on investment.

For EPC consultants and plant engineers, partnering with specialized OEMs like **SEMCORP Process and Vacuum Systems Pvt Ltd.** ensures that these calculations are backed by decades of empirical data, proprietary software, and a deep understanding of complex effluent metallurgy and thermodynamics.

_Are you designing a Zero Liquid Discharge facility or upgrading your existing evaporator system? Contact SEMCORP's process engineering team for rigorous thermodynamic modeling and equipment sizing tailored to your specific effluent profile._

## Frequently asked questions

What U value should be used for evaporator design?

For clean aqueous liquids, falling film evaporators often reach 1,500 to 3,000 W/m²K and forced circulation 1,500 to 2,500 W/m²K. Viscous, fouling or concentrated liquids can be much lower, so use data from similar duties or pilot tests.

Why subtract boiling point rise from ΔT?

Dissolved solids raise the boiling point above that of pure water at the same pressure, so the real driving force is the steam temperature minus the liquid's actual boiling temperature.

How much fouling margin is added?

Commonly 10 to 25 percent extra area, more for scaling or fouling duties.

Who manufactures pulse jet bag filter in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds pulse jet bag filter, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:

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

[Pulse Jet Bag FilterView specifications and request a quote](https://semcogroups.com/process/equipment/bag-filter)

## Free tools for this topic

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison) [Heat exchanger LMTD and area calculatorHeat duty, missing outlet temperature, LMTD, F-correction and the heat transfer area you need.](https://semcogroups.com/tools/heat-exchanger-calculator)

## Related Engineering Articles

- [The Definitive Engineering Guide to Multi-Effect Evaporators (MEE)](https://semcogroups.com/blog/multi-effect-evaporator-engineering-guide)
- [How to Calculate and Improve Steam Economy in Evaporators](https://semcogroups.com/blog/calculate-improve-steam-economy-evaporators)
- [Optimization of Multi-Effect Evaporators in Zero Liquid Discharge Plants](https://semcogroups.com/blog/optimization-of-multi-effect-evaporators-in-zero-liquid-discharge-plants)
- [Why Is My Heat Exchanger Not Cooling? Causes, Tests and Fixes](https://semcogroups.com/blog/diagnosing-poor-heat-transfer-shell-tube-exchangers)

[Original page](https://semcogroups.com/blog/calculate-heat-transfer-area-hta-industrial-evaporators)
