[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# How to Calculate and Improve Steam Economy in Evaporators

Updated 13 November 202610 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Steam economy is the kilograms of water evaporated per kilogram of steam supplied. Calculate it from a mass balance: evaporation equals feed flow minus concentrate flow, divided by measured steam flow. Typical values are about 0.9 for a single effect and roughly 0.8–0.9 times the number of effects for multi-effect plants. TVR, MVR, feed preheating and better venting raise it.

SEMCO designs and builds this

[Multi-Effect Evaporator (MEE) manufacturer in Pune, India](https://semcogroups.com/process/equipment/multi-effect-evaporator)

Specifications, sizes we build, and a budget quote for your duty.

[View Multi-Effect Evaporator](https://semcogroups.com/process/equipment/multi-effect-evaporator)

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

In this article

1. [Fundamentals of Evaporator Thermodynamics](https://semcogroups.com/blog/calculate-improve-steam-economy-evaporators#fundamentals-of-evaporator-thermodynamics)
2. [Rigorous Calculation of Steam Economy](https://semcogroups.com/blog/calculate-improve-steam-economy-evaporators#rigorous-calculation-of-steam-economy)
3. [Advanced Strategies to Improve Steam Economy](https://semcogroups.com/blog/calculate-improve-steam-economy-evaporators#advanced-strategies-to-improve-steam-economy)
4. [Real-World Industrial Scenarios](https://semcogroups.com/blog/calculate-improve-steam-economy-evaporators#real-world-industrial-scenarios)
5. [Key Takeaways for Process Designers and EPC Consultants](https://semcogroups.com/blog/calculate-improve-steam-economy-evaporators#key-takeaways-for-process-designers-and-epc-consultants)
6. [Conclusion](https://semcogroups.com/blog/calculate-improve-steam-economy-evaporators#conclusion)
7. [Frequently asked questions](https://semcogroups.com/blog/calculate-improve-steam-economy-evaporators#faq)

In the highly competitive landscape of industrial processing—ranging from zero liquid discharge (ZLD) effluent treatment to pharmaceutical manufacturing, and specialty chemicals—energy consumption is the single largest driver of operational expenditure (OPEX). Thermal separation processes, particularly evaporation, are notoriously energy-intensive. For process designers, EPC consultants, and plant engineers, mastering the calculation and optimization of **Steam Economy (SE)** is paramount for striking the delicate balance between capital expenditure (CAPEX) and long-term OPEX.

As an industry leader, SEMCORP Process and Vacuum Systems Pvt Ltd. frequently encounters evaporation systems operating far below their thermodynamic potential due to sub-optimal design, process deviations, or neglected heat recovery. This exhaustive guide explores the rigorous thermodynamic principles behind steam economy, provides actionable calculation methodologies, and details advanced engineering strategies to maximize efficiency in industrial evaporators.

## 1\. Fundamentals of Evaporator Thermodynamics

### 1.1 Defining Steam Economy

At its core, **Steam Economy** (sometimes referred to as thermal efficiency or steam efficiency) is a dimensionless ratio that measures the mass of solvent (usually water) evaporated per unit mass of motive heating steam consumed.

**Equation 1:** _S_ _E_ =_m__e_ _v_ _a_ _p__m__s_ _t_ _e_ _a_ _m_

Where:

- _m__e_ _v_ _a_ _p_ = Mass flow rate of vaporized solvent (kg/h)
- _m__s_ _t_ _e_ _a_ _m_ = Mass flow rate of live steam consumed (kg/h)

In a theoretical, frictionless, perfectly insulated Single-Effect Evaporator (SEE) with feed at its boiling point, 1 kg of steam (with a latent heat of approx. 540 kcal/kg or 2260 kJ/kg) will evaporate approximately 1 kg of water. Thus, the theoretical maximum steam economy is 1.0. However, in real-world scenarios, sensible heat requirements to raise the feed to boiling point, sub-cooling of condensate, and environmental heat losses typically reduce this figure to 0.80−0.95.

### 1.2 The Impact of Boiling Point Elevation (BPE)

One of the most critical phenomenological barriers to high steam economy is **Boiling Point Elevation (BPE)**. According to Raoult's Law and ebullioscopic principles, as the concentration of non-volatile solutes increases in the liquor, the vapor pressure of the solvent decreases, requiring a higher temperature to initiate boiling.

BPE directly reduces the effective temperature driving force (Δ_T_ _e_ _f_ _f_ _e_ _c_ _t_ _i_ _v_ _e_) available for heat transfer.

**Equation 2:** Δ_T_ _e_ _f_ _f_ _e_ _c_ _t_ _i_ _v_ _e_=_T_ _s_ _t_ _e_ _a_ _m_−(_T_ _s_ _a_ _t_ _u_ _r_ _a_ _t_ _i_ _o_ _n_+ _B_ _P_ _E_)

Where:

- _T_ _s_ _t_ _e_ _a_ _m_ = Saturation temperature of the heating steam
- _T_ _s_ _a_ _t_ _u_ _r_ _a_ _t_ _i_ _o_ _n_ = Saturation temperature of the solvent vapor at the operating pressure of the vapor space
- _B_ _P_ _E_ = Boiling Point Elevation of the specific solute at the given concentration

A high BPE requires either higher pressure live steam (increasing OPEX and potentially causing thermal degradation of the product) or a larger Heat Transfer Area (HTA) to achieve the desired evaporation rate (increasing CAPEX). In Multiple-Effect Evaporators ( [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator)), the cumulative BPE across all effects drastically shrinks the available Δ _T_ for the entire system, fundamentally limiting the maximum number of effects that can be economically deployed.

## 2\. Rigorous Calculation of Steam Economy

Accurate calculation of steam economy requires comprehensive heat and mass balances across the entire evaporator envelope.

### 2.1 Enthalpy-Concentration Fundamentals

The general heat balance for a generic evaporator effect is given by:

**Equation 3:** _m__f_·_h_ _f_+_m__s_·λ_s_=_m__c_·_h_ _c_+_m__v_·_H_ _v_+_Q_ _l_ _o_ _s_ _s_

Where:

- _m__f_, _m__c_, _m__v_ = Mass flow rates of feed, concentrate (thick liquor), and vapor
- _h_ _f_, _h_ _c_ = Specific liquid enthalpies of feed and concentrate
- _m__s_ = Mass flow rate of live steam
- λ_s_ = Latent heat of condensation of live steam
- _H_ _v_ = Specific enthalpy of generated vapor (superheated by the amount of BPE)
- _Q_ _l_ _o_ _s_ _s_ = Environmental heat losses (typically assumed as 1%−3% of total heat input in well-insulated systems)

### 2.2 Multiple-Effect Evaporators (MEE) Calculation

In an MEE system, the vapor generated in the _n_-th effect is utilized as the heating medium in the ( _n_ +1)-th effect, which operates at a lower pressure and temperature.

To determine the overall steam economy of an _N_-effect system, one must solve _N_ simultaneous heat and mass balance equations iteratively.

**Simplified Rule of Thumb:**
For a system with _N_ effects, the theoretical maximum steam economy is approximately _N_. However, real-world constraints—such as BPE, sensible heating of the feed, venting of non-condensable gases (NCGs), and heat losses—reduce the actual steam economy significantly.

- **Double Effect:** SE ≈ 1.6 - 1.8
- **Triple Effect:** SE ≈ 2.4 - 2.6
- **Quadruple Effect:** SE ≈ 3.2 - 3.4
- **Quintuple Effect:** SE ≈ 3.8 - 4.1

_Note: The actual calculation must account for the specific feed arrangement (Forward, Backward, Parallel, or Mixed Feed) as this dramatically impacts the sensible heating load and viscosity profiles in each effect._

### 2.3 Step-by-Step Calculation Protocol

1. **Define Boundary Conditions:** Feed flow rate, initial concentration, final concentration, feed temperature, live steam pressure, and final condenser vacuum.
2. **Estimate Temperature Distribution:** Divide the overall available Δ _T_ (Live Steam Temperature - Condenser Temperature - Σ BPE) among the effects, typically inversely proportional to expected heat transfer coefficients (_U_).
3. **Perform Iterative Balances:** Calculate mass flow of vapor, concentration of liquor, and latent heats for each effect.
4. **Re-evaluate HTA:** Ensure the calculated Heat Transfer Area (_A_ = _Q_/( _U_·Δ _T_)) for each effect is practical and preferably balanced for manufacturing standardization.
5. **Iterate:** Adjust temperature distributions until areas are balanced or constraints are met.
6. **Calculate Final SE:** Divide total evaporation by live steam consumption.

Multi-effect evaporator for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20How%20to%20Calculate%20and%20Improve%20Steam%20Economy%20in%20Evaporators) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20How%20to%20Calculate%20and%20Improve%20Steam%20Economy%20in%20Evaporators.)

## 3\. Advanced Strategies to Improve Steam Economy

For process engineers dealing with rising energy costs and stringent environmental regulations, deploying advanced thermodynamic integrations is non-negotiable. Here are the primary strategies utilized by SEMCORP to maximize steam economy.

### 3.1 Thermal Vapor Recompression (TVR)

A thermocompressor uses high-pressure motive steam passing through a converging-diverging nozzle to entrain a portion of the low-pressure vapor generated in the evaporator. The mixed stream is recompressed to an intermediate pressure and injected back into the steam chest of the first effect.

**Impact on Steam Economy:**
Integrating a TVR effectively adds a "fractional effect" to the system without the CAPEX of an entire calandria and vapor separator. For example, a Triple-Effect Evaporator with TVR can often achieve the steam economy of a Quadruple-Effect Evaporator (SE ≈ 3.0 - 3.5).

**Critical Considerations:**

- **Entrainment Ratio (_E_ _R_):** The mass ratio of motive steam to suction vapor. It is highly sensitive to the motive steam pressure, suction pressure, and discharge pressure.
- **Motive Steam Pressure:** TVR requires medium-to-high pressure steam (typically >6 bar(g)) to achieve meaningful compression ratios. Low-pressure exhaust steam is unsuitable for TVR motive force.

### 3.2 Mechanical Vapor Recompression (MVR)

MVR represents the gold standard for operational energy efficiency. Instead of utilizing thermal energy (live steam) in multiple stages, MVR uses a mechanical compressor (often a centrifugal fan, Roots blower, or turbocompressor) driven by an electric motor to compress _all_ the generated vapor. The compression raises the saturation temperature of the vapor, allowing it to be recycled as the heating medium in the same effect.

**Impact on Steam Economy:**
Since live steam is only required for initial startup, the "equivalent steam economy" of an MVR system can reach between **15 and 30**, depending on the power grid's primary energy factor and local electricity costs.

**Critical Considerations:**

- **High CAPEX:** MVR compressors are precision-engineered, expensive rotating equipment.
- **BPE Limitations:** MVR is economically viable only for solutions with a low to moderate BPE (typically <3°C−5°C). High BPE demands high compression ratios, drastically increasing electrical power consumption and compressor CAPEX, eventually negating the OPEX benefits.

### 3.3 Strategic Feed Preheating & Condensate Recovery

A massive amount of energy is often lost in sensible heat. If a feed stream enters a Triple Effect Evaporator at 30°C but the first effect operates at 95°C, live steam will be wasted simply heating the feed to its boiling point before any evaporation occurs.

**Optimization Tactics:**

- **Multi-Stage Preheating:** Route the incoming feed through a series of plate heat exchangers (PHEs) or [spiral heat exchangers](https://semcogroups.com/process/equipment/spiral-heat-exchanger), recovering sensible heat first from the combined clean condensate, then from the contaminated condensate, and finally utilizing flash vapors.
- **Flash Tanks on Condensate:** High-temperature condensate from the first effect shell should be flashed into the shell of the second effect, generating flash vapor that performs additional evaporative work.

### 3.4 Optimizing the Number of Effects

While adding effects increases steam economy, the relationship follows a law of diminishing returns. The CAPEX for each additional effect is roughly constant, but the incremental OPEX savings decrease exponentially. Furthermore, the total available Δ _T_ limits the maximum number of effects. If the Δ_T_ _e_ _f_ _f_ _e_ _c_ _t_ _i_ _v_ _e_ per effect drops below 5°C−8°C, the required HTA becomes excessively large, rendering the equipment structurally and economically unfeasible.

### 3.5 Minimizing Vent Losses (Non-Condensable Gases)

Dissolved gases in the feed (e.g., _C_ _O_ 2, air, ammonia) and air ingress from vacuum leaks accumulate in the steam chests. These NCGs blanket the heat transfer tubes, drastically reducing the overall heat transfer coefficient (_U_).

- To prevent this, steam chests must be continuously vented.
- However, excessive venting purges valuable heating steam to the atmosphere or condenser.
- **Solution:** Implement cascading vent systems (routing vents from Effect 1 to Effect 2) or use precisely calibrated vent orifices/valves combined with highly effective vacuum pumps.

## 4\. Real-World Industrial Scenarios

### Scenario 1: Zero Liquid Discharge (ZLD) Plant with High BPE

**The Challenge:** An EPC consultant is designing a ZLD plant for an agrochemical effluent rich in Sodium Sulfate (_N_ _a_ 2 _S_ _O_ 4). The final concentration requires pushing the BPE in excess of 8°C.
**The Solution:** An MVR system cannot be deployed for the entire concentration range due to the high BPE requiring extreme compression ratios. SEMCORP engineers would design a hybrid system:

1. **Pre-concentration:** A Single-Stage MVR [Falling Film Evaporator](https://semcogroups.com/process/equipment/falling-film-evaporator) concentrates the dilute effluent up to the point where BPE reaches 2.5°C, reaping massive OPEX savings.
2. **High-Concentration:** The concentrate is fed into a Triple-Effect [Forced Circulation Evaporator](https://semcogroups.com/process/equipment/forced-circulation-evaporator) driven by live steam, capable of handling the high BPE and high viscosity without tube scaling.
3. **Drying:** The concentrated slurry is finally passed to an **Agitated Thin Film Dryer (ATFD)** to achieve a dry powder, completing the ZLD mandate.
This hybrid approach balances the high OPEX of MEE with the CAPEX limitations of MVR.

### Scenario 2: Retrofitting an Aging Black Liquor Evaporator

**The Challenge:** A pulp and paper mill is running an outdated Quintuple-Effect Evaporator on black liquor. The steam economy has degraded to 3.5, and the mill is steam-limited, preventing capacity expansion.
**The Solution:** Instead of adding a costly sixth effect, engineers can retrofit a **Thermal Vapor Recompressor (TVR)** across the first two effects. By replacing the pressure reducing station for the live steam with a thermocompressor, high-pressure motive steam entrains vapor from the separator of Effect 1. Furthermore, upgrading the condensate flash recovery system and routing flash vapor into Effect 3 and 4 dramatically improves efficiency. Post-retrofit, the system capacity increases by 15%, and the overall steam economy jumps to 4.3 without requiring major civil footprint expansions.

## 5\. Key Takeaways for Process Designers and EPC Consultants

- **Never rely solely on rules of thumb:** Always perform rigorous mass, heat, and BPE profiling. A miscalculated BPE can lead to a severely undersized heat transfer area.
- **Sensible heat is a low-hanging fruit:** Maximize feed preheating using condensate and process vapors. It is the cheapest CAPEX investment for OPEX return.
- **Evaluate utility matrices holistically:** When choosing between MEE, TVR, and MVR, analyze the local cost parity between steam and electricity. MVR is heavily favored in regions with cheap, renewable electricity.
- **Partner with specialized OEMS:** The thermohydraulic dynamics of thin film, falling film, and forced circulation evaporation are highly complex. Engaging with a specialist like SEMCORP Process and Vacuum Systems Pvt Ltd. during the Front End Engineering Design (FEED) stage prevents expensive downstream modifications.

## 6\. Conclusion

Maximizing steam economy in industrial evaporators is an exercise in rigorous thermodynamic accounting, precise mechanical design, and intelligent process integration. Whether designing a greenfield ZLD facility utilizing ATFDs and MVRs, or retrofitting an existing MEE with a TVR, process engineers have powerful tools at their disposal to slash OPEX and carbon footprints.

By understanding the deeply intertwined relationships between Boiling Point Elevation, Δ _T_ limits, enthalpy recovery, and vapor recompression, modern plants can achieve unprecedented levels of thermal efficiency.

* * *

_For expert consultation, thermodynamic modeling, and custom engineering of highly efficient Evaporation and Vacuum Systems (MEE, MVR, TVR, ATFD), contact the engineering team at **SEMCORP Process and Vacuum Systems Pvt Ltd.**_

## Frequently asked questions

How do you calculate steam economy?

Steam economy = water evaporated ÷ steam consumed. Water evaporated is feed flow minus concentrate flow, or feed flow × (1 − feed concentration ÷ product concentration).

What is a good steam economy for a 4-effect evaporator?

About 3.2 to 3.6 kg of water per kg of steam, higher with thermal vapour recompression.

What is the quickest way to improve steam economy?

Check for air leaks and poor venting of non-condensable gases, clean fouled tubes, and preheat the feed with condensate. These often recover efficiency without new equipment.

Who manufactures multi-effect evaporator (MEE) in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds multi-effect evaporator (MEE), with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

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

[Multi-Effect Evaporator (MEE)View specifications and request a quote](https://semcogroups.com/process/equipment/multi-effect-evaporator)

## Free tools for this topic

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison) [Saturated steam table calculatorTemperature, pressure, enthalpy, latent heat and specific volume of saturated steam, in bar(g), bar(a), kg/cm² or psi.](https://semcogroups.com/tools/steam-table)

## Related Engineering Articles

- [CCTS Emission Targets: Cutting Steam Use in Evaporators and Columns](https://semcogroups.com/blog/ccts-emission-targets-cutting-steam-process-plants)
- [How to Calculate Heat Transfer Area (HTA) for Industrial Evaporators: A Comprehensive Engineering Guide](https://semcogroups.com/blog/calculate-heat-transfer-area-hta-industrial-evaporators)
- [Single Effect vs. Triple Effect Evaporator: Steam Economy & Payback Economics](https://semcogroups.com/blog/single-effect-vs-triple-effect-evaporator-economics)
- [Black Liquor Evaporator Systems in Pulp & Paper Mills: Process Engineering, Viscosity Dynamics, and Scaling Control](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor)

[Original page](https://semcogroups.com/blog/calculate-improve-steam-economy-evaporators)
