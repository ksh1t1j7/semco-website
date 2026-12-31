[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Vacuum Distillation Engineering for Used Lube Oil Re-Refining: High-Vacuum Wiped Film Evaporation, Fractionation & Asphalt Extraction

Updated 29 December 202614 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Used lube oil is re-refined in stages. Water and light fuel come off first; then a wiped film evaporator at deep vacuum, about 0.1–0.5 mbar, distils the base oil away from the asphaltic residue in seconds. Vacuum fractionation splits the distillate into base oil cuts before finishing. Keeping the oil below about 330 °C and keeping air out protect yield, colour and acid number.

SEMCO designs and builds this

[Distillation Columns manufacturer in Pune, India](https://semcogroups.com/process/equipment/distillation-column)

Specifications, sizes we build, and a budget quote for your duty.

[View Distillation Columns](https://semcogroups.com/process/equipment/distillation-column)

Distillation columns and systems leaflet

Packed and tray columns, internals, vacuum operation and complete skids.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/distillation).

Download PDF

## Distillation columns and systems leaflet

PDF, 4 pages

Email

Phone or WhatsApp (optional)

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

In this article

01. [Executive Summary & Process Overview](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide#executive-summary-process-overview)
02. [Thermal Cracking Kinetics & Operating Window](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide#thermal-cracking-kinetics-operating-window)
03. [Mechanical & Process Design Engineering](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide#mechanical-process-design-engineering)
04. [Sizing Equations & Thermodynamic Mass Balance Logic](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide#sizing-equations-thermodynamic-mass-balance-logic)
05. [Metallurgical Specifications & Materials Engineering](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide#metallurgical-specifications-materials-engineering)
06. [Technology Selection Matrix & Comparative Engineering Analysis](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide#technology-selection-matrix-comparative-engineering-analysis)
07. [Real-World Commercial Plant Case Study & Operational Data](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide#real-world-commercial-plant-case-study-operational-data)
08. [Engineering Best Practices & Operations Manual](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide#engineering-best-practices-operations-manual)
09. [Conclusion & Plant Design Recommendations](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide#conclusion-plant-design-recommendations)
10. [Frequently asked questions](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide#faq)

## 1\. Executive Summary & Process Overview

Used Lubricating Oil (ULO)—collected from automotive crankcases, industrial turbines, hydraulic systems, and transformers—represents a complex hazardous waste stream rich in high-value paraffinic and naphthenic hydrocarbon base stocks. However, virgin lube base stocks in ULO are heavily degraded by operational oxidation, thermal stress, shear breakdown, and contamination.

A typical raw ULO feed matrix contains:

- **Water & Emulsions:** 3.0−8.0 wt% (free, dissolved, and chemically emulsified water)
- **Light Fuel Hydrocarbons:** 3.0−7.0 wt% (gasoline, light diesel, cracking fractions, flash-point depressing solvents)
- **Degraded Lube Base Stock:** 65.0−80.0 wt% (paraffinic, naphthenic, and aromatic hydrocarbons ranging from _C_ 15 to _C_ 50)
- **Additives & Degradation Byproducts:** 10.0−18.0 wt% (viscosity index improvers, dispersants, detergents, zinc dialkyldithiophosphate \[ZnDTP\], oxidized polymers, polycyclic aromatic hydrocarbons \[PAH\])
- **Particulates & Heavy Metals:** Heavy metals (Pb, Cr, Cd, Fe, Cu), soot, carbonaceous sludge, and inorganic ash (0.5−2.5 wt%)

```
+---------------------------------------------------------------------------------------------------------+
|                                    USED LUBE OIL REREFINING BLOCK FLOW                                  |
+---------------------------------------------------------------------------------------------------------+

     Raw ULO Feed
          │
          ▼
+-------------------+      Water / Light Ends
| 1. Pre-treatment  | ──────────────────────────────► To Wastewater Treatment & Condenser
|  & De-watering    |   (Atmospheric / 100 mbar)
+-------------------+
          │
          ▼  Dry De-watered Oil
+-------------------+      Light Gas Oil (LGO)
| 2. Flash Fuel     | ──────────────────────────────► Flash Point Restoration Fuel Cut
|    Stripping      |   (20 - 50 mbar, 220°C)
+-------------------+
          │
          ▼  Stripped Heavy Feed
+-------------------+
| 3. High Vacuum    |      Asphaltic Residue (Bitumen Modifier)
|   Wiped Film      | ──────────────────────────────► Heavy Bottoms Flux (Residue Sludge)
|   Evaporator (WFE)|   (0.1 - 0.5 mbar, 320°C)
+-------------------+
          │
          ▼  Distilled Lube Vapors (Asphalt-Free)
+-------------------+
| 4. High Vacuum    | ───► Light Base Oil Cut (SN 150 Equivalent)
|   Fractionation   | ───► Medium Base Oil Cut (SN 300 Equivalent)
|     Column        | ───► Heavy Base Oil Cut (SN 500 Equivalent)
+-------------------+   (1 - 3 mbar, Packed Bed Column)
          │
          ▼  Base Oil Cuts
+-------------------+
| 5. Finishing      | ───► Finished Group I / Group II Base Oils
|  (Hydrotreating / |   (ASTM D1500 Color < 1.0, TAN < 0.03 mg KOH/g)
| Solv. Polishing)  |
+-------------------+
```

The core objective of modern re-refining process plant design is the maximum volumetric recovery of API Group I (SN 150, SN 300, SN 500) and API Group II equivalent base oils, while completely separating water, light-end fuels, sub-micron particulates, organometallic complexes, and asphaltic residues.

Achieving high-yield recovery (>85% of available base oil fractions) without inducing thermal cracking requires specialized high-vacuum wiped film evaporation (WFE) combined with vacuum fractionation technology.

* * *

## 2\. Thermal Cracking Kinetics & Operating Window

### 2.1 Pyrolysis & Thermal Cracking Thresholds

Hydrocarbon base stocks begin thermal degradation (pyrolysis) via homolytic cleavage of carbon-carbon (C-C) bonds when bulk fluid temperatures exceed 340°C−360°C. The reaction rate constant _k_ _c_ for thermal cracking follows classical Arrhenius kinetics:

_k_ _c_= _A_·exp(−_E_ _a__R_· _T_)

Where:

- _A_ ≈1.5×1014 s−1 (pre-exponential factor for heavy alkanes/naphthenes)
- _E_ _a_≈230−260 kJ/mol (activation energy for thermal cracking)
- _R_ =8.314 J/mol·K
- _T_ = absolute fluid temperature (K)

If thermal cracking occurs during distillation:

1. Long-chain paraffinic molecules break down into volatile unsaturated light hydrocarbons (alkenes/alkanes), decreasing the flash point of the recovered base oil cuts.
2. Polymerization and condensation of free radicals form heavy coke structures on heat transfer surfaces, causing severe equipment fouling, degradation of overall heat transfer coefficients (_U_), and rapid equipment shutdown.
3. Total Acid Number (TAN) increases due to thermal breakdown of oxidized sulfur and nitrogen compounds.

### 2.2 Thermal Stress Mitigation via Short Residence Time

To prevent thermal cracking, the process design must keep bulk liquid temperatures strictly ≤330°C and minimize thermal exposure time at elevated temperatures.

```
                              RESIDENCE TIME COMPARISON

 Conventional Kettle Reboiler  [████████████████████████████████████████] 15 - 45 Minutes
 Forced Circulation Reboiler   [████████████████] 3 - 8 Minutes
 Wiped Film Evaporator (WFE)   [█] 1 - 15 Seconds
```

The Wiped Film Evaporator (WFE) solves thermal stress by spreading the viscous lube feed into an extremely thin turbulent film (0.1−0.5 mm) over a heated cylindrical wall using mechanically driven rotating wipers. This reduces liquid residence time on the hot surface to **1–15 seconds**, compared to 15–45 minutes in conventional [reboilers](https://semcogroups.com/process/equipment/reboiler).

### 2.3 Vacuum & Temperature Regimes Across Process Stages

| Process Stage | Operating Pressure (abs) | Bulk Operating Temp (_T_ _b_) | Film / Wall Temp (_T_ _w_) | Primary Separation Objective |
| --- | --- | --- | --- | --- |
| **Stage 1: De-watering** | 100−300 mbar (10−30 kPa) | 110°C−140°C | 145°C | Free/emulsified water removal, light naphtha flash |
| **Stage 2: De-fueling** | 20−50 mbar (2−5 kPa) | 180°C−220°C | 235°C | Light gas oil (LGO) / diesel cut stripping |
| **Stage 3: WFE De-asphalting** | 0.1−0.5 mbar (10−50 Pa) | 310°C−330°C | 340°C−345°C | Distillation of heavy base oil away from asphaltic residue |
| **Stage 4: Vacuum Fractionation** | 1.0−3.0 mbar (100−300 Pa) | 240°C−310°C | 325°C | Splitting distilled vapor into SN 150, SN 300, & SN 500 cuts |

* * *

## 3\. Mechanical & Process Design Engineering

### 3.1 Design Codes & Regulatory Compliance

- **[Pressure Vessel](https://semcogroups.com/process/equipment/pressure-vessel) Design:** ASME Section VIII Division 1 (Design for Full Vacuum \[FV\] / External Pressure of 1.013 bar at design temperature 360°C).
- **Heat Exchanger Standards:** TEMA Class R (Refinery Service) / TEMA Class C.
- **Storage & Tanks:** API 650 (Atmospheric Lube Storage) & API 2000 (Venting Requirements).
- **Rotating Machinery:** API 610 (Centrifugal Pumps for Hot Thermal Oil & Residue Sludge) & API 682 (Shaft Sealing Systems).
- **Vapor Leak Integrity:** EN 13185 / ASME V Article 10 (Helium Mass Spectrometer Leak Detection down to <1×10−6 mbar·L/s).

### 3.2 Wiped Film Evaporator (WFE) Internal Architecture

A Wiped Film Evaporator consists of an outer vertical jacketed cylinder, an internal high-precision rotor equipped with dynamic wiper elements, and an optional internal condenser (Short Path / Molecular Distillation configuration).

```
                            WIPED FILM EVAPORATOR (WFE) SCHEMATIC

                                 Drive Motor & Gearbox
                                        ││
                                     ┌──┴┴──┐
       Feed Inlet ──────────────────►│      │◄────── Heating Medium Inlet (HTO Hot)
                                     │  │   │
                                     │  ││  │
                                     │  ││  │  <--- Outer Cylindrical Heated Wall
        Internal Condenser ─────────►│  ││  │  <--- Rotating Rotor & Wiper Blades
          (Cooling Medium)           │  ││  │
                                     │  ││  │
                                     │  ││  │
       Distillate Outlet ───────────►│      │◄────── Heating Medium Outlet (HTO Return)
                                     └──┬┬──┘
                                        ││
                                        ▼
                             Asphalt Residue Bottoms
```

#### Wiper Mechanism Selection:

1. **Hinged Metallic / Carbon-Graphite Vanes:**


   - Slotted vanes mounted on rotor arms swing outward under centrifugal force to wipe the wall.
   - Ideal for high viscous residues (>500 cP at operating temperature) containing particulates up to 50μm.
   - Materials: Carbon-filled PTFE (for _T_ <260°C), PEEK, or graphite-impregnated Hastelloy C-276 (for _T_ >300°C).

2. **Rigid Roller Rotor System:**


   - Precision glass-filled PTFE or metallic rollers held in guide cages roll along the inner vessel surface.
   - Maintains a fixed, uniform film thickness (0.2−0.3 mm). Excellent heat transfer rate (_U_ =1000−1400 W/m2K), but sensitive to large inorganic particulate scoring.

#### Hydrodynamics of the Wiped Film:

The rotor speed (ω) generates a bow wave ahead of each wiper blade. The liquid film behind the wiper undergoes rapid surface renewal.

```
                           WIPER BLADE HYDRODYNAMICS

                 Heated Vessel Wall
  ──────────────────────────────────────────────────────────
     Liquid Thin Film (0.2 mm)   │
  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~│  Bow Wave (Turbulent Mixing)
               ◄─────────────────┼─── [ Wiper Blade ] ◄── Rotation Vector
                                 │
  ──────────────────────────────────────────────────────────
```

The mean film thickness _d_ _f_ produced by a wiper blade moving at tangential velocity _v_ _t_=ω· _r_ is governed by:

_d_ _f_= _C_·(μ·_v_ _t_ρ· _g_)1/2

Where:

- μ = dynamic viscosity of lube oil film (Pa·s)
- _v_ _t_ = peripheral rotor velocity (2.5−5.5 m/s)
- ρ = liquid density (kg/m3)
- _g_ = gravitational acceleration (9.81 m/s2)
- _C_ = dimensionless geometric wiper constant (0.45−0.65)

### 3.3 High Vacuum System Architecture

Achieving and maintaining absolute operating pressures of 0.1−0.5 mbar under high vapor flow rates requires a multi-stage vacuum system:

1. **Primary Stage (High Vacuum):** Roots Mechanical Booster Pump (positive displacement rotary lobe blower) designed for high volumetric displacement at low suction pressures (1000−5000 m3/h).
2. **Secondary Stage (Backing Vacuum):** Dry Rotary Screw Vacuum Pump or Oil-Sealed Rotary Vane Pump capable of discharging against atmospheric pressure.
3. **Cold Vapor Traps:** Sub-cooled shell-and-tube condensers operated at −15°C to −25°C positioned upstream of the vacuum pumps to condense non-condensable light fractions, protecting the vacuum pump fluid.

```
                             MULTI-STAGE VACUUM ARCHITECTURE

 WFE Vapor Outlet ──► [ Sub-Cooled Cold Trap ] ──► [ Roots Mechanical Booster ] ──► [ Dry Screw Backing Pump ] ──► Vent
                       (-15°C Refrigerated)         (Stage 1 Vacuum: 0.1 mbar)       (Stage 2: Discharge to Atm)
```

* * *

## 4\. Sizing Equations & Thermodynamic Mass Balance Logic

### 4.1 WFE Heat Transfer & Evaporation Surface Area Sizing

The total required thermal duty _Q_ _t_ _o_ _t_ _a_ _l_ in the WFE accounts for sensible heating of the feed from inlet temperature _T_ _i_ _n_ to bulk boiling temperature _T_ _b_, and the latent heat of vaporization Δ_H_ _v_ _a_ _p_ of the base oil fractions:

_Q_ _t_ _o_ _t_ _a_ _l_=_m__f_ _e_ _e_ _d_·_C_ _p_·(_T_ _b_−_T_ _i_ _n_)+∑(_m__d_ _i_ _s_ _t_, _i_·Δ_H_ _v_ _a_ _p_, _i_)+_Q_ _l_ _o_ _s_ _s_

Where:

- _m__f_ _e_ _e_ _d_ = Mass flow rate of stripped feed entering WFE (kg/s)
- _C_ _p_ = Specific heat capacity of lube oil (2.2−2.5 kJ/kg·K)
- _m__d_ _i_ _s_ _t_, _i_ = Mass flow rate of base oil fraction _i_ evaporated (kg/s)
- Δ_H_ _v_ _a_ _p_, _i_ = Latent heat of vaporization of base oil cut (220−270 kJ/kg)

The required heat transfer surface area _A_ _w_ _f_ _e_ is calculated via:

_A_ _w_ _f_ _e_=_Q_ _t_ _o_ _t_ _a_ _l__U_·Δ_T_ _l_ _m_

Where the Logarithmic Mean Temperature Difference (Δ_T_ _l_ _m_) for a thermal oil jacket operating with inlet temperature _T_ _H_ _T_ _O_, _i_ _n_ and outlet temperature _T_ _H_ _T_ _O_, _o_ _u_ _t_ is:

Δ_T_ _l_ _m_=(_T_ _H_ _T_ _O_, _i_ _n_−_T_ _b_)−(_T_ _H_ _T_ _O_, _o_ _u_ _t_−_T_ _i_ _n_)ln(_T_ _H_ _T_ _O_, _i_ _n_−_T_ _b__T_ _H_ _T_ _O_, _o_ _u_ _t_−_T_ _i_ _n_)

#### Overall Heat Transfer Coefficient (_U_):

For a wiped film evaporator operating on heavy lube oil residues, _U_ is governed by the thermal resistance of the inner liquid film _h_ _i_, the shell wall conductive resistance _k_ _w_/_x_ _w_, and the thermal oil jacket film resistance _h_ _o_:

1_U_=1_h_ _i_+_x_ _w__k_ _w_+1_h_ _o_+_R_ _f_ _o_ _u_ _l_

- _h_ _i_ (Wiped film coefficient) =1200−1800 W/m2K
- _h_ _o_ (HTO jacket side) =800−1200 W/m2K
- _x_ _w_/_k_ _w_ (SS316L / Duplex wall, _x_ _w_=8 mm, _k_ _w_=16.3 W/m·K) =4.9×10−4 m2K/W
- Typical overall design coefficient: _U_ _d_ _e_ _s_ _i_ _g_ _n_=650−950 W/m2K.

### 4.2 Molecular Evaporation Dynamics (Langmuir-Knudsen Equation)

At ultra-high vacuum pressures (_P_ <0.5 mbar), gas dynamics transition from viscous continuum flow to Knudsen molecular flow. The maximum theoretical evaporation rate _J_ _m_ _a_ _x_ (kg/m2·s) from the liquid film surface is given by the Langmuir-Knudsen relation:

_J_ _m_ _a_ _x_= _E_·_P_ _s_ _a_ _t_( _T_)·√_M_2π· _R_· _T_

Where:

- _E_ = Evaporation efficiency factor (0.7−0.95 for high vacuum WFEs)
- _P_ _s_ _a_ _t_( _T_) = Saturation vapor pressure of base oil component at temperature _T_ (Pa)
- _M_ = Average molecular weight of evaporating base oil cut (350−550 kg/kmol)
- _R_ = Universal gas constant (8314 J/kmol·K)
- _T_ = Absolute liquid film temperature (K)

#### Mean Free Path (λ):

To prevent evaporated molecules from colliding with each other and bouncing back into the liquid film, the mean free path λ of the vapor molecule must be comparable to or greater than the distance between the evaporation surface and the condenser surface (_d_ _c_ _o_ _n_ _d_):

λ=_k_ _B_· _T_√2·π·_d_ 2_m_· _P_

Where:

- _k_ _B_ = Boltzmann constant (1.3806×10−23 J/K)
- _d_ _m_ = Molecular diameter of base oil hydrocarbon (≈0.8−1.2 nm)
- _P_ = Absolute system pressure (Pa)

_Engineering Calculation Example:_ At _T_ =580 K (307°C) and _P_ =0.1 mbar (10 Pa), λ≈12−18 mm. This requires short vapor passage routes and internal condensers (Short Path Evaporator setup) to eliminate vapor line pressure drops.

### 4.3 Rigorous Plant Mass & Energy Balance (Basis: 10,000 kg/h Raw ULO Feed)

```
                                  10,000 kg/h RAW ULO FEED
                                              │
                                              ▼
                             +----------------------------------+
                             |      STAGE 1: DE-WATERING        | ───► Water Vapor / Light Ends
                             |    (120°C, 150 mbar, Atmospheric) |      500 kg/h (5.0 wt%)
                             +----------------------------------+
                                              │
                                              ▼ Dry Oil (9,500 kg/h)
                             +----------------------------------+
                             |      STAGE 2: DE-FUELING         | ───► Light Gas Oil (LGO Cut)
                             |       (210°C, 30 mbar)           |      600 kg/h (6.0 wt%)
                             +----------------------------------+
                                              │
                                              ▼ Stripped Lube Feed (8,900 kg/h)
                             +----------------------------------+
                             |     STAGE 3: WFE DE-ASPHALTING   | ───► Heavy Asphalt Residue Bottoms
                             |       (325°C, 0.2 mbar)          |      1,400 kg/h (14.0 wt%)
                             +----------------------------------+
                                              │
                                              ▼ Asphalt-Free Lube Vapors (7,500 kg/h)
                             +----------------------------------+
                             |  STAGE 4: VACUUM FRACTIONATION   |
                             |         (1.5 mbar)               |
                             +----------------------------------+
                                  │           │           │
                                  │           │           └───────────────────────┐
                                  ▼           ▼                                   ▼
                            SN 150 Cut    SN 300 Cut                          SN 500 Cut
                            2,500 kg/h    3,200 kg/h                          1,800 kg/h
                            (25.0 wt%)    (32.0 wt%)                          (18.0 wt%)
```

#### Detailed Stream Data Summary Table:

| Stream Parameter | Raw Feed | Water Waste | LGO Fuel | Asphalt Flux | SN 150 Base Oil | SN 300 Base Oil | SN 500 Base Oil |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Mass Flow Rate (kg/h)** | 10,000 | 500 | 600 | 1,400 | 2,500 | 3,200 | 1,800 |
| **Mass Fraction (%)** | 100.0% | 5.0% | 6.0% | 14.0% | 25.0% | 32.0% | 18.0% |
| **Temperature (°C)** | 25 | 95 | 40 | 240 | 45 | 50 | 60 |
| **Viscosity @ 40°C (cSt)** | 68.5 | 0.8 | 3.2 | >5,000 | 28.5 - 32.0 | 60.0 - 68.0 | 95.0 - 108.0 |
| **Density @ 15°C (kg/m3)** | 888 | 998 | 835 | 1,025 | 855 | 868 | 880 |
| **Flash Point (COC, °C)** | 98 | N/A | 65 | >280 | 196 | 224 | 248 |
| **Total Acid Number (mg KOH/g)** | 2.85 | N/A | 0.45 | 8.50 | 0.03 | 0.03 | 0.04 |
| **Conradson Carbon (wt%)** | 1.85% | N/A | N/A | 11.20% | <0.02% | <0.03% | <0.05% |

* * *

Distillation columns for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Vacuum%20Distillation%20Engineering%20for%20Used%20Lube%20Oil%20Re-Refinin) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Vacuum%20Distillation%20Engineering%20for%20Used%20Lube%20Oil%20Re-Refining%3A%20High-Vacuum%20Wiped.)

## 5\. Metallurgical Specifications & Materials Engineering

The thermal processing of Used Lube Oil exposes equipment to severe corrosive mechanisms:

1. **Naphthenic Acid Corrosion (NAC):** Severe attack on iron/steel at temperatures between 220°C and 400°C by organic acids (R-COOH) present in degraded oils.
2. **Hydrochloric Acid / Chloride Attack:** Dissociation of chlorinated additives or salt contamination releasing HCl gas during de-watering/de-fueling stages.
3. **Hydrogen Sulfide (H2S) & Mercaptan Corrosion:** Thermal decomposition of sulfur additives (ZnDTP) above 200°C.

### Material Selection Matrix Across Process Equipment:

```
+---------------------------------------------------------------------------------------------------------+
|                                    EQUIPMENT METALLURGY MATRIX                                          |
+---------------------------------------------------------------------------------------------------------+

  Component / Vessel          Primary Material          PREN Rating   Corrosion Allowance / Notes
 ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  De-Watering Column          SS316L / Duplex 2205      25 - 35       3.0 mm; Resistant to wet HCl vapor
  De-Fueling Column           SS316L                    25            2.0 mm; Resistant to light acids
  WFE Main Shell Vessel       Duplex 2205 / SS316L Clad 34 - 36       3.0 mm; High yield strength at 340°C
  WFE Rotating Shaft & Rotor  Duplex 2205 / Hastelloy   35 - 68       Zero tolerance; Precision machined
  WFE Wiper Elements          Graphite-PEEK / C-276     N/A           Thermal rating up to 350°C
  WFE Internal Condenser      Hastelloy C-276 / SS316L  68 / 25       Resistant to concentrated acid condensate
  Thermal Oil Jacket Shell    ASTM A516 Grade 70       N/A           Carbon steel suitable for non-corrosive HTO
  Fractionation Column        SS316L / SS304L           25 / 19       Structured packing SS316L
  Hot Product Acid Pumps      Hastelloy C-276           68            Double mechanical seal with Plan 54 barrier
```

#### Pitting Resistance Equivalent Number (PREN) Calculation:

For high-temperature acidic environment tolerance, materials are selected based on PREN:

PREN=%Cr+3.3·(%Mo+0.5·%W)+16·%N

- **SS304L:** PREN≈19.0 (Unsuitable for WFE main shell due to naphthenic acid pitting).
- **SS316L:** PREN≈25.0 (Acceptable for fractionation column and low-temp sections).
- **Duplex 2205 (UNS S31803):** PREN≈34.5 (Optimal for WFE shell; twice the yield strength of 316L, preventing vacuum collapse under heat).
- **Hastelloy C-276 (UNS N10276):** PREN≈68.0 (Impervious to high-temperature naphthenic acid and chloride corrosion; utilized for WFE internal condensers and dynamic wiper mountings).

* * *

## 6\. Technology Selection Matrix & Comparative Engineering Analysis

To evaluate separation technologies for lube oil re-refining, process parameters must be analyzed across four distinct evaporator architectures:

| Evaluation Parameter | [Falling Film Evaporator](https://semcogroups.com/process/equipment/falling-film-evaporator) ( [FFE](https://semcogroups.com/process/equipment/falling-film-evaporator)) | Wiped Film Evaporator (WFE / TFE) | Short Path Evaporator (SPE / Molecular) | Conventional Kettle Reboiler Vacuum Column |
| --- | --- | --- | --- | --- |
| **Max Operating Viscosity** | <50 cP | Up to 50,000 cP | Up to 20,000 cP | <200 cP |
| **Residence Time on Hot Wall** | 10−30 seconds | **1 – 15 seconds** | **1 – 5 seconds** | 15−45 minutes |
| **Operating Pressure Range** | 10−100 mbar | **0.1 – 1.0 mbar** | **0.001 – 0.1 mbar** | 10−50 mbar |
| **Overall Heat Transfer (_U_)** | 400−700 W/m2K | **800 – 1400 W/m²K** | **700 – 1100 W/m²K** | 200−450 W/m2K |
| **Thermal Cracking Risk** | High (Dry spots form) | **Negligible** | **Negligible** | Severe (Coking on tubes) |
| **Fouling / Coking Sensitivity** | High | **Extremely Low** | **Low** | Extreme |
| **Vapor Pressure Drop (Δ _P_)** | Moderate | Low (0.5−1.0 mbar) | **Near Zero (<0.01 mbar)** | High (5−15 mbar) |
| **CAPEX Metric** | Baseline (1.0×) | 1.8× | 2.4× | 0.75× |
| **Process Application suitability** | De-watering | **De-asphalting / Heavy Distillation** | High-viscosity Brightstock recovery | De-fueling only |

* * *

## 7\. Real-World Commercial Plant Case Study & Operational Data

### 7.1 Plant Baseline Specification

- **Facility Capacity:** 150 Metric Tons/Day (50,000 MTPA) Raw Used Lube Oil Re-Refining Facility.
- **Location / Feed Origin:** Mixed Automotive (80%) and Industrial (20%) Hydraulic Oils.
- **Technology Installed:** Multi-Stage Continuous Vacuum Distillation featuring Pre-Dehydration, Fuel Flash Column, Wiped Film Evaporator (Duplex 2205 construction), and Structured Packing Vacuum Fractionation Tower.

```
                           PLANT OVERVIEW & MASS YIELD BREAKDOWN

                   ┌──────────────────────────────────────────────┐
                   │  150 TPD Raw Used Lube Oil Feed (100.0%)     │
                   └──────────────────────┬───────────────────────┘
                                          │
             ┌────────────────────────────┼────────────────────────────┐
             ▼                            ▼                            ▼
  ┌──────────────────────┐     ┌──────────────────────┐     ┌──────────────────────┐
  │ Aqueous Waste Stream │     │ Light Gas Oil Fuel   │     │ Asphaltic Bottoms    │
  │    7.5 TPD (5.0%)    │     │    9.0 TPD (6.0%)    │     │   21.0 TPD (14.0%)   │
  └──────────────────────┘     └──────────────────────┘     └──────────────────────┘
                                          │
                                          ▼
                               Distilled Base Oil Vapors
                                   112.5 TPD (75.0%)
                                          │
             ┌────────────────────────────┼────────────────────────────┐
             ▼                            ▼                            ▼
  ┌──────────────────────┐     ┌──────────────────────┐     ┌──────────────────────┐
  │  SN 150 Base Oil Cut │     │  SN 300 Base Oil Cut │     │  SN 500 Base Oil Cut │
  │   37.5 TPD (25.0%)   │     │   48.0 TPD (32.0%)   │     │   27.0 TPD (18.0%)   │
  └──────────────────────┘     └──────────────────────┘     └──────────────────────┘
```

### 7.2 Measured Operating Parameters at Steady State

```
===================================================================================
                  WIPED FILM EVAPORATOR (WFE-301) OPERATING LOG
===================================================================================
Parameter                                Target Unit Value    Measured Value
-----------------------------------------------------------------------------------
Feed Flow Rate                           kg/h                5,562
Feed Temperature (Post De-fueling)       °C                  215
WFE Shell Internal Wall Temperature      °C                  338
Thermal Oil Inlet Temperature (HTO)      °C                  352
Thermal Oil Outlet Temperature (HTO)     °C                  339
Thermal Oil Circulation Velocity         m/s                 2.15
WFE Operating Pressure (Top Head)        mbar (abs)          0.22
WFE Rotor Speed                          RPM                 340
Rotor Motor Current Load                 Amperes             48.2 (55 kW Rated)
Wiper Outer Tip Speed                    m/s                 4.28
Calculated Overall Heat Transfer (U)     W/m²K               1,045
Asphalt Residue Discharge Temperature    °C                  312
Distillate Vapor Temperature             °C                  298
===================================================================================
```

### 7.3 Recovered Base Oil Quality Analysis

Following high-vacuum WFE de-asphalting and vacuum fractionation, the base oil fractions were subjected to finishing treatment (solvent clay polishing / hydrotreating). The analytical results confirm complete restoration to API Group I / Group II specifications:

```
====================================================================================================
                        LABORATORY ANALYTICAL RESULTS (POST FINISHING)
====================================================================================================
Test Property                  Test Method     SN 150 Cut       SN 300 Cut       SN 500 Cut
----------------------------------------------------------------------------------------------------
Kinematic Viscosity @ 40°C     ASTM D445       30.2 cSt         64.8 cSt         102.5 cSt
Kinematic Viscosity @ 100°C    ASTM D445       5.25 cSt         8.45 cSt         11.40 cSt
Viscosity Index (VI)           ASTM D2270      104              101              98
Color                          ASTM D1500      L0.5             L1.0             L1.5
Flash Point (COC)              ASTM D92        204°C            232°C            256°C
Pour Point                     ASTM D97        -12°C            -9°C             -6°C
Total Acid Number (TAN)        ASTM D664       0.015 mg KOH/g   0.020 mg KOH/g   0.028 mg KOH/g
Conradson Carbon Residue (CCR) ASTM D189       0.012 wt%        0.018 wt%        0.035 wt%
Noack Volatility (1 hr @ 250°C)ASTM D5800      13.5 wt%         7.2 wt%          4.1 wt%
Polynuclear Aromatics (PNA)    IP 346          < 0.8 wt%        < 1.0 wt%        < 1.2 wt%
Total Heavy Metals (Pb,Cr,Zn)  ICP-AES         < 1.0 ppm        < 1.0 ppm        < 1.0 ppm
====================================================================================================
```

* * *

## 8\. Engineering Best Practices & Operations Manual

### 8.1 Mechanical Shaft Sealing Systems for Ultra-High Vacuum

The WFE main [agitator](https://semcogroups.com/process/equipment/agitator) shaft enters the vessel under extreme vacuum conditions (0.1 mbar) while surrounded by high-temperature vapors (>300°C).

- **Seal Configuration:** Dual pressurized mechanical seal arrangement (API Plan 53B or Plan 54).
- **Barrier Fluid:** Synthetic thermic fluid or high-viscosity silicone fluid compatible with base oil, maintained at a pressure **1.5 to 2.0 bar above atmospheric pressure** (2.5−3.0 bar abs).
- **Cooling:** Integrated water-cooled seal housing to maintain seal face temperatures below 160°C, preventing barrier fluid carbonization.

```
                              MECHANICAL SEAL PLAN 54 INTEGRATION

                                   Barrier Fluid Reservoir
                                   (Pressurized @ 3.0 bar)
                                             │
                                     ┌───────┴───────┐
                                     │  Pumping Unit │
                                     └───────┬───────┘
                                             │
                                             ▼  Cool Barrier Fluid
  Atmosphere (1.0 bar) ───► [ Primary Seal Face ] ───► [ Secondary Seal Face ] ───► Vacuum Space (0.1 mbar)
                                             │
                                             ▼  Hot Return Fluid
                                   [ Heat Exchanger Cooling ]
```

### 8.2 Thermal Oil System Velocity & Temperature Control

Local overheating of the heat transfer oil (HTO) inside the WFE outer jacket causes thermal cracking of the synthetic heat transfer fluid, creating gas pockets and carbonaceous insulation on the jacket wall.

- Maintain HTO bulk velocity in the jacket space at **>1.8 m/s** using internal directional spiral baffles.
- Limit the maximum differential temperature between HTO supply and return (Δ_T_ _H_ _T_ _O_) to **≤15°C**.
- Ensure the HTO heater loop features an automatic high-temperature interlock set at 365°C.

### 8.3 Anti-Coking Startup & Shutdown Protocols

#### Startup Sequence:

1. Inert the entire process loop using high-purity Nitrogen (_N_ 2, oxygen level <0.5 vol%) until pressure testing passes.
2. Pull system vacuum down to <1.0 mbar using the vacuum package.
3. Initiate HTO circulation and heat the WFE vessel to 180°C before introducing liquid feed.
4. Start WFE rotor drive; verify current draw before introducing stripped oil feed.
5. Ramp up HTO temperature gradually (2°C/min) up to target operating temperature (350°C) while establishing full feed rate.

#### Shutdown Sequence:

1. Cut raw feed supply and transition WFE feed to a flushing cut (clean light distillate or synthetic flushing oil).
2. Maintain rotor rotation and run flushing oil for 30 minutes to clean asphaltic residues off the inner vessel wall and wiper blades.
3. Turn off HTO heating unit; continue rotor operation until vessel wall temperature drops below 120°C.
4. Stop WFE rotor; break vacuum using dry Nitrogen gas. Never admit atmospheric air into a hot WFE vessel to prevent catastrophic auto-ignition of residual hot heavy hydrocarbons.

### 8.4 Vacuum Leak Integrity Maintenance

In-leakage of atmospheric air into high-vacuum WFE vessels operating at >300°C leads to rapid thermal oxidation of base oil vapors, severe color degradation (ASTM color increases from L0.5 to >4.0), increase in Total Acid Number, and explosive vapor mixture formation.

- Perform quarterly Helium Mass Spectrometer leak detection tests across all flanged joints, sight glasses, instrument ports, and mechanical seal housings.
- Utilize fully welded construction wherever possible, minimizing flanged connections. Where flanged joints are required, specify **ASME B16.20 Spiral Wound Gaskets with Flexible Graphite Filler and Inner/Outer Stainless Steel Rings** or metal-jacketed O-rings.

* * *

## 9\. Conclusion & Plant Design Recommendations

Engineering a high-yield, continuous Used Lube Oil re-refining facility requires strict adherence to short residence time high-vacuum distillation principles.

Key design takeaways for process engineers:

1. **Prevent Thermal Cracking:** Limit bulk oil temperatures to ≤330°C and utilize Wiped Film Evaporation to restrict thermal contact time to <15 seconds.
2. **Design for Deep Vacuum:** Execute de-asphalting at 0.1−0.5 mbar absolute pressure to maximize base oil evaporation yields (>85%) without increasing thermal stress.
3. **Select High-Grade Alloys:** Specify Duplex 2205 for WFE pressure shells and Hastelloy C-276 for internal condensing and wiping components to resist naphthenic acid and chloride corrosion.
4. **Enforce Seal & Vacuum Integrity:** Implement API Plan 54 double mechanical seals and rigorous helium leak testing (<10−6 mbar·L/s) to guarantee zero air ingress, preserving base oil color, flash point, and chemical purity.

## Frequently asked questions

Why is a wiped film evaporator used in lube oil re-refining?

A wiped film evaporator spreads the oil into a film about 0.1–0.5 mm thick on a heated wall, so each part of the oil spends only 1–15 seconds on the hot surface. A kettle reboiler holds oil for 15–45 minutes. The short contact lets base oil distil away from the asphaltic residue without thermal cracking.

At what temperature does used lube oil start to crack?

Base oil starts to crack when the bulk temperature passes about 340–360 °C, so re-refining plants keep the oil at or below about 330 °C. Cracking lowers the flash point of the recovered cuts, raises the acid number and lays coke on the heat transfer surfaces.

What vacuum system does a lube oil re-refining plant need?

The deep-vacuum stage, at about 0.1–0.5 mbar, usually uses a Roots booster backed by a dry screw or oil-sealed rotary vane pump. Refrigerated cold traps at about −15 to −25 °C ahead of the pumps condense light fractions and protect them. Air leaks must be kept very low, because air at these temperatures darkens the oil and raises its acid number.

Who makes lube oil re-refining equipment in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd) designs and builds agitated thin film evaporators, high vacuum distillation systems and vacuum pumps for lube oil re-refining plants at its factories in Talawade (Pune), Indapur and Solapur.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Vacuum DistillationWiped Film EvaporatorLube Oil RerefiningBase Oil RecoveryDe-asphaltingThermal Cracking Prevention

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

[Used lube oil re-refining plant (RRBO)Used lubricating oil to re-refined base oil by thin film and short path distillation.](https://semcogroups.com/process/technology/lube-oil-rerefining) [Distillation ColumnsView specifications and request a quote](https://semcogroups.com/process/equipment/distillation-column) [Short Path Distillation Unit (SPDU)View specifications and request a quote](https://semcogroups.com/process/equipment/high-vacuum-distillation) [Agitated Thin Film Evaporator (ATFE)View specifications and request a quote](https://semcogroups.com/process/equipment/atfe)

## Free tools for this topic

[Short path and wiped film distillation sizingHeating area, film temperature, vacuum, residence time, condenser and vacuum pump for a short path unit or wiped film evaporator, compared side by side.](https://semcogroups.com/tools/short-path-distillation-calculator) [Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison)

## Related Engineering Articles

- [High Vacuum Distillation & Solvent Extraction for Botanical Extracts & Essential Oils](https://semcogroups.com/blog/solvent-extraction-system-for-herbal-botanical-extracts)
- [Wiped Film Evaporator (WFE) vs. Short Path Molecular Distillation (SPD): Technical Buyer's Engineering Guide](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation)
- [Low-Temperature Aroma-Preserving Vacuum Evaporators for Fruit Juice Concentration: Process Engineering, Aroma Stripping Kinetics, and Hygienic Design](https://semcogroups.com/blog/evaporators-for-food-fruit-juice-concentration)
- [Mastering Agitated Thin Film Evaporators (ATFE): An Engineering Guide to High-Viscosity Thermal Separation](https://semcogroups.com/blog/atfe-engineering-guide)
- [Glycerine Purification & Fatty Acid Distillation in Biodiesel Plants](https://semcogroups.com/blog/high-vacuum-distillation-for-biodiesel-refining)
- [Treating High COD/BOD Effluents Before Evaporation: A Comprehensive Engineering Guide](https://semcogroups.com/blog/treating-high-cod-bod-effluents-before-evaporation)
- [Direct-Fired Heaters vs. Steam-Heated Reboilers for Chemical Distillation: Technical Buyer Comparison Guide](https://semcogroups.com/blog/direct-fired-vs-steam-heated-reboilers)

[Original page](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide)
