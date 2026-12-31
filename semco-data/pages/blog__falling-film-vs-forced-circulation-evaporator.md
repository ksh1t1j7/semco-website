[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Falling Film vs Forced Circulation Evaporator: Technical Selection Matrix

Updated 13 November 202619 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Falling film evaporators give high heat transfer with low temperature differences and short contact time, so they suit clean, low-viscosity liquids and MVR duties. Forced circulation evaporators pump liquid fast through the tubes and suppress boiling there, so they handle crystallising, scaling and viscous liquids. Many ZLD plants use falling film for bulk evaporation and forced circulation for the final crystallising stage.

SEMCO designs and builds this

[Forced Circulation Evaporator manufacturer in Pune, India](https://semcogroups.com/process/equipment/forced-circulation-evaporator)

Specifications, sizes we build, and a budget quote for your duty.

[View Forced Circulation Evaporator](https://semcogroups.com/process/equipment/forced-circulation-evaporator)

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

1. [Fundamental Process Dynamics & Operating Principles](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator#fundamental-process-dynamics-operating-principles)
2. [Detailed Mechanical & Process Design Parameters](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator#detailed-mechanical-process-design-parameters)
3. [Thermal Sizing, Thermodynamics & Mass Balance Logic](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator#thermal-sizing-thermodynamics-mass-balance-logic)
4. [In-Depth Technical Buyer Comparison Vectors](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator#in-depth-technical-buyer-comparison-vectors)
5. [Engineering Selection Matrix](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator#engineering-selection-matrix)
6. [Materials & Metallurgical Specifications](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator#materials-metallurgical-specifications)
7. [Real-World Engineering Case Example: ZLD Wastewater Treatment Plant Design](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator#real-world-engineering-case-example-zld-wastewater-treatment)
8. [Engineering Best Practices & Decision Flowchart](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator#engineering-best-practices-decision-flowchart)
9. [Frequently asked questions](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator#faq)

In industrial chemical manufacturing, pharmaceutical manufacturing, and [Zero Liquid Discharge](https://semcogroups.com/process/technology/zero-liquid-discharge) (ZLD) effluent treatment, selecting the correct thermal separation equipment is one of the most critical capital expenditure (CAPEX) and operational expenditure (OPEX) decisions.

While both **[Falling Film Evaporators](https://semcogroups.com/process/equipment/falling-film-evaporator) (FFE)** and **[Forced Circulation Evaporators](https://semcogroups.com/process/equipment/forced-circulation-evaporator) (FCE)** rely on steam or vapor condensation to drive thermal vaporization, their fluid dynamics, heat transfer mechanisms, hydraulic power demands, and fouling tolerance differ fundamental ways.

Improper selection—such as deploying an FFE on a crystallizing feed stream or using an FCE for a low-viscosity, thermally sensitive dilute solution—leads to severe operational issues: rapid tube fouling, catastrophic scaling, premature pump cavitation, product thermal degradation, or unviable electrical power bills.

This engineering guide provides a rigorous quantitative comparison between Falling Film and Forced Circulation evaporators to assist process engineers, engineering procurement and construction (EPC) contractors, and plant managers in specifying the optimal evaporator architecture.

* * *

## 1\. Fundamental Process Dynamics & Operating Principles

To evaluate these technologies, we must first analyze the fundamental fluid mechanics and phase-change thermodynamics that govern each evaporator configuration.

```
       FALLING FILM EVAPORATOR (FFE)                   FORCED CIRCULATION EVAPORATOR (FCE)

        Feed Liquid In                                  Recirculated Slurry In
             │                                                   │
     ┌───────┴───────┐                                   ┌───────┴───────┐
     │ Liquid        │                                   │ High-Pressure │
     │ Distributor   │                                   │ Calandria     │
     └───────┬───────┘                                   └───────┬───────┘
             │ (Gravity Film Flow)                               │ (Subcooled Liquid, 2-4 m/s)
   ┌─────────┼─────────┐                               ┌─────────┼─────────┐
   │ Tube    │ Tube    │                               │ Tube    │ Tube    │
   │ Film    │ Film    │  ◄── Steam Jacket             │ No      │ No      │  ◄── Steam Jacket
   │ Boiling │ Boiling │                               │ Boiling │ Boiling │
   └─────────┼─────────┘                               └─────────┼─────────┘
             │ (Co-current Vapor/Liquid)                         │ (Sensible Heating Only)
             ▼                                                   ▼
     ┌───────────────┐                                   ┌───────────────┐
     │ Vapor-Liquid  │                                   │ Flash Vessel  │
     │ Separator     │                                   │ Depressurize  │
     └───────┬───────┘                                   └───────┬───────┘
             │                                                   │ (Flash Vaporization &
       Vapor ◄─┴─► Concentrate                             Vapor ◄─┴─► Crystal Precipitation)
```

### 1.1 Falling Film Evaporator (FFE) Dynamics

In a **Falling Film Evaporator**, the feed liquor enters the top liquid distribution head of a vertical shell-and-tube heat exchanger (calandria). The liquid is distributed uniformly across the inner circumference of each tube, forming a thin liquid film (0.5 mm to 2.0 mm thick) that flows downward under the action of gravity.

As the film moves down the heated tube interior:

1. Heating steam condenses on the shell side, transferring latent heat through the tube wall into the falling liquid film.
2. Nucleate and convective film boiling occur directly within the thin liquid layer along the tube wall.
3. The generated vapor travels co-currently down the center core of the tube, creating high vapor shear that thins the liquid film further and enhances the convective heat transfer coefficient (_h_ _i_).
4. The two-phase mixture exits the bottom of the calandria into a vapor-liquid separator (cyclonic separator or vapor body) where vapor is directed overhead and concentrate is drawn from the sump.

**Key Operating Characteristic:** Single-pass or low-recirculation gravity film flow with boiling occurring directly on the heat transfer surface.

### 1.2 Forced Circulation Evaporator (FCE) Dynamics

A **Forced Circulation Evaporator** decouples the heating phase from the vaporization phase through the principle of **suppressed boiling**.

The liquor is pumped continuously through a vertical or horizontal shell-and-tube calandria at high linear velocities (1.5 m/s to 4.5 m/s) using a high-capacity axial flow or centrifugal pump:

1. **Sensible Heating Stage:** The fluid is maintained under elevated hydraulic pressure (provided by hydrostatic liquid head, dynamic pressure drop across restriction orifices, or throttle valves at the calandria outlet). This pressure keeps the localized static pressure higher than the fluid's saturation vapor pressure (_P_ _h_ _y_ _d_ _r_ _o_ _s_ _t_ _a_ _t_ _i_ _c_>_P_ _s_ _a_ _t_( _T_)).
2. **Boiling Suppression:** Because _P_ _h_ _y_ _d_ _r_ _o_ _s_ _t_ _a_ _t_ _i_ _c_>_P_ _s_ _a_ _t_, phase change is completely suppressed within the calandria tubes. The fluid absorbs thermal energy strictly as sensible heat, increasing its bulk temperature by a small temperature rise (Δ_T_ _s_ _e_ _n_ _s_ _i_ _b_ _l_ _e_=1.5°C to 4.0°C).
3. **Flashing & Crystallization Stage:** The superheated liquid exits the calandria and enters a large vapor-liquid separator (flash vessel). Upon entering the reduced-pressure vapor space, the static pressure instantly drops below _P_ _s_ _a_ _t_. The superheated sensible heat flashes into latent heat of vaporization.

**Key Operating Characteristic:** Vaporization and crystal nucleation occur exclusively in the bulk fluid of the flash separator, leaving the calandria tube surfaces totally free of boiling bubbles and scale deposits.

* * *

## 2\. Detailed Mechanical & Process Design Parameters

Both FFE and FCE systems must adhere to strict international mechanical design standards:

- **[Pressure Vessel](https://semcogroups.com/process/equipment/pressure-vessel) & Calandria Code:** ASME Section VIII Division 1 / EN 13445.
- **Heat Exchanger Fabrication:** TEMA Class R (Petrochemical/Severe Duty), Class C (General Process), or Class B (Chemical Service).
- **Vapor Separator & [Storage Tanks](https://semcogroups.com/process/equipment/storage-tank):** API 650 / API 650 Annex S for stainless steel tanks, API 2000 for emergency venting.
- **Vacuum Systems & Condensers:** Heat Exchange Institute (HEI) standards for surface condensers.

### 2.1 Mechanical Design Comparison

| Design Parameter | Falling Film Evaporator (FFE) | Forced Circulation Evaporator (FCE) |
| --- | --- | --- |
| **Calandria Orientation** | Strictly Vertical (gravity film formation) | Vertical or Horizontal (Vertical preferred for space/drainage) |
| **Tube Geometry** | Outer Diameter: 38.1 mm to 50.8 mm<br>Length: 6.0 m to 12.0 m | Outer Diameter: 31.75 mm to 50.8 mm<br>Length: 3.0 m to 6.0 m |
| **Flow Configuration** | Single-pass or low-recirculation (1:1 to 5:1) | Multi-pass or high-recirculation loop (50:1 to 150:1) |
| **Liquid Distribution** | Precision distribution plates (perforated tray, tube inserts, weir nozzles) | Open distribution box or tangential inlet into flash vessel |
| **Vapor-Liquid Separator** | Low-volume cyclonic separator attached at calandria bottom | Large-volume separator with conical bottom for crystal settlement |
| **Pumping Systems** | Small inline centrifugal wetting pump (0.5−1.5 bar head) | High-flow, low-head axial flow pump (0.3−0.8 bar head, large impeller) |

### 2.2 Fluid Distribution & Minimum Wetting Rate in FFEs

In an FFE, the liquid distributor at the top tubesheet is the most critical mechanical component. If the liquid flow rate per unit tube perimeter falls below the **Minimum Wetting Rate (Γ_m_ _i_ _n_)**, the falling film tears, exposing bare metal to hot steam. This causes localized dry spots, rapid thermal baking, and severe fouling.

Γ_m_ _i_ _n_=_m__l_ _i_ _q_ _u_ _i_ _d_π·_D_ _i_·_N_ _t_ _u_ _b_ _e_ _s_\[kg/m·s\]

Where:

- _m__l_ _i_ _q_ _u_ _i_ _d_ = Total liquid mass flow rate entering top tubesheet (kg/s)
- _D_ _i_ = Tube inner diameter (m)
- _N_ _t_ _u_ _b_ _e_ _s_ = Number of active tubes

For industrial applications:

- **Watery solutions (μ<2 cP):** Γ_m_ _i_ _n_≥0.12 to 0.18 kg/m·s (430 to 650 kg/h·m)
- **Viscous solutions (μ=50−100 cP):** Γ_m_ _i_ _n_≥0.35 to 0.50 kg/m·s (1260 to 1800 kg/h·m)

### 2.3 Suppressed Boiling Hydraulic Calculation in FCEs

To guarantee boiling suppression in an FCE calandria, the hydraulic pressure at the top of the vertical calandria tubes (_P_ _t_ _o_ _p_) must exceed the saturation pressure of the liquid at the maximum outlet temperature (_T_ _o_ _u_ _t_):

_P_ _t_ _o_ _p_=_P_ _f_ _l_ _a_ _s_ _h_+ρ_s_ _l_ _u_ _r_ _r_ _y_· _g_·_h_ _s_ _u_ _b_ _m_ _e_ _r_ _g_ _e_ _n_ _c_ _e_+Δ_P_ _r_ _e_ _s_ _t_ _r_ _i_ _c_ _t_ _i_ _o_ _n_>_P_ _s_ _a_ _t_(_T_ _o_ _u_ _t_)+Δ_P_ _B_ _P_ _E_

Where:

- _P_ _f_ _l_ _a_ _s_ _h_ = Absolute pressure inside the flash separator (kPa_a_)
- ρ_s_ _l_ _u_ _r_ _r_ _y_ = Density of the circulating slurry (kg/m3)
- _h_ _s_ _u_ _b_ _m_ _e_ _r_ _g_ _e_ _n_ _c_ _e_ = Liquid static head above the top tubesheet (m)
- Δ_P_ _r_ _e_ _s_ _t_ _r_ _i_ _c_ _t_ _i_ _o_ _n_ = Friction pressure drop across orifice plate/throttle valve (kPa)
- _P_ _s_ _a_ _t_(_T_ _o_ _u_ _t_) = Pure solvent saturation vapor pressure at temperature _T_ _o_ _u_ _t_ (kPa_a_)
- Δ_P_ _B_ _P_ _E_ = Pressure elevation due to Boiling Point Elevation (kPa)

* * *

## 3\. Thermal Sizing, Thermodynamics & Mass Balance Logic

### 3.1 Overall Heat Transfer Equation

The thermal duty (_Q_) required for both evaporator types is expressed as:

_Q_ = _U_· _A_·Δ_T_ _L_ _M_=_m__e_ _v_ _a_ _p_·Δ_H_ _v_ _a_ _p_

Where:

- _Q_ = Total thermal heat duty (kW)
- _U_ = Overall heat transfer coefficient (W/m2·K)
- _A_ = Internal heat transfer surface area (m2)
- Δ_T_ _L_ _M_ = Logarithmic Mean Temperature Difference (K)
- _m__e_ _v_ _a_ _p_ = Vapor evaporation rate (kg/s)
- Δ_H_ _v_ _a_ _p_ = Latent heat of vaporization of the solvent (kJ/kg)

### 3.2 Heat Transfer Coefficient (_U_-Value) Comparison

The overall heat transfer resistance is governed by the standard film resistance equation:

1_U_=1_h_ _i_+1_h_ _o_+_x_ _w__k_ _w_+_R_ _f_ _i_+_R_ _f_ _o_

Where _h_ _i_ is the internal tube-side liquid film coefficient, _h_ _o_ is the outer shell-side steam condensing coefficient (≈8000−12000 W/m2·K), _x_ _w_/_k_ _w_ is tube wall thermal resistance, and _R_ _f_ _i_,_R_ _f_ _o_ are internal and external fouling factors.

#### FFE Liquid Film Coefficient (_h_ _i_)

In an FFE, the falling film heat transfer coefficient under turbulent falling film conditions (_R_ _e_ _f_>2000) is governed by Chun and Seban correlations:

_h_ _i_=0.0038·(_k_ 3_l_·ρ2_l_· _g_μ2_l_)1/3· _R_ _e_ 0.4_f_· _P_ _r_ 0.65_l_

Where:

- _R_ _e_ _f_=4·Γμ_l_ = Liquid film Reynolds number
- _P_ _r_ _l_=_C_ _p_, _l_·μ_l__k_ _l_ = Liquid Prandtl number
- _k_ _l_,ρ_l_,μ_l_ = Thermal conductivity, density, and dynamic viscosity of the liquid film

Because the film thickness is extremely small (0.5−1.5 mm), the internal heat transfer coefficient _h_ _i_ in an FFE is exceptionally high (2500−5500 W/m2·K), yielding overall _U_-values of **1800 to 3500 W/m2·K**.

#### FCE Liquid Film Coefficient (_h_ _i_)

In an FCE, the tube-side heat transfer occurs strictly via single-phase forced convection without boiling. It is calculated using the Sieder-Tate correlation for turbulent tube flow (_R_ _e_ >10,000):

_N_ _u_ =_h_ _i_·_D_ _i__k_ _l_=0.027· _R_ _e_ 0.8· _P_ _r_ 1/3·(μ_b_μ_w_)0.14

Where:

- _R_ _e_ =ρ_l_·_v_ _t_ _u_ _b_ _e_·_D_ _i_μ_b_ = Pipe flow Reynolds number
- _v_ _t_ _u_ _b_ _e_ = Forced linear velocity inside tubes (1.8−3.5 m/s)
- μ_b_,μ_w_ = Viscosity at bulk fluid temperature and inner wall surface temperature

Because forced single-phase convective heat transfer is lower than thin-film boiling heat transfer, and because FCEs handle higher viscosity slurries, the internal film coefficient _h_ _i_ is lower (1800−3500 W/m2·K), yielding overall _U_-values of **1200 to 2500 W/m2·K**.

* * *

## 4\. In-Depth Technical Buyer Comparison Vectors

```
                                    VISCOSITY VS. FOULING MATRIX
 ┌──────────────────────────────────────────────────────────────────────────────────────────┐
 │                                                                                          │
 │  High Viscosity (> 1000 cP)                                                              │
 │  Heavy Crystallization                                     FORCED CIRCULATION (FCE)      │
 │  Severe Fouling / Scale                                   (High Energy, Zero Fouling)    │
 │                                                                                          │
 │ ──────────────────────────────────────────────────────────────────────────────────────── │
 │                                                                                          │
 │  Low Viscosity (< 100 cP)              FALLING FILM (FFE)                               │
 │  Non-Scaling Clear Liquid           (High Thermal Efficiency,                            │
 │  Thermally Sensitive                 Low Energy, Compact Area)                           │
 │                                                                                          │
 └──────────────────────────────────────────────────────────────────────────────────────────┘
```

### 4.1 Viscosity Operating Limits (< 100 cP vs. > 1000 cP)

#### Falling Film Evaporator: Viscosity Dynamic Bounds

- **Optimal Viscosity Range:** <50 cP
- **Upper Engineering Limit:** 300 to 500 cP

**Fluid Dynamics Impact:**
As concentrate viscosity increases above 100 cP, liquid velocity down the tube inner wall decelerates dramatically according to the gravimetric film velocity equation:

_v_ _f_ _i_ _l_ _m_=(ρ_l_· _g_·δ23·μ_l_)

Where δ is film thickness. High viscosity thickens the liquid film, increasing conductive heat transfer resistance across the film (_R_ _f_ _i_ _l_ _m_=δ/_k_ _l_). Furthermore, high viscosity prevents uniform distribution at the top tubesheet, causing liquid channeling, dry wall exposure, and rapid thermal scorching.

#### Forced Circulation Evaporator: Viscosity Dynamic Bounds

- **Optimal Viscosity Range:** 100 to 1200 cP
- **Upper Engineering Limit:** 2000 to 5000 cP (with high-torque, low-shear axial flow pumps)

**Fluid Dynamics Impact:**
Because flow velocity is mechanically driven by an external pump rather than gravity, an FCE easily processes highly viscous liquids. The intense hydraulic shearing action inside the tubes (_R_ _e_ >10,000) maintains turbulent boundary layer renewal, ensuring continuous heat transfer even as fluid viscosity approaches 2000 cP.

* * *

### 4.2 Scaling, Salt Crystallization & Fouling Propensity

#### Falling Film Evaporator Scaling Failure Mechanism

If an FFE is deployed on a feed containing dissolved salts approaching saturation (e.g., Na2SO4, NaCl, CaSO4, silica, or heavy organic residues):

1. Solvent vaporizes directly from the liquid film on the tube wall.
2. The local solute concentration at the wall-film interface quickly exceeds the solubility limit (_C_ _w_ _a_ _l_ _l_>_C_ _s_ _a_ _t_).
3. Salt crystals nucleate directly on the hot metallic tube surface.
4. Scale deposits build up rapidly, causing exponential thermal resistance (_R_ _f_ _o_ _u_ _l_ _i_ _n_ _g_↑) and complete tube blockage within hours of operation.

> \[!CAUTION\]
> **Engineering Rule of Thumb:** Never specify a standard Falling Film Evaporator for applications where total dissolved solids (TDS) exceed saturation limits, or where suspended solids exceed 1.0% w/w.

#### Forced Circulation Evaporator Anti-Fouling Mechanics

In an FCE, scaling is prevented through three combined physical mechanisms:

1. **Zero Tube Boiling:** Heat input increases fluid temperature by only 1.5−3.0°C as sensible heat. No phase change occurs inside the tubes.
2. **Bulk Nucleation:** Supersaturation relief and crystal precipitation occur exclusively in the bulk liquid volume of the flash separator, where seed crystals provide preferential growth sites.
3. **Scouring Velocity:** High linear liquid velocity (2.0−3.5 m/s) generates a high wall shear stress (τ_w_=18 _f_ ρ_v_ 2), creating a continuous hydraulic scouring effect that sweeps away potential scale nuclei from the tube wall.

* * *

### 4.3 Recirculation Pump Power & Energy Footprint

The primary trade-off between FFE and FCE lies in the comparison between **Thermal Efficiency vs. Electrical Pumping Energy**.

```
                           SPECIFIC ELECTRIC PUMPING ENERGY
 ┌──────────────────────────────────────────────────────────────────────────────────────────┐
 │                                                                                          │
 │  FCE (Axial Circulation Pump)  ████████████████████████████████ 12 - 22 kWh / m³ Evap    │
 │                                                                                          │
 │  FFE (Wetting / Distribution)  ██ 0.8 - 2.0 kWh / m³ Evap                                │
 │                                                                                          │
 └──────────────────────────────────────────────────────────────────────────────────────────┘
```

#### FFE Pumping Power Requirements

Because the liquid flow down the tubes is driven by gravity, an FFE only requires a low-head centrifugal pump to elevate the liquid feed and minor recirculation stream from the bottom separator to the top distribution head.

- **Recirculation Ratio:** 0.5:1 to 3:1
- **Pump Head:** 12 to 18 m (1.2−1.8 bar)
- **Specific Electrical Energy:** **0.5 to 2.0 kWh per m3** of evaporated water.

#### FCE Pumping Power Requirements

Because sensible heat absorption is limited to a small temperature rise (Δ_T_ _s_ _e_ _n_ _s_ _i_ _b_ _l_ _e_=2.0−3.5°C) to suppress boiling, the mass recirculation rate (_m__r_ _e_ _c_ _i_ _r_ _c_) required per unit of evaporation (_m__e_ _v_ _a_ _p_) is exceptionally large:

Recirculation Ratio=_m__r_ _e_ _c_ _i_ _r_ _c__m__e_ _v_ _a_ _p_=Δ_H_ _v_ _a_ _p__C_ _p_, _l_·Δ_T_ _s_ _e_ _n_ _s_ _i_ _b_ _l_ _e_

For water (Δ_H_ _v_ _a_ _p_≈2300 kJ/kg, _C_ _p_, _l_≈4.18 kJ/kg·K) with Δ_T_ _s_ _e_ _n_ _s_ _i_ _b_ _l_ _e_=2.5°C:

Recirculation Ratio=23004.18·2.5≈220 kg recirculated per kg evaporated

This requires massive axial flow circulation pumps operating at high volumetric flow rates (1500 to 6000 m3/h).

- **Recirculation Ratio:** 50:1 to 150:1
- **Pump Head:** 3.0 to 6.0 m (0.3−0.6 bar of frictional circuit head)
- **Specific Electrical Energy:** **10.0 to 25.0 kWh per m3** of evaporated water.

> \[!IMPORTANT\]
> **OPEX Implication:** Operating an FCE incurs an electrical pumping cost that is **10 to 15 times higher** than an FFE of equivalent evaporative capacity.

* * *

### 4.4 Temperature Difference (Δ _T_) & Thermal Driving Force Requirements

#### FFE Low Delta T Advantage

The high overall heat transfer coefficient (_U_ =2000−3500 W/m2·K) and thin-film boiling mechanism allow FFEs to operate efficiently with very low mean temperature driving forces:

Δ_T_ _e_ _f_ _f_=_T_ _s_ _t_ _e_ _a_ _m_−_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_, _l_ _i_ _q_ _u_ _i_ _d_=3.0°C to 8.0°C

**Integration with [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR):**
Because an FFE requires a Δ _T_ of only 4−6°C, it is the ideal technology for pairing with **[Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR)** fans or single-stage centrifugal compressors. The low temperature lift corresponds to a low compressor pressure ratio (Π=1.3−1.6), minimizing compressor electrical power consumption (20−35 kWh/m3).

#### FCE High Delta T Requirement

An FCE requires a significantly larger temperature driving force:

Δ_T_ _e_ _f_ _f_=_T_ _s_ _t_ _e_ _a_ _m_−_T_ _f_ _l_ _a_ _s_ _h_, _l_ _i_ _q_ _u_ _i_ _d_=12.0°C to 25.0°C

**Thermodynamic Reasons:**

1. **Sensible Heat Penalty:** The fluid must be heated above the flash temperature by Δ_T_ _s_ _e_ _n_ _s_ _i_ _b_ _l_ _e_=2−4°C.
2. **Elevated Boiling Point Elevation (BPE):** FCEs process concentrated salt slurries where BPE can range from 5.0°C to 18.0°C.
3. **Lower Heat Transfer Coefficient:** Single-phase forced convection yields lower _U_-values (1200−2200 W/m2·K).

**MVR Compatibility:** Pairing an FCE with MVR requires high-pressure compressors or multi-stage MVR blowers to overcome the 15−25°C temperature lift, increasing MVR electrical power to 45−75 kWh/m3.

* * *

### 4.5 Thermal Degradation Risks & Liquid Residence Time

#### FFE Ultra-Short Residence Time

- **Liquid Hold-up Volume:** Minimal (thin film on tube walls + small sump volume).
- **Mean Residence Time:** **5 to 30 seconds** in single-pass configurations.
- **Thermal Sensitivity Handling:** Superior. FFEs are the industry standard for heat-sensitive organic compounds, active pharmaceutical ingredients (APIs), fruit juices, milk proteins, and biological extracts. Product exposure to high wall temperatures is virtually instantaneous.

#### FCE High Residence Time

- **Liquid Hold-up Volume:** Very large (massive recirculation pipe loop + large flash separator working volume required for crystal growth and pump NPSH).
- **Mean Residence Time:** **15 to 45 minutes**.
- **Thermal Sensitivity Handling:** Poor. Prolonged exposure of heat-sensitive organic compounds to elevated bulk temperatures in the flash vessel causes thermal degradation, caramelization, polymer cross-linking, or loss of active biological functionality.

* * *

Forced circulation evaporator for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Falling%20Film%20vs%20Forced%20Circulation%20Evaporator%3A%20Technical%20Sel) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Falling%20Film%20vs%20Forced%20Circulation%20Evaporator%3A%20Technical%20Selection%20Matrix.)

## 5\. Engineering Selection Matrix

The matrix below provides a side-by-side engineering comparison across critical operational, thermodynamic, mechanical, and financial parameters.

| Selection Parameter | Falling Film Evaporator (FFE) | Forced Circulation Evaporator (FCE) | Recommended Selection Criteria |
| --- | --- | --- | --- |
| **Max Feed / Concentrate Viscosity** | <100 cP (Optimal)<br>Max: 300−500 cP | 100−1500 cP (Optimal)<br>Max: 3000−5000 cP | **FFE:** Low viscosity liquids<br> **FCE:** Viscous syrups & slurries |
| **Suspended Solids / Slurry** | Clean liquids (<0.5% w/w)<br>Zero crystalline solids | Handles heavy slurries (10%−40% w/w suspended solids) | **FFE:** Pre-concentration before crystallization<br> **FCE:** Salt crystallization & ZLD solids recovery |
| **Scaling & Fouling Tendency** | High risk under precipitating conditions | Extremely low risk (Suppressed boiling + scouring) | **FFE:** Non-scaling inorganic/organic streams<br> **FCE:** Hard scaling salts (CaSO4,Na2SO4,Silica) |
| **Overall Heat Transfer Coeff (_U_)** | 1800−3500 W/m2·K | 1200−2500 W/m2·K | **FFE:** Smaller footprint per kW duty<br> **FCE:** Requires larger surface area (_A_) |
| **Min Driving Force (Δ _T_)** | 3.0°C−8.0°C | 12.0°C−25.0°C | **FFE:** Superior MVR integration<br> **FCE:** Best with Multi-Effect Steam ( [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator)) |
| **Specific Pumping Energy** | 0.5−2.0 kWh/m3 evap distillate | 10.0−25.0 kWh/m3 evap distillate | **FFE:** Extremely low electrical OPEX<br> **FCE:** High electrical OPEX (Axial pump) |
| **Mean Liquid Residence Time** | 5−30 seconds (Single pass) | 15−45 minutes (Recirculation) | **FFE:** Thermally sensitive APIs/Pharma/Food<br> **FCE:** Robust, non-degrading chemicals/salts |
| **Boiling Point Elevation (BPE)** | Low to moderate (<5°C) | Handles high BPE (5°C−20°C) | **FFE:** Dilute to moderate concentrations<br> **FCE:** Near-saturation to crystallizing stage |
| **Turn-Down Capability** | Limited (70%−110%) due to tube wetting limits | High (30%−120%) due to constant forced velocity | **FFE:** Steady-state continuous plants<br> **FCE:** Variable batch or fluctuating feed rates |
| **Capital Cost (CAPEX)** | Moderate (Precision distributor, thin tubes) | Moderate to High (Large flash vessel, heavy axial pump) | **FFE:** Lower cost for large surface areas<br> **FCE:** Higher pump & heavy piping cost |
| **Maintenance Cost (OPEX)** | Low (Static equipment, small pumps) | Moderate-High (Axial pump seals, erosion wear) | **FFE:** Minimal mechanical maintenance<br> **FCE:** Mechanical seal & impeller maintenance |

* * *

## 6\. Materials & Metallurgical Specifications

Because evaporators operate under severe thermal, corrosive, and erosive conditions (especially in ZLD plants concentrating high-chloride wastewater), selecting the correct metallurgy for the calandria tubes, tubesheets, and flash vessels is paramount.

```
                                 METALLURGY SELECTION CHART
 ┌──────────────────────────────────────────────────────────────────────────────────────────┐
 │                                                                                          │
 │  Chloride > 50,000 ppm / Low pH       HASTELLOY C-276 / TITANIUM GRADE 2                 │
 │  (Extreme Corrosion & Pit Risk)       (Severe ZLD Effluent / Pickling Waste)             │
 │                                                                                          │
 │ ──────────────────────────────────────────────────────────────────────────────────────── │
 │                                                                                          │
 │  Chloride 10,000 - 50,000 ppm        DUPLEX 2205 / SUPER DUPLEX 2507                    │
 │  High Erosion Velocity (FCE)          (Standard ZLD Crystallizer / High Velocity Slurry) │
 │                                                                                          │
 │ ──────────────────────────────────────────────────────────────────────────────────────── │
 │                                                                                          │
 │  Chloride < 1,000 ppm                 STAINLESS STEEL 316L / 304L                        │
 │  Non-Corrosive Organics               (Pharma, Food, Fine Chemical Pre-Concentration)    │
 │                                                                                          │
 └──────────────────────────────────────────────────────────────────────────────────────────┘
```

### 6.1 Metallurgical Selection Criteria

#### 1\. Austenitic Stainless Steels (SS304L / SS316L)

- **Applications:** Food processing, pharmaceutical pre-concentration, organic solvent recovery, and low-chloride effluents (Cl−<500 ppm).
- **Limitations:** Highly susceptible to Chloride Stress Corrosion Cracking (CSCC) at temperatures above 60°C and severe pitting corrosion in evaporative concentration zones.

#### 2\. Duplex Stainless Steels (Duplex 2205 / UNS S31803)

- **Applications:** Standard ZLD wastewater evaporators, chemical plant salt concentration, chloride concentrations up to 30,000 ppm.
- **Advantages:** Exceptional resistance to CSCC, twice the mechanical yield strength of 316L (allowing thinner tube wall thickness _x_ _w_), and high resistance to erosion-corrosion caused by salt crystals in FCE high-velocity circuits (2.5−3.5 m/s).

#### 3\. Super Duplex Stainless Steel (Super Duplex 2507 / UNS S32750)

- **Applications:** High-chloride ZLD brine concentration (Cl−=30,000−80,000 ppm), high-temperature crystallizer loops.
- **Advantages:** Pitting Resistance Equivalent Number (PREN≥42), superior mechanical hardness preventing erosion wear from abrasive crystals (Na2SO4, NaCl).

#### 4\. Nickel Alloys (Hastelloy C-276 / UNS N10276)

- **Applications:** Extremely aggressive chemical streams, acidic pickling effluents, high-concentration calcium chloride (CaCl2) or hazardous chemical crystallizers.
- **Advantages:** Virtually immune to pitting, crevice corrosion, and stress corrosion cracking across the entire pH spectrum (0−14).

#### 5\. Titanium (Grade 2 / Grade 7)

- **Applications:** Seawater desalination evaporators, high-concentration sodium chloride (NaCl) brine crystallizers, ferric chloride streams.
- **Advantages:** Outstanding resistance to chloride pitting; extremely light weight.
- **Limitations:** Sensitive to erosion by sharp, hard crystals (requires careful velocity control in FCE loops to <2.0 m/s).

* * *

## 7\. Real-World Engineering Case Example: ZLD Wastewater Treatment Plant Design

To illustrate the selection methodology, consider a **100,000 Liters per Day (100 m3/day or 4.17 m3/h)** Zero Liquid Discharge (ZLD) effluent treatment plant processing a textile dyeing factory effluent.

### 7.1 Effluent Characterization & Feed Conditions

- **Feed Flow Rate:** 4,170 kg/h
- **Total Dissolved Solids (TDS):** 3.5% w/w (35,000 mg/L), primarily Na2SO4 and NaCl.
- **Feed Viscosity:** 1.2 cP at 30°C
- **Target Concentration:** Recover 95% water as pure condensate; discharge slurry at 50% w/w TDS to an [Agitated Thin Film Dryer](https://semcogroups.com/process/equipment/atfd) (ATFD).
- **Total Evaporation Duty:** 3,878 kg/h of water vaporized.

### 7.2 The Engineering Solution: Hybrid Series Architecture (FFE + FCE)

Relying on a single evaporator technology for this entire range (3.5%→50% TDS) is economically flawed:

- Using **only FCE** for the entire process would result in massive, unnecessary electrical power consumption for the axial pump during the low-viscosity, non-crystallizing phase (3.5%→15% TDS).
- Using **only FFE** would cause the tubes to plug completely as salt concentrations approach saturation (>18% TDS).

SEMCO engineered a **Two-Stage Hybrid Series System**:

```
                       SEMCO HYBRID EIGHT-FOLD ZLD ARCHITECTURE

       Feed (3.5% TDS)
            │
            ▼
  ┌───────────────────┐    Evaporated Water Vapor (80%)
  │ STAGE 1: FFE      ├────────────────────────────────────┐
  │ (Falling Film)    │                                    │
  └─────────┬─────────┘                                    │
            │ Concentrated Syrup (18% TDS)                 │
            ▼                                              ▼
  ┌───────────────────┐    Evaporated Water Vapor (20%) ┌───────────────┐
  │ STAGE 2: FCE      ├─────────────────────────────────► Pure Condensate│
  │ (Forced Circ.)    │                                 │ Collection    │
  └─────────┬─────────┘                                 └───────────────┘
            │ Concentrated Slurry (50% TDS)
            ▼
   To ATFD Dryer / Centrifuge
```

#### Stage 1: Pre-Concentration via Falling Film Evaporator (FFE)

- **Duty:** Concentrate effluent from 3.5% TDS up to 18.0% TDS (below saturation limit).
- **Evaporation Rate:** 3,360 kg/h (86.6% of total thermal duty).
- **Technology Selected:** MVR-driven Falling Film Evaporator (Duplex 2205 tubes).
- **Thermal Performance:** _U_ =2600 W/m2·K, Δ_T_ _e_ _f_ _f_=5.5°C.
- **Power Consumption:**

  - MVR Compressor: 28 kWh/m3×3.36 m3/h=94.1 kW
  - FFE Wetting Pump: 1.5 kW
  - **Stage 1 Total Power:** 95.6 kW (28.4 kWh/m3 distillate).

#### Stage 2: Final Concentration & Crystallization via Forced Circulation Evaporator (FCE)

- **Duty:** Concentrate syrup from 18.0% TDS up to 50.0% TDS (heavy salt precipitation).
- **Evaporation Rate:** 518 kg/h (13.4% of total thermal duty).
- **Technology Selected:** Steam-driven Forced Circulation Evaporator with suppressed boiling calandria and flash separator (Super Duplex 2507 tubes).
- **Thermal Performance:** _U_ =1600 W/m2·K, Δ_T_ _e_ _f_ _f_=16.0°C, BPE=8.5°C.
- **Power & Steam Consumption:**

  - Heating Steam (2.0 bar_g_): 580 kg/h
  - Axial Recirculation Pump (1200 m3/h @ 4.5 m head): 18.5 kW
  - **Stage 2 Specific Electrical Power:** 35.7 kWh/m3 distillate.

### 7.3 Performance & Economic Comparison Summary

| Metric | Hybrid FFE + FCE System | Pure FCE System (Single Technology) | Savings / Advantage |
| --- | --- | --- | --- |
| **Total Electrical Power** | 114.1 kW | 192.5 kW | **40.7% Electrical Energy Reduction** |
| **Live Steam Consumption** | 580 kg/h (Stage 2 only) | 4,350 kg/h (Without MVR) | **86.6% Steam Savings** |
| **Calculated Heating Area** | Stage 1 FFE: 145 m2<br>Stage 2 FCE: 42 m2 | Pure FCE: 285 m2 | **Compact Calandria Footprint** |
| **Fouling / Cleaning Cycle** | Cleaning required every 90 days | Cleaning required every 60 days | **Continuous Operational Uptime** |
| **Total Cost of Ownership (TCO)** | Baseline (100%) | +38.5% (Higher 5-year OPEX) | **Optimal TCO Strategy** |

* * *

## 8\. Engineering Best Practices & Decision Flowchart

To ensure optimal equipment selection during project FEED (Front-End Engineering Design), process engineers should follow this step-by-step decision methodology:

```
                                  EVALUATION FLOWCHART
                                           │
                                           ▼
                             Is total dissolved/suspended
                             solids > saturation limit OR
                             is feed scaling/precipitating?
                                    │             │
                           YES ─────┘             └───── NO
                            │                            │
                            ▼                            ▼
                 Select FORCED CIRCULATION       Is viscosity > 300 cP
                     Evaporator (FCE)            at max concentration?
                            │                           │             │
                            │                  YES ─────┘             └───── NO
                            │                   │                            │
                            │                   ▼                            ▼
                            │         Select FORCED CIRCULATION     Is product thermally
                            │             Evaporator (FCE)          sensitive (APIs/Food)?
                            │                   │                           │             │
                            │                   │                  YES ─────┘             └───── NO
                            │                   │                   │                            │
                            │                   ▼                            ▼
                            │        Select FALLING FILM           Is low energy / MVR
                            │          Evaporator (FFE)            integration mandatory?
                            │                   │                           │             │
                            │                   │                  YES ─────┘             └───── NO
                            │                   │                   │                            │
                            │                   │                   ▼                            ▼
                            │                   │         Select FALLING FILM          Evaluate FFE vs FCE
                            │                   │           Evaporator (FFE)           based on CAPEX/OPEX
                            └───────────────────┴───────────────────┴───────────────────┴────────────────────────────┘
```

### Key Engineering Takeaways

1. **Viscosity Rule:** For low viscosity fluids (<100 cP), **Falling Film Evaporators** offer vastly superior heat transfer coefficients, low temperature driving force requirements (Δ _T_ =3−8°C), minimal liquid hold-up, and extremely low electrical pumping energy (0.5−2.0 kWh/m3).
2. **Anti-Fouling Rule:** For scaling, high-viscosity (>500 cP), or crystallizing streams, **Forced Circulation Evaporators** are mandatory. Suppressed boiling prevents phase change on tube surfaces, eliminating thermal scaling.
3. **Pumping Energy Trade-Off:** Always account for the massive electrical power demand of FCE axial recirculation pumps (10−25 kWh/m3). Avoid over-specifying FCEs for clean pre-concentration duties.
4. **Thermal Sensitivity:** For APIs, biological products, and heat-sensitive organics, FFE's 5−30 second single-pass residence time protects product quality. FCE's 15−45 minute flash vessel hold-up will degrade sensitive materials.
5. **The Hybrid Solution:** In multi-stage ZLD and concentration plants, combine an **MVR Falling Film Evaporator** for bulk volume reduction (80−90% of evaporation) with a **Steam-Driven Forced Circulation Evaporator** for final crystallizing concentration.

* * *

_SEMCO Groups specializes in the custom thermal sizing, mechanical engineering, metallurgic fabrication, and turnkey commissioning of Falling Film, Forced Circulation, and Hybrid ZLD Evaporation Systems. Contact our Senior Process Engineering Team for detailed mass-energy balances and customized equipment proposals._

## Frequently asked questions

Can a falling film evaporator handle crystallising liquids?

Not reliably. Once salts start to crystallise, the thin film can break and the tubes scale. Falling film is best kept below saturation, with a forced circulation evaporator taking over for the crystallising stage.

Why does a forced circulation evaporator use more power?

It needs a large circulation pump to keep high velocity, typically 1.5 to 3 m/s, in the tubes. That power is the price of preventing scale and handling slurries.

Which evaporator is better for MVR?

Falling film, because it works with the small temperature differences that keep MVR compressor power low. Forced circulation can also run on MVR for crystallising duties, at higher power.

Who manufactures forced circulation evaporator in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds forced circulation evaporator, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Evaporator SelectionFalling Film EvaporatorForced Circulation EvaporatorZero Liquid DischargeProcess Engineering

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

[Forced Circulation EvaporatorView specifications and request a quote](https://semcogroups.com/process/equipment/forced-circulation-evaporator) [Falling Film Evaporator (FFE)View specifications and request a quote](https://semcogroups.com/process/equipment/falling-film-evaporator)

## Free tools for this topic

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison) [ZLD plant sizing estimatorFrom effluent flow and TDS to RO reject, evaporator load, salt generated and daily running cost.](https://semcogroups.com/tools/zld-plant-estimator)

## Related Engineering Articles

- [Agitated Thin Film Evaporator (ATFE) vs. Falling Film Evaporator: Technical Selection & Buyer's Guide](https://semcogroups.com/blog/atfe-vs-falling-film-evaporator-selection-guide)
- [Black Liquor Evaporator Systems in Pulp & Paper Mills: Process Engineering, Viscosity Dynamics, and Scaling Control](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor)
- [Customized MEE & ATFD Systems for Fine & Specialty Chemicals](https://semcogroups.com/blog/zld-for-specialty-chemical-manufacturing-plants)
- [Continuous Evaporators for Liquid Glucose & Sorbitol Processing](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry)
- [Deep Engineering Guide: Forced Circulation Evaporators](https://semcogroups.com/blog/forced-circulation-evaporator-engineering-guide)
- [Rising Film Evaporator: Design and When to Choose It Over Falling Film](https://semcogroups.com/blog/rising-film-evaporator-design-vs-falling-film)
- [Overcoming Low Crystal Yield in Forced Circulation Crystallizers](https://semcogroups.com/blog/overcoming-low-crystal-yield-crystallizers)

[Original page](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator)
