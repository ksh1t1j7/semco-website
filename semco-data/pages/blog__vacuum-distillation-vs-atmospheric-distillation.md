[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Vacuum Distillation vs. Atmospheric Distillation: Engineering Design, Thermodynamics & Equipment Sizing Guide

Updated 13 November 202614 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Use vacuum distillation when components boil above about 150–200 °C at atmospheric pressure, degrade with heat, or when lower temperatures let you use cheaper low-pressure steam. Atmospheric distillation is simpler and cheaper for stable, lower-boiling mixtures. Vacuum operation needs larger column diameters, a vacuum system and tight sealing, but protects products and can open up heat integration.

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

01. [Thermodynamic Fundamentals & Vapor-Liquid Equilibrium (VLE)](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation#thermodynamic-fundamentals-vapor-liquid-equilibrium-vle)
02. [Thermal Degradation Kinetics & Product Quality Preservation](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation#thermal-degradation-kinetics-product-quality-preservation)
03. [Reboiler Thermal Duty & Utility Economics](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation#reboiler-thermal-duty-utility-economics)
04. [Mechanical Design & Column Shell Wall Thickness (ASME Code Compliance)](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation#mechanical-design-column-shell-wall-thickness-asme-code-comp)
05. [Vapor Hydraulics, Column Sizing & Condenser Challenges](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation#vapor-hydraulics-column-sizing-condenser-challenges)
06. [Materials of Construction & Metallurgical Specifications](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation#materials-of-construction-metallurgical-specifications)
07. [Comparative Analysis Table / Selection Matrix](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation#comparative-analysis-table-selection-matrix)
08. [Real-World Case Study & Performance Data](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation#real-world-case-study-performance-data)
09. [Conclusion & Engineering Best Practices](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation#conclusion-engineering-best-practices)
10. [Frequently asked questions](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation#faq)

In industrial chemical processing, thermal separation via distillation is the single most widely deployed unit operation for purifying liquid mixtures. Choosing between **Atmospheric Distillation** (operating at ambient barometric pressures between 980 mbar and 1050 mbar a) and **Vacuum Distillation** (operating under forced sub-atmospheric pressures ranging from 0.1 mbar a up to 500 mbar a) is a foundational process engineering decision.

This decision governs not only the operating temperature envelope and product quality preservation but also dictates structural shell wall thickness under ASME codes, reboiler heating medium utility grade, column cross-sectional diameter, condenser vapor velocity constraints, and overall plant CAPEX/OPEX dynamics.

This guide provides process engineers, plant technical directors, and procurement specialists with an authoritative, mathematically rigorous engineering comparison between atmospheric and vacuum distillation systems.

* * *

## 1\. Thermodynamic Fundamentals & Vapor-Liquid Equilibrium (VLE)

The primary physical motivation for operating a [distillation column](https://semcogroups.com/process/equipment/distillation-column) under vacuum is the **depression of component boiling points**. The phase boundary between liquid and vapor phases is fundamentally dictated by vapor pressure thermodynamics.

### 1.1 The Clausius-Clapeyron Relation & Antoine Equation

The temperature dependence of a pure component's vapor pressure (_P_ _s_ _a_ _t_) is expressed by the integration of the differential Clausius-Clapeyron relation, assuming an ideal vapor phase and constant enthalpy of vaporization (Δ_H_ _v_ _a_ _p_):

ln(_P_ _s_ _a_ _t_,2_P_ _s_ _a_ _t_,1)=−Δ_H_ _v_ _a_ _p__R_(1_T_ 2−1_T_ 1)

Where:

- _P_ _s_ _a_ _t_,1,_P_ _s_ _a_ _t_,2 = Saturation vapor pressures at temperatures _T_ 1 and _T_ 2 (K)
- Δ_H_ _v_ _a_ _p_ = Latent heat of vaporization (J/mol)
- _R_ = Universal gas constant (8.314 J/(mol·K))

For precise engineering calculations across broad temperature ranges, the empirical three-parameter **Antoine Equation** is utilized:

log10(_P_ _s_ _a_ _t_)= _A_ −_B__T_ + _C_

Where _A_, _B_, and _C_ are component-specific Antoine constants, _P_ _s_ _a_ _t_ is in mmHg (Torr), and _T_ is in °C.

```
      Vapor Pressure vs. Temperature (Cox Chart Representation)
  Pressure (log scale)
    ^
 760|-------------------------------------- (Atmospheric Pressure: 101.3 kPa)
    |                                   /
    |                                  /  <-- High Boiling Component B
    |                                 /       (Atmospheric T_b = 290 °C)
 15 |--------------------------------/------- (Vacuum Operating Depth: 2.0 kPa)
    |                               / |
    |                              /  |
    |                             /   |
  1 |----------------------------/    |
    |                           /     |
    +--------------------------+------+---------------------------------->
                              155    290                            Temperature (°C)
                              (T_v)  (T_a)
```

By lowering system absolute pressure from 101.3 kPa (760 mmHg) down to 2.0 kPa (15 mmHg), the boiling point _T_ _b_ of a heavy hydrocarbon or organic intermediate drops from 290°C (_T_ _a_) down to 155°C (_T_ _v_).

### 1.2 Impact on Relative Volatility (α_i_ _j_)

Separation efficiency in a distillation column is governed by the relative volatility α_i_ _j_ of key component _i_ (light key) relative to component _j_ (heavy key):

α_i_ _j_=_K_ _i__K_ _j_=_y_ _i_/_x_ _i__y_ _j_/_x_ _j_=γ_i__P_ _s_ _a_ _t_, _i_γ_j__P_ _s_ _a_ _t_, _j_

Where:

- _K_ _i_,_K_ _j_ = Vapor-liquid equilibrium ratios (_K_-values)
- _y_ _i_,_x_ _i_ = Vapor and liquid mole fractions
- γ_i_,γ_j_ = Liquid activity coefficients

At sub-atmospheric pressures, the absolute temperatures _T_ 1 and _T_ 2 drop. Because Δ_H_ _v_ _a_ _p_, _j_>Δ_H_ _v_ _a_ _p_, _i_ for heavier components, the ratio _P_ _s_ _a_ _t_, _i__P_ _s_ _a_ _t_, _j_ often **increases** as temperature decreases. Consequently, operating under vacuum frequently **enhances relative volatility** (α_i_ _j_, _v_ _a_ _c_ _u_ _u_ _m_>α_i_ _j_, _a_ _t_ _m_), reducing the minimum theoretical stage requirement (_N_ _m_ _i_ _n_) calculated via the Fenske Equation:

_N_ _m_ _i_ _n_=ln\[(_x_ _D_, _i__x_ _D_, _j_)(_x_ _B_, _j__x_ _B_, _i_)\]ln(α_i_ _j_, _a_ _v_ _g_)

> \[!NOTE\]
>
> In non-ideal mixtures forming azeotropes (e.g., ethanol-water, THF-water), reducing operating pressure alters the liquid activity coefficients γ_i_, shifting or completely eliminating pressure-sensitive azeotropic composition points.

* * *

## 2\. Thermal Degradation Kinetics & Product Quality Preservation

For heat-sensitive organic compounds—such as Active Pharmaceutical Ingredients (APIs), essential oils, bio-based fatty acids, vitamins, and specialty polymers—exposure to high temperatures triggers irreversible side reactions including thermal cracking, polymerization, oxidation, and color body formation.

### 2.1 Arrhenius Degradation Kinetics

The rate of thermal decomposition _k_ _d_ follows the Arrhenius kinetic rate law:

_k_ _d_=_A_ _d_·exp(−_E_ _a__R_ _T_)

Where:

- _A_ _d_ = Pre-exponential frequency factor (s−1)
- _E_ _a_ = Activation energy for thermal degradation (kJ/mol)
- _T_ = Absolute liquid temperature (K)

The fraction of feed component lost to thermal degradation (_X_ _d_) in a continuous reboiler and column bottom sump operating as a Continuous Stirred-Tank Reactor (CSTR) is given by:

_X_ _d_=_k_ _d_·τ_r_ _e_ _s_1+_k_ _d_·τ_r_ _e_ _s_≈_k_ _d_·τ_r_ _e_ _s_(for _X_ _d_≪1)

Where τ_r_ _e_ _s_=_V_ _s_ _u_ _m_ _p__V__L_ is the liquid residence time in the high-temperature zone.

```
       Thermal Degradation Conversion Rate vs. Temperature
   Degradation Rate (k_d)
     ^
     |                                      / Atmospheric Regime (280°C - 320°C)
     |                                     /  High Cracking & Polymerization
     |                                    /   Losses: 8.5% - 15.0%
     |                                   /
     |                                  /
     |                                 /
     |  Vacuum Regime (140°C - 170°C) /
     |  Negligible Losses: < 0.05%   /
     +------------------------------+----------------------------------->
                                   150           300             Temperature (°C)
```

### 2.2 Comparative Degradation Analysis

Consider a heat-sensitive API intermediate with _E_ _a_=120 kJ/mol. Dropping the reboiler temperature from 280°C (553.15 K, Atmospheric) to 160°C (433.15 K, Vacuum at 10 mbar) yields a reduction in kinetic rate constant ratio:

_k_ _d_(160°C)_k_ _d_(280°C)=exp\[−120,0008.314(1433.15−1553.15)\]=exp(−7.23)≈7.24×10−4

Thus, thermal degradation kinetics are suppressed by a factor of **over 1,380-fold**, preserving product yield, eliminating charring/coking on heat transfer surfaces, and ensuring compliance with strict color and purity specifications.

### 2.3 Minimizing Residence Time (τ_r_ _e_ _s_)

To maximize yield preservation, vacuum systems substitute high-holdup equipment with low-holdup hardware:

1. **Mass Transfer Internals:** Structured wire-gauze or sheet-metal packing (liquid holdup _h_ _L_≈3−5% of column volume) replaces conventional tray columns (_h_ _L_≈10−15%).
2. **Reboiler Selection:** [Falling Film Evaporators](https://semcogroups.com/process/equipment/falling-film-evaporator) (FFE) or Agitated Thin Film Dryers/Evaporators ( [ATFE](https://semcogroups.com/process/equipment/atfe)/ATFD) are used instead of thermosyphon or kettle [reboilers](https://semcogroups.com/process/equipment/reboiler), slashing liquid contact time from 15−30 minutes down to 1−10 seconds.

* * *

## 3\. Reboiler Thermal Duty & Utility Economics

Operating under sub-atmospheric pressure fundamentally transforms reboiler thermal duty (_Q_ _r_ _e_ _b_) and heating utility requirements.

### 3.1 Reboiler Heat Balance Logic

The total reboiler heat duty _Q_ _r_ _e_ _b_ comprises sensible heating of feed to boiling temperature and latent vaporization duty:

_Q_ _r_ _e_ _b_=_m__f_ _e_ _e_ _d_·∫_T_ _b_ _o_ _i_ _l__T_ _f_ _e_ _e_ _d__C_ _p_( _T_) _d_ _T_ +_V_ _r_ _e_ _b_ _o_ _i_ _l_·Δ_H_ _v_ _a_ _p_

While Δ_H_ _v_ _a_ _p_ increases slightly at lower pressures (due to moving further below the critical point _T_ _c_), the **sensible heat input drop** Δ_Q_ _s_ _e_ _n_ _s_ _i_ _b_ _l_ _e_=_m__f_ _e_ _e_ _d__C_ _p_(_T_ _b_ _o_ _i_ _l_, _a_ _t_ _m_−_T_ _b_ _o_ _i_ _l_, _v_ _a_ _c_) dominates when processing high-boiling materials.

```
       Steam Utility Grade Selection vs. Process Operating Pressure

  [Atmospheric Column] ------------------> Reboiler Temp: 275°C
                                           Requires: High-Pressure Steam (60 bar)
                                           OR Thermal Oil Heater (Fired Utility)
                                           High Utility Cost ($/GJ)

  [Vacuum Column @ 15 mbar] -------------> Reboiler Temp: 145°C
                                           Requires: Low-Pressure Steam (3.5 bar)
                                           OR Waste Heat Steam / Condensate
                                           Low Utility Cost ($/GJ)
```

### 3.2 Logarithmic Mean Temperature Difference (Δ_T_ _l_ _m_) & Utility Upgrading

The reboiler thermal rating equation is:

_Q_ _r_ _e_ _b_= _U_·_A_ _r_ _e_ _b_·Δ_T_ _l_ _m_

Δ_T_ _l_ _m_=(_T_ _u_ _t_ _i_ _l_ _i_ _t_ _y_, _i_ _n_−_T_ _b_ _o_ _i_ _l_, _o_ _u_ _t_)−(_T_ _u_ _t_ _i_ _l_ _i_ _t_ _y_, _o_ _u_ _t_−_T_ _b_ _o_ _i_ _l_, _i_ _n_)ln(_T_ _u_ _t_ _i_ _l_ _i_ _t_ _y_, _i_ _n_−_T_ _b_ _o_ _i_ _l_, _o_ _u_ _t__T_ _u_ _t_ _i_ _l_ _i_ _t_ _y_, _o_ _u_ _t_−_T_ _b_ _o_ _i_ _l_, _i_ _n_)

Under atmospheric distillation of heavy organic fractions (_T_ _b_ _o_ _i_ _l_=280°C), heating requires **high-pressure saturated steam** (>60 bar(g), 276°C) or synthetic thermal fluids (e.g., Dowtherm A at 320°C).

Under vacuum (_T_ _b_ _o_ _i_ _l_=150°C), heating can be accomplished using abundant, low-cost **low-pressure plant steam** (3.5 bar(g), 148°C) or waste heat recovery loops.

* * *

## 4\. Mechanical Design & Column Shell Wall Thickness (ASME Code Compliance)

Mechanical shell sizing differs drastically between atmospheric/overpressure vessels and vacuum columns.

### 4.1 Internal Pressure Sizing: ASME Section VIII Division 1, UG-27

Atmospheric and pressurized distillation column shells are designed for internal circumferential tensile hoop stress per **ASME Sec VIII Div 1, UG-27**:

_t_ _i_ _n_ _t_ _e_ _r_ _n_ _a_ _l_=_P_·_R_ _i__S_· _E_ −0.6· _P_+_C_ _A_

Where:

- _t_ _i_ _n_ _t_ _e_ _r_ _n_ _a_ _l_ = Minimum required shell thickness (mm)
- _P_ = Internal design pressure (MPa, typically _P_ _o_ _p_ _e_ _r_×1.1+hydrostatic head)
- _R_ _i_ = Inside radius of shell (mm)
- _S_ = Maximum allowable stress value of material per ASME Sec II Part D (MPa)
- _E_ = Joint efficiency (_E_ =1.0 for 100% radiography, 0.85 for spot radiography)
- _C_ _A_ = Corrosion allowance (mm, typically 1.5 mm to 3.0 mm)

### 4.2 External Pressure (Vacuum) Sizing: ASME Section VIII Division 1, UG-28

Vacuum columns operate under external pressure where differential pressure _P_ _e_=_P_ _a_ _t_ _m_−_P_ _i_ _n_ _t_ _e_ _r_ _n_ _a_ _l_≈0.1013 MPa (14.7 psi). Design standards mandate designing for **Full Vacuum (FV)** with a design external pressure _P_ _e_=0.103 MPa (15.0 psi) plus hydrostatic head.

Under external pressure, the column failure mode shifts from tensile yield to **elastic or plastic circumferential shell buckling**. Wall thickness is determined per **ASME UG-28**:

#### Step 1: Geometric Ratios

Calculate ratios _L_ _s__D_ _o_ and _D_ _o__t_, where _L_ _s_ is the unsupported shell length between stiffening rings, and _D_ _o_ is outside diameter.

#### Step 2: Strain Factor _A_

Using ASME Section II, Part D, Subpart 3, Fig. G, determine Factor _A_:

_A_ =1.1(_D_ _o_/ _t_)2.5·(_L_ _s_/_D_ _o_)(for _L_ _s__D_ _o_≥50 or high _D_ _o__t_)

#### Step 3: Stress Factor _B_ & Maximum Allowable External Pressure (_P_ _a_)

Factor _B_ is obtained from the material curve at design temperature. The maximum allowable external pressure _P_ _a_ is:

_P_ _a_=4· _B_3·(_D_ _o_/ _t_)

If calculated _P_ _a_<_P_ _e_ (0.103 MPa), shell wall thickness _t_ must be increased or stiffening rings must be added to reduce _L_ _s_.

```
         Vacuum Column Shell with External Stiffening Rings

                | |  <-- Column Shell (SS316L)
         +------|-|------+
         |      | |      |
         |   [======] <-- External Vacuum Stiffener Ring (Moment of Inertia I_s)
         |      | |      |
   L_s   |      | |      |  L_s = Distance between stiffener rings
   (m)   |      | |      |
         |   [======] <-- External Vacuum Stiffener Ring
         |      | |      |
         +------|-|------+
```

### 4.3 Vacuum Stiffening Ring Sizing

To avoid excessively thick shell walls on large-diameter vacuum columns, structural steel stiffening rings (bar sections or flat rings) are welded externally to the vessel. The required moment of inertia _I_ _s_ for the stiffener-shell combined section is calculated per **ASME UG-29**:

_I_ _s_=_D_ 2_o_·_L_ _s_·( _t_ +_A_ _s__L_ _s_)· _A_10.8

Where:

- _I_ _s_ = Required moment of inertia of stiffening ring cross-section (cm4)
- _A_ _s_ = Cross-sectional area of stiffening ring (cm2)
- _A_ = Strain factor from ASME material chart

* * *

Distillation columns for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Vacuum%20Distillation%20vs.%20Atmospheric%20Distillation%3A%20Engineerin) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Vacuum%20Distillation%20vs.%20Atmospheric%20Distillation%3A%20Engineering%20Design%2C%20Thermodyna.)

## 5\. Vapor Hydraulics, Column Sizing & Condenser Challenges

The most dramatic physical difference between atmospheric and vacuum distillation lies in **vapor density (ρ_V_) and volumetric flow rate (_V__V_)**.

### 5.1 Vapor Density & Volumetric Flow Rate Expansion

Applying the Ideal Gas Law:

ρ_V_=_P_· _M_ _M__R_· _T_⇒_V__V_=_n_· _R_· _T__P_

Where _M_ _M_ is vapor molar mass (kg/kmol).

If operating pressure drops from 1000 mbar down to 10 mbar (1/100th atmosphere), vapor density decreases by a factor of ≈100, causing the vapor volumetric flow rate _V__V_ for an equivalent molar vapor load to **expand 100-fold**.

```
    Volumetric Vapor Expansion Comparison (Same Mass Flow Rate: 10,000 kg/h)

   Atmospheric Column (1000 mbar)           Deep Vacuum Column (10 mbar)
   +----------------------------+           +----------------------------------------+
   | ρ_V = 3.20 kg/m³           |           | ρ_V = 0.032 kg/m³                      |
   | V_dot = 0.868 m³/s         |           | V_dot = 86.8 m³/s                      |
   | Column Dia (D_col): 1.1 m  |           | Column Dia (D_col): 3.4 m              |
   +----------------------------+           +----------------------------------------+
```

### 5.2 Souders-Brown Entrainment Velocity & Column Diameter Sizing

Column diameter _D_ _c_ _o_ _l_ is governed by maximum allowable superficial vapor velocity _u_ _m_ _a_ _x_ to prevent liquid entrainment and column flooding. Per the **Souders-Brown Equation**:

_u_ _m_ _a_ _x_=_K_ _S_ _B_·√ρ_L_−ρ_V_ρ_V_

Where:

- _u_ _m_ _a_ _x_ = Maximum allowable vapor velocity (m/s)
- _K_ _S_ _B_ = Souders-Brown empirical capacity factor (m/s), dependent on packing type or tray spacing (_K_ _S_ _B_≈0.07−0.11 m/s for structured packing)
- ρ_L_,ρ_V_ = Liquid and vapor mass densities (kg/m3)

Because ρ_V_ appears in the denominator, _u_ _m_ _a_ _x_ increases significantly under vacuum (_u_ _m_ _a_ _x_, _v_ _a_ _c_∝1/√ρ_V_). However, because volumetric flow rate _V__V_∝1/ρ_V_, the required column cross-sectional area _A_ _c_ _o_ _l_ scales as:

_A_ _c_ _o_ _l_=_V__V__u_ _m_ _a_ _x_∝1/ρ_V_1/√ρ_V_=1√ρ_V_∝√1_P_

_D_ _c_ _o_ _l_=√4·_A_ _c_ _o_ _l_π∝(1_P_)0.25

Thus, dropping system pressure from 1000 mbar to 10 mbar increases column diameter by a factor of (100)0.25≈ **3.16×**.

> \[!WARNING\]
>
> High vapor velocities under deep vacuum can cause severe pressure drops (Δ _P_) across column internals. High Δ _P_ raises the bottom flash zone pressure, negating the benefits of top vacuum pull. Engineers must specify high-capacity **structured wire-gauze packing** with Δ _P_ ≤0.2−0.5 mbar per theoretical stage.

### 5.3 Vacuum Overhead Condenser Sizing

Condensing high-volumetric vapors under deep vacuum imposes rigid hydraulic constraints:

1. **Pressure Drop (Δ_P_ _c_ _o_ _n_ _d_):** Total allowable vapor-side pressure drop through the condenser must be maintained <1.0 mbar to avoid choking the column. This necessitates **TEMA E-type** shell passes with oversized vapor inlets, **TEMA X-type** cross-flow shell arrangements, or **internal condensers** built directly inside the column head (Short-Path Distillation).
2. **Non-Condensable Gas Handling:** Air ingress through mechanical flanges/seals and light process volatiles must be separated and continuously removed by a vacuum generation train.
3. **Sub-cooling Zone:** Condensers must include a dedicated non-condensable gas subcooling section to reduce process vapor carryover into the vacuum ejector train.

```mermaid
flowchart LR
    A[Vacuum Column Overhead Vapor] --> B{TEMA X-Type Crossflow Condenser}
    B -->|Condensed Liquid Distillate| C[Distillate Receiver Sump]
    B -->|Non-Condensable Gases + Vapor Carryover| D[Sub-Cooling Zone]
    D -->|Non-Condensables| E[Multi-Stage Steam Jet Ejector / Dry Vacuum Pump]
    E -->|Exhaust Gases| F[Atmospheric Scrubber]
```

### 5.4 Vacuum Generation Equipment Selection

System vacuum is maintained by specialized vacuum equipment:

- **Liquid Ring Vacuum Pumps (LRVP):** Operating range down to 30 mbar a.
- **Steam Jet Ejectors (Multi-Stage):** 2-stage to 4-stage steam ejectors with inter-condensers achieve absolute pressures down to 0.5 mbar a. Robust, no moving parts, widely used in refinery VDUs.
- **Dry Screw Vacuum Pumps:** Operating range down to 0.01 mbar a. Eliminates contaminated liquid effluent streams; standard choice for API pharmaceutical plants.

System air leakage rate _W_ _a_ _i_ _r_ (kg/h) is estimated using Heat Exchange Institute (HEI) empirical standards:

_W_ _a_ _i_ _r_= _k_·_V_ 0.66_s_ _y_ _s_ _t_ _e_ _m_

Where _V_ _s_ _y_ _s_ _t_ _e_ _m_ is total enclosed system volume (m3) and _k_ is a system tightness coefficient (_k_ ≈0.05−0.15).

* * *

## 6\. Materials of Construction & Metallurgical Specifications

Distillation column selection requires matching metallurgy to process liquid chemistry, operating temperature, and external corrosion environments.

| Alloy / Grade | UNS Number | PREN Score | Max Temp (°C) | Allowable Stress S (ASME Sec II Div 1, 150°C) | Key Selection Criteria & Applications |
| --- | --- | --- | --- | --- | --- |
| **SS304L** | S30403 | ≈18−20 | 425 | 115 MPa | Baseline low-cost stainless steel for non-corrosive organic solvents, alcohols, and light hydrocarbons. |
| **SS316L** | S31603 | ≈23−25 | 450 | 115 MPa | Contains 2.0−3.0% Molybdenum. Resists organic acids, fatty acids, and trace chlorides. Standard choice for pharma/oleochemicals. |
| **Duplex 2205** | S31803 | ≈35−37 | 300 | 177 MPa | High mechanical strength (_S_ value is 54% higher than 316L). Excellent resistance to chloride Stress Corrosion Cracking (SCC). Ideal for tall vacuum column shells to resist buckling with lower wall thickness. |
| **Hastelloy C-276** | N10276 | ≈64−68 | 650 | 140 MPa | Nickel-Chromium-Molybdenum alloy. Resists hot concentrated mineral acids (HCl,H2SO4), wet chlorine, and severely corrosive agrochemical intermediates. |
| **Titanium Gr. 2** | R50400 | N/A | 300 | 90 MPa | Superior resistance to high-temperature brine, seawater distillations, and oxidizing acids. |
| **Monel 400** | N04400 | N/A | 480 | 112 MPa | Nickel-Copper alloy. Standard metallurgy for hydrofluoric acid (HF) service and crude oil atmospheric residue wash zones containing naphthenic acids. |

> \[!TIP\]
>
> **Metallurgical Optimization:** Utilizing **Duplex 2205** instead of SS316L for vacuum column shells provides a significantly higher allowable stress _S_ and yield strength. This enables thinner shell walls while satisfying ASME UG-28 stiffness requirements, reducing vessel weight and overall fabrication costs.

* * *

## 7\. Comparative Analysis Table / Selection Matrix

| Engineering Parameter | Atmospheric Distillation | Vacuum Distillation |
| --- | --- | --- |
| **Operating Pressure Range** | 980 mbar a to 1100 mbar a | 0.1 mbar a to 500 mbar a |
| **Operating Temperature Range** | High (180°C to 380°C) | Depressed / Low (60°C to 180°C) |
| **Thermal Degradation / Yield Loss** | High risk for heat-sensitive compounds (5−15% cracking/charring) | Minimal to negligible (<0.05% loss) |
| **Primary Structural Failure Mode** | Internal tensile hoop stress (Yielding) | Circumferential elastic/plastic buckling |
| **ASME Shell Sizing Standard** | ASME Sec VIII Div 1, **UG-27** | ASME Sec VIII Div 1, **UG-28** \+ **UG-29** |
| **Vacuum Stiffener Rings Needed?** | No | Yes (Required for large _D_ _o_ or thin shell walls) |
| **Vapor Volumetric Flow Rate (_V_)** | Low to Moderate | Extremely High (10× to 100× larger) |
| **Superficial Vapor Velocity (_u_ _v_)** | 0.5−1.2 m/s | 3.0−12.0 m/s |
| **Column Diameter (_D_ _c_ _o_ _l_)** | Compact (Baseline: 1.0×) | Expanded (Typically 2.0× to 3.5× larger) |
| **Column Internals** | Trays (Sieve, Valve) or Structured Packing | High-capacity Structured Wire-Gauze Packing (Δ _P_ ≤0.3 mbar/stage) |
| **Reboiler Heating Utility** | High-Pressure Steam (20-60 bar) or Thermal Oil Heaters | Low-Pressure Steam (3-5 bar) or Hot Water Waste Heat |
| **Reboiler Liquid Contact Time** | 15−30 minutes (Kettle/Thermosyphon) | 1−10 seconds (Falling Film / Wiped Film) |
| **Condenser Pressure Drop Limit** | Moderate (≤20−50 mbar) | Ultra-Strict (≤0.5−1.0 mbar) |
| **Auxiliary Equipment Required** | Standard reflux pump and atmospheric receiver | Vacuum generation train (ejectors, LRVP, dry pumps), vacuum receivers, sealing systems |
| **Relative CAPEX** | Lower Baseline (1.0×) | Higher (1.4× to 1.9× due to column diameter, stiffeners, and vacuum train) |
| **Relative OPEX** | Higher (High-grade thermal utility energy costs) | Lower (Reduced sensible thermal duty and cheap low-grade steam) |

* * *

## 8\. Real-World Case Study & Performance Data

### 8.1 Industrial Process Scenario: Fatty Acid Distillation Plant

A bio-chemical processing facility requires purifying **10,000 kg/h** of crude bio-based fatty acid ester feed (Average Molar Mass _M_ _M_ =280 kg/kmol, Δ_H_ _v_ _a_ _p_=55 kJ/mol, Feed Temp _T_ _f_ _e_ _e_ _d_=90°C). The product degrades rapidly above 200°C.

The plant engineering team evaluated two designs:

- **Option A: Atmospheric Distillation Column** (_P_ _t_ _o_ _p_=1013 mbar a)
- **Option B: Deep Vacuum Distillation Column** (_P_ _t_ _o_ _p_=15 mbar a)

### 8.2 Process Calculation & Engineering Comparison Data

```
====================================================================================================
PROCESS DESIGN & METRIC EVALUATION SUMMARY: 10,000 kg/h FATTY ACID PURIFICATION
====================================================================================================
Parameter / Specification               Option A: Atmospheric Column     Option B: Vacuum Column
----------------------------------------------------------------------------------------------------
Top Column Operating Pressure           1013 mbar a (1.013 bar a)        15 mbar a (0.015 bar a)
Bottom Sump Operating Pressure          1120 mbar a                      22 mbar a
Column Bottom Operating Temperature     285 °C                           155 °C
Kinetic Degradation Rate Constant (k_d)  4.2 x 10^-4 s^-1                3.1 x 10^-7 s^-1
Reboiler Liquid Residence Time (tau)    1200 s (Thermosyphon)            8 s (Falling Film)
Product Yield Loss to Degradation/Coke  12.4% (1,240 kg/h lost!)         < 0.05% (< 5 kg/h lost)
----------------------------------------------------------------------------------------------------
Reboiler Heat Duty (Q_reb)              2.42 MW                          1.74 MW
Sensible Heat Duty Component            1.28 MW                          0.60 MW
Latent Heat Duty Component              1.14 MW                          1.14 MW
Reboiler Heating Utility Required       Thermal Oil (Fired @ 320°C)      3.5 bar(g) Saturated Steam (148°C)
Annual Reboiler Utility Energy Cost     $1,180,000 / year                $420,000 / year
----------------------------------------------------------------------------------------------------
Top Vapor Mass Flow Rate                14,200 kg/h                      14,200 kg/h
Top Vapor Density (rho_V)               3.12 kg/m³                       0.042 kg/m³
Top Volumetric Vapor Flow Rate (V_dot)  1.26 m³/s                        93.9 m³/s
Superficial Vapor Velocity (u_max)      0.72 m/s                         4.85 m/s
Required Column Diameter (D_col)        1.50 m                           4.96 m
Column Internals Type                   Sieve Trays                      Structured Gauze Packing
Shell Material of Construction          SS316L                           SS316L + Duplex Stiffeners
Design Code Wall Thickness (ASME)       6.0 mm (UG-27 Internal)          12.0 mm (UG-28 External FV)
Vacuum Stiffening Rings Required        None                             14 Flat Steel Rings
----------------------------------------------------------------------------------------------------
Condenser Type                          Standard Shell & Tube (TEMA E)   Crossflow Vacuum Condenser (TEMA X)
Condenser Surface Area Required         140 m²                           380 m²
Vacuum Generation Train                 N/A (Vent to Scrubber)           3-Stage Steam Jet Ejector + LRVP
----------------------------------------------------------------------------------------------------
CAPEX: Column Vessel & Internals        $380,000                         $920,000
CAPEX: Reboiler, Condenser & Skid       $220,000                         $480,000
CAPEX: Vacuum Jet Train & Auxiliaries   $0                               $160,000
TOTAL SYSTEM CAPEX                      $600,000                         $1,560,000
----------------------------------------------------------------------------------------------------
ANNUAL OPEX (Energy + Material Loss)    $2,420,000 / year                $480,000 / year
ANNUAL OPEX SAVINGS (Option B vs A)     --                               $1,940,000 / year
SIMPLE PAYBACK PERIOD OF VACUUM CAPEX   --                               5.9 MONTHS!
====================================================================================================
```

### 8.3 Engineering Analysis of Case Study Results

1. **Yield Preservation Economics:** In Option A (Atmospheric), operating at 285°C causes severe thermal cracking and polymerization, losing **1,240 kg/h** of high-value product (12.4%). In Option B (Vacuum), operating at 155°C with a low-holdup Falling Film Reboiler suppresses degradation losses to under 0.05%. Product savings alone generate over **$1.5 million/year** in revenue retention.
2. **Energy & Utility Upgrading:** Option B reduces total thermal duty by **28.1%** due to sensible heat savings, while shifting the heating medium from expensive fired thermal oil down to cheap **3.5 bar(g) LP steam**.
3. **Capital Expenditure Payback:** Although Option B requires a 3.3× larger column diameter (4.96 m vs 1.50 m), external stiffening rings under ASME UG-28, and a 3-stage vacuum ejector package—raising CAPEX from $600,000 to $1,560,000—the massive OPEX and product yield savings deliver a **simple payback period of just 5.9 months**.

* * *

## 9\. Conclusion & Engineering Best Practices

Selecting between vacuum and atmospheric distillation requires balancing capital expenditure against thermodynamic feasibility, thermal degradation kinetics, and long-term operating utility costs.

### Summary Engineering Checklist:

1. **Thermodynamic Verification:** Calculate Antoine vapor pressure curves and relative volatility (α_i_ _j_) across pressures from 1 mbar to 1013 mbar. If the product thermally decomposes within 30°C of its atmospheric boiling point, **Vacuum Distillation is mandatory**.
2. **ASME Mechanical Compliance:** For vacuum columns, size shell wall thickness per **ASME Sec VIII Div 1, UG-28**. Integrate external stiffening rings per **UG-29** to maintain buckling resistance while optimizing wall thickness and overall vessel weight. Consider **Duplex 2205** to leverage its higher allowable stress _S_.
3. **Internals Selection for Low Δ _P_:** Specify high-efficiency **structured sheet or wire-gauze packing** for vacuum applications to maintain column pressure drop below 0.2−0.5 mbar/stage. Avoid tray columns in deep vacuum service.
4. **Reboiler Residence Time Minimization:** Utilize **Falling Film Evaporators (FFE)** or **Wiped Film Evaporators (WFE)** for heat-sensitive vacuum distillation sumps to minimize liquid residence time τ_r_ _e_ _s_ to seconds.
5. **Overhead Hydraulic Sizing:** Size vacuum column diameters and overhead vapor piping based on **Souders-Brown entrainment velocity** at low vapor densities. Design TEMA X-type crossflow condensers to keep condenser pressure drop Δ_P_ _c_ _o_ _n_ _d_<1.0 mbar.

* * *

_For custom distillation column design, ASME [pressure vessel](https://semcogroups.com/process/equipment/pressure-vessel) calculations, or complete process skid fabrication, contact the **SEMCO Engineering Team**._

## Frequently asked questions

When is vacuum distillation needed?

When the product decomposes, polymerises or discolours at its atmospheric boiling point, or when the boiling point is too high for available heating media.

Does vacuum distillation use less energy?

Not always. Latent heat changes little, but lower temperatures allow lower-grade heat sources, and relative volatility often improves, which can reduce reflux.

Why are vacuum columns larger in diameter?

Vapour density is lower at low pressure, so vapour volume is higher for the same mass flow, which needs a bigger cross-section.

Who manufactures distillation columns in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds distillation columns, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Vacuum DistillationAtmospheric DistillationProcess EngineeringEquipment SizingThermal Separation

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

[Distillation ColumnsView specifications and request a quote](https://semcogroups.com/process/equipment/distillation-column)

## Free tools for this topic

[Vacuum pump-down time calculatorHow long a vacuum pump takes to evacuate a vessel, or the pump size you need for a target time.](https://semcogroups.com/tools/vacuum-pump-down-time) [Distillation column stages (McCabe-Thiele)Minimum reflux, minimum stages and theoretical stages with a live McCabe-Thiele diagram.](https://semcogroups.com/tools/distillation-column-calculator)

## Related Engineering Articles

- [High Vacuum Distillation: Engineering Guide & Process Optimization](https://semcogroups.com/blog/high-vacuum-distillation-engineering-guide)
- [Batch Distillation vs. Continuous Distillation: Engineering Selection Guide & Process Optimization](https://semcogroups.com/blog/batch-distillation-vs-continuous-distillation)
- [Wiped Film Evaporator (WFE) vs. Short Path Molecular Distillation (SPD): Technical Buyer's Engineering Guide](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation)
- [Esterification Plant Design: Reaction, Water Removal and Equipment](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment)

[Original page](https://semcogroups.com/blog/vacuum-distillation-vs-atmospheric-distillation)
