[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Falling Film Evaporator Design: Wetting Rates, Heat Transfer, and System Sizing

Updated 17 November 20265 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

A falling film evaporator feeds liquid to the top of long vertical tubes, where a distributor spreads it into a thin film that flows down the heated wall. Because there is no hydrostatic head, it works at very small temperature differences, about 3–6 °C, which makes it the standard choice for MVR and multi-effect plants. Good design depends on keeping every tube wetted and distributing the feed evenly.

SEMCO designs and builds this

[Falling Film Evaporator (FFE) manufacturer in Pune, India](https://semcogroups.com/process/equipment/falling-film-evaporator)

Specifications, sizes we build, and a budget quote for your duty.

[View Falling Film Evaporator](https://semcogroups.com/process/equipment/falling-film-evaporator)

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

1. [Fluid Dynamics of the Falling Film](https://semcogroups.com/blog/falling-film-evaporator-engineering-guide#fluid-dynamics-of-the-falling-film)
2. [Critical Sizing Parameters: Wetting Rates and Dry-Out Mitigation](https://semcogroups.com/blog/falling-film-evaporator-engineering-guide#critical-sizing-parameters-wetting-rates-and-dry-out-mitigat)
3. [Heat Transfer Coefficient (U) Dynamics](https://semcogroups.com/blog/falling-film-evaporator-engineering-guide#heat-transfer-coefficient-u-dynamics)
4. [Geometric Logic: Tube Bundle and Liquid Distribution](https://semcogroups.com/blog/falling-film-evaporator-engineering-guide#geometric-logic-tube-bundle-and-liquid-distribution)
5. [MVR and TVR Integration](https://semcogroups.com/blog/falling-film-evaporator-engineering-guide#mvr-and-tvr-integration)
6. [Conclusion](https://semcogroups.com/blog/falling-film-evaporator-engineering-guide#conclusion)
7. [Frequently asked questions](https://semcogroups.com/blog/falling-film-evaporator-engineering-guide#faq)

The [Falling Film Evaporator](https://semcogroups.com/process/equipment/falling-film-evaporator) (FFE) represents one of the most thermodynamically efficient configurations in modern process engineering for the continuous concentration of heat-sensitive liquors. By operating in a gravity-driven thin-film regime, FFEs eliminate the hydrostatic boiling point elevation (BPE) inherent to flooded evaporators (such as natural circulation or forced circulation variants). This allows for evaporation at extraordinarily low temperature differentials (Δ _T_), drastically minimizing thermal degradation and unlocking high-efficiency [mechanical vapor recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR) and thermal vapor recompression (TVR) integration.

This guide details the core fluid dynamics, exact sizing parameters, and geometric logic required to engineer a robust [falling film evaporator](https://semcogroups.com/process/equipment/falling-film-evaporator) system.

## Fluid Dynamics of the Falling Film

At the heart of the FFE is the hydrodynamics of the annular liquid film flowing downward along the inner surface of vertical tubes. The heat transfer medium (typically steam or mechanical compressed vapor) condenses on the shell side, transferring latent heat through the tube wall to the process fluid.

### Film Thickness and Nusselt Theory

The liquid film flow can be categorized by the film Reynolds number (_R_ _e_ _f_=4Γ/μ). In a purely laminar regime without vapor shear, the film thickness (δ) can be approximated using classical Nusselt theory:

δ=(3μΓρ2 _g_)1/3

Where:

- μ = Dynamic viscosity of the liquid (_P_ _a_· _s_)
- Γ = Mass flow rate per unit wetted perimeter (_k_ _g_/( _s_· _m_))
- ρ = Density of the liquid (_k_ _g_/_m_ 3)
- _g_ = Gravitational acceleration (_m_/_s_ 2)

In industrial practice, the evaporation process generates a co-current downward vapor flow through the core of the tube. As the vapor accelerates toward the bottom of the tube (due to accumulating mass from continuous evaporation), the interfacial vapor shear stress begins to thin the film further, driving the flow into a wavy-laminar or fully turbulent regime, which significantly enhances the convective heat transfer coefficient.

## Critical Sizing Parameters: Wetting Rates and Dry-Out Mitigation

The most catastrophic failure mode in an FFE design is "dry-out." If the liquid film breaks down due to insufficient flow, localized dry patches form on the tube wall. These dry zones suffer from severe localized overheating, leading to rapid fouling, scaling, and eventual tube blockage.

### The Minimum Wetting Rate (Γ_m_ _i_ _n_)

The wetting rate (Γ) is defined as the mass flow of liquid per unit time per unit of tube internal circumference.

> \[!IMPORTANT\]
> To maintain a continuous, stable film against the destabilizing forces of surface tension (Marangoni effects) and vapor shear, engineers must design the system to exceed a critical minimum wetting rate.

- **Standard Industrial Target:** Depending on the surface tension and viscosity of the liquor, continuous film stability typically requires a wetting rate between **0.02 and 0.10 kg/(s·m)**.
- **Volumetric Equivalent:** In industries such as sugar or dairy processing, this is often expressed as **1,800 to 2,200 kg/hr/m** of internal tube circumference.

If the feed flow rate is insufficient to satisfy Γ_m_ _i_ _n_ across the entire tube bundle—a common scenario in the final finishing effects where the liquid volume has been heavily concentrated—engineers must implement a **recirculation pump**. The recirculation loop continuously cycles a portion of the concentrated bottom product back to the top distributor to artificially boost the hydraulic load and maintain complete tube wetting.

Falling film evaporator for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Falling%20Film%20Evaporator%20Design%3A%20Wetting%20Rates%2C%20Heat%20Transfer) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Falling%20Film%20Evaporator%20Design%3A%20Wetting%20Rates%2C%20Heat%20Transfer%2C%20and%20System%20Sizing.)

## Heat Transfer Coefficient (_U_) Dynamics

Because the heat transfer in an FFE is characterized by surface evaporation at the liquid-vapor interface (rather than nucleate boiling at the tube wall), the thermal resistance of the liquid phase is extraordinarily low.

The Overall Heat Transfer Coefficient (_U_) is defined as:

1_U_=1_h_ _i_+_x_ _w__k_ _w_+1_h_ _o_+_R_ _f_

Where _h_ _i_ (inside film coefficient) and _h_ _o_ (outside condensation coefficient) dominate the thermal profile.

- **Typical _U_ Values:** For low-viscosity aqueous solutions (like milk or fruit juices), overall heat transfer coefficients easily reach **1,500 to 3,000 W/(m²·K)**.
- **Viscosity Penalty:** As the concentration increases in the lower regions of the tube or subsequent evaporator effects, the viscosity (μ) spikes. This thickens the laminar sub-layer of the falling film, increasing thermal resistance and dropping the _U_ value significantly (sometimes to <800 _W_/( _m_ ²· _K_) for syrups >60 Brix).

## Geometric Logic: Tube Bundle and Liquid Distribution

The geometric design of the FFE directly governs its hydrodynamic stability.

### Tube Dimensions

Typical industrial FFE tubes range from **32 mm to 50 mm in outer diameter (OD)**, with wall thicknesses of 1.2 to 1.6 mm depending on the material (e.g., SS316L, Duplex 2205, or Titanium). Tube lengths are extreme, generally spanning **6 meters to 12 meters**. The length-to-diameter (_L_/ _D_) ratio is tightly constrained by the allowable pressure drop of the internal vapor core; if the tube is too long or too narrow, the exiting vapor velocity will choke, increasing internal pressure and raising the local BPE, thereby collapsing the available Δ _T_.

### Liquid Distributor Design

The entire thermodynamic viability of the FFE rests on the liquid distributor situated above the top tube sheet. If distribution is asymmetric, some tubes will flood (reducing _h_ _i_) while others will starve (inducing dry-out).

1. **Static Perforated Plates:** A primary distribution tray receives the feed, utilizing a precisely calculated geometric grid of drilled holes to shower the liquor evenly.
2. **Tube Inserts (Ferrules):** Each individual tube is fitted with a distributor ferrule (e.g., tangential slotted inserts or static spinners). These geometric inserts introduce a centrifugal spin or capillary restriction, forcing the liquid to spread onto the inner tube wall immediately upon entry rather than free-falling down the center.

## MVR and TVR Integration

FFEs are the undisputed standard for **[Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR)** systems. Because FFEs lack hydrostatic head suppression, they can operate effectively with a thermal driving force (Δ _T_) as low as **3°C to 6°C**.

In an MVR-FFE, the evaporated water vapor is routed into a centrifugal fan or lobe compressor. The compressor imparts mechanical energy to the vapor, isentropically elevating its pressure and saturation temperature. This upgraded vapor is then routed back into the shell side of the exact same FFE to act as the primary heating medium. The low Δ _T_ requirement of the FFE means the compressor requires a very low compression ratio (typically 1.2 to 1.5), operating near peak polytropic efficiency and delivering unprecedented energy economy compared to live steam systems.

## Conclusion

The engineering of a Falling Film Evaporator requires strict adherence to fluid dynamic principles and geometric precision. By balancing the critical wetting rate (Γ_m_ _i_ _n_), managing vapor shear velocities within a 12-meter tube geometry, and ensuring uniform liquid distribution, process engineers can achieve heat transfer coefficients upwards of 3,000 W/(m²·K) with minimal residence time. This exact raw data and process logic ensures the FFE remains the paramount technology for continuous, low-temperature thermal separation.

## Frequently asked questions

What is the minimum wetting rate for a falling film evaporator?

The liquid flow per metre of tube circumference must be high enough to keep a continuous film, typically 0.02–0.10 kg/(s·m) depending on the liquid's viscosity and surface tension. If the feed alone cannot provide this, a recirculation pump returns part of the concentrate to the top of the tubes.

What heat transfer coefficient does a falling film evaporator achieve?

For low-viscosity aqueous liquids such as milk or juice, overall coefficients of 1,500–3,000 W/(m²·K) are typical. As the liquid thickens, the coefficient falls, sometimes below 800 W/(m²·K) for heavy syrups.

Why are falling film evaporators used with MVR?

They work at a temperature difference as low as 3–6 °C, so the compressor needs only a low compression ratio, about 1.2–1.5. That keeps power consumption low.

What causes dry-out in a falling film evaporator?

Too little liquid flow or uneven distribution leaves dry patches on the tube wall. These overheat, foul and scale quickly. A well-designed distributor with tube inserts and enough recirculation prevents it.

Who manufactures falling film evaporator (FFE) in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds falling film evaporator (FFE), with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:process engineeringevaporationheat transferMVRthermal design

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

[Falling Film Evaporator (FFE)View specifications and request a quote](https://semcogroups.com/process/equipment/falling-film-evaporator) [MVR EvaporatorView specifications and request a quote](https://semcogroups.com/process/equipment/mvr-evaporator)

## Free tools for this topic

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison) [Heat exchanger LMTD and area calculatorHeat duty, missing outlet temperature, LMTD, F-correction and the heat transfer area you need.](https://semcogroups.com/tools/heat-exchanger-calculator)

## Related Engineering Articles

- [Falling Film Evaporators for Dairy & Milk Powder Processing: Sanitary Design, Energy Efficiency, and Mass Balance Optimization](https://semcogroups.com/blog/evaporation-technology-for-dairy-milk-processing)
- [Low-Temperature Aroma-Preserving Vacuum Evaporators for Fruit Juice Concentration: Process Engineering, Aroma Stripping Kinetics, and Hygienic Design](https://semcogroups.com/blog/evaporators-for-food-fruit-juice-concentration)
- [Rising Film Evaporator: Design and When to Choose It Over Falling Film](https://semcogroups.com/blog/rising-film-evaporator-design-vs-falling-film)
- [High-Purity Evaporation & Concentration Systems for API & Bulk Drug Pharma Processing: cGMP Design, Thermal Kinetics, and CIP Validation](https://semcogroups.com/blog/evaporators-for-api-bulk-drug-pharma-plants)
- [Condensate Heat Recovery Systems in ZLD Evaporation Plants](https://semcogroups.com/blog/condensate-heat-recovery-zld-plants)
- [Spiral Heat Exchanger Engineering Guide: Design, Efficiency, and Industrial Applications](https://semcogroups.com/blog/spiral-heat-exchanger-engineering-guide)

[Original page](https://semcogroups.com/blog/falling-film-evaporator-engineering-guide)
