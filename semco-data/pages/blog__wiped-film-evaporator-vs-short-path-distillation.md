[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Wiped Film Evaporator (WFE) vs. Short Path Molecular Distillation (SPD): Technical Buyer's Engineering Guide

22 July 202615 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

SEMCO designs and builds this

[Agitated Thin Film Evaporator (ATFE) manufacturer in Pune, India](https://semcogroups.com/process/equipment/atfe)

Specifications, sizes we build, and a budget quote for your duty.

[View Agitated Thin Film Evaporator](https://semcogroups.com/process/equipment/atfe)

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

In this article

1. [High-Level Process Overview & Fundamental Operating Principles](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation#high-level-process-overview-fundamental-operating-principles)
2. [Detailed Mechanical & Process Design Parameters](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation#detailed-mechanical-process-design-parameters)
3. [Kinetic, Thermodynamic, & Mass Transfer Logic](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation#kinetic-thermodynamic-mass-transfer-logic)
4. [Comparative Engineering Analysis & Selection Matrix](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation#comparative-engineering-analysis-selection-matrix)
5. [High-Sensitivity Process Applications & Industrial Case Examples](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation#high-sensitivity-process-applications-industrial-case-exampl)
6. [Equipment CAPEX, OPEX, & Lifecycle Cost Analysis](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation#equipment-capex-opex-lifecycle-cost-analysis)
7. [Conclusion & Engineering Best Practices](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation#conclusion-engineering-best-practices)
8. [Frequently asked questions](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation#faq)

> **Engineering Insight:** For high-boiling, heat-sensitive, and viscous chemical or pharmaceutical compounds, conventional batch or column distillation is unfeasible due to high thermal degradation rates and long residence times. Both **Wiped Film Evaporators (WFE)** and **Short Path Molecular Distillation (SPD)** systems utilize mechanically agitated thin-film technology to achieve single-pass separation with residence times measured in seconds. However, their underlying thermodynamic regimes, vacuum capabilities, internal mechanical architectures, and capital expenditure profiles differ fundamentally.

* * *

## 1\. High-Level Process Overview & Fundamental Operating Principles

In chemical process plants, active pharmaceutical ingredient (API) synthesis units, and botanical extract refining facilities, thermal separation of high-molecular-weight compounds (typically > 300 Da) presents a classic engineering challenge: **evaporating high-boiling species without exceeding their thermal decomposition threshold**.

Both Wiped Film Evaporators (WFE)—also designated as Thin Film Evaporators (TFE)—and Short Path Molecular Distillation (SPD) units overcome heat sensitivity by spreading the feed liquid into a thin, highly turbulent film along a heated cylindrical vessel wall. A rotating wiper assembly continuously renews this liquid film, maximizing the overall heat transfer coefficient (_U_) and maintaining film thickness δ_f_ between 0.1 mm and 1.0 mm.

```
                 WIPED FILM EVAPORATOR (WFE)                          SHORT PATH DISTILLATION (SPD)
                (External Condenser Configuration)                 (Internal Condenser Configuration)

                    +--------------------+                               +--------------------+
                    |     Feed Inlet     |                               |     Feed Inlet     |
                    +---------+----------+                               +---------+----------+
                              |                                                    |
                       +------v------+                                      +------v------+
                       | |  Heating| |                                      | |  Heating| |
                       | |  Jacket | |                                      | |  Jacket | |
                       | |         | |                                      | |  +----+ | |
                       | |  Wiper  | |                                      | |  |IC | | |  <-- Internal Condenser
                       | |  Rotor  | | =====> Vapor Duct =====> +-------+   | |  |    | | |      (Distance < Mean
                       | |         | |                          |Ext.   |   | |  +----+ | |       Free Path)
                       | |         | |                          |Cond.  |   | |         | |
                       +------+------+                          +---+---+   +------+------+
                              |                                     |              |      |
                    +---------v----------+                      +---v---+  +-------v------+---+
                    | Heavy Concentrate  |                      |Dist.  |  | Heavy        | Distillate|
                    | (Residue Outlet)   |                      |Outlet |  | Concentrate  | Outlet    |
                    +--------------------+                      +-------+  +--------------+-----------+
```

### The Critical Architectural Divergence: External vs. Internal Condensation

The primary distinction between WFE and SPD lies in the physical placement of the vapor condensation surface:

1. **Wiped Film Evaporator (WFE):** The vapor generated at the heated wall travels out of the evaporator barrel through an upper or lower vapor outlet nozzle, navigating a connecting vapor duct into an **external condenser** (typically a shell-and-tube or [spiral heat exchanger](https://semcogroups.com/process/equipment/spiral-heat-exchanger)).
2. **Short Path Molecular Distillation (SPD):** The condenser is located **co-axially inside the center of the evaporator barrel itself**, positioned directly opposite the wiped heating wall at an radial gap distance _d_ _g_ of only 20 mm to 50 mm.

This structural difference dictates the operating pressure limit, pressure drop (Δ _P_), thermodynamic flow regime (continuum vs. Knudsen free molecular flow), and final product purity achievable by each technology.

* * *

## 2\. Detailed Mechanical & Process Design Parameters

Designing WFEs and SPDs requires adherence to strict pressure vessel design codes, precise mechanical balancing of high-speed rotors, and advanced metallurgy to handle aggressive chemical matrices and vacuum stress.

```
       WFE / SPD ROTOR & HEATING WALL MECHANICAL DETAIL

           Heating Medium In (Thermal Oil / Steam)
                   |
             +-----v-------------------+
             |   JACKET OUTER SHELL    |
             |  +-------------------+  |
             |  | INNER SHELL WALL  |  |  <-- Machine-bored/honed wall (SS316L / Hastelloy)
             |  | (Evaporation)     |  |
             |  |                   |  |
  Rotor Axis ====> [Rotor Shaft]    |  |
             |  |   |               |  |
             |  |  [Wiper Blade]----+--+--> Liquid Film Thickness: 0.1 - 1.0 mm
             |  |   |  (PTFE/Graphite) |
             |  +-------------------+  |
             |   JACKET OUTER SHELL    |
             +-----^-------------------+
                   |
           Heating Medium Out
```

### Mechanical Design Codes & Standards

- **Pressure Vessel Design:** [Pressure vessels](https://semcogroups.com/process/equipment/pressure-vessel) are designed in accordance with **ASME Section VIII Division 1 & Division 2** or **DIN EN 13445**. Special attention is given to **full vacuum (FV)** external pressure calculations (buckling limits under 1.013 bar differential external pressure) combined with elevated jacket temperatures (up to 350°C).
- **Condenser Standards:** External condensers for WFEs follow **TEMA (Tubular Exchanger Manufacturers Association)** standards (typically Class R or C, Type BEU or CEU). Internal condensers for SPDs are engineered as specialized ASME-stamped coil bundles or tubular cores mounted inside the vacuum envelope.
- **Nozzle & Flange Connections:** Vacuum flange connections utilize **ISO-K / ISO-F** or **CF (ConFlat)** knife-edge metal seals for operating pressures below 10−1 mbar to eliminate elastomeric outgassing and air ingress. High-vacuum nozzle designs conform to **API 2000** for emergency venting integration.

### Rotor Architecture & Wiper Blade Dynamics

The rotor assembly is the mechanical heart of thin-film equipment. The selection of wiper geometry directly impacts heat transfer efficiency, liquid residence time distribution, and maintenance intervals:

1. **Rigid / Fixed Clearance Blades:** Machined metallic or ceramic blades fixed at a static clearance (0.5−1.5 mm) from the shell wall. Ideal for high-viscosity resins, polymers, and fouling slurries, but sensitive to thermal expansion differentials.
2. **Hinged / Swing Blades:** Pivoted metallic blades configured to swing outward under centrifugal force. The blade edge rides on the fluid film, generating an intense bow wave. Excellent for variable viscosity feedstocks up to 50,000 cP.
3. **Roller / Floating Wiper Systems:** Independent PTFE, PEEK, or graphite rollers held against the inner wall by centrifugal force within slotted rotor cages. Roller wipers continuously smooth the film without scraping, producing ultra-thin films (δ_f_<0.2 mm) with minimal shear forces—making them the industry standard for heat-sensitive pharmaceutical and botanical distillations in SPDs.

The film wiping frequency _f_ _w_ is defined by:
_f_ _w_=_n_·_z_ _b_ _l_ _a_ _d_ _e_ _s_60
where _n_ is the rotor rotational speed (RPM) and _z_ _b_ _l_ _a_ _d_ _e_ _s_ is the number of active wiper blades along the circumference (typically 4 to 8). Standard wiping frequencies range between 15 Hz and 40 Hz.

### Vacuum System Infrastructure & Multi-Stage Architecture

| Parameter | Wiped Film Evaporator (WFE) | [Short Path Distillation](https://semcogroups.com/process/equipment/high-vacuum-distillation) (SPD) |
| --- | --- | --- |
| **Operating Vacuum Envelope** | 1.0 mbar to 10.0 mbar (100−1000 Pa) | 0.001 mbar to 0.01 mbar (0.1−1.0 Pa) |
| **Flow Regime** | Viscous / Continuum Flow (_K_ _n_ <0.01) | Free Molecular Flow (_K_ _n_ ≥1.0) |
| **Primary Vacuum Pumps** | Dry Screw / Rotary Vane Backing Pumps | Multi-stage Roots Blowers + Turbomolecular / Oil Diffusion Pumps |
| **Condensate Trap Strategy** | External Shell-and-Tube + Cold Trap (0°C to −20°C) | Internal Condenser (20°C to 80°C) \+ Deep Cryogenic External Guard Trap (−40°C to −80°C) |

```
                       SPD VACUUM SKID ARCHITECTURE

   +-----------------------+
   |   SPD Barrel Body     |
   | (P = 0.001 - 0.01 mbar)|
   +-----------+-----------+
               |
   +-----------v-----------+
   | Ultra-Deep Cold Trap  |  <-- Condenses non-condensables / light ends at -60°C
   | (Cryogenic Guard)     |
   +-----------+-----------+
               |
   +-----------v-----------+
   | Diffusion Pump / TMP  |  <-- High Vacuum Stage (10^-2 to 10^-4 mbar capability)
   +-----------+-----------+
               |
   +-----------v-----------+
   | Roots Vacuum Blower   |  <-- Intermediate Booster Stage
   +-----------+-----------+
               |
   +-----------v-----------+
   | Dry Screw Vacuum Pump |  <-- Roughing / Backing Stage to Atmosphere
   +-----------------------+
```

### Metallurgical & Surface Finish Specifications

To prevent product contamination, corrosion, and vacuum outgassing, materials of construction must be carefully matched to process chemistry:

- **Stainless Steels (SS304L / SS316L):** Standard selection for food-grade oil concentration, general chemical solvent recovery, and non-corrosive API intermediates.
- **Duplex 2205 (UNS S31803):** Selected for high-strength requirements, marine-derived lipids, and organic halide streams offering superior resistance to stress corrosion cracking (SCC) and pitting.
- **Hastelloy C-276 / C-22:** Mandatory for halogenated API synthesis, aggressive acid-catalyzed organic mixtures, and high-temperature reactive distillations.
- **Titanium Grade 2 / Monel 400:** Specified for high-chloride botanical salts, brackish concentrate streams, and specialized agrochemical active purification.
- **Surface Roughness & Mechanical Polishing:** Internal heated walls are precision-bored, ground, and electro-polished to achieving surface finishes of **Ra≤0.4μm (16μin)** for cGMP pharmaceutical applications. Fine surface finish minimizes liquid hold-up and eliminates nucleation sites that spark thermal degradation.

* * *

## 3\. Kinetic, Thermodynamic, & Mass Transfer Logic

To evaluate the operational limits of WFEs and SPDs, engineers must analyze the Knudsen number, vapor line friction losses, and the theoretical Langmuir-Knudsen evaporation limit.

```
       MOLECULAR MEAN FREE PATH VS GAP DISTANCE IN SPD

        EVAPORATION WALL                            INTERNAL CONDENSER
         (Temperature T_e)                            (Temperature T_c)
                 |                                           |
                 |  ======>  Direct Ballistic Trajectory ==> |
                 |           (Zero Intermolecular Collisions)|
                 |                                           |
                 |<-------------- Gap Distance d_g --------->|
                 |               (20 mm to 50 mm)            |
                 |                                           |
                 | <------------- Mean Free Path λ --------> |
                 |               (λ ≥ d_g at P < 0.001 mbar) |
```

### Knudsen Number and Mean Free Path (λ)

The molecular mean free path λ represents the average distance traveled by a gas/vapor molecule between successive collisions with other vapor molecules. According to the kinetic theory of gases:

λ=_k_ _B_· _T_√2π·_d_ 2_m_· _P_

Where:

- _k_ _B_=1.380649×10−23 J/K (Boltzmann constant)
- _T_ =Absolute Temperature (K)
- _d_ _m_=Molecular collision diameter (m) (typically 0.4−0.8 nm for organic molecules)
- _P_ =Absolute system pressure (Pa)

The dimensionless **Knudsen Number (_K_ _n_)** determines the flow regime within the evaporator barrel:

_K_ _n_ =λ_d_ _g_

Where _d_ _g_ is the physical distance between the evaporating liquid surface and the condensing surface.

1. **Wiped Film Evaporator Envelope (_P_ ≈1−10 mbar):**


   - At _P_ =5 mbar (500 Pa) and _T_ =450 K, λ≈0.015 mm.
   - The vapor must travel through an external vapor duct where _d_ _g_≥500 mm.
   - _K_ _n_ =0.015500=0.00003≪0.01.
   - **Regime:** **Continuum Flow**. Intermolecular collisions dominate. Vapor flow follows hydrodynamic pressure-gradient equations, and a significant pressure drop (Δ _P_) develops across the vapor duct.

2. **Short Path Molecular Distillation Envelope (_P_ ≈0.001−0.01 mbar):**


   - At _P_ =0.001 mbar (0.1 Pa) and _T_ =450 K, λ≈75 mm.
   - The internal condenser distance _d_ _g_≈30 mm.
   - _K_ _n_ =7530=2.5>1.0.
   - **Regime:** **Free Molecular Flow (Molecular Distillation)**. Vapor molecules travel in direct, uninterrupted ballistic trajectories from the evaporator wall to the condenser wall without colliding with neighboring molecules. Vapor pressure drop is physically non-existent (Δ _P_ ≈0).

### Vapor Duct Pressure Drop & Boiling Point Elevation in WFEs

In a WFE, the vapor must pass through the annular space and external vapor line to reach the condenser. The vapor pressure drop Δ_P_ _d_ _u_ _c_ _t_ across a cylindrical duct of diameter _D_ _d_ and length _L_ _d_ under low-pressure viscous/laminar flow can be expressed via the Hagen-Poiseuille relationship modified for compressible vapors:

Δ_P_ _d_ _u_ _c_ _t_=128·μ_v_·_L_ _d_·_V__v_π·_D_ 4_d_

Where μ_v_ is vapor dynamic viscosity and _V__v_ is volumetric vapor flow rate. Because volumetric flow _V__v_=_m__v_ρ_v_ expands inversely with pressure (ρ_v_∝ _P_), attempting to operate a WFE below 1 mbar results in sonic choking within the vapor duct:

_v_ _v_ _a_ _p_ _o_ _r_→_a_ _s_ _o_ _n_ _i_ _c_=√γ·_R_ _s_ _p_ _e_ _c_· _T_

This pressure drop creates a **back-pressure on the boiling film**, raising the local saturation temperature _T_ _b_ _o_ _i_ _l_ in accordance with the Clausius-Clapeyron relation:

ln(_P_ _f_ _i_ _l_ _m__P_ _c_ _o_ _n_ _d_ _e_ _n_ _s_ _e_ _r_)=Δ_H_ _v_ _a_ _p__R_(1_T_ _c_ _o_ _n_ _d_ _e_ _n_ _s_ _e_ _r_−1_T_ _f_ _i_ _l_ _m_)

As a result, even if the vacuum pump pulls 0.01 mbar at the condenser exit, the liquid film on a WFE wall boils at 1−5 mbar, forcing the operator to increase wall temperature, which risks thermal degradation of heat-sensitive actives.

In an SPD, because the internal condenser eliminates the vapor duct entirely (_L_ _d_→0, _D_ _d_→∞), _P_ _f_ _i_ _l_ _m_≈_P_ _c_ _o_ _n_ _d_ _e_ _n_ _s_ _e_ _r_≈_P_ _s_ _y_ _s_ _t_ _e_ _m_, allowing distillation at the lowest theoretical boiling temperature.

### Langmuir-Knudsen Mass Evaporation Flux Equation

In true molecular distillation (_K_ _n_ >1), the maximum theoretical mass evaporation flux _q_ _m_ _a_ _x_ (kg/(m2·s)) leaving the wiped liquid film is governed by the Langmuir-Knudsen kinetic equation:

_q_ _m_ _a_ _x_=α·_P_ _s_ _a_ _t_(_T_ _f_)·√_M_2π· _R_·_T_ _f_

Where:

- α=Evaporation coefficient (0.8≤α≤1.0 for clean, wiped surfaces)
- _P_ _s_ _a_ _t_(_T_ _f_)=Equilibrium saturation vapor pressure of target compound at film temperature _T_ _f_ (Pa)
- _M_ =Molecular weight (kg/mol)
- _R_ =8.314 J/(mol·K)

For a binary mixture of high-boiling component _A_ and heavy residue component _B_, the relative separation factor α_A_ _B_ under molecular distillation conditions is given by:

α_A_ _B_=_Y_ _A_/_Y_ _B__X_ _A_/_X_ _B_=_P_ _s_ _a_ _t__A__P_ _s_ _a_ _t__B_·√_M_ _B__M_ _A_

> **Key Takeaway:** Unlike equilibrium flash distillation where relative volatility depends solely on vapor pressures (_P_ _s_ _a_ _t__A__P_ _s_ _a_ _t__B_), molecular distillation enhances separation by the inverse square root ratio of molecular weights (√_M_ _B__M_ _A_). This allows SPD to separate compounds with identical vapor pressures provided their molecular masses differ.

### Overall Thermal Conductance & Sizing Equations

The total heat transfer area _A_ _e_ (m2) required for both WFE and SPD is calculated via energy balance and thermal resistance logic:

_Q_ _t_=_m__f_ _e_ _e_ _d_·_c_ _p_·(_T_ _b_ _o_ _i_ _l_−_T_ _i_ _n_)+_m__e_ _v_ _a_ _p_·Δ_H_ _v_ _a_ _p_

_A_ _e_=_Q_ _t__U_·Δ_T_ _l_ _m_

Where Δ_T_ _l_ _m_ is the logarithmic mean temperature difference between the thermal oil jacket (_T_ _j_, _i_ _n_,_T_ _j_, _o_ _u_ _t_) and the boiling liquid film (_T_ _f_):

Δ_T_ _l_ _m_=(_T_ _j_, _i_ _n_−_T_ _f_)−(_T_ _j_, _o_ _u_ _t_−_T_ _f_)ln(_T_ _j_, _i_ _n_−_T_ _f__T_ _j_, _o_ _u_ _t_−_T_ _f_)

The overall heat transfer coefficient _U_ is composed of three thermal resistances in series:

1_U_=1_h_ _j_ _a_ _c_ _k_ _e_ _t_+δ_w_ _a_ _l_ _l__k_ _m_ _e_ _t_ _a_ _l_+δ_f__k_ _l_ _i_ _q_ _u_ _i_ _d_

Typical design coefficients:

- **WFE _U_-value:** 400−800 W/(m2·K) (higher due to intense boiling turbulence and thicker film renewal).
- **SPD _U_-value:** 200−450 W/(m2·K) (lower due to radiation-coupled evaporation under extreme high vacuum).

### Residence Time & Thermal Degradation Index

Liquid film residence time τ within the active heated section of height _H_ and diameter _D_ is given by:

τ=_V_ _f_ _i_ _l_ _m__V__l_ _i_ _q_ _u_ _i_ _d_=π· _D_· _H_·δ_f__V__f_ _e_ _e_ _d_·(1−_X_ _e_ _v_ _a_ _p_)

Given typical film thickness δ_f_=0.2−0.5 mm and downward film velocity _v_ _z_=0.1−0.3 m/s, the residence time in both WFEs and SPDs is remarkably brief: **τ=5 to 15 seconds**.

The cumulative **Thermal Degradation Index (_D_ _t_ _h_ _e_ _r_ _m_)** follows Arrhenius kinetics:

_D_ _t_ _h_ _e_ _r_ _m_=∫τ0_k_ 0·exp(−_E_ _a__R_·_T_ _f_( _t_)) _d_ _t_

Because SPD lowers the required film boiling temperature _T_ _f_ by 30°C to 80°C relative to WFE (due to operation at 0.001 mbar vs 2 mbar), the exponential term exp(−_E_ _a__R_ _T_ _f_) reduces thermal degradation rate constants by **2 to 3 orders of magnitude**.

* * *

Agitated thin film evaporator for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Wiped%20Film%20Evaporator%20(WFE)%20vs.%20Short%20Path%20Molecular%20Distill) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Wiped%20Film%20Evaporator%20(WFE)%20vs.%20Short%20Path%20Molecular%20Distillation%20(SPD)%3A%20Technic.)

## 4\. Comparative Engineering Analysis & Selection Matrix

The following matrix summarizes mechanical, process, and economic tradeoffs between Wiped Film Evaporators and Short Path Molecular Distillation systems:

| Parameter / Feature | Wiped Film Evaporator (WFE) | Short Path Molecular Distillation (SPD) |
| --- | --- | --- |
| **Operating Pressure Range** | 1.0 mbar to 10.0 mbar (100−1000 Pa) | 0.001 mbar to 0.01 mbar (0.1−1.0 Pa) |
| **Condenser Location** | External (Connected via top/side vapor duct) | Internal (Co-axially mounted inside evaporator body) |
| **Evaporator-to-Condenser Distance (_d_ _g_)** | 500 mm to 2000 mm (via external pipe) | 20 mm to 50 mm (direct radial path) |
| **Dominant Flow Regime** | Continuum / Hydrodynamic Flow (_K_ _n_ <0.01) | Free Molecular / Knudsen Flow (_K_ _n_ ≥1.0) |
| **Vapor Pressure Drop (Δ _P_)** | Moderate to High (0.5−3.0 mbar pressure head loss) | Negligible (Δ _P_ ≈0 mbar) |
| **Maximum Operating Temperature** | Up to 300°C (Limited by thermal degradation risk) | Up to 350°C (Minimizes _T_ _b_ _o_ _i_ _l_ via extreme vacuum) |
| **Maximum Feed Viscosity** | Up to 50,000 cP (with hinged metal wipers) | Up to 10,000 cP (with PTFE/PEEK roller wipers) |
| **Evaporation Flux Rate (_q_)** | 30−80 kg/(m2·h) | 15−45 kg/(m2·h) |
| **Vacuum System Complexity** | 2-stage (Dry screw pump + Roots blower skid) | 4-stage (Diffusion/Turbomolecular + Roots + Dry backing) |
| **Cold Trap Requirement** | Standard cold trap (0°C to −15°C) | Ultra-deep cryogenic guard trap (−60°C to −80°C) |
| **Relative Equipment CAPEX Index** | Baseline (1.0×) | 1.6× to 2.2× Baseline |
| **Primary Process Function** | Solvent stripping, concentration, bulk degasification | High-purity active distillation, heavy residue purification |

* * *

## 5\. High-Sensitivity Process Applications & Industrial Case Examples

```
          TWO-STAGE HYBRID PURIFICATION SYSTEM (WFE + SPD)

     Raw Crude Feed
    (Actives + Solvents + Light Ends + Heavy Polymers)
           |
    +------v----------------+
    | STAGE 1: WFE          |  <-- Operating at 10 mbar, 140°C
    | (De-solventization &  |      Strips volatile solvents & light terpenes
    |  Bulk Degasification) |
    +------+----------------+
           | Stripped Concentrated Feed
    +------v----------------+
    | STAGE 2: SPD          |  <-- Operating at 0.005 mbar, 210°C
    | (Molecular Active     |      Evaporates pure active compound onto internal condenser;
    |  Distillation)        |      rejects heavy tar/polymers to bottom residue
    +------+----------------+
           |
     +-----+----------------+
     |                      |
  +--v-------------------+ +v--------------------+
  | Purified Active      | | Heavy Polymer/Tar    |
  | Distillate (> 98%)   | | Residue Waste       |
  +----------------------+ +---------------------+
```

### Active Pharmaceutical Ingredients (APIs) & Heat-Sensitive Intermediates

Many high-value APIs, oncology drug intermediates, and synthetic macrolides decompose rapidly at temperatures above 160°C. Using a standard WFE at 3 mbar requires a jacket temperature of 210°C to achieve vaporization, causing 4.5% thermal degradation loss. Switching to an SPD operating at 0.003 mbar depresses the boiling point to 145°C, reducing active degradation to <0.1%.

### Botanical Extract Refining (Cannabinoid CBD / THC Distillation)

In botanical processing, crude extracts contain ethanol residual solvents, terpenes, cannabinoids (CBD/THC), waxes, and heavy chlorophyll complexes.

- **Stage 1 (WFE):** Operating at 10 mbar and 130°C strips residual ethanol and volatile terpenes, preventing vacuum flash overs in the subsequent stage.
- **Stage 2 (SPD):** The degassed oil enters the SPD at 0.005 mbar and 185°C. Cannabinoids evaporate across the 30 mm gap onto the internal condenser kept at 70°C (to prevent distillate solidification), leaving heavy bio-waxes and tars in the residue.

### Omega-3 Fatty Acid Concentrates (EPA / DHA Ethyl Esters)

Long-chain polyunsaturated fatty acid (PUFA) ethyl esters, such as Eicosapentaenoic Acid (EPA) and Docosahexaenoic Acid (DHA), undergo thermal isomerization and polymerization at elevated temperatures. SPD operating at 0.001 mbar enables single-pass separation of EPA (_C_ 20) and DHA (_C_ 22) esters from shorter chain saturated fats without breaking double bonds or causing trans-fat formation.

### Tocopherols (Vitamin E) & Phytosterols Recovery

Vegetable oil deodorizer distillates (VODD) contain 8−15% natural tocopherols along with free fatty acids (FFA) and sterol esters. A WFE strips the volatile FFAs at 2 mbar, followed by an SPD stage operating at 0.002 mbar and 220°C to distill pure tocopherols away from high-molecular-weight sterol esters and pitch.

### Real-World Industrial Performance Data Comparison

The table below illustrates pilot-plant performance data for the purification of a heat-sensitive pharmaceutical intermediate (_M_ =420 g/mol, thermal decomposition onset at 180°C):

| Operating Metric | Raw Feedstock | Stage 1: WFE Operation | Stage 2: SPD Operation |
| --- | --- | --- | --- |
| **System Pressure (_P_)** | 1013 mbar | 5.0 mbar | 0.003 mbar |
| **Jacket Heating Temp (_T_ _j_)** | Ambient | 150°C | 195°C |
| **Liquid Film Temp (_T_ _f_)** | 25°C | 115°C | 142°C |
| **Feed Flow Rate** | 120 kg/h | 120 kg/h | 95 kg/h (Post-WFE concentrate) |
| **Volatile Solvent Content** | 18.5% | <0.05% (Stripped in WFE) | Below detection limit |
| **Active Target Concentration** | 62.0% | 75.5% | **98.8% (Distillate stream)** |
| **Heavy Residue Content** | 19.5% | 24.0% | Rejected in SPD Residue |
| **Thermal Degradation Impurity** | 0.10% | 0.25% | **0.28% (Negligible increase)** |
| **Overall Stage Yield** | N/A | 99.2% mass recovery | **94.5% active purity yield** |

* * *

## 6\. Equipment CAPEX, OPEX, & Lifecycle Cost Analysis

Evaluating WFE vs. SPD equipment requires evaluating both initial capital expenditure (CAPEX) and ongoing operating/maintenance costs (OPEX).

```
                  CAPEX COST BREAKDOWN COMPARISON

  WFE SYSTEM CAPEX ($350k - $550k Baseline)
  [ Vessel & Outer Jacket ] ======================> 45%
  [ Rotor & Wiper System ]  ======================> 25%
  [ External Condenser ]   ========> 15%
  [ Vacuum Skid (2-Stage)] ========> 15%

  SPD SYSTEM CAPEX ($650k - $1.2M Advanced)
  [ Precision Vessel Body]  ======================> 30%
  [ Internal Condenser ]    ==============> 20%
  [ Precision Roller Rotor] ================> 20%
  [ UHV Vacuum Skid ]      ======================> 25%
  [ Deep Cryo Cold Trap ]  =======> 5%
```

### Capital Expenditure (CAPEX) Cost Drivers

1. **Precision Machining & Mechanical Tolerances:** An SPD vessel requires tighter internal cylindrical tolerances (±0.1 mm) to accommodate internal condenser alignment and floating roller wipers without wall collision under deep vacuum.
2. **Internal Condenser Metallurgy & Fabrication:** The co-axial internal condenser in an SPD requires complex internal tube coiling, electro-polished finishing, and high-vacuum leak testing, adding 20−25% to vessel fabrication cost.
3. **High-Vacuum Skid Infrastructure:**

   - **WFE Skid:** Consists of a liquid ring or dry screw pump backed by a single Roots blower (_P_ _l_ _i_ _m_ _i_ _t_≈0.5 mbar).
   - **SPD Skid:** Requires a 4-stage vacuum train including an **Oil Diffusion Pump** or **Turbomolecular Pump**, high-capacity **Roots Boosters**, dry backing pumps, and a ultra-deep cold trap operating at −60°C to −80°C (_P_ _l_ _i_ _m_ _i_ _t_≈0.0005 mbar). This ultra-high vacuum (UHV) skid increases vacuum system CAPEX by **2.5× to 3.5×**.

### Operating Expenditure (OPEX) & Maintenance Factors

- **Utility Power & Refrigeration Costs:** SPD systems require electrical power for high-vacuum diffusion heaters or turbomolecular drives, plus sub-zero chiller units for deep cold traps, resulting in 30−40% higher specific power consumption (kWh/kg product).
- **Mechanical Seal & Wiper Maintenance:**

  - Both WFE and SPD utilize double mechanical seals with pressurized barrier fluid systems to maintain vacuum tightness around the rotating shaft.
  - PTFE roller wipers in SPDs require replacement every 2,000−4,000 operating hours depending on operating temperature and resin content, whereas metal hinged blades in WFEs can exceed 8,000 hours.

- **Helium Leak Testing Standard:** SPD units require strict maintenance protocols; vacuum integrity must be certified via **Helium Mass Spectrometer Leak Detection** to a maximum leak rate specification of **<10−8 mbar·L/s**.

* * *

## 7\. Conclusion & Engineering Best Practices

Selecting between a Wiped Film Evaporator and Short Path Molecular Distillation system comes down to thermodynamics, vacuum capability, and thermal sensitivity limits.

```
                         DECISION FLOWCHART

                  Is feed viscosity > 50,000 cP?
                             /      \
                           YES       NO
                           /          \
                      Use Heavy-Duty   Is operating boiling pressure
                      WFE or ATFE      required to be < 0.1 mbar?
                                         /            \
                                       YES             NO
                                       /                \
                                 Use SPD (Short      Use WFE (External
                                 Path Distillation)  Condenser Evaporator)
```

### Engineering Decision Rules

1. **Select a Wiped Film Evaporator (WFE) when:**


   - The primary process goal is **solvent recovery**, bulk concentration, de-solventization, or stripping volatile light ends.
   - Operating pressures between **1 mbar and 10 mbar** provide a low enough boiling temperature to prevent thermal degradation.
   - Feedstock viscosity is high (10,000 cP to 50,000 cP), requiring heavy metallic hinged wiper blades.
   - High evaporation throughput per unit footprint (kg/m2·h) is required at lower CAPEX.

2. **Select Short Path Molecular Distillation (SPD) when:**


   - The target active compound has a molecular weight >300 Da and degrades at temperatures corresponding to pressures >0.1 mbar.
   - Operation in the **Free Molecular Flow regime (0.001−0.01 mbar)** is mandatory to eliminate vapor line pressure drop (Δ _P_ ≈0).
   - High active purity (> 95-99%) is required for APIs, nutraceuticals, cannabinoids, or fine chemicals containing non-volatile heavy residues.

3. **Deploy a Two-Stage Hybrid (WFE + SPD) Architecture when:**


   - The crude feed contains both volatile solvents/terpenes and heat-sensitive heavy actives. Stage 1 (WFE) acts as a de-gasser and stripper, while Stage 2 (SPD) performs high-purity molecular distillation, protecting the deep vacuum infrastructure of the SPD from volatile flashing.

* * *

_Engineered by **SEMCO Engineering Team** — Leaders in High-Vacuum Process Systems, Agitated Thin Film Equipment, Evaporators, and Zero Liquid Discharge (ZLD) Technology._

## Frequently asked questions

Who manufactures agitated thin film evaporator (ATFE) in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds agitated thin film evaporator (ATFE), with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Wiped Film EvaporatorShort Path DistillationMolecular DistillationHigh VacuumThermal SeparationProcess Design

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

[Agitated Thin Film Evaporator (ATFE)View specifications and request a quote](https://semcogroups.com/process/equipment/atfe) [Distillation ColumnsView specifications and request a quote](https://semcogroups.com/process/equipment/distillation-column) [Short Path Distillation Unit (SPDU)View specifications and request a quote](https://semcogroups.com/process/equipment/high-vacuum-distillation)

## Free tools for this topic

[Short path and wiped film distillation sizingHeating area, film temperature, vacuum, residence time, condenser and vacuum pump for a short path unit or wiped film evaporator, compared side by side.](https://semcogroups.com/tools/short-path-distillation-calculator) [Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison)

## Related Engineering Articles

- [High Vacuum Distillation & Solvent Extraction for Botanical Extracts & Essential Oils](https://semcogroups.com/blog/solvent-extraction-system-for-herbal-botanical-extracts)
- [Vacuum Distillation Engineering for Used Lube Oil Re-Refining: High-Vacuum Wiped Film Evaporation, Fractionation & Asphalt Extraction](https://semcogroups.com/blog/lube-oil-rerefining-process-engineering-guide)
- [Mastering Agitated Thin Film Evaporators (ATFE): An Engineering Guide to High-Viscosity Thermal Separation](https://semcogroups.com/blog/atfe-engineering-guide)
- [Agitated Thin Film Evaporator (ATFE) vs. Falling Film Evaporator: Technical Selection & Buyer's Guide](https://semcogroups.com/blog/atfe-vs-falling-film-evaporator-selection-guide)
- [Glycerine Purification & Fatty Acid Distillation in Biodiesel Plants](https://semcogroups.com/blog/high-vacuum-distillation-for-biodiesel-refining)

[Original page](https://semcogroups.com/blog/wiped-film-evaporator-vs-short-path-distillation)
