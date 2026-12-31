[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Mechanical Vapor Recompression (MVR) Evaporators: Advanced Engineering Guide

Updated 13 November 20267 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

An MVR evaporator compresses its own vapour with a fan or compressor and uses it as the heating steam, so it needs almost no live steam after start-up. Typical power use is about 15–25 kWh per tonne of water evaporated, more where the liquid's boiling point rise is high. MVR suits large, continuous duties with low boiling point rise; high-BPE brines are usually finished in a steam-driven stage.

SEMCO designs and builds this

[MVR Evaporator manufacturer in Pune, India](https://semcogroups.com/process/equipment/mvr-evaporator)

Specifications, sizes we build, and a budget quote for your duty.

[View MVR Evaporator](https://semcogroups.com/process/equipment/mvr-evaporator)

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

01. [Thermodynamic Fundamentals of MVR](https://semcogroups.com/blog/mvr-evaporator-engineering-guide#thermodynamic-fundamentals-of-mvr)
02. [Heat and Mass Balance Analytics](https://semcogroups.com/blog/mvr-evaporator-engineering-guide#heat-and-mass-balance-analytics)
03. [Compressor Aerodynamics and Surge Control](https://semcogroups.com/blog/mvr-evaporator-engineering-guide#compressor-aerodynamics-and-surge-control)
04. [Impact of Boiling Point Elevation (BPE)](https://semcogroups.com/blog/mvr-evaporator-engineering-guide#impact-of-boiling-point-elevation-bpe)
05. [Heat Exchanger Geometry and Fluid Dynamics](https://semcogroups.com/blog/mvr-evaporator-engineering-guide#heat-exchanger-geometry-and-fluid-dynamics)
06. [Metallurgy and Material Degradation Vectors](https://semcogroups.com/blog/mvr-evaporator-engineering-guide#metallurgy-and-material-degradation-vectors)
07. [Process Condensate & Non-Condensable Gas (NCG) Management](https://semcogroups.com/blog/mvr-evaporator-engineering-guide#process-condensate-non-condensable-gas-ncg-management)
08. [Choosing the Compression Ratio: The CAPEX vs OPEX Trade-off](https://semcogroups.com/blog/mvr-evaporator-engineering-guide#choosing-the-compression-ratio-the-capex-vs-opex-trade-off)
09. [Conclusion](https://semcogroups.com/blog/mvr-evaporator-engineering-guide#conclusion)
10. [Frequently asked questions](https://semcogroups.com/blog/mvr-evaporator-engineering-guide#faq)

## 1\. Thermodynamic Fundamentals of MVR

[Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR) represents the apex of energy-efficient thermal separation. Unlike traditional Multi-Effect Evaporation ( [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator)) networks that cascade live steam across successive decreasing-pressure stages, MVR operates on the principle of an open heat pump cycle. The system recycles the latent heat of vaporization by mechanically compressing the secondary vapor boiled off from the process fluid.

The fundamental equation governing the MVR thermal cycle relies on elevating the saturation temperature of the generated vapor via mechanical work. This upgraded vapor is subsequently used as the heating medium in the same evaporation stage, effectively replacing the need for external boiler steam.

> \[!NOTE\]
> **Enthalpy-Entropy (h-s) Dynamics**
> In an ideal isentropic compression, the entropy of the vapor remains constant (_s_ 1=_s_ 2). However, real-world compressors exhibit an isentropic efficiency (η_i_ _s_) typically ranging from 0.70 to 0.85, introducing superheat into the compressed vapor.

The specific work of compression (_W_ _c_) in kJ/kg can be modeled as:

_W_ _c_=_h_ 2−_h_ 1η_i_ _s_

Where _h_ 1 is the enthalpy of saturated vapor at the evaporator suction pressure, and _h_ 2 is the ideal enthalpy of the compressed vapor at the higher discharge pressure.

## 2\. Heat and Mass Balance Analytics

Executing a rigorous mass and heat balance is the precursor to mechanical sizing. For an incoming feed flow rate _F_ (kg/hr) with initial solute mass fraction _x_ _f_, and a target concentrate flow rate _C_ with mass fraction _x_ _c_, the evaporation rate _E_ (kg/hr) is given by:

_E_ = _F_ ×(1−_x_ _f__x_ _c_)

The thermal balance dictates that the heat released by the condensing compressed vapor (_Q_ _c_) must equal the heat required to vaporize the water from the feed (_Q_ _e_) plus any sensible heat required to raise the feed to the boiling point, minus any heat recovered via feed preheating.

_Q_ _c_= _E_·λ_c__Q_ _e_= _E_·λ_e_+ _F_·_C_ _p_·(_T_ _b_ _o_ _i_ _l_−_T_ _f_ _e_ _e_ _d_)

By minimizing the terminal temperature difference (TTD) in the feed pre-heaters to < 3°C, the system approaches a state where the only energy input required is the electrical power to drive the compressor. This results in a Specific Energy Consumption (SEC) of typically 15 to 25 kWh per metric ton of water evaporated, a stark contrast to the massive thermal load of conventional [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator) systems.

## 3\. Compressor Aerodynamics and Surge Control

The compressor is the prime mover of the MVR cycle. The aerodynamic stability of the compressor is heavily dependent on maintaining operation within the stable region of the compressor map, bounded by the choke line at high flows and the surge line at low flows.

### Surge Mitigation Logic

Surge occurs when the vapor flow rate drops below the minimum threshold required to overcome the pressure ratio, leading to catastrophic flow reversal and severe mechanical vibration.
To prevent surge during startup, shutdown, or part-load operation, a robust anti-surge control loop is mandatory. This involves a hot gas bypass valve that recirculates a portion of the compressed vapor back to the suction side, artificially maintaining the volumetric flow rate above the surge limit line.

> \[!WARNING\]
> **Bypass De-superheating**
> Any bypassed vapor must be rigorously de-superheated before re-entering the suction inlet. Introducing highly superheated steam into the compressor impeller can cause rapid thermal expansion and catastrophic mechanical failure due to rotor-to-casing contact.

## 4\. Impact of Boiling Point Elevation (BPE)

A critical parameter in MVR system design is the Boiling Point Elevation (BPE) of the solution. The compressor must overcome not only the required heat transfer temperature difference (Δ_T_ _H_ _T_) across the heat exchanger tubes but also the BPE and pressure drops in the vapor ducting (Δ_T_ _l_ _o_ _s_ _s_).

Δ_T_ _t_ _o_ _t_ _a_ _l_=Δ_T_ _H_ _T_+ _B_ _P_ _E_ +Δ_T_ _l_ _o_ _s_ _s_

High BPE solutions (e.g., concentrated _N_ _a_ _C_ _l_, _N_ _a_ 2 _S_ _O_ 4, or strongly alkaline streams) drastically increase the required compression ratio. When the total required temperature lift exceeds 15-20°C, a single-stage centrifugal fan becomes insufficient, necessitating multi-stage centrifugal compressors or positive displacement Roots blowers.

### Compressor Selection Matrix

| Parameter | Centrifugal Fan | Roots Blower | Centrifugal Compressor |
| --- | --- | --- | --- |
| **Max Temp Lift** | 5 - 8 °C | 15 - 25 °C | 10 - 20 °C (per stage) |
| **Volumetric Flow** | Very High | Low to Medium | High |
| **Isentropic Efficiency (η_i_ _s_)** | 70 - 75% | 60 - 70% | 80 - 85% |
| **Optimal BPE range** | < 3 °C | \> 10 °C | 3 - 10 °C |

MVR evaporator for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Mechanical%20Vapor%20Recompression%20(MVR)%20Evaporators%3A%20Advanced%20E) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Mechanical%20Vapor%20Recompression%20(MVR)%20Evaporators%3A%20Advanced%20Engineering%20Guide.)

## 5\. Heat Exchanger Geometry and Fluid Dynamics

The calandria (main heat exchanger) design must balance the Overall Heat Transfer Coefficient (_U_-value) with the minimal allowable Δ_T_ _H_ _T_ (typically 3–5°C) to keep compressor capital costs viable.

### [Falling Film Evaporators](https://semcogroups.com/process/equipment/falling-film-evaporator)

For solutions with low viscosity and minimal scaling tendencies, Falling Film tubular evaporators are the standard. The liquid is distributed evenly across the top tube sheet via proprietary distribution plates.

According to the Nusselt film theory, the heat transfer coefficient is heavily dependent on the film thickness, which in turn depends on the wetting rate (Γ, kg/m·s).

- **Tube Dimensions:** Typically 38.1 mm or 50.8 mm OD, with lengths ranging from 6 to 12 meters.
- **Wetting Rate:** Must be maintained above a critical threshold (typically 0.5 – 1.5 kg/m·s) to prevent dry spots, which lead to localized scaling and polymer degradation.
- **Heat Transfer Coefficient:** _U_-values generally range from 1,800 to 3,500 _W_/_m_ 2· _K_.

### [Forced Circulation Evaporators](https://semcogroups.com/process/equipment/forced-circulation-evaporator)

When the fluid exhibits high viscosity, approaches saturation, or presents heavy scaling risks (such as in [Zero Liquid Discharge](https://semcogroups.com/process/technology/zero-liquid-discharge) crystallizers), Forced Circulation is mandatory. An axial flow pump circulates the slurry at high velocities through the tubes, suppressing boiling inside the tubes via a superimposed hydrostatic head. Boiling only occurs as the superheated fluid flashes into the vapor-liquid separator.

> \[!CAUTION\]
> **Erosion-Corrosion Velocity Limits**
> Exceeding tube velocities of 2.5 m/s in heavy slurry applications can exponentially accelerate erosion-corrosion. Precise axial pump sizing is critical to balance scale suppression with metallurgical longevity.

## 6\. Metallurgy and Material Degradation Vectors

Because MVR systems operate continuously under high stress, material selection is paramount. Pitting and stress corrosion cracking (SCC) are severe risks in chloride-rich environments, compounded by the elevated temperatures of the compressed vapor.

- **Austenitic Stainless Steels (304L / 316L):** Suitable only for very low chloride concentrations (< 200 ppm) and benign organics.
- **Duplex Stainless Steels (SAF 2205 / SAF 2507):** The industry standard for moderate to high chloride environments (up to 2,000 ppm for 2205; up to 10,000 ppm for 2507). They offer excellent resistance to SCC and superior mechanical strength, allowing for thinner tube walls and better heat transfer.
- **Titanium (Grade 2 / Grade 12):** Mandatory for extreme halide concentrations, heavy scaling inorganic salts, and acidic environments where even Super Duplex fails.

## 7\. Process Condensate & Non-Condensable Gas (NCG) Management

### De-Superheating Logistics

The mechanical compression of vapor inherently superheats it. Because heat transfer coefficients for superheated steam are drastically lower than for saturated steam, the vapor must be de-superheated before entering the calandria shell. This is achieved by injecting a fine, atomized mist of recycled condensate into the vapor discharge duct. The evaporation of this mist absorbs the sensible heat, returning the vapor to a saturated state at the elevated pressure.

### Continuous NCG Venting

Continuous removal of Non-Condensable Gases (NCGs), such as dissolved air or _C_ _O_ 2 released during feed heating, is vital. NCGs accumulate on the steam side of the heat exchanger tubes, forming an insulating boundary layer that severely depresses the condensing heat transfer coefficient. A precise vent rate—usually 0.5% to 1.5% of the total vapor flow—must be continuously bled to a vacuum system or vent condenser to maintain peak thermal performance.

## 8\. Choosing the Compression Ratio: The CAPEX vs OPEX Trade-off

Compressor power rises with the compression ratio, so the temperature difference (Δ _T_) across the heating surface is the main design lever in an MVR plant:

| Design choice | Compressor power (OPEX) | Heat transfer area (CAPEX) | When it makes sense |
| --- | --- | --- | --- |
| Low compression ratio, small Δ _T_ (about 4–6 °C) | Low | Large evaporator body | High running hours, high power tariff, low BPE feeds |
| High compression ratio, larger Δ _T_ (about 8–12 °C) | Higher | Smaller, cheaper body | Lower running hours, tight capital budget |

The right answer is the point where the annualised capital cost plus the annual power cost is lowest, and it moves with your power tariff and operating hours. Three practices protect that optimum in operation:

1. **Preheat the feed with hot condensate.** Plate heat exchangers that recover heat from the distillate cut the make-up steam needed at start-up and during upsets.
2. **Put the compressor on a VFD.** A variable frequency drive lets operators trim the compression ratio when feed concentration or throughput changes, instead of throttling.
3. **Use a hybrid train for high-BPE brines.** Boiling point elevation eats directly into the available Δ _T_. Above roughly 8–10 °C of BPE, it is usually cheaper to do bulk concentration in MVR and finish in a steam-driven forced circulation or [multi-effect evaporator](https://semcogroups.com/process/equipment/multi-effect-evaporator).

## Conclusion

The engineering of an [MVR evaporator](https://semcogroups.com/process/equipment/mvr-evaporator) is a rigorous exercise in balancing thermodynamic boundaries, compressible fluid mechanics, and structural material science. By tightly controlling the Δ_T_ _H_ _T_, optimizing compressor aerodynamics based on exact BPE curves, and ensuring robust wetted-tube dynamics, process engineers can deliver robust separation solutions that operate at a fraction of the specific energy consumption of traditional thermal systems.

## Frequently asked questions

How much power does an MVR evaporator use?

For aqueous duties with low boiling point rise, MVR plants typically use about 15 to 25 kWh of electricity per tonne of water evaporated. The figure rises with the compression ratio needed, which depends on the boiling point rise of the liquid and the temperature difference chosen for the heating surface.

What is the difference between MVR and TVR?

Both recompress vapour. MVR uses an electrically driven fan or compressor, while TVR uses a steam jet ejector driven by high-pressure motive steam. MVR saves more energy but costs more to buy; TVR is simple and cheap but still consumes motive steam.

Why does boiling point elevation limit MVR?

The compressor must first raise the vapour temperature above the liquid's boiling point rise before any useful heat transfer happens. Above roughly 8 to 10 °C of boiling point rise, compression costs climb steeply, so bulk evaporation is done in MVR and the final concentration in a forced circulation or multi-effect stage.

Does an MVR evaporator need steam?

Only a little. Steam is used at start-up to heat the system and sometimes as a small make-up to balance heat losses. In steady operation the recompressed vapour supplies the heat.

Who manufactures MVR evaporator in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds MVR evaporator, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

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

[MVR EvaporatorView specifications and request a quote](https://semcogroups.com/process/equipment/mvr-evaporator)

## Free tools for this topic

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison)

## Related Engineering Articles

- [Mechanical Vapor Recompression (MVR) vs. Thermal Vapor Recompression (TVR) Evaporators: Technical Buyer's Engineering Comparison Guide](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression)
- [Thermal Vapor Recompression (TVR) vs Steam Ejectors for Energy Efficiency](https://semcogroups.com/blog/tvr-vs-steam-ejector-energy-efficiency)
- [Falling Film Evaporators for Dairy & Milk Powder Processing: Sanitary Design, Energy Efficiency, and Mass Balance Optimization](https://semcogroups.com/blog/evaporation-technology-for-dairy-milk-processing)
- [Falling Film Evaporator Design: Wetting Rates, Heat Transfer, and System Sizing](https://semcogroups.com/blog/falling-film-evaporator-engineering-guide)
- [Resolving Entrainment and Carryover in Evaporator Vapor Separators](https://semcogroups.com/blog/resolving-entrainment-carryover-evaporator-separators)

[Original page](https://semcogroups.com/blog/mvr-evaporator-engineering-guide)
